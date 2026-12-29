// Progress: each question's (and each drill entry's) record, mastery of tasks and domains,
// the study streak, XP and levels. Pure functions over plain objects; dates are local
// calendar days as ISO strings (src/engine/dates.js).
//
// A record: { attempts, right, wrong, box, last, due, ok }
//   box 0–5 sets the next interval: [1, 2, 4, 8, 16, 32] days. A first answer right goes
//   straight to box 3, a first answer wrong to box 0. After that a right answer on or after the
//   due date moves up one box (at most 5); a right answer before it changes neither the box nor
//   the due date (repeats the same day prove nothing about next month); wrong always drops to
//   box 0. When the box is set, due = that day + interval[box]. `ok` is the latest attempt.
// A chain step is a question like any other.

import { addDays } from './dates.js';

export const INTERVALS = [1, 2, 4, 8, 16, 32];
export const MAX_BOX = INTERVALS.length - 1;
export const FIRST_RIGHT_BOX = 3;

export function nextRecord(rec, ok, date) {
  const first = !rec || !rec.attempts;
  const early = ok && !first && date < rec.due;
  const box = !ok ? 0 : first ? FIRST_RIGHT_BOX : early ? rec.box : Math.min(MAX_BOX, rec.box + 1);
  return {
    attempts: (rec ? rec.attempts || 0 : 0) + 1,
    right: (rec ? rec.right || 0 : 0) + (ok ? 1 : 0),
    wrong: (rec ? rec.wrong || 0 : 0) + (ok ? 0 : 1),
    box,
    last: date,
    due: early ? rec.due : addDays(date, INTERVALS[box]),
    ok: !!ok,
  };
}

export const isSeen = (rec) => !!(rec && rec.attempts);
export const isDue = (rec, today) => isSeen(rec) && rec.due <= today;

// ---------- mastery ----------

// Questions whose latest attempt was right, of these question ids.
export function mastery(ids, recs = {}) {
  let right = 0;
  for (const id of ids) if (recs[id] && recs[id].ok) right++;
  return { right, total: ids.length, share: ids.length ? right / ids.length : 0 };
}

// The outline with mastery filled in: every domain with its tasks, each { right, total, share }.
// A domain's mastery is the sum over its tasks ÷ its question count.
export function outlineMastery(outline, questions, recs = {}) {
  const byTask = new Map();
  for (const q of questions) byTask.set(q.task, [...(byTask.get(q.task) || []), q.id]);
  return outline.domains.map((d) => {
    const tasks = d.tasks.map((t) => ({ id: t.id, name: t.name, ...mastery(byTask.get(t.id) || [], recs) }));
    const right = tasks.reduce((s, t) => s + t.right, 0);
    const total = tasks.reduce((s, t) => s + t.total, 0);
    return { id: d.id, name: d.name, weight: d.weight, depth: d.depth, right, total, share: total ? right / total : 0, tasks };
  });
}

// ---------- streak ----------

// Add a study day to the sorted list of days (no repeats).
export function addStudyDay(days = [], date) {
  if (days.includes(date)) return days;
  return [...days, date].sort();
}

// Current and best run of consecutive study days. The current run is still alive if the last
// study day was yesterday (today isn't over yet).
export function streakOf(days = [], today) {
  const sorted = [...new Set(days)].sort();
  let best = 0;
  let run = 0;
  let prev = null;
  for (const d of sorted) {
    run = prev && addDays(prev, 1) === d ? run + 1 : 1;
    best = Math.max(best, run);
    prev = d;
  }
  const last = sorted[sorted.length - 1];
  const current = last && (last === today || addDays(last, 1) === today) ? run : 0;
  return { current, best };
}

// ---------- XP ----------

export const XP = {
  right: 10, // a right answer
  rightAgain: 5, // a right answer to a question already in Review (answered before)
  wrong: 2,
  citeCh: 5, // Cite-it: the chapter (article, data sheet)
  citeSec: 10, // Cite-it: the exact section
  drillCh: 3,
  drillSec: 6,
  examItem: 2, // per correct BCxP practice-exam item, on finishing
  todaySet: 20, // finishing the day's Today set
};

export function answerXp(recBefore, ok) {
  if (!ok) return XP.wrong;
  return isSeen(recBefore) ? XP.rightAgain : XP.right;
}

// ---------- levels ----------

// XP needed for level n: 50 · n · (n − 1). Level 2 at 100, 3 at 300, 5 at 1,000, 10 at 4,500.
export const xpForLevel = (n) => 50 * n * (n - 1);

export function levelFor(xp) {
  let n = 1;
  while (xpForLevel(n + 1) <= xp) n++;
  return n;
}

export const TITLES = [
  [1, 'Trainee'],
  [5, 'Cx Technician'],
  [10, 'Cx Engineer'],
  [20, 'Senior Cx Engineer'],
  [30, 'Lead Cx Engineer'],
  [40, 'Principal Cx Engineer'],
];

export function titleFor(level) {
  let t = TITLES[0][1];
  for (const [from, name] of TITLES) if (level >= from) t = name;
  return t;
}

// Everything the header needs: level, title, XP into this level and to the next.
export function levelInfo(xp) {
  const level = levelFor(xp);
  const floor = xpForLevel(level);
  const next = xpForLevel(level + 1);
  return { xp, level, title: titleFor(level), floor, next, into: xp - floor, need: next - floor, share: (xp - floor) / (next - floor) };
}
