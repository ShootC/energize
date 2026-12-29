import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nextRecord, isDue, isSeen, mastery, outlineMastery, addStudyDay, streakOf, answerXp, XP, xpForLevel, levelFor, titleFor, levelInfo, INTERVALS } from '../src/engine/progress.js';
import { sampleQuestions, outlineJson } from './helpers.js';

const D = '2026-12-11';

test('box and due: first right → box 3 (8 days), first wrong → box 0 (1 day); then +1 / back to 0', () => {
  assert.deepEqual(INTERVALS, [1, 2, 4, 8, 16, 32]);
  const r1 = nextRecord(null, true, D);
  assert.deepEqual(r1, { attempts: 1, right: 1, wrong: 0, box: 3, last: D, due: '2026-12-19', ok: true });
  const r2 = nextRecord(r1, true, '2026-12-19');
  assert.equal(r2.box, 4);
  assert.equal(r2.due, '2027-01-04');
  const r3 = nextRecord(r2, true, '2027-01-04');
  assert.equal(r3.box, 5);
  assert.equal(r3.due, '2027-02-05');
  const r4 = nextRecord(r3, true, '2027-02-05');
  assert.equal(r4.box, 5, 'box 5 is the top');
  assert.equal(r4.due, '2027-03-09');
  const miss = nextRecord(r4, false, '2027-03-09');
  assert.deepEqual(miss, { attempts: 5, right: 4, wrong: 1, box: 0, last: '2027-03-09', due: '2027-03-10', ok: false });
  const back = nextRecord(miss, true, '2027-03-10');
  assert.equal(back.box, 1, 'after a miss, a right answer climbs one box (not straight to 3)');
  assert.equal(back.due, '2027-03-12');
  const w = nextRecord(undefined, false, D);
  assert.deepEqual(w, { attempts: 1, right: 0, wrong: 1, box: 0, last: D, due: '2026-12-12', ok: false });
  const w2 = nextRecord(w, true, '2026-12-12');
  assert.equal(w2.box, 1);
});

test('a right answer before the review is due keeps the box and the due date; only a miss moves it', () => {
  // A miss, then right five times the same day: still due tomorrow, not in 32 days.
  let r = nextRecord(null, false, D);
  for (let i = 0; i < 5; i++) r = nextRecord(r, true, D);
  assert.deepEqual(r, { attempts: 6, right: 5, wrong: 1, box: 0, last: D, due: '2026-12-12', ok: true });
  // First right (due Dec 19), right again the next day: still Dec 19.
  const early = nextRecord(nextRecord(null, true, D), true, '2026-12-12');
  assert.deepEqual([early.box, early.last, early.due], [3, '2026-12-12', '2026-12-19']);
  // On the due day it climbs; an early miss still drops it.
  assert.equal(nextRecord(early, true, '2026-12-19').box, 4);
  const miss = nextRecord(early, false, '2026-12-13');
  assert.deepEqual([miss.box, miss.due, miss.ok], [0, '2026-12-14', false]);
});

test('due and seen', () => {
  const r = nextRecord(null, false, D);
  assert.ok(isSeen(r) && !isSeen(null) && !isSeen({ attempts: 0 }));
  assert.ok(!isDue(r, D));
  assert.ok(isDue(r, '2026-12-12'));
  assert.ok(isDue(r, '2027-01-01'), 'overdue stays due');
  assert.ok(!isDue(undefined, D));
});

test('mastery: the share of questions whose latest attempt was right', () => {
  const recs = { a: nextRecord(null, true, D), b: nextRecord(nextRecord(null, true, D), false, D), c: nextRecord(nextRecord(null, false, D), true, D) };
  assert.deepEqual(mastery(['a', 'b', 'c', 'd'], recs), { right: 2, total: 4, share: 0.5 });
  assert.deepEqual(mastery([], recs), { right: 0, total: 0, share: 0 });
});

test('outline mastery: tasks "n of m"; a domain is the sum of its tasks over its question count', () => {
  const questions = sampleQuestions();
  const outline = outlineJson();
  const recs = { '1.1-01': nextRecord(null, true, D), '1.1-02': nextRecord(null, false, D), '1.3-01': nextRecord(null, true, D) };
  const om = outlineMastery(outline, questions, recs);
  assert.equal(om.length, 10);
  const d1 = om.find((d) => d.id === 1);
  const t11 = d1.tasks.find((t) => t.id === '1.1');
  assert.deepEqual([t11.right, t11.total], [1, 3]);
  const t13 = d1.tasks.find((t) => t.id === '1.3');
  assert.deepEqual([t13.right, t13.total], [1, 1]);
  assert.deepEqual([d1.right, d1.total], [2, 4]);
  assert.equal(d1.share, 0.5);
  assert.equal(d1.weight, 15);
  const empty = om.find((d) => d.id === 10);
  assert.deepEqual([empty.right, empty.total, empty.share], [0, 0, 0]);
  assert.equal(om.reduce((s, d) => s + d.tasks.length, 0), 50);
});

test('streak: study days in a row, current and best; alive through today if yesterday counted', () => {
  let days = [];
  for (const d of ['2026-12-01', '2026-12-02', '2026-12-03', '2026-12-05', '2026-12-06']) days = addStudyDay(days, d);
  assert.deepEqual(addStudyDay(days, '2026-12-06'), days, 'no repeats');
  assert.deepEqual(addStudyDay(['2026-12-05'], '2026-12-01'), ['2026-12-01', '2026-12-05'], 'kept sorted');
  assert.deepEqual(streakOf(days, '2026-12-06'), { current: 2, best: 3 });
  assert.deepEqual(streakOf(days, '2026-12-07'), { current: 2, best: 3 }, 'yesterday keeps it alive');
  assert.deepEqual(streakOf(days, '2026-12-08'), { current: 0, best: 3 }, 'a missed day ends it');
  assert.deepEqual(streakOf([], D), { current: 0, best: 0 });
  // Across a month and a year end.
  const span = ['2026-12-30', '2026-12-31', '2027-01-01', '2027-01-02'];
  assert.deepEqual(streakOf(span, '2027-01-02'), { current: 4, best: 4 });
  const feb = ['2028-02-28', '2028-02-29', '2028-03-01'];
  assert.deepEqual(streakOf(feb, '2028-03-01'), { current: 3, best: 3 });
});

test('XP: 10 right, 5 right again, 2 wrong; the rest of the table', () => {
  assert.equal(answerXp(null, true), 10);
  assert.equal(answerXp(nextRecord(null, false, D), true), 5);
  assert.equal(answerXp(nextRecord(null, true, D), true), 5);
  assert.equal(answerXp(null, false), 2);
  assert.equal(answerXp(nextRecord(null, true, D), false), 2);
  assert.deepEqual(XP, { right: 10, rightAgain: 5, wrong: 2, citeCh: 5, citeSec: 10, drillCh: 3, drillSec: 6, examItem: 2, todaySet: 20 });
});

test('levels: level n needs 50·n·(n−1) XP; the titles at 1, 5, 10, 20, 30 and 40', () => {
  assert.deepEqual([1, 2, 3, 5, 10, 20].map(xpForLevel), [0, 100, 300, 1000, 4500, 19000]);
  assert.equal(levelFor(0), 1);
  assert.equal(levelFor(99), 1);
  assert.equal(levelFor(100), 2);
  assert.equal(levelFor(299), 2);
  assert.equal(levelFor(300), 3);
  assert.equal(levelFor(4499), 9);
  assert.equal(levelFor(4500), 10);
  const titles = { 1: 'Trainee', 4: 'Trainee', 5: 'Cx Technician', 9: 'Cx Technician', 10: 'Cx Engineer', 19: 'Cx Engineer', 20: 'Senior Cx Engineer', 30: 'Lead Cx Engineer', 39: 'Lead Cx Engineer', 40: 'Principal Cx Engineer', 60: 'Principal Cx Engineer' };
  for (const [n, t] of Object.entries(titles)) assert.equal(titleFor(Number(n)), t, `level ${n}`);
  const info = levelInfo(150);
  assert.deepEqual(info, { xp: 150, level: 2, title: 'Trainee', floor: 100, next: 300, into: 50, need: 200, share: 0.25 });
  assert.equal(levelInfo(0).share, 0);
});
