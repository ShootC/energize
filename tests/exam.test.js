import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  EXAM_SIZES, apportion, domainCounts, buildExam, presentItem, scoreExam, weakestDomains, itemRecord, shuffle, examSeconds, examClock, trackHistory,
} from '../src/engine/exam.js';
import { examBank } from './helpers.js';

const { blueprint } = examBank();

// A synthetic item pool on the real blueprint: `per(task)` items for every task.
function pool(per = (t) => t.questions + 1) {
  const items = [];
  for (const d of blueprint.domains) {
    for (const t of d.tasks) {
      for (let n = 1; n <= per(t); n++) {
        items.push({ id: `BX-${d.id}${t.id}-${String(n).padStart(2, '0')}`, domain: d.id, task: t.id, stem: 's', options: ['a', 'b', 'c', 'd'], answer: n % 4, rationale: 'r', source: 'x' });
      }
    }
  }
  return { blueprint, items };
}

const countBy = (ids, exam, key) => {
  const byId = new Map(exam.items.map((q) => [q.id, q]));
  const out = {};
  for (const id of ids) {
    const k = key(byId.get(id));
    out[k] = (out[k] || 0) + 1;
  }
  return out;
};

test('sizes: a 30-question quick exam and the full 120', () => {
  assert.deepEqual(EXAM_SIZES, { quick: 30, full: 120 });
});

test('the clock: a minute a question, counting down, then saying how far over', () => {
  assert.equal(examSeconds(30), 1800);
  assert.equal(examSeconds(120), 7200);
  assert.deepEqual(examClock(0, 30), { left: 1800, over: false, text: '30:00 left' });
  assert.deepEqual(examClock(15.4, 30), { left: 1785, over: false, text: '29:45 left' });
  assert.deepEqual(examClock(0, 120), { left: 7200, over: false, text: '2:00:00 left' });
  assert.deepEqual(examClock(3601, 120), { left: 3599, over: false, text: '59:59 left' });
  assert.deepEqual(examClock(1800, 30), { left: 0, over: false, text: '0:00 left' });
  assert.deepEqual(examClock(1865, 30), { left: -65, over: true, text: '1:05 over' });
});

test('results belong to a track; one saved before tracks were recorded is a BCxP result', () => {
  const history = [{ date: 'a' }, { date: 'b', track: 'cxa' }, { date: 'c', track: 'bcxp' }];
  assert.deepEqual(trackHistory(history, 'bcxp').map((r) => r.date), ['a', 'c']);
  assert.deepEqual(trackHistory(history, 'cxa').map((r) => r.date), ['b']);
  assert.deepEqual(trackHistory(undefined, 'bcxp'), []);
});

// 30 of 120 is a quarter: 4.5, 6, 7, 1.75, 1.75, 7, 2 → floors 4 6 7 1 1 7 2 (28); the two
// left over go to the largest remainders, Domains 4 and 5 (0.75 each) before Domain 1 (0.5).
test('apportion by largest remainder: 30 → 4 6 7 2 2 7 2; 120 → the blueprint counts', () => {
  assert.deepEqual(apportion(blueprint.domains, 30), [4, 6, 7, 2, 2, 7, 2]);
  assert.deepEqual(apportion(blueprint.domains, 120), [18, 24, 28, 7, 7, 28, 8]);
  assert.deepEqual(domainCounts(blueprint, 30), { 1: 4, 2: 6, 3: 7, 4: 2, 5: 2, 6: 7, 7: 2 });
  for (const size of [1, 10, 30, 60, 119, 120]) assert.equal(apportion(blueprint.domains, size).reduce((s, n) => s + n, 0), size, `size ${size}`);
  // Ties go to the earlier part.
  assert.deepEqual(apportion([{ questions: 1 }, { questions: 1 }, { questions: 1 }], 2), [1, 1, 0]);
  assert.deepEqual(apportion([{ questions: 0 }], 5), [0]);
  assert.deepEqual(apportion([{ questions: 3 }], 0), [0]);
});

test('a full exam on a big enough pool matches the blueprint by domain and by task', () => {
  const exam = pool();
  const e = buildExam(exam, { size: 120, seed: 'full-1' });
  assert.equal(e.ids.length, 120);
  assert.equal(new Set(e.ids).size, 120);
  assert.deepEqual(e.short, {});
  assert.deepEqual(countBy(e.ids, exam, (q) => q.domain), { 1: 18, 2: 24, 3: 28, 4: 7, 5: 7, 6: 28, 7: 8 });
  const byTask = countBy(e.ids, exam, (q) => `${q.domain}${q.task}`);
  for (const d of blueprint.domains) for (const t of d.tasks) assert.equal(byTask[`${d.id}${t.id}`], t.questions, `${d.id}${t.id}`);
});

test('a quick exam: 30 questions in the domain split, the same seed draws the same exam', () => {
  const exam = pool();
  const a = buildExam(exam, { size: 30, seed: 'q-7' });
  assert.equal(a.ids.length, 30);
  assert.deepEqual(countBy(a.ids, exam, (q) => q.domain), { 1: 4, 2: 6, 3: 7, 4: 2, 5: 2, 6: 7, 7: 2 });
  assert.deepEqual(buildExam(exam, { size: 30, seed: 'q-7' }), a);
  assert.notDeepEqual(buildExam(exam, { size: 30, seed: 'q-8' }).ids, a.ids);
  // The order is shuffled, not grouped by domain.
  const domains = a.ids.map((id) => Number(id[3]));
  assert.notDeepEqual(domains, [...domains].sort());
});

test('never-seen items first, then the ones missed, then the rest (longest ago first)', () => {
  // Two items per task: a full exam's worth of tasks can't all be fresh.
  const exam = pool(() => 2);
  const first = buildExam(exam, { size: 30, seed: 's' });
  const record = (ids, okFn) => ({ answers: ids.map((id) => [id, okFn(id) ? 1 : 0]) });
  // After one exam, a second one draws only items the first didn't use, where the pool allows.
  const second = buildExam(exam, { size: 30, seed: 's', history: [record(first.ids, () => true)] });
  const overlap = second.ids.filter((id) => first.ids.includes(id));
  assert.equal(overlap.length, 0);
  // Once everything is seen, a missed item comes back before one answered right.
  const all = exam.items.map((q) => q.id);
  const missed = new Set(['BX-3F-01', 'BX-6C-02']);
  const third = buildExam(exam, { size: 120, seed: 't', history: [record(all, (id) => !missed.has(id))] });
  for (const id of missed) assert.ok(third.ids.includes(id), id);
  const rec = itemRecord([record(['BX-1A-01'], () => false), record(['BX-1A-01'], () => true)]);
  assert.deepEqual(rec['BX-1A-01'], { last: 1, ok: true });
});

test('a pool too small for its share: the shortfall moves to other tasks, then is reported per domain', () => {
  // Domain 4 has items for task A only (one item); everything else is plentiful.
  const exam = pool((t) => (blueprint.domains[3].tasks.includes(t) ? (t.id === 'A' ? 1 : 0) : t.questions + 1));
  const e = buildExam(exam, { size: 120, seed: 'short' });
  assert.deepEqual(e.short, { 4: 6 });
  assert.equal(e.ids.length, 114);
  // A task with too few items hands its share to the others in the same domain.
  const lean = pool((t) => (t.id === 'A' && blueprint.domains[0].tasks.includes(t) ? 0 : t.questions + 1));
  const l = buildExam(lean, { size: 120, seed: 'lean' });
  assert.deepEqual(l.short, {});
  assert.equal(countBy(l.ids, lean, (q) => q.domain)[1], 18);
});

test('the shipped bank: twice the blueprint for every task, so a full exam draws 120 with nothing short', () => {
  const bank = examBank();
  for (const d of bank.blueprint.domains)
    for (const t of d.tasks) assert.equal(bank.items.filter((q) => q.domain === d.id && q.task === t.id).length, 2 * t.questions, `task ${d.id}${t.id}`);
  const full = buildExam(bank, { size: 120, seed: 'shipped' });
  assert.deepEqual(full.short, {});
  assert.deepEqual(countBy(full.ids, bank, (q) => q.domain), { 1: 18, 2: 24, 3: 28, 4: 7, 5: 7, 6: 28, 7: 8 });
});

test('presentItem shuffles the options and moves the answer with them', () => {
  const item = { id: 'BX-3F-01', options: ['right', 'w1', 'w2', 'w3'], answer: 0 };
  const shown = presentItem(item, 'p');
  assert.deepEqual([...shown.options].sort(), [...item.options].sort());
  assert.equal(shown.options[shown.answer], 'right');
  assert.deepEqual(shown.order.map((i) => item.options[i]), shown.options);
  assert.deepEqual(presentItem(item, 'p'), shown);
  // Across seeds the right answer lands in more than one position.
  const spots = new Set(Array.from({ length: 20 }, (_, i) => presentItem(item, `seed-${i}`).answer));
  assert.ok(spots.size > 1);
  assert.deepEqual(shuffle([1, 2, 3], 'z'), shuffle([1, 2, 3], 'z'));
});

test('scoring: overall, by domain and by task; a skipped question counts as wrong', () => {
  const exam = pool(() => 1);
  const ids = ['BX-1A-01', 'BX-1B-01', 'BX-3F-01', 'BX-6C-01'];
  const byId = Object.fromEntries(exam.items.map((q) => [q.id, q]));
  const picks = { 'BX-1A-01': byId['BX-1A-01'].answer, 'BX-1B-01': (byId['BX-1B-01'].answer + 1) % 4, 'BX-3F-01': byId['BX-3F-01'].answer, 'BX-6C-01': null };
  const s = scoreExam(exam, ids, picks);
  assert.equal(s.correct, 2);
  assert.equal(s.total, 4);
  assert.deepEqual(s.byDomain, { 1: [1, 2], 3: [1, 1], 6: [0, 1] });
  assert.deepEqual(s.byTask, { '1A': [1, 1], '1B': [0, 1], '3F': [1, 1], '6C': [0, 1] });
  assert.deepEqual(s.answers, [['BX-1A-01', 1], ['BX-1B-01', 0], ['BX-3F-01', 1], ['BX-6C-01', 0]]);
  assert.deepEqual(s.missed, ['BX-1B-01', 'BX-6C-01']);
  // Unknown ids (an item since removed) are skipped.
  assert.equal(scoreExam(exam, ['BX-9Z-99'], {}).total, 0);
});

test('weakest domains: lowest share first, heavier domain on a tie; domains not asked are left out', () => {
  const w = weakestDomains(examBank(), { 1: [1, 2], 3: [1, 2], 6: [0, 1], 7: [3, 3] });
  assert.deepEqual(w.map((d) => d.id), [6, 3, 1, 7]);
  assert.deepEqual(w[0], { id: 6, name: blueprint.domains[5].name, weight: 23, correct: 0, total: 1, share: 0 });
});
