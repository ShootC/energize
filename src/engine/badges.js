// Badges: milestones, cosmetic only (they never gate anything). Each has an id, a name and a
// one-line rule; a save keeps { id: date earned }. Badge ids are stored in saves: never rename
// one once shipped (add a new one instead).

import { outlineMastery, streakOf } from './progress.js';
import { bookCleared } from './select.js';
import { EXAM_SIZES, trackHistory } from './exam.js';

export const PASS_SHARE = 0.7;

export const BADGES = [
  { id: 'first-answer', name: 'First call', rule: 'Answer your first question.' },
  { id: 'first-today', name: 'Day one done', rule: 'Finish your first Today set.' },
  { id: 'first-cite', name: 'Chapter and verse', rule: 'Cite the exact section for the first time.' },
  { id: 'cites-50', name: 'Code reader', rule: 'Cite the exact section 50 times.' },
  { id: 'streak-7', name: 'Week on site', rule: 'Study 7 days in a row.' },
  { id: 'streak-30', name: 'Month on site', rule: 'Study 30 days in a row.' },
  { id: 'answered-100', name: '100 answered', rule: 'Answer 100 questions.' },
  { id: 'answered-500', name: '500 answered', rule: 'Answer 500 questions.' },
  { id: 'answered-1000', name: '1,000 answered', rule: 'Answer 1,000 questions.' },
  { id: 'task-mastered', name: 'Task mastered', rule: 'Get every question in a task right on its latest attempt.' },
  { id: 'domain-mastered', name: 'Domain mastered', rule: 'Get every question in a domain right on its latest attempt.' },
  { id: 'book-cleared', name: 'Book cleared', rule: "Clear a book's drills: every entry right in its hardest mode." },
  { id: 'bcxp-70', name: 'BCxP ready', rule: 'Score 70% or more on a full-length BCxP practice exam.' },
  { id: 'review-cleared', name: 'Review cleared', rule: 'Finish a Review round with nothing left due.' },
];

// Totals the badges (and the Progress screen) read from a state.
export function totals(state) {
  let answered = 0;
  let right = 0;
  for (const r of Object.values(state.q || {})) {
    answered += r.attempts || 0;
    right += r.right || 0;
  }
  let citeCh = 0;
  let citeSec = 0;
  for (const c of Object.values(state.cite || {})) {
    if (c.ch) citeCh++;
    if (c.sec) citeSec++;
  }
  return { answered, right, citeCh, citeSec, drills: Object.values(state.drills || {}).reduce((s, r) => s + (r.attempts || 0), 0) };
}

// Which badges this state has met. ctx: { questions, outline, lookups, today }.
export function metBadges(state, ctx) {
  const t = totals(state);
  const met = new Set();
  if (t.answered >= 1) met.add('first-answer');
  if ((state.todaySets || 0) >= 1) met.add('first-today');
  if (t.citeSec >= 1) met.add('first-cite');
  if (t.citeSec >= 50) met.add('cites-50');
  const { best } = streakOf(state.days || [], ctx.today);
  if (best >= 7) met.add('streak-7');
  if (best >= 30) met.add('streak-30');
  for (const n of [100, 500, 1000]) if (t.answered >= n) met.add(`answered-${n}`);
  const outline = outlineMastery(ctx.outline, ctx.questions || [], state.q || {});
  if (outline.some((d) => d.tasks.some((k) => k.total > 0 && k.right === k.total))) met.add('task-mastered');
  if (outline.some((d) => d.total > 0 && d.right === d.total)) met.add('domain-mastered');
  const books = [...new Set((ctx.lookups || []).map((e) => e.book))];
  if (books.some((b) => bookCleared(ctx.lookups, b, state.drills || {}))) met.add('book-cleared');
  if (trackHistory(state.examHistory, 'bcxp').some((e) => e.size === EXAM_SIZES.full && e.total > 0 && e.correct / e.total >= PASS_SHARE)) met.add('bcxp-70');
  if (state.reviewCleared) met.add('review-cleared');
  return met;
}

// Badges met but not yet earned, in BADGES order.
export function newBadges(state, ctx) {
  const met = metBadges(state, ctx);
  const have = state.badges || {};
  return BADGES.filter((b) => met.has(b.id) && !have[b.id]).map((b) => b.id);
}

export const badgeById = (id) => BADGES.find((b) => b.id === id) || null;

