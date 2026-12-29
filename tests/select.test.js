import { test } from 'node:test';
import assert from 'node:assert/strict';
import { units, buildToday, taskSet, reviewSet, dueIds, nextDue, drillBooks, drillRound, bookCleared, drillable, drillKey, TODAY_SIZES } from '../src/engine/select.js';
import { nextRecord } from '../src/engine/progress.js';
import { bookInfo } from '../build.js';
import { sampleQuestions, sampleLookups, outlineJson } from './helpers.js';

const D = '2026-12-11';
const outline = outlineJson();
const bank = sampleQuestions();
const books = bookInfo();

const mk = (id, task, extra = {}) => ({ id, task, kind: 'know', type: 'mc', q: id, opts: ['a', 'b'], a: 0, ...extra });
// A record last answered on `last`, right `rights` times in a row, each on its due day (0 = one miss).
function rec(last, rights) {
  if (!rights) return nextRecord(null, false, last);
  let r = nextRecord(null, true, last);
  for (let i = 1; i < rights; i++) r = nextRecord({ ...r, due: last }, true, last);
  return r;
}
const withDue = (r, due) => ({ ...r, due });
const chainOk = (ids, chain) => {
  const at = ids.indexOf(chain[0]);
  return at >= 0 && chain.every((id, k) => ids[at + k] === id);
};

test('units: a chain is one unit, its steps in order, wherever they sit in the bank', () => {
  const qs = [mk('a', '1.1'), mk('c2', '1.1', { chain: { id: 'c', step: 2 } }), mk('b', '1.2'), mk('c1', '1.1', { chain: { id: 'c', step: 1 } })];
  const u = units(qs);
  assert.deepEqual(u.map((x) => x.ids), [['a'], ['c1', 'c2'], ['b']]);
  assert.equal(units(bank).length, 8);
});

test('Today on a fresh start: the sample bank whole, the chain kept together, seeded by the date', () => {
  assert.deepEqual(TODAY_SIZES, [10, 20, 30]);
  const t = buildToday({ questions: bank, outline, recs: {}, today: D, size: 10 });
  assert.equal(t.ids.length, 10);
  assert.equal(new Set(t.ids).size, 10);
  assert.equal(t.due, 0);
  assert.deepEqual(t.parts, { due: 0, unseen: 8, seen: 0, extraDue: 0 });
  assert.ok(chainOk(t.ids, ['1.1-01', '1.1-02', '1.1-03']), t.ids.join(' '));
  assert.deepEqual(buildToday({ questions: bank, outline, recs: {}, today: D, size: 10 }).ids, t.ids, 'the same day, the same set');
  const orders = new Set(['2026-12-12', '2026-12-13', '2026-12-14', '2026-12-15', '2026-12-16'].map((day) => buildToday({ questions: bank, outline, recs: {}, today: day, size: 10 }).ids.join()));
  assert.ok(orders.size > 1, 'another day draws another order');
  for (const day of ['2026-12-12', '2027-01-01', '2027-06-30']) assert.ok(chainOk(buildToday({ questions: bank, outline, recs: {}, today: day }).ids, ['1.1-01', '1.1-02', '1.1-03']));
});

test('Today: a chain never splits; one that does not fit the room left is passed over', () => {
  const qs = [mk('c1', '1.1', { chain: { id: 'c', step: 1 } }), mk('c2', '1.1', { chain: { id: 'c', step: 2 } }), mk('c3', '1.1', { chain: { id: 'c', step: 3 } }), mk('x', '1.2'), mk('y', '1.3')];
  for (const seed of ['a', 'b', 'c', 'd', 'e', 'f']) {
    const t = buildToday({ questions: qs, outline, recs: {}, today: D, size: 2, seed });
    assert.deepEqual([...t.ids].sort(), ['x', 'y'], seed);
  }
  const big = buildToday({ questions: qs, outline, recs: {}, today: D, size: 4, seed: 'z' });
  assert.equal(big.ids.length, 4);
  assert.ok(chainOk(big.ids, ['c1', 'c2', 'c3']));
});

test('Today: due first (lowest box, then oldest due) up to half the set, then unseen, then seen', () => {
  const qs = [];
  for (let i = 0; i < 8; i++) qs.push(mk(`d${i}`, '2.1'));
  for (let i = 0; i < 8; i++) qs.push(mk(`n${i}`, '3.1'));
  for (let i = 0; i < 4; i++) qs.push(mk(`s${i}`, '4.1'));
  const recs = {};
  // Eight due: boxes 0..3 alternating, due dates staggered.
  for (let i = 0; i < 8; i++) recs[`d${i}`] = withDue(rec('2026-12-01', i % 4), `2026-12-${String(10 - (i % 3)).padStart(2, '0')}`);
  // Four seen and not due.
  for (let i = 0; i < 4; i++) recs[`s${i}`] = rec(D, 1);
  const t = buildToday({ questions: qs, outline, recs, today: D, size: 10 });
  assert.equal(t.ids.length, 10);
  const first = t.ids.slice(0, 5);
  assert.ok(first.every((id) => id.startsWith('d')), `the first half is due: ${first.join(' ')}`);
  assert.equal(t.due, 5);
  // Box ascending, then the oldest due date.
  const key = (id) => [recs[id].box, recs[id].due];
  for (let k = 1; k < first.length; k++) {
    const [b0, d0] = key(first[k - 1]);
    const [b1, d1] = key(first[k]);
    assert.ok(b0 < b1 || (b0 === b1 && d0 <= d1), `${first[k - 1]} before ${first[k]}`);
  }
  assert.ok(t.ids.slice(5).every((id) => id.startsWith('n')), `then unseen: ${t.ids.slice(5).join(' ')}`);

  // Nothing unseen left: seen-not-due fill in, lowest box first, after the due half.
  const seenOnly = qs.filter((q) => !q.id.startsWith('n'));
  const r2 = { ...recs, s0: rec(D, 2), s1: rec(D, 1), s2: rec(D, 3), s3: rec(D, 1) };
  const t2 = buildToday({ questions: seenOnly, outline, recs: r2, today: D, size: 10 });
  assert.deepEqual(t2.parts, { due: 5, unseen: 0, seen: 4, extraDue: 1 });
  assert.deepEqual(t2.ids.slice(5, 9).map((id) => r2[id].box), [3, 3, 4, 5]);
  assert.ok(t2.ids[9].startsWith('d'), 'still short: the due past the half come last');
});

test('Today: a due chain step brings its whole chain', () => {
  const qs = [mk('c1', '1.1', { chain: { id: 'c', step: 1 } }), mk('c2', '1.1', { chain: { id: 'c', step: 2 } }), mk('x', '1.2')];
  const recs = { c1: rec('2026-12-01', 3), c2: withDue(rec('2026-12-01', 0), '2026-12-02'), x: rec(D, 1) };
  const t = buildToday({ questions: qs, outline, recs, today: D, size: 4 });
  assert.deepEqual(t.ids.slice(0, 2), ['c1', 'c2']);
  assert.equal(t.due, 1, 'only the due step counts as due');
});

test('Today: the unseen draw is weighted by domain weight × (1 − task mastery)', () => {
  // Task 1.1 (domain 1, weight 15) and 10.1 (domain 10, weight 4), ten unseen each; a 6-question set.
  const qs = [];
  for (let i = 0; i < 10; i++) qs.push(mk(`a${i}`, '1.1'), mk(`b${i}`, '10.1'));
  let a = 0;
  let b = 0;
  for (let s = 0; s < 60; s++) {
    const t = buildToday({ questions: qs, outline, recs: {}, today: D, size: 6, seed: `w${s}` });
    a += t.ids.filter((id) => id.startsWith('a')).length;
    b += t.ids.filter((id) => id.startsWith('b')).length;
  }
  assert.ok(a > 2 * b, `heavier domain drawn more: ${a} vs ${b}`);
  const mastered = {};
  for (let i = 0; i < 9; i++) mastered[`a${i}`] = rec(D, 1);
  // Task 1.1: 9 of 10 right (weight 15 × 0.1 = 1.5); task 10.1: none seen (weight 4 × 1 = 4).
  let pickA = 0;
  for (let s = 0; s < 80; s++) {
    const t = buildToday({ questions: qs, outline, recs: mastered, today: D, size: 1, seed: `x${s}` });
    if (t.ids[0] === 'a9') pickA++;
  }
  assert.ok(pickA > 5 && pickA < 45, `mastery lowers a task's weight: a9 first ${pickA}/80`);
});

test('Today: over many days each domain gets its weight of the new questions, however many tasks it has', () => {
  // Every task of the outline with 12 single questions: only the weights decide.
  const qs = outline.domains.flatMap((d) => d.tasks.flatMap((t) => Array.from({ length: 12 }, (_, i) => mk(`${t.id}-${i}`, t.id))));
  const drawn = {};
  let total = 0;
  for (let s = 0; s < 1500; s++) {
    for (const id of buildToday({ questions: qs, outline, recs: {}, today: D, size: 10, seed: `d${s}` }).ids) {
      const d = id.split('.')[0];
      drawn[d] = (drawn[d] || 0) + 1;
      total++;
    }
  }
  for (const d of outline.domains) {
    const pct = (100 * (drawn[d.id] || 0)) / total;
    assert.ok(Math.abs(pct - d.weight) < 1.5, `domain ${d.id}: ${pct.toFixed(1)}% drawn, weight ${d.weight}%`);
  }
});

test('task practice: unseen first, then due, then the lowest box; up to 10', () => {
  const qs = [];
  for (let i = 0; i < 6; i++) qs.push(mk(`t${i}`, '2.4'));
  qs.push(mk('other', '2.5'));
  for (let i = 0; i < 8; i++) qs.push(mk(`u${i}`, '2.4'));
  const recs = {
    t0: rec(D, 2), // seen, box 4
    t1: withDue(rec('2026-12-01', 0), '2026-12-05'), // due, box 0
    t2: rec(D, 1), // seen, box 3
    t3: withDue(rec('2026-12-01', 1), '2026-12-03'), // due, box 3
    t4: rec(D, 0), // seen, box 0, not due
  };
  const t = taskSet({ questions: qs, task: '2.4', recs, today: D });
  assert.equal(t.ids.length, 10);
  assert.deepEqual(t.ids.slice(0, 9), ['t5', 'u0', 'u1', 'u2', 'u3', 'u4', 'u5', 'u6', 'u7']);
  assert.equal(t.ids[9], 't1', 'then the due, lowest box first');
  const small = taskSet({ questions: qs.filter((q) => q.id.startsWith('t')), task: '2.4', recs, today: D });
  assert.deepEqual(small.ids, ['t5', 't1', 't3', 't4', 't2', 't0']);
  assert.ok(!t.ids.includes('other'));
  const sample = taskSet({ questions: bank, task: '1.1', recs: {}, today: D });
  assert.deepEqual(sample.ids, ['1.1-01', '1.1-02', '1.1-03']);
  assert.deepEqual(taskSet({ questions: bank, task: '9.9', recs: {}, today: D }).ids, []);
});

test('Review: every due question, lowest box then the oldest due; up to 20; chains whole', () => {
  const qs = [];
  for (let i = 0; i < 25; i++) qs.push(mk(`r${i}`, '3.2'));
  qs.push(mk('c1', '1.1', { chain: { id: 'c', step: 1 } }), mk('c2', '1.1', { chain: { id: 'c', step: 2 } }));
  const recs = {};
  for (let i = 0; i < 25; i++) recs[`r${i}`] = withDue(rec('2026-11-01', i % 3), `2026-12-${String(1 + (i % 9)).padStart(2, '0')}`);
  recs.c2 = withDue(rec('2026-11-01', 0), '2026-11-15');
  const r = reviewSet({ questions: qs, recs, today: D });
  assert.equal(r.ids.length, 20);
  assert.equal(r.due, 26);
  assert.deepEqual(r.ids.slice(0, 2), ['c1', 'c2'], 'box 0, the oldest due, with its whole chain');
  for (let k = 3; k < r.ids.length; k++) {
    const a = recs[r.ids[k - 1]];
    const b = recs[r.ids[k]];
    assert.ok(a.box < b.box || (a.box === b.box && a.due <= b.due), `${r.ids[k - 1]} before ${r.ids[k]}`);
  }
  assert.deepEqual(dueIds(qs, recs, D).length, 26);
  assert.deepEqual(reviewSet({ questions: bank, recs: {}, today: D }), { ids: [], due: 0 });
});

test('next due: the first date after today and how many then', () => {
  const recs = { '1.3-01': rec(D, 1), '7.2-01': rec(D, 0), '2.4-01': rec(D, 0) };
  assert.deepEqual(nextDue(bank, recs, D), { date: '2026-12-12', count: 2 });
  assert.deepEqual(nextDue(bank, recs, '2026-12-12'), { date: '2026-12-19', count: 1 });
  assert.equal(nextDue(bank, {}, D), null);
});

test('drills: books with entries in registry order; ⚑ entries never at section level', () => {
  const lookups = sampleLookups();
  const list = drillBooks(lookups, books);
  assert.deepEqual(list.map((b) => b.id), ['nfpa72', 'nfpa13', 'nfpa2001']);
  const flagBook = list.find((b) => b.id === 'nfpa2001');
  assert.deepEqual({ entries: flagBook.entries, sec: flagBook.sec, flags: flagBook.flags, unit: flagBook.unit }, { entries: 1, sec: 0, flags: 1, unit: 'chapter' });
  assert.equal(list.find((b) => b.id === 'nfpa72').name, 'NFPA 72');
  const flag = lookups.find((e) => e.status === 'flag');
  assert.ok(drillable(flag, 'ch') && !drillable(flag, 'sec'));
  assert.deepEqual(drillRound({ lookups, book: 'nfpa2001', mode: 'sec', recs: {}, today: D }), []);
  assert.deepEqual(drillRound({ lookups, book: 'nfpa2001', mode: 'ch', recs: {}, today: D }), ['nfpa2001-4.3.2.4']);
  assert.equal(drillKey(flag, 'ch'), 'ch:nfpa2001-4.3.2.4');
});

test('drill rounds: due first, then unseen, then the lowest box; 10 a round; per mode', () => {
  const lookups = [];
  for (let i = 0; i < 14; i++) lookups.push({ id: `e${i}`, book: 'nfpa13', ch: '8', sec: `8.${i}`, status: i === 13 ? 'flag' : 'confirmed' });
  const recs = { 'sec:e0': rec(D, 2), 'sec:e1': withDue(rec('2026-12-01', 0), '2026-12-02'), 'sec:e2': withDue(rec('2026-12-01', 1), '2026-12-01'), 'ch:e3': withDue(rec('2026-12-01', 0), '2026-12-02') };
  const sec = drillRound({ lookups, book: 'nfpa13', mode: 'sec', recs, today: D });
  assert.equal(sec.length, 10);
  assert.deepEqual(sec.slice(0, 3), ['e1', 'e2', 'e3'], 'due (box 0 before box 3), then unseen in file order');
  assert.ok(!sec.includes('e13'), 'the ⚑ entry is left out at section level');
  const all = drillRound({ lookups, book: 'nfpa13', mode: 'sec', recs, today: D, size: 20 });
  assert.equal(all.length, 13);
  assert.equal(all.at(-1), 'e0', 'seen and not due come last');
  const ch = drillRound({ lookups, book: 'nfpa13', mode: 'ch', recs, today: D, size: 20 });
  assert.equal(ch[0], 'e3');
  assert.equal(ch.length, 14);
});

test('a book is cleared when every entry is right in its hardest mode', () => {
  const lookups = sampleLookups();
  const ok = (r) => ({ ...rec(D, 1), ...r });
  assert.ok(!bookCleared(lookups, 'nfpa13', {}));
  assert.ok(!bookCleared(lookups, 'nfpa13', { 'ch:nfpa13-8.3.2.3.1.2': ok() }), 'the chapter is not the hardest mode for a confirmed entry');
  assert.ok(bookCleared(lookups, 'nfpa13', { 'sec:nfpa13-8.3.2.3.1.2': ok() }));
  assert.ok(!bookCleared(lookups, 'nfpa13', { 'sec:nfpa13-8.3.2.3.1.2': rec(D, 0) }));
  assert.ok(bookCleared(lookups, 'nfpa2001', { 'ch:nfpa2001-4.3.2.4': ok() }), 'a ⚑ entry clears at chapter level');
  assert.ok(!bookCleared(lookups, 'nfpa99', {}), 'a book with no entries is never cleared');
});
