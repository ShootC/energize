#!/usr/bin/env node
// Build dist/index.html: one self-contained file, no external requests.
//
//   node build.js                 → dist/index.html
//   node build.js --out x.html    → somewhere else
//
// Inlines: src/ui/styles.css, every JS module reachable from src/ui/app.js (bundled with a
// tiny module registry), and the app's data (window data, see appData below):
//   outline    content/outline.json, the job-task outline
//   questions  src/data/questions/*.json joined; while there are none, the sample bank
//              (src/data/sample-questions.json) and sample.questions = true
//   lookups    src/data/lookups/*.json joined; while there are none, the sample lookups
//              (src/data/sample-lookups.json) and sample.lookups = true
//   exam       src/data/exam.json, the BCxP practice exam
//   books      the book registry's display names (src/engine/qschema.js BOOKS)
// and content/study-guide.md + bcxp-guide.md rendered to HTML for the Browse screen. Every
// part is validated first; a bad bank stops the build. (The v2 cards are no longer shipped:
// validate.js and the audit still check them.)
//
// Next to index.html it also writes the installable-app files (Phase 5): the
// web manifest, sw.js (the service worker, stamped with this build's version)
// and the icons drawn by tools/icon.js. index.html alone still works from
// file:// — those files only matter when the folder is served over http(s).
//
// Module rules the bundler relies on (keep to them in src/):
//   import { a, b as c } from './relative.js';     — named imports only
//   export function / export const / export class / export { a, b };

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { dirname, join, resolve, relative, posix } from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderMarkdown } from './tools/markdown.js';
import { iconFiles } from './tools/icon.js';
import { validateExam } from './src/engine/schema.js';
import { validateOutline, validateQuestions, validateLookups, BOOKS } from './src/engine/qschema.js';
import { readJson, EXAM_FILE, OUTLINE_FILE, loadQuestionBank, loadLookupTables, evidenceCitations } from './tools/bank.js';
import { guideIsCurrent } from './scripts/join-guide.js';

const ROOT = dirname(fileURLToPath(import.meta.url));
const ENTRY = 'src/ui/app.js';

const IMPORT_RE = /^import\s*\{([^}]*)\}\s*from\s*['"](\.{1,2}\/[^'"]+)['"];?[ \t]*$/gm;

function rel(root, abs) {
  return relative(root, abs).split('\\').join('/');
}

// Depth-first: dependencies before dependents.
export function collectModules(root, entry = ENTRY) {
  const order = [];
  const seen = new Set();
  const visiting = new Set();
  const visit = (path) => {
    if (seen.has(path)) return;
    if (visiting.has(path)) throw new Error(`Circular import at ${path}`);
    visiting.add(path);
    const code = readFileSync(join(root, path), 'utf8').replace(/\r\n?/g, '\n');
    for (const m of code.matchAll(IMPORT_RE)) visit(posix.normalize(posix.join(posix.dirname(path), m[2])));
    visiting.delete(path);
    seen.add(path);
    order.push({ path, code });
  };
  visit(entry);
  return order;
}

export function transformModule(path, code) {
  const names = [];
  let out = code.replace(IMPORT_RE, (_, list, from) => {
    const dep = posix.normalize(posix.join(posix.dirname(path), from));
    const binds = list
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .map((s) => s.replace(/^(\w+)\s+as\s+(\w+)$/, '$1: $2'));
    return `const { ${binds.join(', ')} } = __m[${JSON.stringify(dep)}];`;
  });
  if (/^\s*import\s/m.test(out)) throw new Error(`${path}: unsupported import syntax (use: import { a } from './x.js';)`);
  out = out.replace(/^export\s+((?:async\s+)?function\*?\s+(\w+))/gm, (_, decl, name) => {
    names.push(name);
    return decl;
  });
  out = out.replace(/^export\s+((?:const|let|var|class)\s+(\w+))/gm, (_, decl, name) => {
    names.push(name);
    return decl;
  });
  out = out.replace(/^export\s*\{([^}]*)\};?[ \t]*$/gm, (_, list) => {
    for (const s of list.split(',').map((x) => x.trim()).filter(Boolean)) {
      const m = s.match(/^(\w+)(?:\s+as\s+(\w+))?$/);
      names.push(m[2] ? `${m[2]}: ${m[1]}` : m[1]);
    }
    return '';
  });
  if (/^\s*export\s/m.test(out)) throw new Error(`${path}: unsupported export syntax (no default exports)`);
  return `__m[${JSON.stringify(path)}] = (function () {\n'use strict';\n${out}\nreturn { ${names.join(', ')} };\n})();`;
}

// run: false returns the module registry instead of starting the app (tests).
export function bundle(root = ROOT, entry = ENTRY, { run = true } = {}) {
  const mods = collectModules(root, entry);
  const body = mods.map((m) => `// ---- ${m.path}\n${transformModule(m.path, m.code)}`).join('\n\n');
  return {
    modules: mods.map((m) => m.path),
    code: `(function () {\nconst __m = {};\n${body}\n${run ? `__m[${JSON.stringify(entry)}].start();` : 'return __m;'}\n})();`,
  };
}

// The files a <link href> in the page may point at: written next to index.html by build().
export const COMPANION_FILES = ['manifest.webmanifest', 'sw.js', 'icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

// Local <link href> targets in the page (manifest, icons) — each must be a companion file.
export function linkedFiles(html) {
  return [...html.matchAll(/<link\b[^>]*\bhref\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]);
}

// Anything that would make the page reach the network. A <link> to a file beside
// index.html (the manifest, an icon) is local; anything with a scheme or host is not.
export function checkOffline(html) {
  const problems = [];
  const rules = [
    [/<script\b[^>]*\bsrc\s*=/i, '<script src>'],
    [/<link\b[^>]*\bhref\s*=\s*["']?(?:[a-z][a-z0-9+.-]*:|\/\/|\/)/i, '<link href> off the page\'s folder'],
    [/<(img|iframe|source|audio|video|embed|object|track)\b[^>]*\b(src|data|srcset)\s*=\s*["']?(https?:)?\/\//i, 'remote media element'],
    [/url\(\s*['"]?(https?:)?\/\//i, 'CSS url() to the network'],
    [/@import\b/i, 'CSS @import'],
    [/\bfetch\s*\(/, 'fetch()'],
    [/XMLHttpRequest/, 'XMLHttpRequest'],
    [/navigator\.sendBeacon/, 'sendBeacon'],
    [/new\s+WebSocket/, 'WebSocket'],
  ];
  for (const [re, what] of rules) if (re.test(html)) problems.push(what);
  return problems;
}

const scriptSafe = (s) => s.replace(/<\/(script)/gi, '<\\/$1').replace(/<!--/g, '<\\!--');

// The book registry as the app shows it: { nfpa72: { name, title, unit, drill } } (no RegExps or
// functions: those stay in src/engine/qschema.js for the validator).
export function bookInfo() {
  return Object.fromEntries(Object.entries(BOOKS).map(([id, b]) => [id, { name: b.name, title: b.title, unit: b.unit, drill: b.drill }]));
}

// The data the app gets, validated: { data, problems, warnings }. `questions` / `lookups` stand in
// for the files (the tests use them to feed a bad bank; the smoke test builds a copy on the
// sample bank with sample: true, so the app says it is the sample).
export function appData(root = ROOT, { questions = null, lookups = null, sample = false, guideHeadings, bcxpHeadings } = {}) {
  const topics = readJson(root, 'content/topics.json', null);
  const outline = readJson(root, OUTLINE_FILE, null);
  const qb = questions ? { items: questions, sample } : loadQuestionBank(root);
  const lb = lookups ? { items: lookups, sample: false } : loadLookupTables(root);
  const exam = readJson(root, EXAM_FILE, null);
  const problems = [];
  const warnings = [];
  const add = (name, r) => {
    problems.push(...r.errors.map((e) => `${name}: ${e}`));
    warnings.push(...r.warnings.map((w) => `${name}: ${w}`));
  };
  if (!outline) problems.push(`${OUTLINE_FILE} is missing`);
  else add('outline', validateOutline(outline, { topics }));
  const headings = new Set([...(guideHeadings || []), ...(bcxpHeadings || [])]);
  add(qb.sample ? 'sample questions' : 'question bank', validateQuestions(qb.items, { outline, headings, targets: !qb.sample }));
  add(lb.sample ? 'sample lookups' : 'lookup tables', validateLookups(lb.items, { outline, evidence: evidenceCitations(root) }));
  if (!exam) problems.push(`${EXAM_FILE} is missing`);
  else add('exam.json', validateExam(exam, { headings: new Set(bcxpHeadings || []) }));
  const data = { outline, questions: qb.items, lookups: lb.items, exam, books: bookInfo(), sample: { questions: qb.sample, lookups: lb.sample } };
  return { data, problems, warnings };
}

export function build({ root = ROOT, out = join(ROOT, 'dist/index.html'), write = true, log = console.log, questions = null, lookups = null, sample = false } = {}) {
  if (!guideIsCurrent(root)) throw new Error('Build stopped — content/study-guide.md or content/bcxp-guide.md is out of date with its parts (run: node scripts/join-guide.js)');
  const guide = renderMarkdown(readFileSync(join(root, 'content/study-guide.md'), 'utf8'), { idPrefix: 'g-' });
  const bcxp = renderMarkdown(readFileSync(join(root, 'content/bcxp-guide.md'), 'utf8'), { idPrefix: 'b-' });
  const app = appData(root, { questions, lookups, sample, guideHeadings: guide.headings.map((x) => x.text), bcxpHeadings: bcxp.headings.map((x) => x.text) });
  const { problems, warnings } = app;
  if (problems.length) throw new Error(`Build stopped — invalid data:\n  ${problems.join('\n  ')}\n(run: node validate.js)`);

  const data = {
    ...app.data,
    docs: { guide: { headings: guide.headings }, bcxp: { headings: bcxp.headings } },
    build: { time: new Date().toISOString().slice(0, 16).replace('T', ' ') },
  };

  const js = bundle(root);
  const css = readFileSync(join(root, 'src/ui/styles.css'), 'utf8');
  const template = readFileSync(join(root, 'src/ui/index.html'), 'utf8');
  const docs = `<template id="doc-guide">${guide.html}</template>\n<template id="doc-bcxp">${bcxp.html}</template>`;

  // The build version names the service worker's cache: any change to the content,
  // the code or the styles (or just a rebuild) is a new version the phone picks up.
  const version = createHash('sha256').update(JSON.stringify(data)).update(css).update(js.code).update(docs).update(template).digest('hex').slice(0, 10);
  data.build.version = version;

  const html = template
    .replace('/*__STYLES__*/', () => css)
    .replace('<!--__DOCS__-->', () => docs)
    .replace('/*__DATA__*/', () => JSON.stringify(data).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029'))
    .replace('/*__SCRIPT__*/', () => scriptSafe(js.code));

  const offline = checkOffline(html.replace(/<template[\s\S]*?<\/template>/g, ''));
  if (offline.length) throw new Error(`Build stopped — the page would reach the network: ${offline.join(', ')}`);

  // The installable-app files, written beside index.html.
  const pwa = {
    'manifest.webmanifest': readFileSync(join(root, 'src/pwa/manifest.webmanifest'), 'utf8'),
    'sw.js': readFileSync(join(root, 'src/pwa/sw.js'), 'utf8').replace(/__VERSION__/g, version),
    ...iconFiles(),
  };
  for (const href of linkedFiles(html)) if (!(href in pwa)) throw new Error(`Build stopped — index.html links to "${href}", which the build does not write`);
  for (const name of COMPANION_FILES) if (!(name in pwa)) throw new Error(`Build stopped — companion file ${name} missing`);
  const manifest = JSON.parse(pwa['manifest.webmanifest']);
  for (const icon of manifest.icons) if (!(icon.src in pwa)) throw new Error(`Build stopped — the manifest names ${icon.src}, which the build does not write`);

  if (write) {
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(out, html);
    for (const [name, body] of Object.entries(pwa)) writeFileSync(join(dirname(out), name), body);
    log(`✓ ${rel(root, resolve(out))} · ${(Buffer.byteLength(html) / 1024).toFixed(0)} KB · ${js.modules.length} modules · ${data.questions.length} questions${data.sample.questions ? ' (sample)' : ''} · ${data.lookups.length} lookups${data.sample.lookups ? ' (sample)' : ''} · ${data.exam.items.length} exam questions · build ${version}`);
    log(`  + ${Object.keys(pwa).join(', ')} (installable app; index.html alone still works from file://)`);
    if (warnings.length) log(`  ${warnings.length} content warning(s) — node validate.js for details`);
  }
  return { html, data, modules: js.modules, warnings, files: pwa, version };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const i = process.argv.indexOf('--out');
  try {
    build({ out: i > 0 ? resolve(process.argv[i + 1]) : join(ROOT, 'dist/index.html') });
  } catch (e) {
    console.error(e.message);
    process.exitCode = 1;
  }
}
