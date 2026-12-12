import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseNumber, gradeAnswer, shownOrder, normalizeCite, citeMatches, citePlan } from '../src/engine/qgrade.js';
import { bookInfo } from '../build.js';
import { sampleQuestions } from './helpers.js';

const bank = sampleQuestions();
const byId = (id) => bank.find((q) => q.id === id);
const books = bookInfo();

test('numbers: spaces, thousands commas, a trailing unit and a leading + parse; anything else is null', () => {
  const cases = [
    ['30', 30],
    [' 30 ', 30],
    ['+30', 30],
    ['30%', 30],
    ['30 %', 30],
    ['1,500', 1500],
    ['1,500 gpm', 1500],
    ['1 500', 1500],
    ['12,345,678.5', 12345678.5],
    ['1.35×', 1.35],
    ['1.35 x', 1.35],
    ['.5', 0.5],
    ['60 s', 60],
    ['60 seconds', 60],
    ['-4', -4],
    ['−4 °F', -4],
    ['0', 0],
  ];
  for (const [text, n] of cases) assert.equal(parseNumber(text), n, text);
  // Fractions, as the guide writes clearances; a unit with a digit in it, taken off first.
  for (const [text, n] of [['1/8 in.', 0.125], ['3/4', 0.75], ['1 1/2 in.', 1.5], ['-1/2', -0.5]]) assert.equal(parseNumber(text), n, text);
  for (const text of ['1/0', '1/8/2', '1/8 2']) assert.equal(parseNumber(text), null, text);
  assert.equal(parseNumber('12 to 1'), null);
  assert.equal(parseNumber('12 to 1', 'to 1'), 12);
  assert.equal(parseNumber('2,500 ft²', 'ft²'), 2500);
  assert.equal(parseNumber('2500', 'ft²'), 2500);
  assert.equal(gradeAnswer({ type: 'num', a: 0.125, unit: 'in.', tol: 0 }, { text: '1/8 in.' }).ok, true);
  for (const text of ['', '   ', 'abc', 'thirty', '30 to 40', '30-40', '1,50', '1,5000', '30 % 2', null, undefined, '+', '.']) assert.equal(parseNumber(text), null, String(text));
});

test('mc: right only on the index of a', () => {
  const q = byId('2.4-02');
  assert.deepEqual(gradeAnswer(q, { choice: q.a }), { ok: true, choice: q.a, answer: q.a });
  assert.equal(gradeAnswer(q, { choice: (q.a + 1) % q.opts.length }).ok, false);
  assert.deepEqual(gradeAnswer(q, {}), { invalid: 'empty' });
});

test('multi: an exact set; the wrong picks and the missed answers are reported', () => {
  const q = byId('7.2-01');
  assert.deepEqual(q.a, [0, 1, 2]);
  assert.equal(gradeAnswer(q, { chosen: [2, 0, 1] }).ok, true);
  const g = gradeAnswer(q, { chosen: [0, 3] });
  assert.equal(g.ok, false);
  assert.deepEqual(g.wrong, [3]);
  assert.deepEqual(g.missed, [1, 2]);
  const sub = gradeAnswer(q, { chosen: [0, 1] });
  assert.equal(sub.ok, false, 'a subset is not right');
  assert.deepEqual(sub.missed, [2]);
  assert.equal(gradeAnswer(q, { chosen: [0, 1, 2, 4] }).ok, false, 'a superset is not right');
  assert.deepEqual(gradeAnswer(q, { chosen: [] }), { invalid: 'empty' });
});

test('num: right within the tolerance; unreadable text asks again instead of grading', () => {
  const q = byId('2.4-01'); // a = 30, tol 0, unit %
  assert.equal(gradeAnswer(q, { text: '30%' }).ok, true);
  assert.equal(gradeAnswer(q, { text: '30.0' }).ok, true);
  assert.equal(gradeAnswer(q, { text: '31' }).ok, false);
  assert.deepEqual(gradeAnswer(q, { text: 'thirty' }), { invalid: 'nan' });
  assert.deepEqual(gradeAnswer(q, { text: '  ' }), { invalid: 'empty' });
  const tol = { ...byId('6.1-01'), a: 1.35, tol: 0.05 };
  assert.equal(gradeAnswer(tol, { text: '1.30' }).ok, true, 'the edge of the tolerance counts');
  assert.equal(gradeAnswer(tol, { text: '1.4' }).ok, true);
  assert.equal(gradeAnswer(tol, { text: '1.41' }).ok, false);
  const big = { ...byId('6.1-01'), a: 1500, tol: 0, unit: 'gpm' };
  assert.equal(gradeAnswer(big, { text: '1,500 gpm' }).ok, true);
});

test('order: seeded shuffle, never the answer itself; right only in full; steps in place counted', () => {
  const q = byId('1.3-01');
  const a = shownOrder(q, '2026-12-11');
  assert.deepEqual(shownOrder(q, '2026-12-11'), a, 'the same seed, the same order');
  assert.deepEqual([...a].sort((x, y) => x - y), q.steps.map((_, i) => i));
  for (let i = 0; i < 40; i++) assert.ok(shownOrder(q, `s${i}`).some((v, k) => v !== k), `seed s${i} showed the answer`);
  const two = { ...q, steps: ['first', 'second'] };
  for (let i = 0; i < 10; i++) assert.deepEqual(shownOrder(two, `t${i}`), [1, 0]);
  const right = q.steps.map((_, i) => i);
  assert.deepEqual(gradeAnswer(q, { order: right }), { ok: true, order: right, inPlace: q.steps.length, total: q.steps.length });
  const swapped = [1, 0, ...right.slice(2)];
  const g = gradeAnswer(q, { order: swapped });
  assert.equal(g.ok, false);
  assert.equal(g.inPlace, q.steps.length - 2);
  assert.deepEqual(gradeAnswer(q, { order: [0, 1] }), { invalid: 'empty' });
  assert.deepEqual(gradeAnswer(q, { order: right.map(() => 0) }), { invalid: 'empty' });
});

test('Cite-it normalization: §, section, chapter, article and their short forms, case, spaces', () => {
  for (const t of ['14', 'Chapter 14', 'chapter 14', 'Ch. 14', 'ch 14', 'ch14', 'CH.14', ' 14. ']) assert.equal(normalizeCite(t), '14', t);
  for (const t of ['8.3.2.3.1.2', '§8.3.2.3.1.2', '§ 8.3.2.3.1.2', 'Section 8.3.2.3.1.2', 'sec. 8.3.2.3.1.2', 'SEC 8.3.2.3.1.2']) assert.equal(normalizeCite(t), '8.3.2.3.1.2', t);
  for (const t of ['700', 'Article 700', 'art. 700', 'Art 700']) assert.equal(normalizeCite(t), '700', t);
  assert.equal(normalizeCite('Table  14.4.3.2'), 'table 14.4.3.2');
  assert.equal(normalizeCite('700.12 (B)'), '700.12(b)');
  assert.equal(normalizeCite('Data Sheet 5-32'), '5-32');
  assert.equal(normalizeCite('FM DS 2-0'), '2-0');
  for (const t of ['5600', 'Class 5600', 'class 5600', 'FM Class 5600', 'FM Approvals Class 5600', 'FM Approval 5600']) assert.equal(normalizeCite(t), '5600', t);
  assert.equal(normalizeCite(''), '');
});

test('Cite-it matching: "Table" / "Figure" optional only when the section has one', () => {
  assert.ok(citeMatches('14.4.3.2', 'Table 14.4.3.2'));
  assert.ok(citeMatches('Table 14.4.3.2', 'Table 14.4.3.2'));
  assert.ok(citeMatches('table 14.4.3.2', 'Table 14.4.3.2'));
  assert.ok(citeMatches('§ 14.4.3.2', 'Table 14.4.3.2'));
  assert.ok(citeMatches('Figure 4.2', 'Figure 4.2'));
  assert.ok(citeMatches('4.2', 'Figure 4.2'));
  assert.ok(!citeMatches('Table 8.3.2.3.1.2', '8.3.2.3.1.2'), 'a table prefix the section does not have');
  assert.ok(!citeMatches('14.4.3', 'Table 14.4.3.2'));
  assert.ok(!citeMatches('14.4.3.2.1', 'Table 14.4.3.2'));
  assert.ok(!citeMatches('', '14'));
  assert.ok(citeMatches('Chapter 14', '14'));
  assert.ok(!citeMatches('4', '14'));
});

test('Cite-it plan: unit from the registry; null chapter skips it; null section asks the chapter only', () => {
  const p = citePlan(byId('2.4-01'), books);
  assert.deepEqual(p, { book: 'nfpa72', name: 'NFPA 72', unit: 'chapter', ch: '14', sec: 'Table 14.4.3.2', chapterOnly: false });
  const confirm = citePlan(byId('5.1-01'), books);
  assert.equal(confirm.chapterOnly, true);
  assert.equal(confirm.sec, null);
  assert.equal(citePlan(byId('7.2-01'), books), null, 'a know-it question has no Cite-it');
  assert.equal(citePlan({ ...byId('2.4-01'), cite: { book: 'nfpa72', ch: null, sec: null } }, books), null);
  const nec = citePlan({ ...byId('2.4-01'), cite: { book: 'nfpa70', ch: '700', sec: '700.12' } }, books);
  assert.equal(nec.unit, 'article');
});
