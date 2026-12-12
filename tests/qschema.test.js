import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateOutline, validateQuestion, validateQuestions, validateLookups, taskTarget, BOOKS, lookupId, sourceHeading } from '../src/engine/qschema.js';
import { loadReference, validateFile } from '../validate.js';
import { evidenceCitations } from '../tools/bank.js';
import { ROOT, readJson } from './helpers.js';
import { join } from 'node:path';

const ref = loadReference(ROOT);
const outline = () => structuredClone(ref.outline);
const sampleQ = () => readJson('src/data/sample-questions.json');
const sampleL = () => readJson('src/data/sample-lookups.json');
const tasks = validateOutline(ref.outline).tasks;

// ---------- the outline ----------

test('the outline validates against the topic list: 10 domains, 50 tasks, weights add to 100, every topic mapped to one task and at most one exam', () => {
  const r = validateOutline(ref.outline, { topics: ref.topics });
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.warnings, []);
  assert.equal(ref.outline.domains.length, 10);
  assert.equal(r.tasks.size, 50);
  assert.equal(ref.outline.domains.reduce((n, d) => n + d.weight, 0), 100);
  const toTasks = ref.outline.domains.flatMap((d) => d.tasks.flatMap((t) => t.topics));
  const toExams = ref.outline.exams.flatMap((x) => x.topics);
  assert.equal(new Set(toTasks).size, toTasks.length, 'no topic feeds two tasks');
  assert.equal(new Set([...toTasks, ...toExams]).size, ref.topics.length, 'every topic feeds something');
  // Every topic feeds a task: the BCxP topics feed domain 1 as well as the BCxP track.
  assert.equal(toTasks.length, ref.topics.length);
});

test('the outline: fire and life safety in depth, the Cx process, other disciplines at working level, BCxP ready and two exams planned', () => {
  const depth = Object.fromEntries(ref.outline.domains.map((d) => [d.id, d.depth]));
  assert.equal(depth[1], 'process');
  for (let d = 2; d <= 9; d++) assert.equal(depth[d], 'deep');
  assert.equal(depth[10], 'working');
  assert.deepEqual(ref.outline.exams.map((x) => [x.id, x.status]), [['bcxp', 'ready'], ['cxa', 'planned'], ['ccp', 'planned']]);
  assert.deepEqual(ref.outline.exams[0].topics, ref.topics.filter((t) => /^X/.test(t.id)).map((t) => t.id));
  // Every task has guide topics behind it: step 5 wrote the new content (C11 design and
  // submittal review, C12 lockout/tagout and NFPA 70E, D1–D4 for domain 10).
  assert.deepEqual([...tasks.values()].filter((t) => !t.topics.length).map((t) => t.id), []);
  assert.deepEqual(tasks.get('1.2').topics, ['X5', 'C11']);
  assert.deepEqual(tasks.get('1.7').topics, ['C8', 'C9', 'C12']);
  assert.deepEqual(['10.1', '10.2', '10.3', '10.4'].map((id) => tasks.get(id).topics), [['D1'], ['D2'], ['D3'], ['D4']]);
  assert.deepEqual(tasks.get('1.8').topics, ['X9', 'X10', 'X11', 'X12']);
});

test('outline mistakes are caught', () => {
  const cases = [
    [(o) => { o.domains[1].weight = 14; }, /add up to 99%/],
    [(o) => { o.domains[2].id = 4; }, /numbered 1, 2, 3/],
    [(o) => { o.domains[1].tasks[1].id = '2.3'; }, /numbered 2\.1, 2\.2/],
    [(o) => { delete o.domains[1].tasks[0].size; }, /core or small/],
    [(o) => { o.domains[0].tasks[0].size = 'core'; }, /size is only for fire and life safety/],
    [(o) => { o.domains[0].tasks[0].codeDriven = 'yes'; }, /codeDriven is true or false/],
    [(o) => { o.domains[1].tasks[0].topics = ['A2']; }, /A2 is already mapped|A1 feeds no task/],
    [(o) => { o.domains[1].tasks[0].topics = []; }, /adds must say/],
    [(o) => { o.domains[1].tasks[0].topics.push('X1'); }, /X1 is already mapped to task 1\.1/],
    [(o) => { o.exams[1].topics = ['X1']; }, /X1 is already mapped to exam bcxp/],
    [(o) => { o.domains[1].tasks[0].topics.push('Z9'); }, /Z9 is not in content\/topics\.json/],
    [(o) => { o.domains[0].depth = 'shallow'; }, /depth is one of/],
    [(o) => { o.exams[0].file = undefined; }, /a ready exam names its file/],
    [(o) => { o.exams[1].status = 'soon'; }, /status is ready or planned/],
  ];
  for (const [mutate, re] of cases) {
    const o = outline();
    mutate(o);
    const r = validateOutline(o, { topics: ref.topics });
    assert.ok(r.errors.some((e) => re.test(e)), `${re}: ${r.errors.join(' | ')}`);
  }
});

test('targets: core fire and life safety tasks 15, small 8, Cx process 12, other disciplines 8; a third look-it-up where code-driven', () => {
  assert.deepEqual(taskTarget(tasks.get('2.4')), { min: 15, lookupShare: 1 / 3, types: 2, chain: true });
  assert.deepEqual(taskTarget(tasks.get('3.4')), { min: 8, lookupShare: 1 / 3, types: 2, chain: true });
  assert.deepEqual(taskTarget(tasks.get('1.1')), { min: 12, lookupShare: 0, types: 2, chain: true });
  assert.deepEqual(taskTarget(tasks.get('1.5')), { min: 12, lookupShare: 1 / 3, types: 2, chain: true });
  assert.deepEqual(taskTarget(tasks.get('10.2')), { min: 8, lookupShare: 0, types: 2, chain: false });
});

// ---------- questions ----------

test('the sample bank is clean: four types, know and look-it-up, a three-step chain, two confirm-in-edition questions', () => {
  const qs = sampleQ();
  const r = validateQuestions(qs, { outline: ref.outline, headings: ref.headings, targets: false });
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.warnings, []);
  assert.deepEqual([...new Set(qs.map((q) => q.type))].sort(), ['mc', 'multi', 'num', 'order']);
  assert.deepEqual([...new Set(qs.map((q) => q.kind))].sort(), ['know', 'lookup']);
  assert.deepEqual(qs.filter((q) => q.chain).map((q) => q.chain.step), [1, 2, 3]);
  assert.equal(qs.filter((q) => q.confirmInEdition).length, 2);
  for (const q of qs) assert.ok(ref.headings.has(sourceHeading(q.source)), q.source);
});

test('every sample question names the v2 card it was converted from, and that card exists', () => {
  const v2 = new Set();
  for (const l of 'CASPFEKGBX') for (const c of readJson(`src/data/cards/${l}.json`)) {
    v2.add(c.id);
    for (const f of c.answer.followUps || []) v2.add(f.id);
  }
  for (const q of sampleQ()) for (const id of [].concat(q.from)) assert.ok(v2.has(id), `${q.id} from ${id}`);
});

const pick = (id) => structuredClone(sampleQ().find((q) => q.id === id));
const errs = (q) => validateQuestion(q, { tasks, headings: ref.headings }).errors;

test('schema catches the mistakes a question writer is likely to make', () => {
  const cases = [
    ['2.4-01', (q) => { q.id = '2.4-1'; }, /id must look like 2\.4-07/],
    ['2.4-01', (q) => { q.id = '2.5-01'; }, /id says task 2\.5/],
    ['2.4-01', (q) => { q.task = '2.9'; q.id = '2.9-01'; }, /task 2\.9 is not in the outline/],
    ['2.4-01', (q) => { q.answer = 30; }, /unknown key "answer"/],
    ['2.4-01', (q) => { q.kind = 'recall'; }, /kind is know or lookup/],
    ['2.4-01', (q) => { q.type = 'blank'; }, /type is one of/],
    ['2.4-01', (q) => { delete q.unit; }, /unit is a string/],
    ['2.4-01', (q) => { q.tol = -1; }, /tol is the allowed difference/],
    ['2.4-01', (q) => { q.opts = ['a', 'b', 'c']; }, /opts is not used by a num question/],
    ['2.4-02', (q) => { q.a = 4; }, /a is the index of the right option/],
    ['2.4-02', (q) => { q.opts = ['20%', '30%']; }, /opts must be 3–8/],
    ['2.4-02', (q) => { q.opts[3] = '20%'; }, /options repeat/],
    ['2.4-02', (q) => { q.opts[3] = 'None of the above'; }, null, /all \/ none of the above/],
    ['7.2-01', (q) => { q.a = [2, 0, 1]; }, /ascending order/],
    ['7.2-01', (q) => { q.a = [0, 0]; }, /no repeats/],
    ['7.2-01', (q) => { q.a = [0, 1, 2, 3, 4]; }, null, /every option is right/],
    ['1.3-01', (q) => { q.steps = q.steps.slice(0, 2); }, /steps must be 3–10/],
    ['1.3-01', (q) => { q.ex = 'Prerequisites first.'; }, null, /ex is short/],
    ['1.3-01', (q) => { delete q.ex; }, /ex is required/],
    ['1.3-01', (q) => { q.source = 'No such heading'; }, /source heading "No such heading" not found/],
    ['1.3-01', (q) => { q.cite = { book: 'nfpa72', ch: '14', sec: '14.4' }; }, /cite is only for look-it-up/],
    ['2.4-01', (q) => { delete q.cite; }, /has cite \{ book, ch, sec \}/],
    ['2.4-01', (q) => { q.ref = null; }, /names its ref/],
    ['2.4-01', (q) => { q.cite.book = 'nfpa999'; }, /not a known book/],
    ['2.4-01', (q) => { q.cite.ch = '10'; }, /is in chapter 14, cite\.ch says 10/],
    ['2.4-01', (q) => { q.cite.sec = null; }, /cite\.sec is required unless/],
    ['2.4-01', (q) => { q.ref = 'NFPA 72-2025 Table 14.4.2'; }, /does not include cite\.sec/],
    ['2.4-01', (q) => { q.ref = 'NFPA 13-2025 Table 14.4.3.2'; }, /does not name NFPA 72/],
    ['5.1-01', (q) => { q.cite.sec = '14.2.6'; }, /chapter only \(cite\.sec null\)/],
    ['5.1-01', (q) => { q.ref = 'NFPA 20-2025 §14.2.6'; }, /names the standard only/],
    ['5.1-01', (q) => { q.confirmInEdition = false; }, /confirmInEdition is true or left out/],
    ['1.1-02', (q) => { q.lead = 'Later that day.'; }, /lead \(the situation\) goes on step 1 only/],
    ['1.1-01', (q) => { q.chain.id = '1.2-c01'; }, /belongs to task 1\.2/],
    ['1.1-01', (q) => { q.chain.id = 'c01'; }, /chain\.id must look like/],
    ['2.4-01', (q) => { q.lead = 'A battery room.'; }, /lead is only for the first step of a chain/],
    ['2.4-01', (q) => { q.from = 'A4-03'; }, /from names the v2 card ids/],
  ];
  for (const [id, mutate, errRe, warnRe] of cases) {
    const q = pick(id);
    mutate(q);
    const r = validateQuestion(q, { tasks, headings: ref.headings });
    if (errRe) assert.ok(r.errors.some((e) => errRe.test(e)), `${id} ${errRe}: ${r.errors.join(' | ') || 'no errors'}`);
    if (warnRe) assert.ok(r.warnings.some((w) => warnRe.test(w)), `${id} ${warnRe}: ${r.warnings.join(' | ') || 'no warnings'}`);
  }
  // The unchanged sample questions raise nothing.
  for (const q of sampleQ()) assert.deepEqual(errs(q), [], q.id);
});

test('Cite-it units: NFPA chapters, NEC articles, IBC and IFC chapters from the section number, FM data sheets and FM Approvals classes left to the writer', () => {
  assert.equal(BOOKS.nfpa72.chOf('Table 14.4.3.2'), '14');
  assert.equal(BOOKS.nfpa72.chOf('A.14.4.3'), '14');
  assert.equal(BOOKS.nfpa13.chOf('8.3.2.3.1.2'), '8');
  assert.equal(BOOKS.nfpa70.chOf('695.6(A)'), '695');
  assert.equal(BOOKS.ibc.chOf('907.2.1'), '9');
  assert.equal(BOOKS.ifc.chOf('1207.5'), '12');
  assert.equal(BOOKS.fmds.chOf('2.3.1'), null);
  assert.equal(BOOKS.fmclass.chOf('4.4.2'), null);
  assert.ok(BOOKS.nfpa70.ref.test('NEC 695.6(A)') && BOOKS.nfpa70.ref.test('NFPA 70-2023 695.6(A)') && !BOOKS.nfpa70.ref.test('NFPA 70E-2024 130.2'));
  const drilled = Object.entries(BOOKS).filter(([, b]) => b.drill).map(([k]) => k);
  assert.equal(drilled.length, 20);
});

test('chains run 1…n with 2–4 steps in one task; step 1 carries the situation', () => {
  const base = sampleQ();
  const without = (step) => base.filter((q) => !(q.chain && q.chain.step === step));
  assert.ok(validateQuestions(without(2), { outline: ref.outline, targets: false }).errors.some((e) => /chain 1\.1-c01: steps must run 1, 2, 3/.test(e)));
  const one = base.filter((q) => !q.chain || q.chain.step === 1);
  assert.ok(validateQuestions(one, { outline: ref.outline, targets: false }).errors.some((e) => /1 step\(s\), a chain has 2–4/.test(e)));
  const noLead = base.map((q) => (q.chain && q.chain.step === 1 ? { ...q, lead: undefined } : q)).map((q) => JSON.parse(JSON.stringify(q)));
  assert.ok(validateQuestions(noLead, { outline: ref.outline, targets: false }).warnings.some((w) => /step 1 has no lead/.test(w)));
  const dup = [...base, { ...pick('2.4-01') }];
  assert.ok(validateQuestions(dup, { outline: ref.outline, targets: false }).errors.some((e) => /2\.4-01: duplicate id/.test(e)));
});

test('the bank is measured against each task\'s target, and a task with no questions yet is left alone', () => {
  const r = validateQuestions(sampleQ(), { outline: ref.outline, headings: ref.headings });
  assert.ok(r.warnings.includes('task 2.4: 2 questions, target 15'));
  assert.ok(r.warnings.includes('task 7.2: 0 of 1 look-it-up, target at least a third'));
  assert.ok(r.warnings.includes('task 4.2: 1 question type(s), target 2'));
  assert.ok(r.warnings.includes('task 2.4: no chain yet'));
  assert.ok(!r.warnings.some((w) => /task 1\.1: no chain/.test(w)));
  assert.ok(!r.warnings.some((w) => /task 3\.1\b/.test(w)));
  assert.equal(r.counts['1.1'].total, 3);
  assert.equal(r.counts['2.4'].lookup, 2);
});

// ---------- lookups ----------

test('the sample lookups are clean, each tied to an evidence row; ids follow book and section', () => {
  const evidence = evidenceCitations(ROOT);
  const r = validateLookups(sampleL(), { outline: ref.outline, evidence });
  assert.deepEqual(r.errors, []);
  assert.deepEqual(r.warnings, []);
  assert.equal(lookupId('nfpa72', 'Table 14.4.3.2'), 'nfpa72-Table-14.4.3.2');
  assert.equal(lookupId('nfpa13', '§8.3.2.3.1.2'), 'nfpa13-8.3.2.3.1.2');
  assert.deepEqual(sampleL().map((e) => e.status), ['draft', 'confirmed', 'flag']);
});

test('lookup mistakes are caught', () => {
  const evidence = evidenceCitations(ROOT);
  const cases = [
    [(e) => { e.id = 'nfpa72-14.4.3.2'; }, /id must be nfpa72-Table-14\.4\.3\.2/],
    [(e) => { e.ch = '10'; }, /is in chapter 14, ch says 10/],
    [(e) => { e.book = 'nfpa3'; e.id = lookupId('nfpa3', e.sec); }, /has no drills/],
    [(e) => { e.evidence = 'NFPA 72-2025 §99.9'; }, /no evidence row cites/],
    [(e) => { e.status = 'maybe'; }, /status is confirmed, draft, flag/],
    [(e) => { e.edition = '25'; }, /edition is a year/],
    [(e) => { e.tasks = ['2.9']; }, /task 2\.9 is not in the outline/],
    [(e) => { e.path = []; }, /path is the chapter/],
    [(e) => { delete e.find; }, /find is required/],
    [(e) => { e.note = 'x'; }, /unknown key "note"/],
  ];
  for (const [mutate, re] of cases) {
    const list = sampleL();
    mutate(list[0]);
    const r = validateLookups(list, { outline: ref.outline, evidence });
    assert.ok(r.errors.some((x) => re.test(x)), `${re}: ${r.errors.join(' | ') || 'no errors'}`);
  }
  const r = validateLookups(sampleL(), { book: 'nfpa72', outline: ref.outline, evidence });
  assert.ok(r.errors.some((x) => /filed under nfpa72, says book nfpa13/.test(x)));
});

test('validate.js recognizes the outline, a question file and a lookup file on their own', () => {
  assert.equal(validateFile(join(ROOT, 'content/outline.json'), ROOT).kind, 'outline');
  const q = validateFile(join(ROOT, 'src/data/sample-questions.json'), ROOT);
  assert.equal(q.kind, 'questions');
  assert.deepEqual(q.errors, []);
  assert.deepEqual(q.warnings, []);
  const l = validateFile(join(ROOT, 'src/data/sample-lookups.json'), ROOT);
  assert.equal(l.kind, 'lookups');
  assert.deepEqual(l.errors, []);
});
