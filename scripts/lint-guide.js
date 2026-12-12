#!/usr/bin/env node
// scripts/lint-guide.js — check the guides' part files against the guides' rules.
//
//   node scripts/lint-guide.js            every part: the field guide's areas and the BCxP guide's parts
//   node scripts/lint-guide.js 02 05      only field-guide areas whose file names start with these
//   node scripts/lint-guide.js bcxp       only the BCxP guide (bcxp/04 for one part)
//
// Field guide, per area file (content/field-guide/01…10-*.md):
//   - starts `## <Area>` and, as its first paragraph, its opening sentence from scripts/openings.js
//   - its `###` headings are exactly the area's topics from content/topics.json, in order, then
//     `### To verify: <Area>` last; anything finer is `####`
// BCxP guide, per part (content/bcxp/*.md, except 99-sources.md):
//   - 00-about.md: `# ENERGIZE BCxP guide`, `## About the exam` opening with its sentence
//     from scripts/openings.js, and `### Exam day checklist`
//   - a domain file: `## Domain N — <name>` from the blueprint in src/data/exam.json, then one
//     `###` per task, `### NX. <task>` (the task text up to ", e.g."), in order
//   - every part ends with `### To verify: <its ## heading>`
// Both guides:
//   - every heading is unique across both guides (card sources resolve by heading text)
//   - every section citation (`§` or `Table`) names its standard and edition, e.g.
//     NFPA 72-2025 §14.4.3, IFC-2024 §901.5, NEC-2026 §700.12, FM DS 5-32 (Jan 2024) §2.3.1,
//     FM Class 1011 (Mar 2024) §4.2, 29 CFR §1910.147(c)(4), ASHRAE 202-2024 §6.2,
//     and is listed in the part's evidence file (content/evidence/<same name>.md, or
//     content/evidence/bcxp-<same name>.md) with the public source it was checked against
//   - a citation whose evidence row shows only an NFPA first-draft report carries ⚑ right after it
//   - ⚑ items are listed under To verify (as `- [ ]` lines)
//   - no HTML, images, footnotes, placeholders or long quotations
// Errors fail (exit 1); warnings (thin sections, links, quotes that may be verbatim) don't.

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join, resolve, basename } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const GUIDE_DIR = 'content/field-guide';
const BCXP_DIR = 'content/bcxp';
const EVIDENCE_DIR = 'content/evidence';

// File number → area letter.
export const AREA_FILES = { '01': 'C', '02': 'A', '03': 'S', '04': 'P', '05': 'F', '06': 'E', '07': 'K', '08': 'G', '09': 'B', '10': 'D' };

const DESIGNATION = String.raw`(?:NFPA \d+[A-Z]?|NEC|IFC|IBC|IMC|IFGC|IECC|IEBC|IPC|IRC|ASHRAE\/IES 90\.1|ASHRAE (?:Guideline )?\d+(?:\.\d+)?|NIBS Guideline \d+|ASTM [A-Z]\d+|ASME A17\.1|ASME A17\.2|UL \d+[A-Z]?|IEEE \d+|NETA (?:ATS|MTS))`;
// A designation, optionally with its edition: NFPA 72-2025, IFC-2024, UL 9540A-2025.
const DESIG_RE = new RegExp(String.raw`\b(${DESIGNATION})(?:-(\d{4}))?\b|\bFM (DS \d+-\d+|Class \d{4})(?: \(([A-Z][a-z]{2,8}\.? \d{4})\))?|\b(\d+ CFR)`, 'g');
// A section or table reference.
const REF_RE = /(§|Table )\s?([A-Z]?\d+(?:\.\d+)*(?:\([A-Za-z0-9]+\))*)/g;

const norm = (s) => s.replace(/\s+/g, ' ').trim();
const words = (s) => (s.match(/[A-Za-z0-9][\w'’.-]*/g) || []).length;

async function loadQuotes() {
  const { OPENINGS } = await import(pathToFileURL(join(ROOT, 'scripts/openings.js')).href);
  return new Map(OPENINGS.map((o) => [o.heading, o.text]));
}

function topicsByLetter() {
  const topics = JSON.parse(readFileSync(join(ROOT, 'content/topics.json'), 'utf8'));
  const out = {};
  for (const t of topics) (out[t.id.match(/^[A-Z]+/)[0]] ||= []).push(t);
  return out;
}

function headingsOf(text) {
  return text
    .split('\n')
    .map((l, i) => ({ m: l.match(/^(#{1,6})\s+(.*?)\s*$/), i }))
    .filter((x) => x.m)
    .map((x) => ({ level: x.m[1].length, text: x.m[2], line: x.i }));
}

// Every section/table citation on a line: [{ token, problem }].
export function citationsIn(line) {
  const desigs = [];
  for (const m of line.matchAll(DESIG_RE)) {
    if (m[5]) desigs.push({ at: m.index, end: m.index + m[0].length, name: m[5], edition: 'eCFR', cfr: true });
    else if (m[3]) desigs.push({ at: m.index, end: m.index + m[0].length, name: `FM ${m[3]}`, edition: m[4] || null, fm: true });
    else desigs.push({ at: m.index, end: m.index + m[0].length, name: m[1], edition: m[2] || null });
  }
  const out = [];
  for (const r of line.matchAll(REF_RE)) {
    // "Table" only counts when a designation sits right before it ("NFPA 25-2026 Table 8.1.1.2").
    const before = desigs.filter((d) => d.end <= r.index).pop();
    if (r[1] === 'Table ' && !(before && line.slice(before.end, r.index).trim() === '')) continue;
    if (!before) {
      out.push({ token: `${r[1]}${r[2]}`, problem: `"${r[1].trim()}${r[2]}" has no standard before it`, index: r.index, end: r.index + r[0].length });
      continue;
    }
    if (!before.edition) {
      out.push({ token: `${before.name} ${r[1].trim()}${r[2]}`, problem: `"${before.name} … ${r[1].trim()}${r[2]}" names no edition`, index: r.index, end: r.index + r[0].length });
      continue;
    }
    const sep = r[1] === '§' ? '§' : 'Table ';
    const token = before.cfr ? `${before.name} ${sep}${r[2]}` : before.fm ? `${before.name} (${before.edition}) ${sep}${r[2]}` : `${before.name}-${before.edition} ${sep}${r[2]}`;
    out.push({ token, problem: null, index: r.index, end: r.index + r[0].length });
  }
  return out;
}

// The short form of a blueprint task used as its heading: the text up to ", e.g.".
export const taskHeading = (domain, task) => `${domain}${task.id}. ${task.text.split(/,\s*e\.g\./)[0].trim()}`;

// One part file against its spec:
//   { dir, file, evidence, title, titleLevel, quote: { heading, text }, h3: [exact] | null,
//     mustHave: [headings], sectionMin: Map(heading → words), verifyHeading }
export function lintPart(spec, allHeadings) {
  const { dir, file } = spec;
  const errors = [];
  const warnings = [];
  const text = readFileSync(join(ROOT, dir, file), 'utf8').replace(/\r\n?/g, '\n');
  const lines = text.split('\n');
  const heads = headingsOf(text);

  // Title and opening sentence.
  if (!heads[0] || heads[0].line !== 0 || heads[0].level !== spec.titleLevel || heads[0].text !== spec.title) errors.push(`the file must start with \`${'#'.repeat(spec.titleLevel)} ${spec.title}\``);
  if (spec.quote) {
    const h = heads.find((x) => x.text === spec.quote.heading);
    const para = h ? lines.slice(h.line + 1).find((l) => l.trim()) : null;
    if (!h) errors.push(`missing heading "${spec.quote.heading}"`);
    else if (norm(para || '') !== spec.quote.text) errors.push(`the first paragraph under "${spec.quote.heading}" must be its opening sentence from scripts/openings.js, word for word (change both together)`);
  }
  if (/written in build step \d/.test(text)) errors.push('placeholder text is still there');
  for (const m of spec.mustHave || []) if (!heads.some((h) => h.text === m)) errors.push(`missing heading "${m}"`);

  // ### headings.
  const h3 = heads.filter((h) => h.level === 3).map((h) => h.text);
  const verifyHeading = spec.verifyHeading;
  if (spec.h3) {
    const expect = [...spec.h3, verifyHeading];
    if (JSON.stringify(h3) !== JSON.stringify(expect)) {
      const missing = expect.filter((t) => !h3.includes(t));
      const extra = h3.filter((t) => !expect.includes(t));
      if (missing.length) errors.push(`missing ### headings: ${missing.map((t) => `"${t}"`).join(', ')}`);
      if (extra.length) errors.push(`unexpected ### headings (${spec.h3Rule}; use #### below them): ${extra.map((t) => `"${t}"`).join(', ')}`);
      if (!missing.length && !extra.length) errors.push('### headings are out of order');
    }
  } else if (h3[h3.length - 1] !== verifyHeading) errors.push(`the last ### heading must be "${verifyHeading}"`);
  const top = spec.titleLevel;
  for (const h of heads) {
    if (h === heads[0]) continue;
    if (h.level <= top) errors.push(`line ${h.line + 1}: only one ${'#'.repeat(top)} heading per file ("${h.text}")`);
    if (h.level > 4) errors.push(`line ${h.line + 1}: headings go no deeper than #### ("${h.text}")`);
  }
  if (top === 1 && heads.filter((h) => h.level === 2).length !== 1) errors.push('one ## heading under the title');

  // Unique headings across both guides.
  for (const h of heads) {
    const where = allHeadings.get(h.text) || [];
    if (where.length > 1) errors.push(`line ${h.line + 1}: heading "${h.text}" also appears in ${where.filter((w) => w !== file).join(', ') || 'this file'} — headings must be unique across both guides`);
  }

  // Sections: bodies, the verify list.
  const verifyLine = heads.find((h) => h.level === 3 && h.text === verifyHeading)?.line ?? lines.length;
  const body = lines.slice(0, verifyLine);
  const verify = lines.slice(verifyLine + 1);

  // Constructs the renderer doesn't support, or the guide doesn't allow.
  body.forEach((l, i) => {
    if (/<\/?[a-zA-Z][^>]*>/.test(l.replace(/`[^`]*`/g, ''))) errors.push(`line ${i + 1}: no HTML`);
    if (/!\[/.test(l)) errors.push(`line ${i + 1}: no images`);
    if (/\[\^/.test(l)) errors.push(`line ${i + 1}: no footnotes`);
    if (/https?:\/\//.test(l)) warnings.push(`line ${i + 1}: web link in the guide (sources belong in the evidence file)`);
    for (const q of l.matchAll(/["“]([^"”]+)["”]/g)) if (words(q[1]) > 12) warnings.push(`line ${i + 1}: a ${words(q[1])}-word quotation — paraphrase, never copy a standard`);
  });

  // Citations against the evidence file.
  const evFile = join(ROOT, EVIDENCE_DIR, spec.evidence);
  const evidenceRaw = existsSync(evFile) ? readFileSync(evFile, 'utf8') : null;
  const evidence = evidenceRaw == null ? null : norm(evidenceRaw);
  // Citations whose only source is an NFPA first-draft report: printed with ⚑ right after them.
  const firstDraft = new Set();
  for (const row of (evidenceRaw || '').split('\n').filter((l) => /^\|/.test(l))) {
    const cells = row.replace(/^\||\|\s*$/g, '').split('|').map((c) => c.trim());
    const ed = cells[cells.length - 1] || '';
    if (cells.length >= 4 && /first[- ]draft|working draft/i.test(ed) && !/second[- ]draft|published/i.test(ed)) firstDraft.add(norm(cells[0]));
  }
  const cited = new Set();
  lines.forEach((l, i) => {
    for (const c of citationsIn(l)) {
      if (c.problem) errors.push(`line ${i + 1}: ${c.problem}`);
      else {
        cited.add(c.token);
        if (i < verifyLine && firstDraft.has(norm(c.token)) && !/^\s*⚑/.test(l.slice(c.end))) errors.push(`line ${i + 1}: "${c.token}" was checked only against a first-draft report — put ⚑ right after it`);
      }
    }
  });
  if (cited.size && evidence == null) errors.push(`${cited.size} section citation(s) but no evidence file ${EVIDENCE_DIR}/${spec.evidence}`);
  else if (evidence != null) {
    const unlisted = [...cited].filter((t) => !evidence.includes(norm(t)));
    for (const t of unlisted) errors.push(`"${t}" is printed but not in ${EVIDENCE_DIR}/${spec.evidence} — list the public source it was checked against, or cite the chapter with ⚑`);
    if (evidence && !/https?:\/\//.test(evidence) && cited.size) errors.push(`${EVIDENCE_DIR}/${spec.evidence} lists no source URLs`);
  }

  // ⚑ and the verify list.
  const flags = body.join('\n').split('⚑').length - 1;
  const items = verify.filter((l) => /^\s*- \[ \] \S/.test(l)).length;
  if (flags && !items) errors.push(`${flags} ⚑ in the text but no \`- [ ]\` items under "### ${verifyHeading}"`);
  if (!flags && items) warnings.push(`${items} To verify item(s) but no ⚑ in the text`);

  // Thin sections.
  const h3heads = heads.filter((h) => h.level === 3 && h.text !== verifyHeading);
  let total = 0;
  h3heads.forEach((h, k) => {
    const end = (h3heads[k + 1] || heads.find((x) => x.level === 3 && x.text === verifyHeading) || { line: lines.length }).line;
    const n = words(lines.slice(h.line + 1, end).join('\n'));
    total += n;
    const min = spec.sectionMin && spec.sectionMin.get(h.text);
    if (min && n < min) warnings.push(`"${h.text}" is ${n} words; aim for at least ${min}`);
  });

  return { file: `${dir.replace(/^content\//, '')}/${file}`, errors, warnings, stats: { sections: h3heads.length, words: total, citations: cited.size, flags, verifyItems: items } };
}

// Field-guide area specs.
function areaSpecs(quotes) {
  const topics = topicsByLetter();
  return readdirSync(join(ROOT, GUIDE_DIR))
    .filter((f) => /^(0[1-9]|1\d)-.*\.md$/.test(f))
    .sort()
    .map((file) => {
      const letter = AREA_FILES[basename(file).slice(0, 2)];
      const title = readFileSync(join(ROOT, GUIDE_DIR, file), 'utf8').split(/\r?\n/)[0].replace(/^##\s+/, '').trim();
      const ts = topics[letter] || [];
      return {
        dir: GUIDE_DIR,
        file,
        evidence: file,
        title,
        titleLevel: 2,
        quote: { heading: title, text: quotes.get(title) || `(no opening sentence in scripts/openings.js for "${title}")` },
        h3: ts.map((t) => t.topic),
        h3Rule: 'topics are exact names from content/topics.json',
        sectionMin: new Map(ts.map((t) => [t.topic, { Core: 300, Support: 180, Light: 100 }[t.weight]])),
        verifyHeading: `To verify: ${title}`,
      };
    });
}

// BCxP guide part specs.
function bcxpSpecs(quotes) {
  const exam = JSON.parse(readFileSync(join(ROOT, 'src/data/exam.json'), 'utf8'));
  const fixed = {
    '00-about.md': { title: 'ENERGIZE BCxP guide', titleLevel: 1, quote: { heading: 'About the exam', text: quotes.get('About the exam') }, mustHave: ['About the exam', 'Exam day checklist'], verifyHeading: 'To verify: About the exam' },
    '01-process.md': { title: 'The commissioning process at a glance', titleLevel: 2, verifyHeading: 'To verify: The commissioning process at a glance' },
    '09-standards.md': { title: 'Commissioning standards and guidelines', titleLevel: 2, verifyHeading: 'To verify: Commissioning standards and guidelines' },
  };
  return readdirSync(join(ROOT, BCXP_DIR))
    .filter((f) => f.endsWith('.md') && f !== '99-sources.md')
    .sort()
    .map((file) => {
      const base = { dir: BCXP_DIR, file, evidence: `bcxp-${file}`, h3: null };
      if (fixed[file]) return { ...base, ...fixed[file] };
      const m = file.match(/^\d\d-domain-(\d)\.md$/);
      const d = m && exam.blueprint.domains.find((x) => x.id === Number(m[1]));
      if (!d) return { ...base, title: '(a BCxP part file must be 00-about, 01-process, NN-domain-N, 09-standards or 99-sources)', titleLevel: 2, verifyHeading: '-' };
      return {
        ...base,
        title: `Domain ${d.id} — ${d.name}`,
        titleLevel: 2,
        h3: d.tasks.map((t) => taskHeading(d.id, t)),
        h3Rule: 'one per blueprint task, "NX. <task text up to , e.g.>"',
        sectionMin: new Map(d.tasks.map((t) => [taskHeading(d.id, t), 150 + 50 * t.questions])),
        verifyHeading: `To verify: Domain ${d.id}`,
      };
    });
}

export async function lintGuide(filters = []) {
  const quotes = await loadQuotes();
  const allHeadings = new Map();
  const add = (name, text) => {
    for (const h of headingsOf(text)) allHeadings.set(h.text, [...(allHeadings.get(h.text) || []), name]);
  };
  for (const dir of [GUIDE_DIR, BCXP_DIR]) for (const f of readdirSync(join(ROOT, dir)).filter((x) => x.endsWith('.md')).sort()) add(f, readFileSync(join(ROOT, dir, f), 'utf8').replace(/\r\n?/g, '\n'));
  const specs = [...areaSpecs(quotes).map((s) => ({ ...s, key: s.file })), ...bcxpSpecs(quotes).map((s) => ({ ...s, key: `bcxp/${s.file}` }))];
  const picked = filters.length ? specs.filter((s) => filters.some((p) => s.key.startsWith(p))) : specs;
  return picked.map((s) => lintPart(s, allHeadings));
}

async function main(argv) {
  const results = await lintGuide(argv.filter((a) => !a.startsWith('--')));
  let bad = 0;
  for (const r of results) {
    const s = r.stats;
    console.log(`${r.errors.length ? '✗' : '✓'} ${r.file} · ${s.sections} sections · ${s.words} words · ${s.citations} section citations · ${s.flags} ⚑ · ${s.verifyItems} to verify`);
    for (const e of r.errors) console.log(`  ERROR ${e}`);
    for (const w of r.warnings) console.log(`  warn  ${w}`);
    if (r.errors.length) bad++;
  }
  return bad ? 1 : 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = await main(process.argv.slice(2));
