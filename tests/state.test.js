import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  createState, recordAnswer, recordCite, citeSection, closeCite, recordDrill, recordExam, finishToday, markReviewCleared, awardBadges,
  save, load, clear, migrate, earlierRecords, exportState, importJson, normalizeSettings,
  STORAGE_KEY, V2_STORAGE_KEY, V1_STORAGE_KEY, SET_ASIDE_PREFIX, EXAM_HISTORY_MAX, DEFAULT_SETTINGS,
} from '../src/engine/state.js';
import { MemoryStorage, sampleQuestions, sampleLookups } from './helpers.js';

const D = '2026-12-11';
const questions = sampleQuestions();
const q = (id) => questions.find((x) => x.id === id);
// Saves from the earlier versions, as they sit in a browser: never read in, never changed.
const V2_SAVE = JSON.stringify({ version: 2, topics: [{ id: 'C1', rating: 'Minor Refresh' }], history: [], xp: 420, settings: { milestone: { label: 'Day 1' } } });
const V1_SAVE = JSON.stringify({ version: 1, topics: [{ id: 'C1', rating: 'Locked In' }], history: [{ topicId: 'C1', result: 'clean' }], xp: 161 });

test('createState: an empty ENERGIZE 3 save with the default settings', () => {
  const s = createState({ today: D });
  assert.equal(s.app, 'energize');
  assert.equal(s.version, 3);
  assert.deepEqual([s.q, s.cite, s.drills, s.badges, s.days, s.examHistory], [{}, {}, {}, {}, [], []]);
  assert.equal(s.xp, 0);
  assert.equal(s.current, null);
  assert.deepEqual(s.settings, { todaySize: 10, sound: true, haptics: true });
  assert.equal(s.createdOn, D);
  assert.equal(STORAGE_KEY, 'energize.state.v3');
});

test('recordAnswer: the record moves, XP is paid, the day counts; the old state is untouched', () => {
  const s0 = createState({ today: D });
  const { state: s1, xp } = recordAnswer(s0, { q: q('7.2-01'), ok: true, date: D });
  assert.equal(xp, 10);
  assert.equal(s1.xp, 10);
  assert.deepEqual(s1.q['7.2-01'], { attempts: 1, right: 1, wrong: 0, box: 3, last: D, due: '2026-12-19', ok: true });
  assert.deepEqual(s1.days, [D]);
  assert.deepEqual(s0.q, {}, 'a new state each time');
  const { state: s2, xp: x2 } = recordAnswer(s1, { q: q('7.2-01'), ok: false, date: '2026-12-19' });
  assert.equal(x2, 2);
  assert.equal(s2.q['7.2-01'].box, 0);
  const { xp: x3 } = recordAnswer(s2, { q: q('7.2-01'), ok: true, date: '2026-12-20' });
  assert.equal(x3, 5, 'right on a question already seen');
});

test('Cite-it: the chapter (+5), then the exact section (+10), paid once per question', () => {
  let s = createState({ today: D });
  let r = recordCite(s, { qid: '2.4-01', ch: true, date: D, more: true });
  assert.equal(r.xp, 5);
  assert.deepEqual(r.state.cite['2.4-01'], { date: D, ch: true, sec: null, open: true });
  s = r.state;
  r = citeSection(s, { qid: '2.4-01', sec: true });
  assert.equal(r.xp, 10);
  assert.deepEqual(r.state.cite['2.4-01'], { date: D, ch: true, sec: true });
  s = r.state;
  assert.equal(s.xp, 15);
  // Paid once: no second chapter, no second section.
  assert.equal(recordCite(s, { qid: '2.4-01', ch: true, date: '2026-12-12', more: true }).state, s);
  assert.equal(citeSection(s, { qid: '2.4-01', sec: true }).state, s);
  // A wrong chapter ends it: no section asked.
  r = recordCite(s, { qid: '2.4-02', ch: false, date: D, more: true });
  assert.deepEqual([r.xp, r.state.cite['2.4-02']], [0, { date: D, ch: false, sec: null }]);
  // A wrong section.
  s = recordCite(r.state, { qid: '4.2-01', ch: true, date: D, more: true }).state;
  r = citeSection(s, { qid: '4.2-01', sec: false });
  assert.deepEqual([r.xp, r.state.cite['4.2-01']], [0, { date: D, ch: true, sec: false }]);
  // A confirm-in-edition question asks the chapter only.
  r = recordCite(r.state, { qid: '5.1-01', ch: true, date: D, more: false });
  assert.deepEqual(r.state.cite['5.1-01'], { date: D, ch: true, sec: null });
  // The section step skipped: the record closes with the chapter.
  s = recordCite(r.state, { qid: '6.1-01', ch: true, date: D, more: true }).state;
  s = closeCite(s, '6.1-01');
  assert.deepEqual(s.cite['6.1-01'], { date: D, ch: true, sec: null });
  assert.equal(closeCite(s, '6.1-01'), s);
});

test('drills: per entry and mode; XP only when right (3 chapter, 6 section)', () => {
  const [e72, e13] = sampleLookups();
  let r = recordDrill(createState({ today: D }), { entry: e72, mode: 'ch', ok: true, date: D });
  assert.equal(r.xp, 3);
  assert.deepEqual(Object.keys(r.state.drills), ['ch:nfpa72-Table-14.4.3.2']);
  r = recordDrill(r.state, { entry: e13, mode: 'sec', ok: true, date: D });
  assert.equal(r.xp, 6);
  r = recordDrill(r.state, { entry: e13, mode: 'sec', ok: false, date: '2026-12-12' });
  assert.equal(r.xp, 0);
  assert.equal(r.state.drills['sec:nfpa13-8.3.2.3.1.2'].box, 0);
  assert.equal(r.state.xp, 9);
  assert.deepEqual(r.state.days, [D, '2026-12-12']);
});

test('practice exams: 2 XP per correct answer, the last 50 kept; Today +20 once a day; Review cleared once', () => {
  let s = createState({ today: D });
  const r = recordExam(s, { date: D, size: 30, seconds: 600, correct: 21, total: 30, byDomain: {}, answers: [] });
  assert.equal(r.xp, 42);
  s = r.state;
  for (let i = 0; i < EXAM_HISTORY_MAX + 5; i++) s = recordExam(s, { date: D, size: 30, correct: 0, total: 30, byDomain: {}, answers: [], n: i }).state;
  assert.equal(s.examHistory.length, EXAM_HISTORY_MAX);
  assert.equal(s.examHistory.at(-1).n, EXAM_HISTORY_MAX + 4);
  let t = finishToday(s, D);
  assert.equal(t.xp, 20);
  assert.equal(t.state.todaySets, 1);
  t = finishToday(t.state, D);
  assert.equal(t.xp, 0, 'a second set the same day earns no bonus');
  assert.equal(t.state.todaySets, 2);
  assert.equal(finishToday(t.state, '2026-12-12').xp, 20);
  const c = markReviewCleared(t.state, D);
  assert.equal(c.reviewCleared, D);
  assert.equal(markReviewCleared(c, '2026-12-12').reviewCleared, D);
  const b = awardBadges(c, ['first-answer'], D);
  assert.deepEqual(b.badges, { 'first-answer': D });
});

test('save and load round-trip; a fresh state when nothing is saved', () => {
  const st = new MemoryStorage();
  const first = load(st, { today: D });
  assert.equal(first.fresh, true);
  assert.equal(first.setAside, null);
  const s = recordAnswer(first.state, { q: q('1.3-01'), ok: true, date: D }).state;
  s.current = { kind: 'today', task: null, date: D, ids: ['1.3-01', '7.2-01'], index: 1, answers: { '1.3-01': { ok: true, response: { order: [] }, xp: 10 } }, start: { xp: 0, badges: [] } };
  save(st, s);
  const again = load(st, { today: D });
  assert.equal(again.fresh, false);
  assert.deepEqual(again.state, s);
});

test('a corrupt save is set aside under another key and the app starts fresh', () => {
  const st = new MemoryStorage();
  st.setItem(STORAGE_KEY, '{"app":"energize","version":3,"q":');
  const r = load(st, { today: D });
  assert.equal(r.fresh, true);
  assert.equal(r.setAside, `${SET_ASIDE_PREFIX}-${D}`);
  assert.equal(st.getItem(r.setAside), '{"app":"energize","version":3,"q":');
  // A second one the same day gets its own key; neither is ever overwritten.
  st.setItem(STORAGE_KEY, 'not json');
  const r2 = load(st, { today: D });
  assert.equal(r2.setAside, `${SET_ASIDE_PREFIX}-${D}-2`);
  assert.equal(st.getItem(r.setAside), '{"app":"energize","version":3,"q":');
  // A save from another version under the v3 key is not an ENERGIZE 3 save either.
  st.setItem(STORAGE_KEY, V2_SAVE);
  assert.equal(load(st, { today: D }).setAside, `${SET_ASIDE_PREFIX}-${D}-3`);
  const earlier = earlierRecords(st).map((e) => e.id);
  assert.deepEqual(earlier, ['unreadable-1', 'unreadable-2', 'unreadable-3']);
});

test('migrate keeps the good records and drops the damaged ones', () => {
  const s = createState({ today: D });
  s.q.good = { attempts: 1, right: 1, wrong: 0, box: 3, last: D, due: '2026-12-19', ok: true };
  s.q.bad = { attempts: 2, right: 1, wrong: 0, box: 3, last: D, due: '2026-12-19', ok: true };
  s.q.box9 = { attempts: 1, right: 1, wrong: 0, box: 9, last: D, due: '2026-12-19', ok: true };
  s.cite.good = { date: D, ch: true, sec: null };
  s.cite.bad = { date: 'yesterday', ch: true, sec: null };
  s.days = [D, 'nope', D, '2026-12-01'];
  s.settings = { todaySize: 25, sound: false, haptics: 'yes' };
  s.current = { kind: 'weird', ids: [] };
  const m = migrate(JSON.parse(JSON.stringify(s)));
  assert.deepEqual(Object.keys(m.q), ['good']);
  assert.deepEqual(Object.keys(m.cite), ['good']);
  assert.deepEqual(m.days, ['2026-12-01', D]);
  assert.deepEqual(m.settings, { todaySize: 10, sound: false, haptics: true });
  assert.equal(m.current, null);
  assert.throws(() => migrate({ version: 2 }), /Not an ENERGIZE 3 save/);
  assert.deepEqual(normalizeSettings({ todaySize: 30 }), { ...DEFAULT_SETTINGS, todaySize: 30 });
});

test('earlier records: the v2 and v1 saves are never read in, changed or deleted; each is offered', () => {
  const st = new MemoryStorage();
  st.setItem(V2_STORAGE_KEY, V2_SAVE);
  st.setItem(V1_STORAGE_KEY, V1_SAVE);
  const r = load(st, { today: D });
  assert.equal(r.fresh, true, 'the earlier saves are not read in');
  let s = recordAnswer(r.state, { q: q('1.3-01'), ok: true, date: D }).state;
  save(st, s);
  clear(st);
  assert.equal(st.getItem(STORAGE_KEY), null);
  assert.equal(st.getItem(V2_STORAGE_KEY), V2_SAVE);
  assert.equal(st.getItem(V1_STORAGE_KEY), V1_SAVE);
  const earlier = earlierRecords(st);
  assert.deepEqual(earlier.map((e) => [e.id, e.key, e.file]), [['v2', V2_STORAGE_KEY, 'energize-2-record'], ['v1', V1_STORAGE_KEY, 'energize-interview-prep-record']]);
  assert.equal(earlier[0].raw, V2_SAVE);
  assert.equal(earlier[1].raw, V1_SAVE);
  assert.deepEqual(earlierRecords(new MemoryStorage()), []);
});

test('export / import round-trips exactly (1-space JSON); the set in progress is not carried over', () => {
  let s = createState({ today: D });
  s = recordAnswer(s, { q: q('2.4-01'), ok: true, date: D }).state;
  s = recordCite(s, { qid: '2.4-01', ch: true, date: D, more: true }).state;
  s = citeSection(s, { qid: '2.4-01', sec: true }).state;
  s = recordDrill(s, { entry: sampleLookups()[1], mode: 'sec', ok: true, date: D }).state;
  s = recordExam(s, { date: D, size: 30, correct: 20, total: 30, byDomain: { 1: { correct: 2, total: 3 } }, answers: [] }).state;
  s = awardBadges(s, ['first-answer'], D);
  s.settings.todaySize = 20;
  const text = exportState(s);
  assert.ok(text.startsWith('{\n "app": "energize",\n "version": 3,'));
  assert.ok(text.endsWith('}\n'));
  const back = importJson(text);
  assert.equal(exportState(back), text);
  s.current = { kind: 'review', task: null, date: D, ids: ['2.4-01'], index: 0, answers: {}, start: { xp: 0, badges: [] } };
  assert.equal(importJson(exportState(s)).current, null);
});

test('import refuses anything that is not an ENERGIZE 3 save, with the reason', () => {
  assert.throws(() => importJson('{nope'), /Not valid JSON/);
  assert.throws(() => importJson(V2_SAVE), /ENERGIZE 2 save/);
  assert.throws(() => importJson(V2_SAVE), /Earlier records/);
  assert.throws(() => importJson(V1_SAVE), /interview-prep/);
  assert.throws(() => importJson('[{"id":"C1"}]'), /topic list/);
  assert.throws(() => importJson('"text"'), /isn’t an ENERGIZE save/);
  assert.throws(() => importJson('{"app":"other","version":3}'), /isn’t an ENERGIZE 3 save/);
  const s = createState({ today: D });
  s.q['1.3-01'] = { attempts: 1, right: 2, wrong: 0, box: 3, last: D, due: '2026-12-19', ok: true };
  assert.throws(() => importJson(JSON.stringify(s)), /the question record for 1\.3-01/);
  const c = createState({ today: D });
  c.cite['2.4-01'] = { date: D, ch: 'yes', sec: null };
  assert.throws(() => importJson(JSON.stringify(c)), /Cite-it record for 2\.4-01/);
  const x = createState({ today: D });
  x.xp = -4;
  assert.throws(() => importJson(JSON.stringify(x)), /xp/);
});
