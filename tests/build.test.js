import { test } from 'node:test';
import assert from 'node:assert/strict';
import vm from 'node:vm';
import { mkdtempSync, mkdirSync, writeFileSync, copyFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build, bundle, transformModule, checkOffline, linkedFiles, bookInfo, appData, COMPANION_FILES } from '../build.js';
import { loadQuestionBank, loadLookupTables } from '../tools/bank.js';
import { buildToday } from '../src/engine/select.js';
import { levelInfo } from '../src/engine/progress.js';
import { createState } from '../src/engine/state.js';
import { BOOKS } from '../src/engine/qschema.js';
import { ROOT, readJson, sampleQuestions, sampleLookups, outlineJson } from './helpers.js';

test('build produces one self-contained page with the v3 data inlined', () => {
  const { html, data, modules, files } = build({ root: ROOT, write: false });
  assert.ok(html.startsWith('<!doctype html>'));
  assert.deepEqual(checkOffline(html.replace(/<template[\s\S]*?<\/template>/g, '')), []);
  assert.ok(!/<script[^>]+src=/i.test(html));
  const links = linkedFiles(html);
  assert.ok(links.length >= 3, links.join());
  for (const href of links) assert.ok(href in files, `${href} is not a companion file`);
  assert.ok(html.includes('<template id="doc-guide">') && html.includes('<template id="doc-bcxp">'));
  assert.deepEqual(Object.keys(data).sort(), ['books', 'build', 'docs', 'exam', 'lookups', 'outline', 'questions', 'sample']);
  assert.deepEqual(data.outline, outlineJson());
  assert.deepEqual(data.exam, readJson('src/data/exam.json'));
  assert.deepEqual(Object.keys(data.docs).sort(), ['bcxp', 'guide']);
  // Books: display info only (the RegExps and chapter functions stay in the tooling).
  assert.deepEqual(Object.keys(data.books), Object.keys(BOOKS));
  for (const b of Object.values(data.books)) assert.deepEqual(Object.keys(b).sort(), ['drill', 'name', 'title', 'unit']);
  // The v2 cards, topics, sample deck and checklists are no longer shipped.
  for (const gone of ['topics', 'sample.json', 'checklists', 'cards']) assert.ok(!(gone in data), gone);
  // Embedded JSON survives the script-tag escaping.
  const json = html.match(/<script type="application\/json" id="energize-data">([\s\S]*?)<\/script>/)[1];
  assert.deepEqual(JSON.parse(json).questions, data.questions);
  // The engine and the screens; the v2 modules are gone, and the v2 grader and schema stay out.
  for (const m of ['src/engine/select.js', 'src/engine/qgrade.js', 'src/engine/progress.js', 'src/engine/badges.js', 'src/engine/state.js', 'src/engine/exam.js', 'src/ui/question.js', 'src/ui/drills.js', 'src/ui/exam.js', 'src/ui/screens.js']) assert.ok(modules.includes(m), m);
  for (const m of ['src/engine/grader.js', 'src/engine/schema.js', 'src/engine/qschema.js', 'src/engine/campus.js', 'src/engine/rating.js', 'src/engine/scheduler.js', 'src/engine/milestone.js', 'src/ui/map.js', 'src/ui/cards.js', 'src/ui/audio.js']) assert.ok(!modules.includes(m), m);
});

test('the sample bank stands in until the full bank exists, and says so', () => {
  const { data } = build({ root: ROOT, write: false });
  const qb = loadQuestionBank(ROOT);
  const lb = loadLookupTables(ROOT);
  assert.deepEqual(data.sample, { questions: qb.sample, lookups: lb.sample });
  assert.deepEqual(data.questions, qb.items);
  assert.deepEqual(data.lookups, lb.items);
  if (qb.sample) assert.deepEqual(data.questions, sampleQuestions());
  if (lb.sample) assert.deepEqual(data.lookups, sampleLookups());

  // A root with question and lookup files: they are joined by file name, the sample unused.
  const root = mkdtempSync(join(tmpdir(), 'energize-bank-'));
  try {
    mkdirSync(join(root, 'src/data'), { recursive: true });
    copyFileSync(join(ROOT, 'src/data/sample-questions.json'), join(root, 'src/data/sample-questions.json'));
    copyFileSync(join(ROOT, 'src/data/sample-lookups.json'), join(root, 'src/data/sample-lookups.json'));
    assert.equal(loadQuestionBank(root).sample, true);
    assert.equal(loadLookupTables(root).items.length, 3);
    mkdirSync(join(root, 'src/data/questions'));
    mkdirSync(join(root, 'src/data/lookups'));
    assert.equal(loadQuestionBank(root).sample, true, 'an empty folder still falls back');
    const qs = sampleQuestions();
    writeFileSync(join(root, 'src/data/questions/02.json'), JSON.stringify(qs.slice(4)));
    writeFileSync(join(root, 'src/data/questions/01.json'), JSON.stringify(qs.slice(0, 4)));
    writeFileSync(join(root, 'src/data/lookups/nfpa13.json'), JSON.stringify(sampleLookups().slice(1, 2)));
    const real = loadQuestionBank(root);
    assert.equal(real.sample, false);
    assert.deepEqual(real.items.map((q) => q.id), qs.map((q) => q.id));
    assert.deepEqual(real.files, ['src/data/questions/01.json', 'src/data/questions/02.json']);
    const lk = loadLookupTables(root);
    assert.deepEqual([lk.sample, lk.items.length], [false, 1]);
    writeFileSync(join(root, 'src/data/questions/03.json'), '{"not":"an array"}');
    assert.throws(() => loadQuestionBank(root), /must be a JSON array/);
    writeFileSync(join(root, 'src/data/questions/03.json'), '[ nope');
    assert.throws(() => loadQuestionBank(root), /not valid JSON/);
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});

test('validation stops a bad bank', () => {
  const qs = sampleQuestions();
  const bad = structuredClone(qs);
  bad[0].task = '99.9';
  assert.throws(() => build({ root: ROOT, write: false, log: () => {}, questions: bad }), /Build stopped — invalid data/);
  const dup = [...qs, qs[0]];
  assert.throws(() => build({ root: ROOT, write: false, log: () => {}, questions: dup }), /invalid data/);
  const lk = structuredClone(sampleLookups());
  lk[0].status = 'maybe';
  assert.throws(() => build({ root: ROOT, write: false, log: () => {}, lookups: lk }), /invalid data/);
  const noEvidence = structuredClone(sampleLookups());
  noEvidence[1].evidence = 'NFPA 13-2025 §99.9';
  const r = appData(ROOT, { lookups: noEvidence, guideHeadings: [], bcxpHeadings: [] });
  assert.ok(r.problems.some((p) => /lookup/.test(p)), r.problems.join('\n'));
  // The real data builds clean.
  assert.doesNotThrow(() => build({ root: ROOT, write: false, log: () => {} }));
});

test('the bundled engine behaves exactly like the source modules', () => {
  const { code } = bundle(ROOT, 'src/engine/badges.js', { run: false });
  const mods = vm.runInNewContext(code, {});
  const questions = sampleQuestions();
  const outline = outlineJson();
  const args = { questions, outline, recs: {}, today: '2026-12-11', size: 10 };
  // JSON compare: objects from the vm realm have their own prototypes.
  assert.equal(JSON.stringify(mods['src/engine/select.js'].buildToday(args)), JSON.stringify(buildToday(args)));
  assert.equal(JSON.stringify(mods['src/engine/progress.js'].levelInfo(1234)), JSON.stringify(levelInfo(1234)));
  assert.equal(mods['src/engine/badges.js'].BADGES.length, 14);
  const st = vm.runInNewContext(bundle(ROOT, 'src/engine/state.js', { run: false }).code, {});
  assert.equal(JSON.stringify(st['src/engine/state.js'].createState({ today: '2026-12-11' })), JSON.stringify(createState({ today: '2026-12-11' })));
});

test('bundler transforms the supported import/export forms and rejects the rest', () => {
  const out = transformModule('src/x/a.js', "import { b, c as d } from './b.js';\nexport function f() {}\nexport const K = 1;\nexport class C {}\nconst z = 2;\nexport { z, K as K2 };\n");
  assert.match(out, /const \{ b, c: d \} = __m\["src\/x\/b.js"\];/);
  assert.match(out, /return \{ f, K, C, z, K2: K \};/);
  assert.throws(() => transformModule('a.js', "import x from './x.js';"), /unsupported import/);
  assert.throws(() => transformModule('a.js', 'export default 1;'), /unsupported export/);
});

test('book display info matches the registry', () => {
  const info = bookInfo();
  assert.deepEqual(info.nfpa72, { name: 'NFPA 72', title: BOOKS.nfpa72.title, unit: 'chapter', drill: BOOKS.nfpa72.drill });
  assert.equal(info.nfpa70.unit, 'article');
});

test('the installable-app files: manifest, service worker and icons', () => {
  const { files, version, data } = build({ root: ROOT, write: false });
  assert.deepEqual(Object.keys(files).sort(), [...COMPANION_FILES].sort());
  assert.match(version, /^[0-9a-f]{10}$/);
  assert.equal(data.build.version, version);
  const manifest = JSON.parse(files['manifest.webmanifest']);
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.start_url, './');
  assert.match(manifest.description, /BCxP/);
  for (const icon of manifest.icons) assert.ok(icon.src in files, icon.src);
  assert.ok(files['sw.js'].includes(`'${version}'`) && !files['sw.js'].includes('__VERSION__'));
  for (const name of ['./index.html', './manifest.webmanifest', './icon-192.png']) assert.ok(files['sw.js'].includes(`'${name}'`), `sw.js precaches ${name}`);
  assert.ok(files['icon.svg'].startsWith('<svg xmlns="http://www.w3.org/2000/svg"'));
  // PNGs: signature, then IHDR with the expected square size, 8-bit RGB.
  for (const [name, size] of [['icon-192.png', 192], ['icon-512.png', 512], ['apple-touch-icon.png', 180]]) {
    const png = files[name];
    assert.deepEqual([...png.subarray(0, 8)], [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], `${name} signature`);
    assert.equal(png.subarray(12, 16).toString('ascii'), 'IHDR');
    assert.equal(png.readUInt32BE(16), size, `${name} width`);
    assert.equal(png.readUInt32BE(20), size, `${name} height`);
    assert.equal(png[24], 8, `${name} bit depth`);
    assert.equal(png[25], 2, `${name} colour type`);
    assert.equal(png.subarray(png.length - 8, png.length - 4).toString('ascii'), 'IEND');
  }
});

test('offline check catches network references', () => {
  assert.deepEqual(checkOffline('<script src="https://cdn.x/y.js"></script>'), ['<script src>']);
  assert.deepEqual(checkOffline('<link rel="stylesheet" href="https://fonts.x">'), ["<link href> off the page's folder"]);
  assert.deepEqual(checkOffline('<link rel="stylesheet" href="//fonts.x/a.css">'), ["<link href> off the page's folder"]);
  assert.deepEqual(checkOffline('<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icon.svg">'), []);
  assert.deepEqual(checkOffline('<style>a{background:url(https://x/y.png)}</style>'), ['CSS url() to the network']);
  assert.deepEqual(checkOffline('<script>fetch("/x")</script>'), ['fetch()']);
  assert.deepEqual(checkOffline('<a href="https://example.test">a link is fine</a>'), []);
});
