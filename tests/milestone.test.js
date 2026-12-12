// The next milestone's date drives the special days: cap = date − 1 (rolling today + 7 when
// no date), sweep = date − 1, day-of = date, after the date = "set the next milestone".
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_MILESTONE, normalizeMilestone, reviewCap, sweepDate, dayMode, daysToMilestone, interruptOn,
} from '../src/engine/milestone.js';
import { nextReview, applySession } from '../src/engine/rating.js';
import { addDays } from '../src/engine/dates.js';
import { topic, result } from './helpers.js';

const D1 = { label: 'Day 1', focus: 'field', date: '2026-11-12' };

test('default milestone: Day 1, field focus, no date; bad values fall back to the defaults', () => {
  assert.deepEqual(DEFAULT_MILESTONE, { label: 'Day 1', focus: 'field', date: null });
  assert.deepEqual(normalizeMilestone(undefined), DEFAULT_MILESTONE);
  assert.deepEqual(normalizeMilestone({ focus: 'exam' }), { label: 'Day 1', focus: 'exam', date: null });
  assert.deepEqual(normalizeMilestone({ label: '  ', focus: 'technical', date: '2026-02-30' }), DEFAULT_MILESTONE);
  assert.deepEqual(normalizeMilestone({ label: ' BCxP exam ', focus: 'exam', date: '2027-03-20' }), { label: 'BCxP exam', focus: 'exam', date: '2027-03-20' });
});

test('a set date: cap = date − 1, sweep = date − 1, day-of = date, after = the day after', () => {
  assert.equal(reviewCap('2026-11-03', D1), '2026-11-11');
  assert.equal(reviewCap('2026-11-11', D1), '2026-11-11');
  assert.equal(sweepDate(D1), '2026-11-11');
  assert.equal(dayMode('2026-11-03', D1), 'normal');
  assert.equal(dayMode('2026-11-10', D1), 'normal');
  assert.equal(dayMode('2026-11-11', D1), 'sweep');
  assert.equal(dayMode('2026-11-12', D1), 'dayof');
  assert.equal(dayMode('2026-11-13', D1), 'after');
  assert.equal(dayMode('2026-12-25', D1), 'after');
  assert.equal(daysToMilestone('2026-11-05', D1), 7);
  assert.equal(daysToMilestone('2026-11-12', D1), 0);
  assert.equal(daysToMilestone('2026-11-14', D1), 0);
});

test('no date: a rolling today + 7 cap, never a special day', () => {
  const none = { ...D1, date: null };
  assert.equal(reviewCap('2026-11-03', none), '2026-11-10');
  assert.equal(sweepDate(none), null);
  for (let d = '2026-10-20'; d <= '2026-12-31'; d = addDays(d, 1)) assert.equal(dayMode(d, none), 'normal', d);
  assert.equal(daysToMilestone('2026-11-03', none), null);
  // A date that has passed and was never replaced does not cap anything into the past.
  assert.equal(reviewCap('2026-11-20', D1), '2026-11-27');
});

test('nothing schedules past date − 1; the intervals are unchanged before that', () => {
  for (let d = '2026-11-03'; d <= '2026-11-11'; d = addDays(d, 1)) {
    const cap = reviewCap(d, D1);
    for (const r of ['Locked In', 'Minor Refresh', 'Needs Improvement', 'Not Ready']) {
      assert.ok(nextReview(r, d, cap) <= '2026-11-11', `${r} on ${d} → ${nextReview(r, d, cap)}`);
    }
  }
  assert.equal(nextReview('Locked In', '2026-11-03', reviewCap('2026-11-03', D1)), '2026-11-07');
  assert.equal(nextReview('Locked In', '2026-11-08', reviewCap('2026-11-08', D1)), '2026-11-11');
  assert.equal(nextReview('Minor Refresh', '2026-11-10', reviewCap('2026-11-10', D1)), '2026-11-11');
  assert.equal(nextReview('Needs Improvement', '2026-11-11', reviewCap('2026-11-11', D1)), '2026-11-11');
  // Rolling: the + 7 cap never bites (the longest interval is 4 days).
  assert.equal(nextReview('Locked In', '2026-11-03', reviewCap('2026-11-03', { date: null })), '2026-11-07');
  const t = applySession(topic({ streak: 1, rating: 'Minor Refresh', last_tested: '2026-11-07' }), [result('a', 'clean', { date: '2026-11-09' }), result('b', 'clean', { date: '2026-11-09' })], '2026-11-09', { cap: reviewCap('2026-11-09', D1) });
  assert.equal(t.rating, 'Locked In');
  assert.equal(t.next_review, '2026-11-11');
});

test('interrupt mode defaults on in field focus, off in exam focus, unless set', () => {
  assert.equal(interruptOn({ milestone: { focus: 'field' } }), true);
  assert.equal(interruptOn({ milestone: { focus: 'exam' } }), false);
  assert.equal(interruptOn({}), true);
  assert.equal(interruptOn({ interrupt: false, milestone: { focus: 'field' } }), false);
  assert.equal(interruptOn({ interrupt: true, milestone: { focus: 'exam' } }), true);
});
