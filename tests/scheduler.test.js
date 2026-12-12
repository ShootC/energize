import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  dueQueue, buildShift, afterResult, keepGoing, drillPlan, dayOfPlan, pickCard, cardsByTopic,
  shiftProfile, blitzDeck, isDue, technicalRank, AREA_PRIORITY,
} from '../src/engine/scheduler.js';
import { createState, recordResult } from '../src/engine/state.js';
import { fixtureTopics, syntheticBank, topic } from './helpers.js';

const ids = (xs) => xs.map((x) => x.topicId ?? x.id);
const slotsOf = (shift, kind) => shift.slots.filter((s) => s.slot === kind).map((s) => s.topicId);
const EXAM_AREA = 'BCxP exam';

// Every fixture topic is due by Nov 3, so the shifts below are built on Thu Nov 5 with no
// date set for the milestone (the rolling + 7 cap).
const TODAY = '2026-11-05';
const field = { milestone: { label: 'Day 1', focus: 'field', date: null } };
const exam = { milestone: { label: 'BCxP exam', focus: 'exam', date: null } };

// The synthetic bank plus one walkthrough (E2) and one exam scenario with follow-ups (X4).
function shiftBank(topics) {
  return [
    ...syntheticBank(topics),
    { id: 'E2-scn-02', topicId: 'E2', type: 'scenario', walkthrough: true, par: 120, answer: { beats: ['a', 'b'] } },
    { id: 'X4-scn-02', topicId: 'X4', type: 'scenario', par: 60, answer: { beats: ['a', 'b'], followUps: [{ id: 'X4-scn-02-f1', kind: 'why-not', prompt: 'Why?', beats: ['x'], par: 30 }] } },
  ];
}

const withRatings = (changes) =>
  fixtureTopics().map((t) => (changes[t.id] ? { ...t, tests: 1, last_tested: '2026-11-04', next_review: TODAY, ...changes[t.id] } : t));

test('area priority for field slots: Cx → fire alarm → pre-action → emergency power → smoke control → gaseous → energy storage → fire pumps → sprinklers', () => {
  assert.deepEqual(AREA_PRIORITY, [
    'Cx process & integrated testing',
    'Fire alarm & communications',
    'Pre-action & the data hall',
    'Emergency power & electrical interfaces',
    'Smoke control, HVAC & passive protection',
    'Gaseous, mist & aspirating detection',
    'Energy storage & hazards',
    'Fire pumps & water tanks',
    'Sprinklers, underground & standpipes',
  ]);
});

test('shift profiles: field 6 redos + 6 coverage + 1 walkthrough + 2 BCxP; exam 8 BCxP + 6 field + 1 walkthrough', () => {
  assert.deepEqual(shiftProfile('field', 15), { focus: 'field', size: 15, field: 12, redoCap: 6, walkthrough: 1, exam: 2 });
  assert.deepEqual(shiftProfile('exam', 15), { focus: 'exam', size: 15, field: 6, redoCap: 3, walkthrough: 1, exam: 8 });
  // Other sizes scale (Settings → cards per shift).
  assert.deepEqual(shiftProfile('field', 10), { focus: 'field', size: 10, field: 8, redoCap: 4, walkthrough: 1, exam: 1 });
  assert.deepEqual(shiftProfile('exam', 20), { focus: 'exam', size: 20, field: 8, redoCap: 4, walkthrough: 1, exam: 11 });
});

// Hand-built expectations. Field queue order: rating → weight → area priority → file order.
// Not Tested coverage: area priority → weight → file order, every topic eligible: C6 · A2 A3 A4
// A1 A5 · P1 P2 P3 P5 P6 P8 P4 P7 · E1 E2 E3 · K1 … The walkthrough (E2, the only walkthrough
// card) is picked first and goes after the field slots; the two exam slots close the shift.
// Exam queue (normal order: rating → weight → plan day): X3 (Needs Improvement) · X4 d3 ·
// X5 d4 · X6 d4 · X1 · X2 · X7 d5 · X10 · X11 d9 · X9 d5 · X8 d9 (Support).
const FIELD_CASES = [
  {
    name: '6+ redos (P1 P2 Not Ready, six Needs Improvement)',
    topics: () => withRatings({ P1: { rating: 'Not Ready', points: 10 }, P2: { rating: 'Not Ready', points: 10 } }),
    redo: ['P1', 'P2', 'C1', 'C2', 'C4', 'C7'],
    coverage: ['C6', 'A2', 'A3', 'A4', 'A1', 'A5'],
    exam: ['X3', 'X4'],
  },
  {
    name: '3 redos (C4 C7 S2 moved up to Minor Refresh)',
    topics: () => withRatings({ C4: { rating: 'Minor Refresh', points: 75, streak: 1 }, C7: { rating: 'Minor Refresh', points: 75, streak: 1 }, S2: { rating: 'Minor Refresh', points: 75, streak: 1 } }),
    redo: ['C1', 'C2', 'S3'],
    coverage: ['C6', 'A2', 'A3', 'A4', 'A1', 'A5', 'P1', 'P2', 'P3'],
    exam: ['X3', 'X4'],
  },
  {
    name: '0 redos, one stale Locked In topic (K1, tested 4 days ago)',
    topics: () =>
      withRatings({
        ...Object.fromEntries(['C1', 'C2', 'C4', 'C7', 'S2', 'S3', 'X3'].map((id) => [id, { rating: 'Minor Refresh', points: 75, streak: 1 }])),
        K1: { rating: 'Locked In', points: 100, streak: 2, tests: 2, last_tested: '2026-11-01' },
      }),
    redo: [],
    coverage: ['C6', 'A2', 'A3', 'A4', 'A1', 'A5', 'P1', 'P2', 'P3', 'P5', 'P6'],
    spot: ['K1'],
    // X3 is at Minor Refresh here, so it sorts after the Not Tested exam topics.
    exam: ['X4', 'X5'],
  },
];

for (const c of FIELD_CASES) {
  test(`field shift, ${c.name}`, () => {
    const topics = c.topics();
    const shift = buildShift({ topics, cards: shiftBank(topics), history: [], today: TODAY, settings: field });
    assert.equal(shift.mode, 'normal');
    assert.equal(shift.focus, 'field');
    assert.equal(shift.size, 15);
    assert.equal(shift.slots.length, 15);
    assert.deepEqual(slotsOf(shift, 'redo'), c.redo);
    assert.deepEqual(slotsOf(shift, 'coverage'), c.coverage);
    assert.deepEqual(slotsOf(shift, 'spot'), c.spot || []);
    assert.deepEqual(slotsOf(shift, 'walkthrough'), ['E2']);
    assert.deepEqual(slotsOf(shift, 'exam'), c.exam);
    // Order in the shift: redos, coverage (spot check last), walkthrough, then the two exam cards.
    assert.deepEqual(shift.slots.map((s) => s.slot), [...c.redo.map(() => 'redo'), ...c.coverage.map(() => 'coverage'), ...(c.spot || []).map(() => 'spot'), 'walkthrough', 'exam', 'exam']);
    assert.equal(shift.slots.find((s) => s.slot === 'walkthrough').cardId, 'E2-scn-02');
    // Exam slots use the same card order as field slots: a scenario with follow-ups first.
    if (c.exam.includes('X4')) assert.equal(shift.slots.find((s) => s.topicId === 'X4').cardId, 'X4-scn-02');
    // Every slot takes a scenario first (the synthetic bank has no defect / matrix cards),
    // so every card in this shift is said out loud.
    assert.equal(shift.outLoud, 15);
    assert.ok(shift.slots.every((s) => (topics.find((t) => t.id === s.topicId).area === EXAM_AREA) === (s.slot === 'exam')));
  });
}

const EXAM_CASES = [
  { name: '6+ redos', topics: FIELD_CASES[0].topics, redo: ['P1', 'P2', 'C1'], coverage: ['C6', 'A2', 'A3'] },
  { name: '3 redos', topics: FIELD_CASES[1].topics, redo: ['C1', 'C2', 'S3'], coverage: ['C6', 'A2', 'A3'] },
  { name: '0 redos', topics: FIELD_CASES[2].topics, redo: [], coverage: ['C6', 'A2', 'A3', 'A4', 'A1'], spot: ['K1'] },
];

for (const c of EXAM_CASES) {
  test(`exam shift, ${c.name}: 8 BCxP, 6 field maintenance, 1 walkthrough`, () => {
    const topics = c.topics();
    const shift = buildShift({ topics, cards: shiftBank(topics), history: [], today: TODAY, settings: exam });
    assert.equal(shift.focus, 'exam');
    assert.equal(shift.slots.length, 15);
    const examSlots = shift.slots.filter((s) => s.slot === 'exam');
    assert.equal(examSlots.length, 8);
    // Exam queue in the normal order; X3 is at Minor Refresh in the 0-redo case, so it sorts after the Not Tested ones.
    const expected = c.redo.length === 0 ? ['X4', 'X5', 'X6', 'X1', 'X2', 'X7', 'X10', 'X11'] : ['X3', 'X4', 'X5', 'X6', 'X1', 'X2', 'X7', 'X10'];
    assert.deepEqual(ids(examSlots), expected);
    assert.equal(examSlots.find((s) => s.topicId === 'X4').cardId, 'X4-scn-02', 'a scenario with follow-ups first');
    assert.deepEqual(slotsOf(shift, 'redo'), c.redo);
    assert.deepEqual(slotsOf(shift, 'coverage'), c.coverage);
    assert.deepEqual(slotsOf(shift, 'spot'), c.spot || []);
    assert.equal(c.redo.length + c.coverage.length + (c.spot || []).length, 6);
    assert.deepEqual(slotsOf(shift, 'walkthrough'), ['E2']);
    assert.deepEqual(shift.slots.map((s) => s.slot).slice(0, 8), Array(8).fill('exam'));
    assert.equal(shift.slots[14].slot, 'walkthrough');
  });
}

test('no walkthrough card in the bank: the walkthrough slot takes a field scenario on a topic below Locked In', () => {
  const topics = fixtureTopics();
  const shift = buildShift({ topics, cards: syntheticBank(topics), today: TODAY, settings: field });
  const w = shift.slots.find((s) => s.slot === 'walkthrough');
  assert.equal(w.type, 'scenario');
  const t = topics.find((x) => x.id === w.topicId);
  assert.notEqual(t.rating, 'Locked In');
  assert.notEqual(t.area, EXAM_AREA);
  assert.deepEqual(slotsOf(shift, 'exam'), ['X3', 'X4']);
});

test('walkthroughs rotate and prefer topics below Locked In; an exam-topic walkthrough never takes the slot', () => {
  const topics = fixtureTopics().map((t) => (t.id === 'P5' ? { ...t, rating: 'Locked In', points: 100, streak: 2, tests: 2, last_tested: '2026-11-04', next_review: '2026-11-08' } : t));
  const cards = [
    ...syntheticBank(topics),
    { id: 'X9-scn-02', topicId: 'X9', type: 'scenario', walkthrough: true, par: 120 },
    { id: 'P5-scn-02', topicId: 'P5', type: 'scenario', walkthrough: true, par: 120 },
    { id: 'K2-scn-02', topicId: 'K2', type: 'scenario', walkthrough: true, par: 120 },
    { id: 'E2-scn-02', topicId: 'E2', type: 'scenario', walkthrough: true, par: 120 },
  ];
  const pick = (history) => buildShift({ topics, cards, history, today: TODAY, settings: field }).slots.find((s) => s.slot === 'walkthrough').cardId;
  // P5 is Locked In → skipped while others are below it; K2 before E2 in bank order.
  assert.equal(pick([]), 'K2-scn-02');
  // K2's walkthrough was done two days ago → E2's has never been seen, so it rotates in.
  assert.equal(pick([{ topicId: 'K2', cardId: 'K2-scn-02', type: 'scenario', result: 'clean', date: '2026-11-03' }]), 'E2-scn-02');
});

test('card choice in a topic: scenario with follow-ups → defect → order → matrix → number; walkthroughs only in their slot', () => {
  const fu = { followUps: [{ id: 'f', kind: 'why-not', prompt: 'p', beats: ['b'], par: 45 }] };
  const cards = [
    { id: 'X1-num-01', topicId: 'X1', type: 'number' },
    { id: 'X1-num-02', topicId: 'X1', type: 'number' },
    { id: 'X1-mat-01', topicId: 'X1', type: 'matrix' },
    { id: 'X1-ord-01', topicId: 'X1', type: 'order' },
    { id: 'X1-def-01', topicId: 'X1', type: 'defect' },
    { id: 'X1-scn-01', topicId: 'X1', type: 'scenario', answer: {} },
    { id: 'X1-scn-02', topicId: 'X1', type: 'scenario', answer: fu },
    { id: 'X1-scn-03', topicId: 'X1', type: 'scenario', walkthrough: true, answer: fu },
  ];
  assert.deepEqual(['X1-scn-02', 'X1-scn-01', 'X1-def-01', 'X1-ord-01', 'X1-mat-01', 'X1-num-01', 'X1-scn-03'].map((id) => technicalRank(cards.find((c) => c.id === id))), [0, 1, 2, 3, 4, 5, 6]);
  const byTopic = cardsByTopic(cards);
  const pick = (history) => pickCard('X1', { byTopic, history, today: TODAY }, { order: 'technical' }).id;
  assert.equal(pick([]), 'X1-scn-02');
  // Not the same card two shifts running when the topic has others.
  const y = (cardId, type, res, extra = {}) => ({ topicId: 'X1', cardId, type, result: res, framework: true, date: '2026-11-04', ...extra });
  assert.equal(pick([y('X1-scn-02', 'scenario', 'clean')]), 'X1-scn-01');
  assert.equal(pick([y('X1-scn-02', 'scenario', 'clean'), y('X1-scn-01', 'scenario', 'clean')]), 'X1-def-01');
  // The last miss was a number or a code section → a Cold Number card.
  assert.equal(pick([y('X1-scn-02', 'scenario', 'slipped', { note: 'slipped: no code section' })]), 'X1-num-01');
  assert.equal(pick([y('X1-num-01', 'number', 'missed', { note: 'missed: psi, hours' })]), 'X1-num-02');
  assert.equal(pick([y('X1-scn-02', 'scenario', 'missed', { note: 'missed: 2 beats missed' })]), 'X1-scn-01');
  // Only the most recent miss counts.
  const older = { topicId: 'X1', cardId: 'X1-num-01', type: 'number', result: 'missed', framework: true, note: 'missed: psi', date: '2026-11-01' };
  assert.equal(pick([older, y('X1-def-01', 'defect', 'missed', { framework: false, note: 'missed the planted defect' })]), 'X1-scn-02');
});

test('a Not Tested topic is eligible from day one, whatever its plan date', () => {
  const t = [topic({ id: 'N1', plan_date: '2026-12-01', next_review: '2026-12-02' })];
  assert.deepEqual(ids(dueQueue(t, TODAY)), ['N1']);
  assert.equal(isDue(t[0], TODAY), true);
});

test('a review date past the cap comes due on the cap (date − 1)', () => {
  const t = topic({ id: 'M1', rating: 'Minor Refresh', tests: 1, streak: 1, last_tested: '2026-11-03', next_review: '2026-11-14' });
  assert.equal(isDue(t, '2026-11-10', '2026-11-11'), false);
  assert.equal(isDue(t, '2026-11-11', '2026-11-11'), true);
  assert.equal(isDue(t, '2026-11-11'), false);
});

test('sweep day (date − 1), field focus: every field topic not Locked In, up to 20; misses come back', () => {
  const topics = fixtureTopics();
  const cards = syntheticBank(topics);
  const settings = { milestone: { label: 'Day 1', focus: 'field', date: '2026-11-12' } };
  const shift = buildShift({ topics, cards, today: '2026-11-11', settings });
  assert.equal(shift.mode, 'sweep');
  assert.equal(shift.slots.length, 20);
  assert.deepEqual(ids(shift.slots), ['C1', 'C2', 'C4', 'C7', 'S2', 'S3', 'A2', 'A3', 'A4', 'P1', 'P2', 'P3', 'P5', 'P6', 'P8', 'E1', 'E2', 'K1', 'K2', 'K3']);
  assert.ok(shift.slots.every((s) => s.slot === 'sweep'));

  let state = createState(topics);
  const card = cards.find((c) => c.id === shift.slots[0].cardId);
  ({ state } = recordResult(state, { card, grade: { result: 'missed', framework: true, note: 'missed' }, date: '2026-11-11', cards }));
  const next = afterResult(shift, 0, { topics: state.topics, cards, history: state.history, today: '2026-11-11' });
  assert.equal(next.slots.length, 21);
  assert.equal(next.slots[20].topicId, 'C1');
  assert.equal(next.slots[20].slot, 'redo');
  assert.notEqual(next.slots[20].cardId, card.id);
});

test('sweep day, exam focus: every BCxP topic not Locked In, in the normal order', () => {
  const topics = fixtureTopics();
  const settings = { milestone: { label: 'BCxP exam', focus: 'exam', date: '2026-11-12' } };
  const shift = buildShift({ topics, cards: syntheticBank(topics), today: '2026-11-11', settings });
  assert.equal(shift.mode, 'sweep');
  assert.deepEqual(ids(shift.slots), ['X3', 'X4', 'X5', 'X6', 'X1', 'X2', 'X7', 'X10', 'X11', 'X9', 'X8']);
});

test('day-of, field focus: six quick cards from Locked In field topics, then a 90 s walkthrough warm-up', () => {
  const topics = fixtureTopics().map((t, i) => (i < 8 || t.area === EXAM_AREA ? { ...t, rating: 'Locked In', points: 100, streak: 2 } : t));
  const cards = [...syntheticBank(topics), { id: 'X9-scn-02', topicId: 'X9', type: 'scenario', walkthrough: true, par: 120 }, { id: 'E2-scn-02', topicId: 'E2', type: 'scenario', walkthrough: true, par: 120 }];
  const settings = { milestone: { label: 'Day 1', focus: 'field', date: '2026-11-12' } };
  const shift = buildShift({ topics, cards, today: '2026-11-12', settings });
  assert.equal(shift.mode, 'dayof');
  assert.deepEqual(ids(shift.slots), ['C1', 'C2', 'C3', 'C4', 'C5', 'C7', 'E2']);
  assert.ok(shift.slots.slice(0, 6).every((s) => s.slot === 'confidence' && ['number', 'order', 'defect', 'matrix'].includes(s.type)));
  assert.deepEqual(shift.slots[6], { topicId: 'E2', cardId: 'E2-scn-02', type: 'scenario', slot: 'warmup', par: 90, chain: false, done: false });
  assert.deepEqual(dayOfPlan({ topics, cards, today: '2026-11-12', focus: 'field' }).slots.length, 7);
});

test('day-of, exam focus: six quick cards from Locked In BCxP topics, then stop', () => {
  const topics = fixtureTopics().map((t, i) => (i < 8 || t.area === EXAM_AREA ? { ...t, rating: 'Locked In', points: 100, streak: 2 } : t));
  const cards = [...syntheticBank(topics), { id: 'E2-scn-02', topicId: 'E2', type: 'scenario', walkthrough: true, par: 120 }];
  const settings = { milestone: { label: 'BCxP exam', focus: 'exam', date: '2026-11-12' } };
  const shift = buildShift({ topics, cards, today: '2026-11-12', settings });
  assert.deepEqual(shift.slots.map((s) => [s.topicId, s.slot]), [
    ['X1', 'confidence'], ['X2', 'confidence'], ['X3', 'confidence'], ['X4', 'confidence'], ['X5', 'confidence'], ['X6', 'confidence'],
  ]);
});

test('after the date: no shift (the app asks for the next milestone)', () => {
  const topics = fixtureTopics();
  const settings = { milestone: { label: 'Day 1', focus: 'field', date: '2026-11-12' } };
  const shift = buildShift({ topics, cards: syntheticBank(topics), today: '2026-11-13', settings });
  assert.equal(shift.mode, 'after');
  assert.deepEqual(shift.slots, []);
});

test('the estimate counts each follow-up layer', () => {
  const topics = [topic({ id: 'C1' })];
  const plain = [{ id: 'C1-scn-01', topicId: 'C1', type: 'scenario', par: 90, answer: {} }];
  const chain = [{ id: 'C1-scn-01', topicId: 'C1', type: 'scenario', par: 90, answer: { followUps: [{ id: 'a', par: 45 }, { id: 'b', par: 45 }] } }];
  const settings = { ...field, cardsPerShift: 5 };
  // 90 + 15 = 105 s → 2 min; with two layers + 2 × (45 + 15) = 225 s → 4 min.
  assert.equal(buildShift({ topics, cards: plain, today: TODAY, settings }).estimatedMinutes, 2);
  assert.equal(buildShift({ topics, cards: chain, today: TODAY, settings }).estimatedMinutes, 4);
});

test('a clean first card brings a follow-up card on the same topic and the shift grows by one (nothing displaced)', () => {
  const topics = fixtureTopics();
  const cards = shiftBank(topics);
  const shift = buildShift({ topics, cards, today: TODAY, settings: field });
  let state = createState(topics);
  const first = cards.find((c) => c.id === shift.slots[0].cardId);
  assert.equal(first.id, 'C1-scn-01');
  ({ state } = recordResult(state, { card: first, grade: { result: 'clean', framework: true, note: 'clean' }, date: TODAY, cards }));
  const next = afterResult(shift, 0, { topics: state.topics, cards, history: state.history, today: TODAY });

  assert.equal(next.slots.length, 16, 'the follow-up extends the shift');
  assert.equal(next.size, 15, 'the planned size is unchanged');
  assert.equal(next.slots[1].topicId, 'C1');
  assert.equal(next.slots[1].slot, 'followup');
  assert.equal(next.slots[1].cardId, 'C1-num-01'); // a different card, preferring a different type
  assert.deepEqual(ids(next.slots).filter((id, i) => i !== 1), ids(shift.slots), 'every planned card is still there, in order');

  const second = cards.find((c) => c.id === 'C1-num-01');
  ({ state } = recordResult(state, { card: second, grade: { result: 'clean', framework: true, note: 'clean' }, date: TODAY, cards }));
  const after2 = afterResult(next, 1, { topics: state.topics, cards, history: state.history, today: TODAY });
  assert.equal(after2.slots.length, 16);
  const c1 = state.topics.find((t) => t.id === 'C1');
  assert.equal(c1.rating, 'Minor Refresh');
  assert.equal(c1.streak, 1);
  assert.equal(c1.next_review, '2026-11-07');
});

test('a missed first card brings no follow-up card', () => {
  const topics = fixtureTopics();
  const cards = shiftBank(topics);
  const shift = buildShift({ topics, cards, today: TODAY, settings: field });
  let state = createState(topics);
  const first = cards.find((c) => c.id === shift.slots[0].cardId);
  ({ state } = recordResult(state, { card: first, grade: { result: 'missed', framework: false, note: 'missed' }, date: TODAY, cards }));
  const next = afterResult(shift, 0, { topics: state.topics, cards, history: state.history, today: TODAY });
  assert.deepEqual(ids(next.slots), ids(shift.slots));
  assert.equal(state.topics.find((t) => t.id === 'C1').rating, 'Not Ready');
});

test('Light topics need no follow-up card', () => {
  const topics = [topic({ id: 'L1', weight: 'Light' })];
  const cards = syntheticBank(topics);
  const shift = buildShift({ topics, cards, today: TODAY, settings: field });
  let state = createState(topics);
  const card = cards.find((c) => c.id === shift.slots[0].cardId);
  ({ state } = recordResult(state, { card, grade: { result: 'clean', framework: true, note: 'clean' }, date: TODAY, cards }));
  const next = afterResult(shift, 0, { topics: state.topics, cards, history: state.history, today: TODAY });
  assert.equal(next.slots.length, shift.slots.length);
  assert.equal(state.topics[0].streak, 1);
});

test('default card picking (drills, follow-up cards): not the same card two sessions running, prefer the type missed last time', () => {
  const cards = [
    { id: 'X1-num-01', topicId: 'X1', type: 'number' },
    { id: 'X1-num-02', topicId: 'X1', type: 'number' },
    { id: 'X1-ord-01', topicId: 'X1', type: 'order' },
    { id: 'X1-ord-02', topicId: 'X1', type: 'order' },
    { id: 'X1-scn-01', topicId: 'X1', type: 'scenario' },
  ];
  const byTopic = cardsByTopic(cards);
  const yesterday = [
    { topicId: 'X1', cardId: 'X1-num-01', type: 'number', result: 'clean', date: '2026-10-23' },
    { topicId: 'X1', cardId: 'X1-ord-01', type: 'order', result: 'missed', framework: true, date: '2026-10-23' },
  ];
  assert.equal(pickCard('X1', { byTopic, history: yesterday, today: '2026-10-24' }).id, 'X1-ord-02');
  assert.equal(pickCard('X1', { byTopic, history: [], today: '2026-10-24' }).id, 'X1-num-01');
  assert.equal(pickCard('X1', { byTopic, history: [], today: '2026-10-24' }, { slot: 'outloud' }).id, 'X1-scn-01');
  const one = cardsByTopic([cards[0]]);
  assert.equal(pickCard('X1', { byTopic: one, history: yesterday, today: '2026-10-24' }).id, 'X1-num-01');
});

test('Keep going: the next five due topics not yet in today’s shift, the milestone’s focus first', () => {
  const topics = fixtureTopics();
  const cards = shiftBank(topics);
  const shift = buildShift({ topics, cards, today: TODAY, settings: field });
  // The shift took the six Needs Improvement redos, C6 and the five fire alarm topics as
  // coverage, E2 (walkthrough) and X3 X4. Keep going follows the field due queue (rating →
  // weight → area priority): the Core Not Tested topics the shift did not reach.
  assert.deepEqual(ids(shift.slots), ['C1', 'C2', 'C4', 'C7', 'S2', 'S3', 'C6', 'A2', 'A3', 'A4', 'A1', 'A5', 'E2', 'X3', 'X4']);
  const more = keepGoing({ topics, cards, history: [], today: TODAY, settings: field, exclude: ids(shift.slots) });
  assert.deepEqual(ids(more.slots), ['P1', 'P2', 'P3', 'P5', 'P6']);
  assert.ok(more.slots.every((s) => s.type === 'scenario'));
  // Exam focus: the exam queue first.
  const examMore = keepGoing({ topics, cards, history: [], today: TODAY, settings: exam, exclude: ids(shift.slots) });
  assert.deepEqual(ids(examMore.slots), ['X5', 'X6', 'X1', 'X2', 'X7']);
  const none = keepGoing({ topics, cards, history: [], today: TODAY, settings: field, exclude: topics.map((t) => t.id) });
  assert.equal(none.slots.length, 0);
});

test('Drill this: every card of the topic', () => {
  const topics = fixtureTopics();
  const cards = syntheticBank(topics);
  const d = drillPlan({ topicId: 'P2', cards, today: TODAY, topics });
  assert.deepEqual(d.slots.map((s) => s.cardId).sort(), ['P2-num-01', 'P2-num-02', 'P2-ord-01', 'P2-scn-01']);
});

test('Blitz deck: number cards from Locked In and Minor Refresh topics only', () => {
  const topics = fixtureTopics();
  const deck = blitzDeck({ topics, cards: syntheticBank(topics) });
  assert.deepEqual([...new Set(deck.map((c) => c.topicId))].sort(), ['C3', 'C5', 'S4']);
});

test('a topic with no cards is skipped, so a bank still being written builds a short shift', () => {
  const topics = fixtureTopics();
  const cards = syntheticBank(topics.filter((t) => t.area === EXAM_AREA));
  const shift = buildShift({ topics, cards, today: TODAY, settings: field });
  assert.deepEqual(ids(shift.slots), ['X3', 'X4']);
});
