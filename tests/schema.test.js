import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validateBank, validateCard, validateExam, sourceHeading, EXAM_ID_RE } from '../src/engine/schema.js';
import { loadReference, validateFile, validateAll } from '../validate.js';
import { ROOT, sampleCards, examBank } from './helpers.js';
import { join } from 'node:path';
import { readdirSync, existsSync } from 'node:fs';

const ref = loadReference(ROOT);
const opts = () => ({ topicIds: new Set(ref.topics.map((t) => t.id)), headings: ref.headings });

test('everything the build reads validates clean: the card bank, the sample deck and the practice exam', () => {
  const all = validateAll(ROOT);
  // The sample questions, the joined question bank once src/data/questions/ has files, the
  // sample lookups, then one lookups result per book file in src/data/lookups/.
  const books = readdirSync(join(ROOT, 'src/data/lookups')).filter((n) => n.endsWith('.json')).length;
  const qDir = join(ROOT, 'src/data/questions');
  const bank = existsSync(qDir) && readdirSync(qDir).some((n) => n.endsWith('.json')) ? ['questions'] : [];
  assert.deepEqual(all.map((r) => r.kind), ['cards', 'cards', 'exam', 'outline', 'questions', ...bank, 'lookups', ...Array(books).fill('lookups')]);
  assert.deepEqual(all.slice(6 + bank.length).map((r) => r.label.split('/').pop()), readdirSync(join(ROOT, 'src/data/lookups')).filter((n) => n.endsWith('.json')).sort());
  for (const r of all) assert.deepEqual(r.errors, [], r.label);
  const sample = validateFile(join(ROOT, 'src/data/sample.json'), ROOT);
  assert.equal(sample.kind, 'cards');
  assert.deepEqual(sample.errors, []);
  assert.deepEqual(sample.warnings, []);
  const exam = validateFile(join(ROOT, 'src/data/exam.json'), ROOT);
  assert.equal(exam.kind, 'exam');
  assert.deepEqual(exam.errors, []);
});

test('sample deck: 6 cards, five types, a chain and a walkthrough', () => {
  const cards = sampleCards();
  assert.equal(cards.length, 6);
  assert.deepEqual([...new Set(cards.map((c) => c.type))].sort(), ['defect', 'matrix', 'number', 'order', 'scenario']);
  const chains = cards.filter((c) => (c.answer.followUps || []).length);
  assert.equal(chains.length, 2);
  assert.equal(chains.filter((c) => c.walkthrough).length, 1);
});

test('every sample source names a real heading', () => {
  for (const c of sampleCards()) assert.ok(ref.headings.has(sourceHeading(c.source)), c.source);
});

const good = () => structuredClone(sampleCards().find((c) => c.type === 'number'));

test('schema catches the mistakes a card-writing session is likely to make', () => {
  const cases = [
    [(c) => { c.codeRef = 'NFPA 13'; }, /codeRef lives in answer.codeRef/],
    [(c) => { c.id = 'X1-number-1'; }, /id must look like/],
    [(c) => { c.topicId = 'X99'; c.id = 'X99-num-01'; }, /not in content\/topics.json/],
    [(c) => { c.type = 'mcq'; }, /type must be one of/],
    [(c) => { delete c.hook; }, /hook is required/],
    [(c) => { c.source = 'Sprinklers › table'; }, /not a heading/],
    [(c) => { c.par = 0; }, /par/],
    [(c) => { delete c.answer.codeRef; }, /must set answer.codeRef/],
    [(c) => { c.answer.fields = []; }, /at least one field/],
    [(c) => { c.confirmInEdition = true; c.answer.codeRef = 'NFPA 72 §14.4.3'; }, /standard name only/],
    [(c) => { c.answer.fields[0].value = null; }, /must be a number/],
    [(c) => { c.ladder = true; }, /unknown key "ladder"/],
    [(c) => { c.interviewerPhrasing = 'So walk me through it.'; }, /unknown key "interviewerPhrasing"/],
  ];
  for (const [mutate, re] of cases) {
    const c = good();
    mutate(c);
    const { errors } = validateCard(c, opts());
    assert.ok(errors.some((e) => re.test(e)), `${re} not in ${JSON.stringify(errors)}`);
  }
});

// A "Talk it through" card (type story): spoken beats with kinds and a model answer.
const talk = () => ({
  id: 'X1-sty-01',
  topicId: 'X1',
  type: 'story',
  prompt: 'Explain the seven BCxP domains to a new team member in under two minutes.',
  answer: {
    beats: [{ label: 'Name the seven domains in order', kind: 'beat' }, { label: 'The two heaviest are 3 and 6', kind: 'number' }, { label: 'Why the order follows a project', kind: 'lesson' }],
    script: 'Seven domains, in project order.',
    explanation: 'The blueprint follows a project from scope to existing buildings.',
    codeRef: null,
  },
  hook: 'Three and six carry the weight.',
  source: 'About the exam',
  par: 90,
});

test('type-specific answer shapes are checked', () => {
  const byType = Object.fromEntries(sampleCards().map((c) => [c.type, c]));
  byType.story = talk();
  assert.deepEqual(validateCard(talk(), opts()).errors, []);
  const bad = (type, mutate, re) => {
    const c = structuredClone(byType[type]);
    mutate(c.answer);
    const { errors } = validateCard(c, {});
    assert.ok(errors.some((e) => re.test(e)), `${type}: ${re} not in ${JSON.stringify(errors)}`);
  };
  bad('order', (a) => { a.steps = ['one', 'two']; }, /at least 3/);
  bad('order', (a) => { a.steps.push(a.steps[0]); }, /duplicates/);
  bad('matrix', (a) => { a.grid.cells[0].pop(); }, /must have 2 cells/);
  bad('matrix', (a) => { a.grid.cells[0][0] = 'maybe'; }, /is not one of/);
  bad('defect', (a) => { a.defectIndex = 99; }, /defectIndex/);
  bad('story', (a) => { delete a.script; }, /script/);
  bad('story', (a) => { a.beats = ['Hook', 'Lesson']; }, /must be an object/);
  bad('story', (a) => { a.timing = { min: 120, max: 90, limit: 150 }; }, /timing/);
  bad('scenario', (a) => { a.beats = ['only one']; }, /at least 2 beats/);
});

test('follow-up chains: kind enum, non-empty beats, par, source; find-out only on confirmInEdition cards', () => {
  const scenario = () => {
    const c = structuredClone(sampleCards().find((x) => x.type === 'scenario' && !x.walkthrough));
    delete c.answer.followUps;
    return c;
  };
  const fu = (over = {}) => ({ id: 'X6-scn-01-f1', kind: 'why-not', prompt: 'Why not spend the time on Domain 4?', beats: ['Domain 4 is 7 questions; Domain 3 is 28'], source: 'About the exam', par: 45, ...over });
  const check = (mutate) => {
    const c = scenario();
    mutate(c);
    return validateCard(c, opts());
  };
  assert.deepEqual(check((c) => { c.answer.followUps = [fu(), fu({ id: 'X6-scn-01-f2', kind: 'own-it', source: 'bcxp-guide.md', beats: [{ label: 'the call you would make', fillIn: true }] })]; }).errors, []);
  const bad = (mutate, re) => {
    const { errors } = check(mutate);
    assert.ok(errors.some((e) => re.test(e)), `${re} not in ${JSON.stringify(errors)}`);
  };
  bad((c) => { c.answer.followUps = [fu({ kind: 'trivia' })]; }, /kind must be one of why-not, what-if, number, own-it, find-out, drill/);
  bad((c) => { c.answer.followUps = [fu({ beats: [] })]; }, /beats needs at least one beat/);
  bad((c) => { c.answer.followUps = [fu({ beats: [''] })]; }, /beats\[0\] is empty/);
  bad((c) => { c.answer.followUps = [fu({ par: 0 })]; }, /par/);
  bad((c) => { c.answer.followUps = [fu({ source: '' })]; }, /source is required/);
  bad((c) => { c.answer.followUps = [fu({ prompt: '' })]; }, /prompt is required/);
  bad((c) => { c.answer.followUps = [fu({ id: 'X6-scn-02-f1' })]; }, /id must be X6-scn-01-f<n>/);
  bad((c) => { c.answer.followUps = [fu(), fu()]; }, /duplicate follow-up id/);
  bad((c) => { c.answer.followUps = [fu({ kind: 'find-out' })]; }, /find-out follow-ups only on confirmInEdition cards/);
  bad((c) => { c.answer.followUps = {}; }, /followUps must be an array/);
  bad((c) => { c.answer.followUps = [fu({ prompt: 'Is it A) 40 psi or B) 50 psi?' })]; }, /multiple choice/);
  // find-out is fine on a hedged card.
  const hedged = check((c) => { c.confirmInEdition = true; c.answer.codeRef = 'NFPA 110'; c.answer.codeRefAliases = ['110']; c.answer.followUps = [fu({ kind: 'find-out' })]; });
  assert.deepEqual(hedged.errors, []);
  // Follow-ups live on scenario and story cards only.
  const num = good();
  num.answer.followUps = [fu({ id: `${num.id}-f1` })];
  assert.ok(validateCard(num, {}).errors.some((e) => /followUps only on scenario and story cards/.test(e)));
});

test('walkthroughs, dontSay and -r2 ids', () => {
  const scenario = structuredClone(sampleCards().find((c) => c.type === 'scenario' && !c.walkthrough));
  delete scenario.answer.followUps;
  const wt = { ...structuredClone(scenario), id: 'X6-scn-04-r2', walkthrough: true, par: 120 };
  assert.deepEqual(validateCard(wt, opts()).errors, []);
  assert.deepEqual(validateCard({ ...wt, par: 90 }, opts()).warnings.filter((w) => /walkthrough/.test(w)).length, 1);
  assert.ok(validateCard({ ...wt, walkthrough: 'yes' }, opts()).errors.some((e) => /walkthrough must be true or false/.test(e)));
  assert.ok(validateCard({ ...talk(), walkthrough: true }, opts()).errors.some((e) => /walkthrough only on scenario cards/.test(e)));
  assert.deepEqual(validateCard({ ...scenario, answer: { ...scenario.answer, dontSay: 'Sign off a test you did not witness.' } }, opts()).errors, []);
  assert.ok(validateCard({ ...scenario, answer: { ...scenario.answer, dontSay: 3 } }, opts()).errors.some((e) => /dontSay/.test(e)));
  assert.ok(validateCard({ ...scenario, id: 'X6-scn-01-r' }, opts()).errors.some((e) => /id must look like/.test(e)));
});

test('bank-level: duplicate ids are errors, coverage gaps are warnings', () => {
  const cards = [good(), good()];
  const r = validateBank(cards, ref);
  assert.ok(r.errors.some((e) => /duplicate id/.test(e)));
  assert.ok(r.warnings.some((w) => /X1 \(Core\): 2 cards, aim for 6–10/.test(w)));
  assert.deepEqual(validateBank({}, ref).errors, ['the card bank must be a JSON array of cards']);
});

// ---------- practice exam ----------

test('exam.json: the blueprint adds up (weights 100%, tasks = domain counts, domains = 120 scored)', () => {
  const { blueprint } = examBank();
  assert.equal(blueprint.scored, 120);
  assert.deepEqual(blueprint.domains.map((d) => [d.id, d.weight, d.questions, d.tasks.length]), [
    [1, 15, 18, 7], [2, 20, 24, 11], [3, 23, 28, 8], [4, 6, 7, 5], [5, 6, 7, 6], [6, 23, 28, 11], [7, 7, 8, 5],
  ]);
  const r = validateExam(examBank(), { headings: ref.bcxpHeadings });
  assert.deepEqual(r.errors, []);
  assert.equal(r.tasks.size, 53);
});

test('exam items: id, domain/task, four distinct options, answer index, rationale, source', () => {
  const base = () => structuredClone(examBank());
  const item = () => structuredClone(examBank().items.find((q) => q.id === 'BX-3F-01'));
  assert.ok(EXAM_ID_RE.test(item().id));
  const bad = (mutate, re) => {
    const e = base();
    const q = item();
    e.items = [q];
    mutate(q, e);
    const { errors } = validateExam(e, { headings: ref.bcxpHeadings });
    assert.ok(errors.some((x) => re.test(x)), `${re} not in ${JSON.stringify(errors)}`);
  };
  bad((q) => { q.id = 'BX-3-01'; }, /id must look like BX-3F-01/);
  bad((q) => { q.domain = 2; }, /id says domain 3 task F, the item says 2 F/);
  bad((q) => { q.id = 'BX-3Z-01'; q.task = 'Z'; }, /not in the blueprint/);
  bad((q) => { q.options = q.options.slice(0, 3); }, /options must be 4/);
  bad((q) => { q.options[1] = q.options[0]; }, /options repeat/);
  bad((q) => { q.answer = 4; }, /answer is the index/);
  bad((q) => { q.rationale = ''; }, /rationale is required/);
  bad((q) => { q.source = 'Domain 9 — Nowhere'; }, /not found/);
  bad((q, e) => { e.items.push(q); }, /duplicate id/);
  // "All of the above" is a warning, not an error.
  const e = base();
  const q = item();
  q.options[3] = 'All of the above';
  e.items = [q];
  const r = validateExam(e, { headings: ref.bcxpHeadings });
  assert.deepEqual(r.errors, []);
  assert.equal(r.warnings.length, 1);
});

test('exam blueprint arithmetic errors are caught', () => {
  const bad = (mutate, re) => {
    const e = structuredClone(examBank());
    mutate(e.blueprint);
    const { errors } = validateExam(e, {});
    assert.ok(errors.some((x) => re.test(x)), `${re} not in ${JSON.stringify(errors)}`);
  };
  bad((b) => { b.domains[0].weight = 16; }, /weights add up to 101%/);
  bad((b) => { b.domains[0].tasks[0].questions = 4; }, /tasks add up to 19 questions, the domain says 18/);
  bad((b) => { b.domains[0].questions = 19; b.domains[0].tasks[0].questions = 4; }, /domains add up to 121 questions, scored says 120/);
  bad((b) => { b.domains[1].tasks[1].id = 'C'; }, /lettered A, B, C/);
  bad((b) => { b.domains[2].id = 9; }, /numbered 1, 2, 3/);
  assert.deepEqual(validateExam([], {}).errors, ['exam.json must be an object with blueprint and items[]']);
});
