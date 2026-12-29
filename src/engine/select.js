// What to ask next: the Today set, task practice, Review and the lookup drills. Pure functions
// over the bank and the progress records (src/engine/progress.js); every random choice is
// seeded, so a set is stable for the day.
//
// The unit of selection is a "unit": one question, or a whole chain (its steps in order). A
// chain counts as its steps toward a set's size and is never split or reordered.

import { isDue, isSeen, mastery } from './progress.js';
import { rng, weightedIndex } from './rng.js';

export const TODAY_SIZES = [10, 20, 30];
export const TASK_SET_SIZE = 10;
export const REVIEW_SET_SIZE = 20;
export const DRILL_SET_SIZE = 10;

// Units in bank order (a chain sits where its first step is).
export function units(questions) {
  const out = [];
  const chains = new Map();
  questions.forEach((q, i) => {
    if (q.chain && q.chain.id) {
      let u = chains.get(q.chain.id);
      if (!u) {
        u = { key: q.chain.id, task: q.task, steps: [], at: i };
        chains.set(q.chain.id, u);
        out.push(u);
      }
      u.steps.push(q);
    } else out.push({ key: q.id, task: q.task, steps: [q], at: i });
  });
  for (const u of out) {
    u.steps.sort((a, b) => (a.chain ? a.chain.step : 0) - (b.chain ? b.chain.step : 0));
    u.ids = u.steps.map((q) => q.id);
  }
  return out;
}

// A unit's state against the records: unseen (no step answered), due (any step due), or seen.
// Due units sort by their lowest box among due steps, then the oldest due date; seen ones by
// their lowest box, then the longest since last answered.
function unitInfo(u, recs, today) {
  const rs = u.ids.map((id) => recs[id]).filter(isSeen);
  const due = rs.filter((r) => isDue(r, today));
  return {
    unseen: rs.length === 0,
    due: due.length > 0,
    dueBox: due.length ? Math.min(...due.map((r) => r.box)) : 0,
    dueDate: due.length ? due.map((r) => r.due).sort()[0] : '',
    box: rs.length ? Math.min(...rs.map((r) => r.box)) : 0,
    last: rs.length ? rs.map((r) => r.last).sort()[0] : '',
  };
}

const byDue = (a, b) => a.info.dueBox - b.info.dueBox || (a.info.dueDate < b.info.dueDate ? -1 : a.info.dueDate > b.info.dueDate ? 1 : 0) || a.u.at - b.u.at;
const bySeen = (a, b) => a.info.box - b.info.box || (a.info.last < b.info.last ? -1 : a.info.last > b.info.last ? 1 : 0) || a.u.at - b.u.at;

function withInfo(list, recs, today) {
  return list.map((u) => ({ u, info: unitInfo(u, recs, today) }));
}

// Take units in order while they fit in `room` questions (a unit too big is passed over).
function fill(picked, list, room) {
  let n = picked.reduce((s, x) => s + x.u.ids.length, 0);
  for (const x of list) {
    if (n >= room) break;
    if (picked.includes(x) || n + x.u.ids.length > room) continue;
    picked.push(x);
    n += x.u.ids.length;
  }
  return n;
}

// Due question ids (each step counted on its own).
export function dueIds(questions, recs, today) {
  return questions.filter((q) => isDue(recs[q.id], today)).map((q) => q.id);
}

// The next date anything comes due after today, and how many questions then.
export function nextDue(questions, recs, today) {
  let date = null;
  for (const q of questions) {
    const r = recs[q.id];
    if (isSeen(r) && r.due > today && (!date || r.due < date)) date = r.due;
  }
  return date ? { date, count: questions.filter((q) => isSeen(recs[q.id]) && recs[q.id].due === date).length } : null;
}

// ---------- Today ----------

// Today: due questions first (lowest box, then oldest due), up to half the set; then unseen
// questions, task by task by a weighted draw (weight = the domain's weight shared equally
// among its tasks that have questions × (1 − task mastery), only among tasks that still have unseen questions; a task's unseen units come in bank
// order); then, if still short, seen questions not due, lowest box first; last, if still short,
// the due questions past the half. Returns { ids, due, parts }.
export function buildToday({ questions, outline, recs = {}, today, size = 10, seed = today }) {
  const all = withInfo(units(questions), recs, today);
  const picked = [];
  const due = all.filter((x) => x.info.due).sort(byDue);
  fill(picked, due, Math.floor(size / 2));
  const dueTaken = picked.length;

  // Unseen, by weighted draw of tasks.
  const byTask = new Map();
  for (const q of questions) byTask.set(q.task, [...(byTask.get(q.task) || []), q.id]);
  const taskWeight = new Map();
  for (const d of outline.domains) {
    const tasks = d.tasks.filter((t) => byTask.has(t.id));
    for (const t of tasks) taskWeight.set(t.id, d.weight / tasks.length);
  }
  const unseen = new Map();
  for (const x of all) if (x.info.unseen) unseen.set(x.u.task, [...(unseen.get(x.u.task) || []), x]);
  const rand = rng(`today:${seed}`);
  let count = picked.reduce((s, x) => s + x.u.ids.length, 0);
  const open = [...unseen.keys()].filter((t) => taskWeight.has(t));
  while (count < size && open.length) {
    const weights = open.map((t) => taskWeight.get(t) * (1 - mastery(byTask.get(t), recs).share));
    const k = weightedIndex(weights, rand);
    const task = open[k];
    const pool = unseen.get(task);
    const i = pool.findIndex((x) => count + x.u.ids.length <= size);
    if (i < 0) {
      open.splice(k, 1);
      continue;
    }
    const [x] = pool.splice(i, 1);
    picked.push(x);
    count += x.u.ids.length;
    if (!pool.length) open.splice(k, 1);
  }
  const unseenTaken = picked.length - dueTaken;

  // Seen, not due: lowest box first.
  const seen = all.filter((x) => !x.info.unseen && !x.info.due).sort(bySeen);
  count = fill(picked, seen, size);
  const seenTaken = picked.length - dueTaken - unseenTaken;
  // Due units past the half, if anything is still short.
  fill(picked, due, size);

  const ids = picked.flatMap((x) => x.u.ids);
  const dueSet = new Set(dueIds(questions, recs, today));
  return {
    ids,
    due: ids.filter((id) => dueSet.has(id)).length,
    parts: { due: dueTaken, unseen: unseenTaken, seen: seenTaken, extraDue: picked.length - dueTaken - unseenTaken - seenTaken },
  };
}

// ---------- task practice and Review ----------

// A task's questions: unseen first (bank order), then due (lowest box, oldest due), then the
// rest by lowest box; up to 10.
export function taskSet({ questions, task, recs = {}, today, size = TASK_SET_SIZE }) {
  const own = withInfo(units(questions.filter((q) => q.task === task)), recs, today);
  const picked = [];
  fill(picked, own.filter((x) => x.info.unseen), size);
  fill(picked, own.filter((x) => x.info.due).sort(byDue), size);
  fill(picked, own.filter((x) => !x.info.unseen && !x.info.due).sort(bySeen), size);
  return { ids: picked.flatMap((x) => x.u.ids) };
}

// Everything due: lowest box first, then the oldest due; up to 20 a round.
export function reviewSet({ questions, recs = {}, today, size = REVIEW_SET_SIZE }) {
  const picked = [];
  fill(picked, withInfo(units(questions), recs, today).filter((x) => x.info.due).sort(byDue), size);
  const ids = picked.flatMap((x) => x.u.ids);
  return { ids, due: dueIds(questions, recs, today).length };
}

// ---------- lookup drills ----------

// Modes: 'ch' — which chapter (article, data sheet)? every entry; 'sec' — the exact section,
// on confirmed and draft entries only (a flag entry is never drilled at section level).
export const drillable = (entry, mode) => mode === 'ch' || entry.status !== 'flag';
export const drillKey = (entry, mode) => `${mode}:${entry.id}`;

// The books that have entries, in registry order: { id, name, title, unit, entries, sec, flags }.
export function drillBooks(lookups, books = {}) {
  const order = Object.keys(books);
  const ids = [...new Set(lookups.map((e) => e.book))].sort((a, b) => order.indexOf(a) - order.indexOf(b));
  return ids.map((id) => {
    const own = lookups.filter((e) => e.book === id);
    const b = books[id] || { name: id, title: '', unit: 'chapter' };
    return { id, name: b.name, title: b.title, unit: b.unit, entries: own.length, sec: own.filter((e) => drillable(e, 'sec')).length, flags: own.filter((e) => e.status === 'flag').length };
  });
}

// A drill round: due entries first (lowest box, oldest due), then unseen (file order), then
// the rest by lowest box; 10 a round. `recs` is keyed by drillKey(entry, mode).
export function drillRound({ lookups, book, mode, recs = {}, today, size = DRILL_SET_SIZE }) {
  const own = lookups.filter((e) => e.book === book && drillable(e, mode)).map((e, at) => ({ e, at, r: recs[drillKey(e, mode)] }));
  const due = own.filter((x) => isDue(x.r, today)).sort((a, b) => a.r.box - b.r.box || (a.r.due < b.r.due ? -1 : a.r.due > b.r.due ? 1 : 0) || a.at - b.at);
  const unseen = own.filter((x) => !isSeen(x.r));
  const rest = own.filter((x) => isSeen(x.r) && !isDue(x.r, today)).sort((a, b) => a.r.box - b.r.box || (a.r.last < b.r.last ? -1 : a.r.last > b.r.last ? 1 : 0) || a.at - b.at);
  return [...due, ...unseen, ...rest].slice(0, size).map((x) => x.e.id);
}

// A book is cleared when every entry is right, on its latest attempt, in its hardest mode
// (the exact section; the chapter for a flag entry).
export function bookCleared(lookups, book, recs = {}) {
  const own = lookups.filter((e) => e.book === book);
  return own.length > 0 && own.every((e) => {
    const r = recs[drillKey(e, drillable(e, 'sec') ? 'sec' : 'ch')];
    return !!(r && r.ok);
  });
}
