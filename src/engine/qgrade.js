// Grading for the four question types (src/engine/qschema.js describes them) and Cite-it.
// Every answer is graded by the app: nothing here asks the player to judge themselves.
//
//   mc     right if the chosen index is `a`
//   multi  right only if the chosen set is exactly `a`; says which picks were wrong and
//          which right options were missed
//   num    the typed text is parsed (spaces, thousands commas, a trailing unit, a leading +);
//          right if |x − a| ≤ tol. Text that doesn't read as a number, or a number in another unit
//          ("90 minutes" for seconds), is not a miss: ask again.
//   order  `steps` are shown shuffled (seeded); right only if the whole order matches; says
//          how many steps are in the right place
//
// Cite-it (look-it-up questions, after the answer): first the unit the book registry names
// (chapter, NEC article, FM data sheet), then the exact section. Typed, and normalized the
// same way as the lookup drills' answers.

import { shuffle } from './rng.js';

// ---------- numbers ----------

const NUMBER_RE = /^([+\-−]?)\s*(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d{1,3}(?: \d{3})+(?:\.\d+)?|\d+(?:\.\d+)?|\d*\.\d+)\s*(.*)$/;

// Fractions too, as the guide writes clearances: "1/8 in." → 0.125, "1 1/2" → 1.5.
const FRACTION_RE = /^([+\-−]?)\s*(?:(\d+)\s+)?(\d+)\s*\/\s*(\d+)\s*(.*)$/;

// Ways of writing a unit, each mapped to one spelling. Words not listed only lose a plural s.
const UNIT_WORDS = Object.entries({
  s: 'sec secs second seconds',
  min: 'mins minute minutes',
  h: 'hr hrs hour hours',
  d: 'day days',
  mo: 'mos month months',
  y: 'yr yrs year years',
  in: 'inch inches',
  ft: 'foot feet',
  psi: 'psig',
  gal: 'gals gallon gallons',
  v: 'volt volts vdc vac',
  a: 'amp amps ampere amperes',
  kw: 'kilowatt kilowatts',
  lbf: 'lb lbs pound pounds',
  '%': 'percent pct',
  x: '× time times',
  f: 'fahrenheit',
  c: 'celsius',
  db: 'decibel decibels',
  story: 'stories storey storeys floor floors',
  wg: 'wc water',
  '': 'of lfl lel gauge gage column',
}).reduce((map, [unit, words]) => words.split(' ').reduce((m, w) => m.set(w, unit), map), new Map());

// "Sq. Ft" → "ft2", "gpm per ft²" → "gpm/ft2", "amp-hours" → "ah", "degrees F" → "f".
function normalizeUnit(text) {
  return String(text ?? '')
    .toLowerCase()
    .replace(/²/g, '2')
    .replace(/³/g, '3')
    .replace(/["″”]/g, ' in ')
    .replace(/['′’]/g, ' ft ')
    .replace(/[.,]/g, '')
    .replace(/°|\bdeg(?:rees?)?\b/g, ' ')
    .replace(/-/g, ' ')
    .replace(/:/g, ' to ')
    .replace(/\bparts per million\b/g, 'ppm')
    .replace(/\bfoot ?candles?\b/g, 'fc')
    .replace(/\bper\b|·/g, '/')
    .replace(/\b(?:sq|square) ?(?:ft|foot|feet)\b|\bsf\b/g, 'ft2')
    .replace(/\b(?:cu|cubic) ?(?:ft|foot|feet)\b/g, 'ft3')
    .replace(/[a-zµ×%]+(?!\d)/g, (w) => (UNIT_WORDS.has(w) ? UNIT_WORDS.get(w) : w.length > 3 ? w.replace(/s$/, '') : w))
    .replace(/\s+/g, '')
    .replace(/^gal\/min/, 'gpm')
    .replace(/^ft3\/min/, 'cfm')
    .replace(/^fps$/, 'ft/s');
}

// The number typed, for a question asked in `unit`: { value } or { invalid: 'empty' | 'nan' |
// 'unit' }. "1,500 gpm" → 1500, "+30 %" → 30, " 60 s " → 60. The unit may be left out or written
// another way ("60 seconds"); a different one is 'unit', since the number alone would be graded
// wrongly. With no unit to check, any word may follow. "30 to 40", "1,50", "abc", "1/0" are 'nan'.
export function readNumber(text, unit = '') {
  const s = String(text ?? '').replace(/[\u00a0\u202f\u2009]/g, ' ').trim();
  if (!s) return { invalid: 'empty' };
  let sign, n, rest;
  const fr = s.match(FRACTION_RE);
  if (fr) {
    if (Number(fr[4]) === 0) return { invalid: 'nan' };
    [sign, n, rest] = [fr[1], Number(fr[2] || 0) + Number(fr[3]) / Number(fr[4]), fr[5]];
  } else {
    const m = s.match(NUMBER_RE);
    if (!m) return { invalid: 'nan' };
    [sign, n, rest] = [m[1], Number(m[2].replace(/[ ,]/g, '')), m[3]];
  }
  const typed = normalizeUnit(rest);
  if (typed !== normalizeUnit(unit)) {
    if (/\d/.test(rest)) return { invalid: 'nan' };
    if (unit && typed) return { invalid: 'unit' };
  }
  return { value: sign && sign !== '+' ? -n : n };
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
// in the player's order] }. Returns { ok, … } or { invalid: 'empty' | 'nan' | 'unit' } when there
// is nothing to grade yet (no pick, unreadable number, another unit, steps not all placed).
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
    const { value, invalid } = readNumber(response.text, q.unit);
    if (invalid) return invalid === 'unit' ? { invalid, unit: q.unit } : { invalid };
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

