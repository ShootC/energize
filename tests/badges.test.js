import { test } from 'node:test';
import assert from 'node:assert/strict';
import { BADGES, metBadges, newBadges, totals, badgeById } from '../src/engine/badges.js';
import { createState, recordAnswer, recordCite, citeSection, recordDrill, recordExam, finishToday, markReviewCleared, awardBadges } from '../src/engine/state.js';
import { nextRecord } from '../src/engine/progress.js';
import { addDays } from '../src/engine/dates.js';
import { sampleQuestions, sampleLookups, outlineJson } from './helpers.js';

const D = '2026-12-11';
const questions = sampleQuestions();
const ctx = { questions, outline: outlineJson(), lookups: sampleLookups(), today: D };
const met = (s, c = ctx) => metBadges(s, c);
const q = (id) => questions.find((x) => x.id === id);

test('badges: ids are unique and every one has a name and a rule', () => {
  assert.equal(BADGES.length, 14);
  assert.equal(new Set(BADGES.map((b) => b.id)).size, BADGES.length);
  for (const b of BADGES) assert.ok(/^[a-z0-9-]+$/.test(b.id) && b.name && b.rule.endsWith('.'), b.id);
  assert.equal(badgeById('first-cite').name, 'Chapter and verse');
  assert.equal(badgeById('nope'), null);
  assert.equal(met(createState({ today: D })).size, 0, 'a fresh state has none');
});

test('first answer, first Today set, Review cleared', () => {
  let s = recordAnswer(createState({ today: D }), { q: q('7.2-01'), ok: false, date: D }).state;
  assert.ok(met(s).has('first-answer'), 'a wrong answer still counts');
  assert.ok(!met(s).has('first-today'));
  s = finishToday(s, D).state;
  assert.ok(met(s).has('first-today'));
  assert.ok(!met(s).has('review-cleared'));
  s = markReviewCleared(s, D);
  assert.ok(met(s).has('review-cleared'));
});

test('Cite-it: the first exact section, and 50 of them; a chapter alone is not a cite', () => {
  let s = createState({ today: D });
  s = recordCite(s, { qid: '5.1-01', ch: true, date: D }).state;
  assert.equal(totals(s).citeCh, 1);
  assert.ok(!met(s).has('first-cite'));
  s = recordCite(s, { qid: '2.4-01', ch: true, date: D, more: true }).state;
  s = citeSection(s, { qid: '2.4-01', sec: true }).state;
  assert.ok(met(s).has('first-cite') && !met(s).has('cites-50'));
  for (let i = 0; i < 48; i++) s.cite[`x-${i}`] = { date: D, ch: true, sec: true };
  assert.equal(totals(s).citeSec, 49);
  assert.ok(!met(s).has('cites-50'));
  s.cite['x-49'] = { date: D, ch: true, sec: true };
  assert.ok(met(s).has('cites-50'));
});

test('streaks of 7 and 30 study days (the best run counts, even if it has ended)', () => {
  const s = createState({ today: D });
  s.days = Array.from({ length: 6 }, (_, i) => addDays('2026-11-01', i));
  assert.ok(!met(s).has('streak-7'));
  s.days.push('2026-11-07');
  assert.ok(met(s).has('streak-7'));
  s.days = Array.from({ length: 30 }, (_, i) => addDays('2026-10-01', i));
  assert.ok(met(s).has('streak-30') && met(s).has('streak-7'));
});

test('100, 500 and 1,000 answered: every attempt counts', () => {
  const s = createState({ today: D });
  let r = null;
  for (let i = 0; i < 99; i++) r = nextRecord(r, i % 2 === 0, D);
  s.q['1.3-01'] = r;
  assert.equal(totals(s).answered, 99);
  assert.ok(!met(s).has('answered-100'));
  s.q['7.2-01'] = nextRecord(null, true, D);
  assert.ok(met(s).has('answered-100') && !met(s).has('answered-500'));
  s.q['1.3-01'] = { ...r, attempts: 499, right: 250, wrong: 249 };
  assert.ok(met(s).has('answered-500') && !met(s).has('answered-1000'));
  s.q['1.3-01'] = { ...r, attempts: 999, right: 500, wrong: 499 };
  assert.ok(met(s).has('answered-1000'));
});

test('task and domain mastered: every question right on its latest attempt', () => {
  let s = createState({ today: D });
  for (const id of ['1.1-01', '1.1-02']) s = recordAnswer(s, { q: q(id), ok: true, date: D }).state;
  assert.ok(!met(s).has('task-mastered'));
  s = recordAnswer(s, { q: q('1.1-03'), ok: true, date: D }).state;
  assert.ok(met(s).has('task-mastered'), 'task 1.1: 3 of 3');
  assert.ok(!met(s).has('domain-mastered'), 'domain 1 still has 1.3-01 unanswered');
  s = recordAnswer(s, { q: q('1.3-01'), ok: false, date: D }).state;
  assert.ok(!met(s).has('domain-mastered'));
  s = recordAnswer(s, { q: q('1.3-01'), ok: true, date: '2026-12-12' }).state;
  assert.ok(met(s).has('domain-mastered'), 'domain 1: 4 of 4');
  s = recordAnswer(s, { q: q('1.1-02'), ok: false, date: '2026-12-12' }).state;
  assert.ok(met(s).has('task-mastered'), 'task 1.3 is still mastered');
  assert.ok(!met(s).has('domain-mastered'));
  // A task with no questions is never mastered.
  assert.ok(!met(createState({ today: D }), { ...ctx, questions: [] }).has('task-mastered'));
});

test('book cleared: every entry right in its hardest mode', () => {
  const lookups = sampleLookups();
  const e13 = lookups.find((e) => e.book === 'nfpa13');
  const flag = lookups.find((e) => e.status === 'flag');
  let s = createState({ today: D });
  s = recordDrill(s, { entry: e13, mode: 'ch', ok: true, date: D }).state;
  assert.ok(!met(s).has('book-cleared'));
  s = recordDrill(s, { entry: e13, mode: 'sec', ok: true, date: D }).state;
  assert.ok(met(s).has('book-cleared'));
  let f = recordDrill(createState({ today: D }), { entry: flag, mode: 'ch', ok: true, date: D }).state;
  assert.ok(met(f).has('book-cleared'), 'a ⚑ book clears at chapter level');
  f = recordDrill(f, { entry: flag, mode: 'ch', ok: false, date: D }).state;
  assert.ok(!met(f).has('book-cleared'));
});

test('BCxP ready: 70% or more on a full-length (120) practice exam only', () => {
  let s = createState({ today: D });
  s = recordExam(s, { date: D, size: 30, correct: 30, total: 30, byDomain: {}, answers: [] }).state;
  assert.ok(!met(s).has('bcxp-70'), 'a quick exam does not count');
  s = recordExam(s, { date: D, size: 120, correct: 83, total: 120, byDomain: {}, answers: [] }).state;
  assert.ok(!met(s).has('bcxp-70'), '69%');
  s = recordExam(s, { track: 'cxa', date: D, size: 120, correct: 120, total: 120, byDomain: {}, answers: [] }).state;
  assert.ok(!met(s).has('bcxp-70'), 'another track does not earn the BCxP badge');
  s = recordExam(s, { date: D, size: 120, correct: 84, total: 120, byDomain: {}, answers: [] }).state;
  assert.ok(met(s).has('bcxp-70'), '70%');
});

test('new badges: met and not yet earned, in list order; awarding keeps the first date', () => {
  let s = recordAnswer(createState({ today: D }), { q: q('1.3-01'), ok: true, date: D }).state;
  s = finishToday(s, D).state;
  assert.deepEqual(newBadges(s, ctx), ['first-answer', 'first-today', 'task-mastered']);
  s = awardBadges(s, ['first-answer', 'first-today', 'task-mastered'], D);
  assert.deepEqual(newBadges(s, ctx), []);
  s = awardBadges(s, ['first-answer'], '2026-12-20');
  assert.equal(s.badges['first-answer'], D);
});
