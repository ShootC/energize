// Grading for the four question types (src/engine/qschema.js describes them) and Cite-it.
// Every answer is graded by the app: nothing here asks the player to judge themselves.
//
//   mc     right if the chosen index is `a`
//   multi  right only if the chosen set is exactly `a`; says which picks were wrong and
//          which right options were missed
//   num    the typed text is parsed (spaces, thousands commas, a trailing unit, a leading +);
//          right if |x − a| ≤ tol. Text that doesn't read as a number is not a miss: ask again.
//   order  `steps` are shown shuffled (seeded); right only if the whole order matches; says
//          how many steps are in the right place
//
// Cite-it (look-it-up questions, after the answer): first the unit the book registry names
// (chapter, NEC article, FM data sheet), then the exact section. Typed, and normalized the
// same way as the lookup drills' answers.

import { shuffle } from './rng.js';

// ---------- numbers ----------

const NUMBER_RE = /^([+\-−]?)\s*(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d{1,3}(?: \d{3})+(?:\.\d+)?|\d+(?:\.\d+)?|\d*\.\d+)\s*(.*)$/;

// "1,500 gpm" → 1500, "+30 %" → 30, "1.35×" → 1.35, " 60 s " → 60. A number with a unit or a
// word after it is fine; anything else ("30 to 40", "1,50", "abc", "") is null. Fractions
// too, as the guide writes clearances: "1/8 in." → 0.125, "1 1/2" → 1.5 ("1/0" is null).
// unit: the question's unit, taken off the end first, so a unit with a digit in it ("to 1",
// "ft²") can be typed with the number.
const FRACTION_RE = /^([+\-−]?)\s*(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)\s*(.*)$/;
export function parseNumber(text, unit = '') {
  let s = String(text ?? '').replace(/[   ]/g, ' ').trim();
  if (!s) return null;
  const u = String(unit || '').trim();
  if (u && s.length > u.length && s.toLowerCase().endsWith(u.toLowerCase())) s = s.slice(0, -u.length).trim();
  const fr = s.match(FRACTION_RE);
  if (fr) {
    const [, sign, whole, num, den, rest] = fr;
    if (Number(den) === 0 || /\d/.test(rest)) return null;
    const n = (whole ? Number(whole) : 0) + Number(num) / Number(den);
    return sign && sign !== '+' ? -n : n;
  }
  const m = s.match(NUMBER_RE);
  if (!m || /\d/.test(m[3])) return null;
  const n = Number(m[2].replace(/[ ,]/g, ''));
  if (!Number.isFinite(n)) return null;
  return m[1] && m[1] !== '+' ? -n : n;
}

// ---------- order ----------

// The order the steps are shown in: a seeded shuffle of their indices, never the right order
// itself (a shuffle that lands on it is turned by one).
export function shownOrder(q, seed) {
  const idx = q.steps.map((_, i) => i);
  const out = shuffle(idx, `${seed}:${q.id}`);
  if (out.length > 1 && out.every((v, i) => v === i)) out.push(out.shift());
  return out;
}

// ---------- grading ----------

const sameSet = (a, b) => a.length === b.length && a.every((x) => b.includes(x));

// response: mc { choice }, multi { chosen: [...] }, num { text }, order { order: [step indices
// in the player's order] }. Returns { ok, … } or { invalid: 'nan' | 'empty' } when there is
// nothing to grade yet (no pick, unreadable number, steps not all placed).
export function gradeAnswer(q, response = {}) {
  if (q.type === 'mc') {
    if (!Number.isInteger(response.choice)) return { invalid: 'empty' };
    return { ok: response.choice === q.a, choice: response.choice, answer: q.a };
  }
  if (q.type === 'multi') {
    const chosen = [...new Set(response.chosen || [])].sort((x, y) => x - y);
    if (!chosen.length) return { invalid: 'empty' };
    return {
      ok: sameSet(chosen, q.a),
      chosen,
      answer: [...q.a],
      wrong: chosen.filter((i) => !q.a.includes(i)),
      missed: q.a.filter((i) => !chosen.includes(i)),
    };
  }
  if (q.type === 'num') {
    const value = parseNumber(response.text, q.unit);
    if (value === null) return { invalid: String(response.text ?? '').trim() ? 'nan' : 'empty' };
    return { ok: Math.abs(value - q.a) <= q.tol + 1e-9, value, answer: q.a, tol: q.tol, unit: q.unit };
  }
  if (q.type === 'order') {
    const order = response.order || [];
    const n = q.steps.length;
    const perm = order.length === n && new Set(order).size === n && order.every((i) => Number.isInteger(i) && i >= 0 && i < n);
    if (!perm) return { invalid: 'empty' };
    const inPlace = order.filter((v, i) => v === i).length;
    return { ok: inPlace === q.steps.length, order: [...order], inPlace, total: q.steps.length };
  }
  throw new Error(`Unknown question type ${q.type}`);
}

// ---------- Cite-it and the lookup drills ----------

// A typed chapter or section, normalized: trimmed, lower case, "§" and the words section /
// sec. / chapter / ch. / article / art. (and, for the data sheets and the CFR, data sheet /
// DS / FM Global / FM, the FM Approvals class, and part) dropped from the front, spaces collapsed, no trailing full stop.
const PREFIX_RE = /^(?:section|sec|chapter|ch|article|art|data\s*sheet|ds|fm\s+global|fm|approvals?|class|part|no)(?![a-z])\.?\s*/;
export function normalizeCite(text) {
  let s = String(text ?? '')
    .toLowerCase()
    .replace(/[   ]/g, ' ')
    .replace(/§/g, ' ')
    .trim();
  for (let i = 0; i < 6; i++) {
    const next = s.replace(PREFIX_RE, '').trim();
    if (next === s) break;
    s = next;
  }
  return s
    .replace(/\s*\(\s*/g, '(')
    .replace(/\s*\)\s*/g, ')')
    .replace(/\s+/g, ' ')
    .replace(/\.+$/, '')
    .trim();
}

// Is the typed text the expected chapter or section? "Table 14.4.3.2" may be typed with or
// without "Table" (and likewise "Figure"), but only where the section has it.
export function citeMatches(typed, expected) {
  const t = normalizeCite(typed);
  const e = normalizeCite(expected);
  if (!t || !e) return false;
  if (t === e) return true;
  const lead = e.match(/^(table|figure)\s+(.*)$/);
  if (!lead) return false;
  return t === lead[2] || t.replace(/^(?:table|tbl\.?|figure|fig\.?)\s*/, '') === lead[2];
}

// What Cite-it asks for a question, or null when it doesn't run (a know-it question, or a
// lookup whose chapter the writer left null). `books` is the build's display registry
// (data.books): { nfpa72: { name, title, unit, drill } }.
export function citePlan(q, books = {}) {
  if (!q || q.kind !== 'lookup' || !q.cite || q.cite.ch == null) return null;
  const b = books[q.cite.book] || { name: q.cite.book, unit: 'chapter' };
  return { book: q.cite.book, name: b.name, unit: b.unit || 'chapter', ch: q.cite.ch, sec: q.cite.sec ?? null, chapterOnly: q.cite.sec == null };
}

