// The next milestone: a label, a focus and a date the player sets in Settings — Day 1 on the
// job (field focus) or the BCxP exam (exam focus). Every special day hangs off that date.
//
//   no date      → review cap = today + 7 (rolling), no special days
//   date − 1     → the sweep; also the review cap
//   date         → day-of mode
//   after date   → "set the next milestone" (ratings carry over; never retire)

import { addDays, daysBetween, isIsoDate } from './dates.js';

export const FOCUSES = ['field', 'exam'];
export const DEFAULT_MILESTONE = { label: 'Day 1', focus: 'field', date: null };
export const ROLLING_CAP_DAYS = 7;

// Fill in anything missing or malformed with the defaults.
export function normalizeMilestone(m) {
  const n = m && typeof m === 'object' ? m : {};
  return {
    label: typeof n.label === 'string' && n.label.trim() ? n.label.trim() : DEFAULT_MILESTONE.label,
    focus: FOCUSES.includes(n.focus) ? n.focus : DEFAULT_MILESTONE.focus,
    date: isIsoDate(n.date) ? n.date : null,
  };
}

// No review date goes past the day before the milestone. With no date (or one already
// passed), the cap rolls: today + 7, which the longest interval (4 days) never reaches.
export function reviewCap(today, milestone) {
  const { date } = normalizeMilestone(milestone);
  if (date && today < date) return addDays(date, -1);
  return addDays(today, ROLLING_CAP_DAYS);
}

export function sweepDate(milestone) {
  const { date } = normalizeMilestone(milestone);
  return date ? addDays(date, -1) : null;
}

// normal | sweep | dayof | after
export function dayMode(today, milestone) {
  const { date } = normalizeMilestone(milestone);
  if (!date) return 'normal';
  if (today > date) return 'after';
  if (today === date) return 'dayof';
  if (today === addDays(date, -1)) return 'sweep';
  return 'normal';
}

// Whole days until the milestone, or null when no date is set.
export function daysToMilestone(today, milestone) {
  const { date } = normalizeMilestone(milestone);
  return date ? Math.max(0, daysBetween(today, date)) : null;
}

// Interrupt mode: on by default in field focus, off in exam focus, unless set.
export function interruptOn(settings = {}) {
  if (typeof settings.interrupt === 'boolean') return settings.interrupt;
  return normalizeMilestone(settings.milestone).focus === 'field';
}
