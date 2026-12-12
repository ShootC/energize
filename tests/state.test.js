import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  createState, recordResult, recordExam, completeShift, currentDayStreak, save, load, clear, exportState, exportTopics, importJson,
  validateTopics, legacySave, STORAGE_KEY, LEGACY_STORAGE_KEY, EXAM_HISTORY_MAX, setBlitzScore,
} from '../src/engine/state.js';
import { gradeCard } from '../src/engine/grader.js';
import { readiness } from '../src/engine/rating.js';
import { shippedTopics, fixtureTopics, sampleCards, MemoryStorage } from './helpers.js';

const cards = sampleCards();
const byId = Object.fromEntries(cards.map((c) => [c.id, c]));
const ORDER_RIGHT = [0, 1, 2, 3, 4, 5, 6];
const NUM_RIGHT = { fields: ['120', '28'] };

test('createState imports topics.json as the starting state', () => {
  const s = createState(shippedTopics());
  assert.equal(s.topics.length, 96);
  assert.deepEqual(s.topics, shippedTopics());
  assert.deepEqual(s.history, []);
  assert.deepEqual(s.examHistory, []);
  assert.equal(s.xp, 0);
  assert.deepEqual(s.energized, []);
  assert.deepEqual(s.settings, { cardsPerShift: null, sound: true, haptics: true, milestone: { label: 'Day 1', focus: 'field', date: null }, interrupt: null });
});

test('the interview-prep save is never read in and never touched; Settings can still hand it over', () => {
  assert.equal(STORAGE_KEY, 'energize.state.v2');
  assert.equal(LEGACY_STORAGE_KEY, 'energize.state.v1');
  const storage = new MemoryStorage();
  const legacy = JSON.stringify({ version: 1, topics: fixtureTopics(), history: [{ topicId: 'C1', cardId: 'C1-num-01', result: 'clean', date: '2026-10-24' }], xp: 12 });
  storage.setItem(LEGACY_STORAGE_KEY, legacy);
  assert.equal(load(storage), null, 'a fresh start: the old save is not loaded');
  assert.equal(legacySave(storage), legacy);
  const s = createState(shippedTopics());
  save(storage, s);
  clear(storage);
  assert.equal(storage.getItem(LEGACY_STORAGE_KEY), legacy, 'save and reset leave it alone');
  assert.equal(legacySave(new MemoryStorage()), null);
  // Its file can't be imported over the new topic list.
  assert.throws(() => importJson(s, legacy), /different topic list/);
  assert.throws(() => importJson(s, JSON.stringify(fixtureTopics())), /different topic list/);
});

test('a save with an old nextRound setting drops it; a partial milestone is completed with the defaults', () => {
  const storage = new MemoryStorage();
  const s = createState(shippedTopics());
  storage.setItem(STORAGE_KEY, JSON.stringify({ ...s, settings: { ...s.settings, nextRound: { label: 'Round 2' }, milestone: { date: '2027-01-11' } } }));
  const back = load(storage);
  assert.equal('nextRound' in back.settings, false);
  assert.deepEqual(back.settings.milestone, { label: 'Day 1', focus: 'field', date: '2027-01-11' });
});

test('recordResult caps the review date at the milestone’s date − 1, and keeps every follow-up layer', () => {
  let s = createState(shippedTopics());
  s.settings.milestone = { label: 'Day 1', focus: 'field', date: '2026-11-12' };
  const card = byId['X1-num-01'];
  s = recordResult(s, { card, grade: gradeCard(card, NUM_RIGHT), date: '2026-11-10', cards }).state;
  assert.equal(s.topics.find((t) => t.id === 'X1').next_review, '2026-11-11');
  const chain = byId['X6-scn-01'];
  const a = chain.answer;
  const grade = gradeCard(chain, { hits: a.beats.map(() => true), saidNumber: true, saidCode: true, followUps: a.followUps.map((f) => ({ hits: f.beats.map(() => true) })) });
  s = recordResult(s, { card: chain, grade, seconds: 50, date: '2026-11-10', cards }).state;
  const last = s.history[s.history.length - 1];
  assert.equal(last.result, 'clean');
  assert.deepEqual(last.layers.map((l) => l.id), ['main', ...a.followUps.map((f) => f.id)]);
  assert.ok(last.layers.every((l) => l.result === 'clean'));
});

test('recordResult logs the card and updates the topic, readiness and XP', () => {
  let s = createState(shippedTopics());
  const card = byId['X1-ord-01'];
  const grade = gradeCard(card, { order: [1, 0, 2, 3, 4, 5, 6] });
  assert.equal(grade.result, 'slipped');
  const r = recordResult(s, { card, grade, seconds: 20, date: '2026-10-24', cards });
  s = r.state;
  assert.deepEqual(
    { ...s.history[0] },
    { topicId: 'X1', cardId: 'X1-ord-01', type: 'order', result: 'slipped', framework: true, note: grade.note, seconds: 20, date: '2026-10-24', mode: 'shift', rated: true, codeUnprompted: false, xp: 10 },
  );
  assert.equal(s.xp, 10); // slipped 5 + under par 5
  const x1 = s.topics.find((t) => t.id === 'X1');
  assert.equal(x1.rating, 'Minor Refresh');
  assert.equal(x1.points, 75);
  assert.equal(x1.tests, 1);
  assert.equal(x1.next_review, '2026-10-26');
  assert.equal(r.topicBefore.rating, 'Not Tested');
  // X1 is Core (×3): 3 × 75 = 225 earned, 1 of 96 tested.
  const rd = readiness(s.topics);
  assert.equal(rd.earned, 225);
  assert.equal(rd.tested, 1);
  assert.equal(rd.exam.earned, 225);
  assert.equal(rd.field.earned, 0);
});

test('one card in the bank for a topic is enough for a clean session (sample deck)', () => {
  const s0 = createState(shippedTopics());
  const card = byId['X6-scn-01'];
  const a = card.answer;
  const grade = gradeCard(card, { hits: a.beats.map(() => true), saidNumber: true, followUps: a.followUps.map((f) => ({ hits: f.beats.map(() => true) })) });
  const { state } = recordResult(s0, { card, grade, seconds: 50, date: '2026-10-24', cards });
  const x6 = state.topics.find((t) => t.id === 'X6');
  assert.equal(x6.streak, 1);
  assert.equal(x6.rating, 'Minor Refresh');
});

test('results through a day re-apply from the morning snapshot, so later cards can only pull a topic down', () => {
  let s = createState(shippedTopics());
  const card = byId['X1-num-01'];
  s = recordResult(s, { card, grade: gradeCard(card, NUM_RIGHT), date: '2026-10-24', cards }).state;
  assert.equal(s.topics.find((t) => t.id === 'X1').rating, 'Minor Refresh');
  s = recordResult(s, { card, grade: gradeCard(card, { fields: ['1', '2'] }), date: '2026-10-24', cards }).state;
  const x1 = s.topics.find((t) => t.id === 'X1');
  assert.equal(x1.rating, 'Not Ready'); // both numbers wrong: missed without the framework
  assert.equal(x1.tests, 1); // one session today
  assert.equal(s.snapshots.X1.record.tests, 0);
});

test('unrated results (Blitz, day-of) never touch ratings', () => {
  const s0 = createState(shippedTopics());
  const card = byId['X1-num-01'];
  const { state } = recordResult(s0, { card, grade: gradeCard(card, { fields: ['1', '1'] }), date: '2026-11-12', rated: false, mode: 'dayof', cards });
  assert.deepEqual(state.topics, s0.topics);
  assert.equal(state.history.length, 1);
});

test('day streak: consecutive completed shifts; +50 XP once per day; breaks never touch ratings', () => {
  let s = createState(shippedTopics());
  s = completeShift(s, '2026-10-24');
  s = completeShift(s, '2026-10-24');
  assert.equal(s.xp, 50);
  assert.equal(s.dayStreak, 1);
  s = completeShift(s, '2026-10-25');
  assert.equal(s.dayStreak, 2);
  assert.equal(currentDayStreak(s, '2026-10-26'), 2);
  assert.equal(currentDayStreak(s, '2026-10-27'), 0);
  s = completeShift(s, '2026-10-28');
  assert.equal(s.dayStreak, 1);
  assert.deepEqual(s.topics, shippedTopics());
  assert.equal(setBlitzScore(setBlitzScore(s, 12), 7).blitzBest, 12);
});

test('practice exams are kept (newest last, at most 50) and never touch ratings', () => {
  let s = createState(shippedTopics());
  const one = (i) => ({ date: '2026-12-11', size: 30, seconds: 900, correct: i, total: 30, byDomain: { 1: [i % 5, 5] }, answers: [['BX-1A-01', 1]] });
  for (let i = 0; i < EXAM_HISTORY_MAX + 3; i++) s = recordExam(s, one(i));
  assert.equal(s.examHistory.length, EXAM_HISTORY_MAX);
  assert.equal(s.examHistory[0].correct, 3);
  assert.equal(s.examHistory[EXAM_HISTORY_MAX - 1].correct, EXAM_HISTORY_MAX + 2);
  assert.deepEqual(s.topics, shippedTopics());
  assert.equal(s.xp, 0);
});

test('save / load round-trips through storage; garbage loads as null', () => {
  const storage = new MemoryStorage();
  assert.equal(load(storage), null);
  let s = createState(shippedTopics());
  const card = byId['X1-def-01'];
  s = recordResult(s, { card, grade: gradeCard(card, { index: 4 }), date: '2026-10-25', cards }).state;
  s = recordExam(s, { date: '2026-10-25', size: 30, seconds: 600, correct: 20, total: 30, byDomain: {}, answers: [] });
  save(storage, s);
  assert.deepEqual(load(storage), s);
  storage.setItem(STORAGE_KEY, '{not json');
  assert.equal(load(storage), null);
  clear(storage);
  assert.equal(storage.getItem(STORAGE_KEY), null);
});

test('export / import JSON round-trips, practice exams included', () => {
  let s = createState(shippedTopics());
  for (const [id, resp] of [['X1-num-01', NUM_RIGHT], ['X1-ord-01', { order: ORDER_RIGHT }]]) {
    s = recordResult(s, { card: byId[id], grade: gradeCard(byId[id], resp), seconds: 12, date: '2026-10-24', cards }).state;
  }
  s = completeShift(s, '2026-10-24');
  s = recordExam(s, { date: '2026-10-24', size: 30, seconds: 600, correct: 21, total: 30, byDomain: { 3: [5, 7] }, answers: [['BX-3F-01', 1]] });
  const text = exportState(s);
  const back = importJson(createState(shippedTopics()), text);
  assert.equal(back.kind, 'state');
  assert.equal(exportState(back.state), text);
  assert.deepEqual(back.state.topics, s.topics);
  assert.deepEqual(back.state.history, s.history);
  assert.deepEqual(back.state.examHistory, s.examHistory);
  assert.equal(back.state.xp, s.xp);
  assert.equal(s.topics.find((t) => t.id === 'X1').streak, 1, 'two distinct clean cards: a clean session');
});

test('exportTopics is exactly the topics.json shape, and importing it carries ratings over', () => {
  let s = createState(shippedTopics());
  s = recordResult(s, { card: byId['X1-ord-01'], grade: gradeCard(byId['X1-ord-01'], { order: [1, 0, 2, 3, 4, 5, 6] }), date: '2026-10-24', cards }).state;
  const arr = JSON.parse(exportTopics(s));
  assert.equal(arr.length, 96);
  assert.deepEqual(Object.keys(arr[0]), Object.keys(shippedTopics()[0]));
  assert.equal(validateTopics(arr).length, 0);

  const fresh = createState(shippedTopics());
  const { state, kind } = importJson(fresh, JSON.stringify(arr));
  assert.equal(kind, 'topics');
  assert.equal(state.topics.find((t) => t.id === 'X1').rating, 'Minor Refresh');
});

test('import rejects bad input with a readable message', () => {
  const s = createState(shippedTopics());
  assert.throws(() => importJson(s, '{oops'), /Not valid JSON/);
  assert.throws(() => importJson(s, '[{"id":"C1"}]'), /missing area/);
  assert.throws(() => importJson(s, '{"hello":1}'), /Expected a topics.json array/);
  const bad = shippedTopics();
  bad[0].rating = 'Great';
  assert.throws(() => importJson(s, JSON.stringify(bad)), /unknown rating/);
});
