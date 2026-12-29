// ENERGIZE 3 state: load / save / export / import, and every change an answer makes.
// Storage is injected (anything with getItem / setItem / removeItem), so this module runs in
// Node tests and in the browser alike.
//
// Saved under energize.state.v3:
// {
//   app: 'energize', version: 3,
//   q:      { '<question id>': { attempts, right, wrong, box, last, due, ok } }   (progress.js)
//   cite:   { '<question id>': { date, ch: true | false, sec: true | false | null, open? } }
//           Cite-it is paid once per question: a record here is never asked again. sec null:
//           the section wasn't asked (a confirm-in-edition question, a wrong chapter, or the
//           section step skipped). open: true while the section step is still on screen.
//   drills: { '<mode>:<entry id>': { attempts, right, wrong, box, last, due, ok } }  mode ch | sec
//   xp, days: [study days, 'YYYY-MM-DD', sorted],
//   badges: { '<badge id>': 'YYYY-MM-DD' }                                          (badges.js)
//   todaySets: Today sets finished, ever; todayDone: the date the last one was finished (its
//   +20 XP is paid once a day); reviewCleared: the first date a Review round ended with nothing due,
//   examHistory: [ { track, date, size, seconds, correct, total, byDomain, answers } ] (last 50),
//   currentExam: the practice exam in progress, or null (src/engine/exam.js),
//   current: the question set in progress, or null:
//     { kind: 'today' | 'task' | 'review' | 'one', task, date, ids: [...], index,
//       answers: { '<question id>': { ok, response, xp, cite? } }, start: { xp, badges: [...] } }
//   settings: { todaySize: 10 | 20 | 30, sound, haptics },
//   createdOn: 'YYYY-MM-DD'
// }
//
// The ENERGIZE 2 save (energize.state.v2) and the interview-prep save (energize.state.v1) are
// never read in, never changed and never deleted: Settings offers each for download. A v3 save
// that can't be read is set aside under another key (kept, never deleted) and the app starts fresh.

import { isIsoDate } from './dates.js';
import { nextRecord, answerXp, addStudyDay, XP, MAX_BOX } from './progress.js';
import { TODAY_SIZES, drillKey } from './select.js';

export const STATE_VERSION = 3;
export const APP_ID = 'energize';
export const STORAGE_KEY = 'energize.state.v3';
export const V2_STORAGE_KEY = 'energize.state.v2';
export const V1_STORAGE_KEY = 'energize.state.v1';
export const SET_ASIDE_PREFIX = `${STORAGE_KEY}.unreadable`;
export const EXAM_HISTORY_MAX = 50;
export const SET_KINDS = ['today', 'task', 'review', 'one'];

export const DEFAULT_SETTINGS = { todaySize: 10, sound: true, haptics: true };

const clone = (x) => JSON.parse(JSON.stringify(x));
const isObj = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
const isCount = (x) => Number.isInteger(x) && x >= 0;

export function normalizeSettings(s) {
  const src = isObj(s) ? s : {};
  return {
    todaySize: TODAY_SIZES.includes(src.todaySize) ? src.todaySize : DEFAULT_SETTINGS.todaySize,
    sound: typeof src.sound === 'boolean' ? src.sound : DEFAULT_SETTINGS.sound,
    haptics: typeof src.haptics === 'boolean' ? src.haptics : DEFAULT_SETTINGS.haptics,
  };
}

export function createState({ today = null } = {}) {
  return {
    app: APP_ID,
    version: STATE_VERSION,
    q: {},
    cite: {},
    drills: {},
    xp: 0,
    days: [],
    badges: {},
    todaySets: 0,
    todayDone: null,
    reviewCleared: null,
    examHistory: [],
    currentExam: null,
    current: null,
    settings: { ...DEFAULT_SETTINGS },
    createdOn: today,
  };
}

// ---------- records ----------

// A progress record as saved, or null if it isn't one.
export function validRecord(r) {
  if (!isObj(r)) return false;
  return isCount(r.attempts) && r.attempts > 0 && isCount(r.right) && isCount(r.wrong) && r.right + r.wrong === r.attempts && Number.isInteger(r.box) && r.box >= 0 && r.box <= MAX_BOX && isIsoDate(r.last) && isIsoDate(r.due) && typeof r.ok === 'boolean';
}

function validCite(c) {
  return isObj(c) && isIsoDate(c.date) && typeof c.ch === 'boolean' && (c.sec === null || typeof c.sec === 'boolean') && (c.open === undefined || c.open === true);
}

// ---------- changes (each returns a new state) ----------

// One graded answer. Returns { state, xp }.
export function recordAnswer(state, { q, ok, date }) {
  const next = clone(state);
  const before = next.q[q.id];
  const xp = answerXp(before, ok);
  next.q[q.id] = nextRecord(before, ok, date);
  next.xp += xp;
  next.days = addStudyDay(next.days, date);
  return { state: next, xp };
}

// Cite-it, step 1: the chapter (article, data sheet). `more: true` when the exact section is
// asked next (the chapter was right and the question has a section): the record stays open for
// citeSection. Paid once per question: if a record exists, nothing changes. Returns { state, xp }.
export function recordCite(state, { qid, ch, date, more = false }) {
  if (state.cite[qid]) return { state, xp: 0 };
  const next = clone(state);
  next.cite[qid] = { date, ch: !!ch, sec: null };
  if (ch && more) next.cite[qid].open = true;
  const xp = ch ? XP.citeCh : 0;
  next.xp += xp;
  return { state: next, xp };
}

// Cite-it, step 2: the exact section, on an open record only. Returns { state, xp }.
export function citeSection(state, { qid, sec }) {
  const rec = state.cite[qid];
  if (!rec || !rec.open) return { state, xp: 0 };
  const next = clone(state);
  const { open, ...rest } = next.cite[qid];
  next.cite[qid] = { ...rest, sec: !!sec };
  const xp = sec ? XP.citeSec : 0;
  next.xp += xp;
  return { state: next, xp };
}

// The section step skipped (or the player moved on): the record closes with the chapter only.
export function closeCite(state, qid) {
  const rec = state.cite[qid];
  if (!rec || !rec.open) return state;
  const next = clone(state);
  delete next.cite[qid].open;
  return next;
}

// One lookup-drill answer, in mode 'ch' or 'sec'. Returns { state, xp }.
export function recordDrill(state, { entry, mode, ok, date }) {
  const next = clone(state);
  const key = drillKey(entry, mode);
  next.drills[key] = nextRecord(next.drills[key], ok, date);
  const xp = ok ? (mode === 'sec' ? XP.drillSec : XP.drillCh) : 0;
  next.xp += xp;
  next.days = addStudyDay(next.days, date);
  return { state: next, xp };
}

// A finished practice exam: { track, date, size, seconds, correct, total, byDomain, answers }.
// 2 XP per correct item. Returns { state, xp }.
export function recordExam(state, result) {
  const next = clone(state);
  next.examHistory = [...(next.examHistory || []), result].slice(-EXAM_HISTORY_MAX);
  const xp = XP.examItem * (result.correct || 0);
  next.xp += xp;
  if (result.date) next.days = addStudyDay(next.days, result.date);
  return { state: next, xp };
}

// The Today set is finished: +20 XP, once a day. Returns { state, xp }.
export function finishToday(state, date) {
  const next = clone(state);
  next.todaySets = (next.todaySets || 0) + 1;
  const xp = next.todayDone === date ? 0 : XP.todaySet;
  next.todayDone = date;
  next.xp += xp;
  return { state: next, xp };
}

export function markReviewCleared(state, date) {
  if (state.reviewCleared) return state;
  return { ...clone(state), reviewCleared: date };
}

export function awardBadges(state, ids, date) {
  if (!ids.length) return state;
  const next = clone(state);
  for (const id of ids) if (!next.badges[id]) next.badges[id] = date;
  return next;
}

// ---------- persistence ----------

export function save(storage, state) {
  storage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// Fill in anything missing, drop records that can't be read, keep the rest. Throws if the
// object is not an ENERGIZE 3 save at all.
export function migrate(s) {
  if (!isObj(s) || s.version !== STATE_VERSION || s.app !== APP_ID) throw new Error('Not an ENERGIZE 3 save');
  const base = createState({ today: isIsoDate(s.createdOn) ? s.createdOn : null });
  const keep = (obj, ok) => Object.fromEntries(Object.entries(isObj(obj) ? obj : {}).filter(([, v]) => ok(v)));
  const current = isObj(s.current) && SET_KINDS.includes(s.current.kind) && Array.isArray(s.current.ids) && s.current.ids.length && Number.isInteger(s.current.index) && isObj(s.current.answers) ? s.current : null;
  return {
    ...base,
    q: keep(s.q, validRecord),
    cite: keep(s.cite, validCite),
    drills: keep(s.drills, validRecord),
    xp: isCount(s.xp) ? s.xp : 0,
    days: Array.isArray(s.days) ? [...new Set(s.days.filter(isIsoDate))].sort() : [],
    badges: keep(s.badges, isIsoDate),
    todaySets: isCount(s.todaySets) ? s.todaySets : 0,
    todayDone: isIsoDate(s.todayDone) ? s.todayDone : null,
    reviewCleared: isIsoDate(s.reviewCleared) ? s.reviewCleared : null,
    examHistory: Array.isArray(s.examHistory) ? s.examHistory.filter(isObj).slice(-EXAM_HISTORY_MAX) : [],
    currentExam: isObj(s.currentExam) && Array.isArray(s.currentExam.ids) ? s.currentExam : null,
    current,
    settings: normalizeSettings(s.settings),
  };
}

// The saved state, or a fresh one: { state, fresh, setAside }. A save that can't be read is
// copied to energize.state.v3.unreadable-<date>[-n] (never deleted) and the app starts fresh.
export function load(storage, { today = null } = {}) {
  let raw = null;
  try {
    raw = storage.getItem(STORAGE_KEY);
  } catch {
    raw = null;
  }
  if (!raw) return { state: createState({ today }), fresh: true, setAside: null };
  try {
    return { state: migrate(JSON.parse(raw)), fresh: false, setAside: null };
  } catch {
    const stem = `${SET_ASIDE_PREFIX}-${today || 'undated'}`;
    let key = stem;
    for (let n = 2; storage.getItem(key) !== null; n++) key = `${stem}-${n}`;
    try {
      storage.setItem(key, raw);
    } catch {
      key = null;
    }
    return { state: createState({ today }), fresh: true, setAside: key };
  }
}

// Reset: a fresh state in place of the v3 save. The earlier records are not touched.
export function clear(storage) {
  storage.removeItem(STORAGE_KEY);
}

// The earlier records this browser holds, exactly as stored (for Settings → download):
// [{ key, id, label, file, raw }]: the ENERGIZE 2 save, the interview-prep save and any v3 save
// set aside as unreadable. Never read in, changed or deleted.
export function earlierRecords(storage) {
  const out = [];
  const get = (k) => {
    try {
      const raw = storage.getItem(k);
      return raw && raw.trim() ? raw : null;
    } catch {
      return null;
    }
  };
  const v2 = get(V2_STORAGE_KEY);
  if (v2) out.push({ key: V2_STORAGE_KEY, id: 'v2', label: 'ENERGIZE 2 (topic ratings and cards)', file: 'energize-2-record', raw: v2 });
  const v1 = get(V1_STORAGE_KEY);
  if (v1) out.push({ key: V1_STORAGE_KEY, id: 'v1', label: 'the interview-prep version', file: 'energize-interview-prep-record', raw: v1 });
  let keys = [];
  try {
    if (typeof storage.length === 'number' && typeof storage.key === 'function') for (let i = 0; i < storage.length; i++) keys.push(storage.key(i));
  } catch {
    keys = [];
  }
  keys.filter((k) => k && k.startsWith(SET_ASIDE_PREFIX)).sort().forEach((k, i) => {
    const raw = get(k);
    if (raw) out.push({ key: k, id: `unreadable-${i + 1}`, label: 'an ENERGIZE 3 save that could not be read (set aside)', file: k.replace(/^energize\.state\./, 'energize-').replace(/\./g, '-'), raw });
  });
  return out;
}

// ---------- export / import ----------

export function exportState(state) {
  return `${JSON.stringify({ ...state, app: APP_ID, version: STATE_VERSION }, null, 1)}\n`;
}

// What an import file is, when it isn't an ENERGIZE 3 save: the reason it is refused.
function refusal(data) {
  if (Array.isArray(data)) return 'This is a topic list (topics.json) from ENERGIZE 2. ENERGIZE 3 tracks each question instead, so it can’t be loaded here.';
  if (!isObj(data)) return 'This isn’t an ENERGIZE save.';
  if (data.version === 2) return 'This is an ENERGIZE 2 save (topic ratings). ENERGIZE 3 tracks each question instead, so it starts fresh and can’t load it. Your ENERGIZE 2 record stays in this browser: Settings → Earlier records.';
  if (data.version === 1 || (Array.isArray(data.topics) && data.version === undefined)) return 'This is a save from the interview-prep version of ENERGIZE, so it can’t be loaded here.';
  if (data.app !== APP_ID || data.version !== STATE_VERSION) return 'This isn’t an ENERGIZE 3 save.';
  return null;
}

// An ENERGIZE 3 save (as exported) replaces the state. Anything else is refused with the reason.
// A save with a damaged record is refused too, naming the record.
export function importJson(text) {
  let data;
  try {
    data = typeof text === 'string' ? JSON.parse(text) : text;
  } catch (e) {
    throw new Error(`Not valid JSON: ${e.message}`);
  }
  const why = refusal(data);
  if (why) throw new Error(why);
  for (const [k, part, ok] of [['q', data.q, validRecord], ['drills', data.drills, validRecord], ['cite', data.cite, validCite]]) {
    if (part === undefined) continue;
    if (!isObj(part)) throw new Error(`This save is damaged: ${k} is not a list of records.`);
    const bad = Object.entries(part).find(([, v]) => !ok(v));
    if (bad) throw new Error(`This save is damaged: the ${k === 'cite' ? 'Cite-it' : k === 'q' ? 'question' : 'drill'} record for ${bad[0]} can’t be read.`);
  }
  if (data.xp !== undefined && !isCount(data.xp)) throw new Error('This save is damaged: xp is not a whole number.');
  const state = migrate(data);
  return { ...state, current: null };
}
