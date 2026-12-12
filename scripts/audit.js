#!/usr/bin/env node
// scripts/audit.js — accuracy audit for ENERGIZE.
//
//   node scripts/audit.js                       → audit-report.md and VERIFY.md in the repo root; exit 1 if there are findings
//   node scripts/audit.js --review              → also append the fuzzy review notes (paraphrased steps, etc.)
//   node scripts/audit.js --question 5.4-07     → print every fact the audit extracted from one question and where it found it
//   node scripts/audit.js --out <file>          → write the report there (VERIFY.md goes beside it, or to --verify-out <file>)
//
// For every question in the bank (src/data/questions/NN.json) the audit extracts the facts it
// states (numbers with their units, section references, identifiers) and looks for each one,
// verbatim or trivially reformatted (1,560 = 1560, 24-hour = 24 h, "annually" = every 1 yr / 12 mo,
// a table cell's unit taken from its column header), first in the section the question's `source`
// names (in content/study-guide.md or content/bcxp-guide.md), then in the whole file. What a
// question grades must be in its own section; the rules are under "The question bank" below.
// Look-it-up questions are checked against the lookup tables (src/data/lookups/), whose entries
// scripts/lookups.js checks against the evidence rows.
//
// Every practice item in src/data/exam.json is checked against the BCxP guide: its source
// resolves; the numbers, references and identifiers in its stem, key and rationale are in the
// guide (the key's in its own section); each blueprint task has twice its exam count; no answer
// position and no "longest option" habit gives the key away. Items whose key rests on a ⚑ line
// are listed.
//
// The v2 cards (src/data/cards/) are no longer audited: the questions were converted from them, and
// they stay only as the source the questions' `from` ids name.
//
// VERIFY.md gathers everything still to be confirmed: the guides' "To verify" lists, the questions
// marked confirmInEdition, the practice items resting on ⚑ facts, and the citations checked only
// against an NFPA draft report.
//
// scripts/audit-allow.json lists the items that are deliberately not guide facts (hypothetical
// readings in a situation, a worked calculation's givens and results), each with a reason.
// They are counted in the report, never hidden.

import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { plainText } from '../tools/markdown.js';
import { SOURCE_SEP, BOOKS, lookupId, taskTarget, validateOutline, validateQuestions } from '../src/engine/qschema.js';
import { EXAM_FILE } from '../tools/bank.js';
import { normalizeText } from '../src/engine/grader.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const argv = process.argv.slice(2);
const flag = (name) => argv.includes(name);
const opt = (name, dflt) => {
  const i = argv.indexOf(name);
  return i >= 0 ? argv[i + 1] : dflt;
};

// ---------------------------------------------------------------------------
// Source documents → sections
// ---------------------------------------------------------------------------

function cleanLine(l) {
  return l
    .replace(/&#91;/g, '[')
    .replace(/&#93;/g, ']')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/\[([^\]]+)\]\(https?:[^)\s]+\)/g, '$1') // links → their text
    .replace(/\\([\\`*_{}\[\]()#+\-.!~|&<>])/g, '$1')
    .replace(/\*/g, '')
    .replace(/(\d)½/g, '$1.5')
    .replace(/½/g, '0.5');
}

const SMALL = {
  zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10,
  eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19,
  twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90,
};
const MULT = { hundred: 100, thousand: 1000, million: 1e6, billion: 1e9 };
const NUMWORDS = [...Object.keys(SMALL), ...Object.keys(MULT), 'half'].join('|');
const NUMWORD_RE = new RegExp(`\\b((?:(?:${NUMWORDS})(?:[\\s-]+(?=(?:${NUMWORDS})\\b)|\\b))+)`, 'gi');

function parseNumberWords(words) {
  let total = 0;
  let cur = 0;
  for (const w of words) {
    const lw = w.toLowerCase();
    if (lw in SMALL) cur += SMALL[lw];
    else if (lw === 'hundred') cur = (cur || 1) * 100;
    else if (lw in MULT) {
      cur = (cur || 1) * MULT[lw];
      total += cur;
      cur = 0;
    } else if (lw === 'half') cur += 0.5;
  }
  return total + cur;
}

// "sixteen nodes and about fifteen hundred devices" → "16 nodes and about 1500 devices"
export function wordsToDigits(text) {
  return String(text).replace(NUMWORD_RE, (m) => {
    const words = m.trim().split(/[\s-]+/).filter(Boolean);
    if (words.length === 1 && words[0].toLowerCase() === 'half') return m;
    const v = parseNumberWords(words);
    const trailing = m.match(/\s+$/)?.[0] || '';
    return `${v}${trailing}`;
  });
}

function loadDoc(file) {
  const raw = readFileSync(join(ROOT, file), 'utf8').replace(/\r\n?/g, '\n');
  const rawLines = raw.split('\n');
  const lines = rawLines.map(cleanLine);
  const heads = [];
  rawLines.forEach((l, i) => {
    const m = l.match(/^(#{1,6})\s+(.*?)\s*#*\s*$/);
    if (m) heads.push({ level: m[1].length, text: plainText(m[2]), line: i });
  });
  const sections = heads.map((h, k) => {
    let end = rawLines.length;
    for (let j = k + 1; j < heads.length; j++) {
      if (heads[j].level <= h.level) {
        end = heads[j].line;
        break;
      }
    }
    return { ...h, file, start: h.line, end };
  });
  return { file, rawLines, lines, sections };
}

const DOCS = [loadDoc('content/study-guide.md'), loadDoc('content/bcxp-guide.md')];
const SECTION_BY_HEADING = new Map();
for (const d of DOCS) for (const s of d.sections) if (!SECTION_BY_HEADING.has(s.text)) SECTION_BY_HEADING.set(s.text, s);
// No sources beyond the two guides: every fact on a card, follow-ups included, is a guide fact.
const EXTRA_DOCS = [];
const docOf = (file) => DOCS.find((d) => d.file === file) || EXTRA_DOCS.find((d) => d.file === file);

const isTableRow = (raw) => /^\s*\|/.test(raw);
const isSeparatorRow = (raw) => /^\s*\|?\s*:?-{3,}/.test(raw) && /^[\s|:\-]+$/.test(raw);
const splitCells = (text) => text.replace(/^\s*\|/, '').replace(/\|\s*$/, '').split('|').map((c) => c.trim());

// Frequency words → the numbers a card may render them as.
const FREQ = [
  [/\b(?:annual(?:ly)?|yearly|every year|each year|per year)\b/i, [['1', 'yr'], ['12', 'mo']]],
  [/\bsemi-?annual(?:ly)?\b|\btwice a year\b/i, [['6', 'mo'], ['2', 'yr']]],
  [/\bmonthly\b|\bevery month\b|\beach month\b/i, [['1', 'mo']]],
  [/\bquarterly\b/i, [['3', 'mo']]],
  [/\bweekly\b|\bevery week\b|\beach week\b/i, [['1', 'wk']]],
  [/\bdaily\b|\bevery day\b/i, [['1', 'day']]],
  [/\bhalf\b/i, [['0.5', null], ['50', '%']]],
];

// A scope is an ordered set of (file, line index) pairs with cached extraction.
const scopeCache = new Map();
function makeScope(file, idxs, label) {
  const key = `${file}:${idxs.join(',')}:${label}`;
  if (scopeCache.has(key)) return scopeCache.get(key);
  const doc = docOf(file);
  const lines = idxs.map((i) => ({ i, raw: doc.rawLines[i], plain: doc.lines[i], text: wordsToDigits(doc.lines[i]) }));
  const scope = { file, label, lines };
  scope.text = lines.map((l) => l.text).join('\n');
  scope.plainText = lines.map((l) => l.plain).join('\n');
  scope.norm = normalizeText(scope.text.replace(/\n/g, ' '));
  scope.normPlain = normalizeText(scope.plainText.replace(/\n/g, ' '));
  scope.values = new Set();
  scope.pairs = new Set();
  scope.refs = new Set();
  scope.idents = new Set();
  let header = null; // column units of the table we are inside
  scope.byLine = lines.map((l, k) => {
    let toks;
    if (isTableRow(l.raw)) {
      const next = lines[k + 1];
      if (next && isSeparatorRow(next.raw)) {
        header = splitCells(l.text).map((h) => unitInText(h));
        toks = extractTokens(l.text);
      } else if (isSeparatorRow(l.raw)) {
        toks = [];
      } else {
        toks = [];
        splitCells(l.text).forEach((cell, j) => {
          for (const t of extractTokens(cell)) {
            if (t.kind === 'num' && !t.unit && header && header[j]) {
              t.unit = header[j].unit;
              t.unitKind = header[j].kind;
              t.fromHeader = true;
            }
            toks.push(t);
          }
        });
      }
    } else {
      header = null;
      toks = extractTokens(l.text);
    }
    for (const [re, adds] of FREQ) if (re.test(l.text)) for (const [v, u] of adds) toks.push({ kind: 'num', text: l.text.match(re)[0], value: v, unit: u, unitKind: u ? 'measure' : null, synthetic: true });
    for (const t of toks) {
      if (t.kind === 'num') {
        scope.values.add(t.value);
        if (t.unit) scope.pairs.add(`${t.value}|${t.unit}`);
      } else if (t.kind === 'ref') {
        scope.refs.add(t.text.toLowerCase());
        for (const d of t.text.match(/\d+(?:\.\d+)?/g) || []) scope.values.add(canon(d));
      } else if (t.kind === 'ident') {
        scope.idents.add(t.text.toLowerCase());
        for (const d of t.text.match(/\d+(?:\.\d+)?/g) || []) scope.values.add(canon(d));
      }
    }
    return toks;
  });
  scopeCache.set(key, scope);
  return scope;
}

function sectionScope(section) {
  const idxs = [];
  for (let i = section.start; i < section.end; i++) idxs.push(i);
  return makeScope(section.file, idxs, section.text);
}

function fileScope(file) {
  const doc = docOf(file);
  return makeScope(file, doc.lines.map((_, i) => i), file);
}

let bothScope = null;
// Everything in both files (hooks are mnemonic and may pull a number from anywhere).
function allScope() {
  if (bothScope) return bothScope;
  const parts = DOCS.map((d) => fileScope(d.file));
  bothScope = {
    file: '*',
    label: 'both files',
    lines: parts.flatMap((p) => p.lines),
    text: parts.map((p) => p.text).join('\n'),
    plainText: parts.map((p) => p.plainText).join('\n'),
    norm: parts.map((p) => p.norm).join(' '),
    normPlain: parts.map((p) => p.normPlain).join(' '),
    values: new Set(parts.flatMap((p) => [...p.values])),
    pairs: new Set(parts.flatMap((p) => [...p.pairs])),
    refs: new Set(parts.flatMap((p) => [...p.refs])),
    idents: new Set(parts.flatMap((p) => [...p.idents])),
    byLine: parts.flatMap((p) => p.byLine),
  };
  return bothScope;
}
const isFileScope = (s) => s.label === s.file || s.label === 'both files';

// Resolve "Heading › sub-heading or bold label or table or list number or table row" to
// { section, sub (scope or null), missing: [labels that did not resolve] }.
function resolveSource(source) {
  const segs = String(source || '')
    .split(SOURCE_SEP)
    .map((s) => s.trim())
    .filter(Boolean);
  const section = SECTION_BY_HEADING.get(segs[0]);
  if (!section) return { section: null, sub: null, missing: segs };
  let cur = section;
  let sub = null;
  const missing = [];
  for (const seg of segs.slice(1)) {
    const asHeading = SECTION_BY_HEADING.get(seg);
    if (asHeading && asHeading.file === cur.file && asHeading.start >= cur.start && asHeading.end <= cur.end) {
      cur = asHeading;
      sub = null;
      continue;
    }
    const found = findLabel(cur, seg, sub);
    if (found) sub = found;
    else missing.push(seg);
  }
  return { section: cur, sub, missing };
}

function findLabel(section, label, within = null) {
  const doc = docOf(section.file);
  const lab = label.replace(/[.:]+$/, '').trim().toLowerCase();
  const idxs = within ? within.lines.map((l) => l.i) : [];
  if (!within) for (let i = section.start + 1; i < section.end; i++) idxs.push(i);
  if (lab === 'table') {
    const t = idxs.filter((i) => isTableRow(doc.rawLines[i]));
    return t.length ? makeScope(section.file, t, `${section.text} › table`) : null;
  }
  const num = lab.match(/^(\d+)(?:[.)]|$)/);
  if (num) {
    const start = idxs.find((i) => new RegExp(`^\\s*${num[1]}[.)]\\s`).test(doc.rawLines[i]));
    if (start == null) return null;
    const out = [start];
    for (let j = start + 1; j < section.end && /^\s{2,}\S/.test(doc.rawLines[j]); j++) out.push(j);
    return makeScope(section.file, out, `${section.text} › ${label}`);
  }
  // A table row whose first cell is the label ("Facts to know cold › Dropped").
  const row = idxs.find((i) => isTableRow(doc.rawLines[i]) && !isSeparatorRow(doc.rawLines[i]) && normalizeText(splitCells(doc.lines[i])[0]) === normalizeText(lab));
  if (row != null) return makeScope(section.file, [row], `${section.text} › ${label}`);
  const start = idxs.find((i) => {
    const t = doc.lines[i].trim().toLowerCase();
    return t.startsWith(lab) || t.replace(/^(\d+[.)]|[-*])\s+/, '').startsWith(lab);
  });
  if (start == null) return null;
  const out = [start];
  for (let j = start + 1; j < section.end; j++) {
    const r = doc.rawLines[j];
    if (/^\*\*/.test(r) || /^#/.test(r)) break; // next bold label or heading
    if (within && !idxs.includes(j)) break;
    out.push(j);
  }
  return makeScope(section.file, out, `${section.text} › ${label}`);
}

// ---------------------------------------------------------------------------
// Token extraction: numbers (+units), section refs, identifiers
// ---------------------------------------------------------------------------

// [pattern, canonical, kind]. Order matters: longer / more specific first.
const UNIT_DEFS = [
  ['%\\s*/\\s*ft', '%/ft', 'measure'],
  ['%|percent|per cent', '%', 'measure'],
  ['psi\\s*/\\s*ft', 'psi/ft', 'measure'],
  ['psig?', 'psi', 'measure'],
  ['gpm\\s*/\\s*(?:ft²|ft2|sq\\.? ?ft)', 'gpm/ft2', 'measure'],
  ['gpm', 'gpm', 'measure'],
  ['gph', 'gph', 'measure'],
  ['cfm\\s*/\\s*(?:ft²|ft2|sq\\.? ?ft)', 'cfm/ft2', 'measure'],
  ['cfm', 'cfm', 'measure'],
  ['ft\\s*/\\s*s(?:ec)?', 'ft/s', 'measure'],
  ['ft\\s*/\\s*min', 'ft/min', 'measure'],
  ['ft²|ft2|sq\\.? ?ft|square[ -]f(?:ee|oo)t', 'ft2', 'measure'],
  ['ft|feet|foot', 'ft', 'measure'],
  ['in\\.? ?w\\.? ?c\\.?|inch(?:es)? (?:of )?water(?: column)?|in\\. of water', 'inwc', 'measure'],
  ['in\\.|inch(?:es)?', 'in', 'measure'],
  ['lbf|pounds?(?:-force)?', 'lbf', 'measure'],
  ['kW\\s*/\\s*s²', 'kW/s2', 'measure'],
  ['kWh', 'kWh', 'measure'],
  ['kW', 'kW', 'measure'],
  ['MW', 'MW', 'measure'],
  ['GW', 'GW', 'measure'],
  ['gal(?:lons?)?', 'gal', 'measure'],
  ['µm|um|microns?', 'um', 'measure'],
  ['cd', 'cd', 'measure'],
  ['dBA?', 'dB', 'measure'],
  ['V|volts?', 'V', 'measure'],
  ['Hz', 'Hz', 'measure'],
  ['AWG', 'awg', 'measure'],
  ['°\\s*F', 'F', 'measure'],
  ['h|hrs?|hours?', 'h', 'measure'],
  ['s|secs?|seconds?', 's', 'measure'],
  ['min|mins?|minutes?', 'min', 'measure'],
  ['ms', 'ms', 'measure'],
  ['yrs?|years?', 'yr', 'measure'],
  ['months?', 'mo', 'measure'],
  ['weeks?|wks?', 'wk', 'measure'],
  ['days?', 'day', 'measure'],
  ['[Aa]ir [Cc]hanges(?: per (?:hour|minute)| an hour| / hour|/h|/hr)?|ACH', 'ach', 'measure'],
  ['pipe diameters?', 'pd', 'measure'],
  ['turns?', 'turn', 'count'],
  ['sprinklers?', 'sprinkler', 'count'],
  ['spares?', 'spare', 'count'],
  ['detectors?', 'detector', 'count'],
  ['nodes?', 'node', 'count'],
  ['devices?', 'device', 'count'],
  ['people|persons?|techs?', 'people', 'count'],
  ['parts?', 'part', 'count'],
  ['towers?', 'tower', 'count'],
  ['floors?', 'floor', 'count'],
  ['modules?', 'module', 'count'],
  ['items?', 'item', 'count'],
  ['questions?', 'question', 'count'],
  ['steps?', 'step', 'count'],
  ['levels?', 'level', 'count'],
  ['starts?', 'start', 'count'],
  ['belts?', 'belt', 'count'],
  ['designs?', 'design', 'count'],
  ['variations?', 'variation', 'count'],
  ['networks?', 'network', 'count'],
  ['stories|story', 'story', 'count'],
  ['beats?', 'beat', 'count'],
  ['hydrants?', 'hydrant', 'count'],
  ['batter(?:y|ies)', 'battery', 'count'],
  ['heads?', 'head', 'count'],
  ['holes?', 'hole', 'count'],
  ['pipes?', 'pipe', 'count'],
  ['zones?', 'zone', 'count'],
  ['cylinders?', 'cylinder', 'count'],
  ['nozzles?', 'nozzle', 'count'],
  ['generators?', 'generator', 'count'],
  ['panels?', 'panel', 'count'],
  ['sites?', 'site', 'count'],
  ['halls?', 'hall', 'count'],
  ['words?', 'word', 'count'],
];
const UNITS = UNIT_DEFS.map(([p, c, k]) => [new RegExp(`^\\s*-?\\s*(?:${p})(?![A-Za-z])`), c, k, p]);
// Units that are unambiguous anywhere in a label; the rest (min, s, h, V, in, ft, cd, yr…) must end the label.
const UNAMBIGUOUS = new Set(['%/ft', '%', 'psi/ft', 'psi', 'gpm/ft2', 'gpm', 'gph', 'cfm/ft2', 'cfm', 'ft/s', 'ft/min', 'ft2', 'inwc', 'lbf', 'kW/s2', 'kWh', 'kW', 'MW', 'GW', 'gal', 'um', 'dB', 'Hz', 'awg', 'F', 'ach', 'pd']);

function unitAfter(text, pos) {
  const rest = text.slice(pos, pos + 40);
  for (const [re, canon, kind] of UNITS) {
    const m = rest.match(re);
    if (m) return { unit: canon, kind, len: m[0].length };
  }
  return null;
}

// The unit a table header cell carries: "Air changes / hour" → ach (not h), "ft² per detector or hole" → ft2
// (a measurement beats a count noun; among measurements the longest match wins).
function unitInText(text) {
  const t = String(text || '');
  let best = null;
  for (const [, canon, kind, src] of UNITS) {
    const m = t.match(new RegExp(`(^|[^A-Za-z])(${src})(?![A-Za-z])`));
    if (!m) continue;
    const score = (kind === 'measure' ? 1000 : 0) + m[2].length;
    if (!best || score > best.score) best = { unit: canon, kind, score };
  }
  return best ? { unit: best.unit, kind: best.kind } : null;
}

export function canon(n) {
  const v = Number(String(n).replace(/,/g, ''));
  return Number.isFinite(v) ? String(v) : null;
}

const TOKEN_RE = /[A-Za-z]+-\d[\dA-Za-z.,\-–—/]*|[A-Za-z]+\d[\dA-Za-z.,\-–—/]*|\d[\dA-Za-z.,\-–—/]*/g;
const isYear = (v) => Number(v) >= 1900 && Number(v) <= 2100 && Number.isInteger(Number(v));

// Returns [{ kind: 'num'|'ref'|'ident', text, value?, unit?, unitKind?, index }]
export function extractTokens(input, { words = true } = {}) {
  const halves = String(input ?? '').replace(/(\d)½/g, '$1.5').replace(/½/g, '0.5');
  const text = words ? wordsToDigits(halves) : halves;
  const out = [];
  let m;
  TOKEN_RE.lastIndex = 0;
  while ((m = TOKEN_RE.exec(text))) {
    let tok = m[0].replace(/[.,/\-–—]+$/, '');
    if (!tok) continue;
    const start = m.index;
    const after = start + tok.length;
    // Letter-led: acronym identifiers stay whole (HFC-227ea, IG-541, FK-5-1-12, EST3, L4);
    // an English word glued to a number is just the number ("regulated-24", "Point-3").
    if (/^[A-Za-z]/.test(tok)) {
      const lm = tok.match(/^([A-Za-z]+)-(.*)$/);
      if (lm && !/^[A-Z][A-Z0-9]*$/.test(lm[1])) {
        for (const part of lm[2].split(/[-–—/]/).filter(Boolean)) pushNumberish(out, part, start, null, text, after);
        continue;
      }
      for (const p of tok.split(/[–—]/).filter(Boolean)) out.push({ kind: 'ident', text: p, index: start });
      continue;
    }
    // Edition tags and hyphenated references: 13-2022, 72-2019, 5-32, 60335-2-40.
    if (/^\d+(?:\.\d+)?-\d/.test(tok) && !/[–—]/.test(tok) && !/-[A-Za-z]/.test(tok)) {
      out.push({ kind: 'ref', text: tok, index: start });
      continue;
    }
    // "95/5", "13/24", "5/60" → two numbers.
    if (/^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/.test(tok)) {
      for (const p of tok.split('/')) pushNumberish(out, p, start, null, text, after);
      continue;
    }
    // Ranges: 0.10–0.35, 2–30, 90–120, 300,000–400,000, $220–300k
    if (/[–—]|(?<=\d)-(?=\d)/.test(tok)) {
      const parts = tok.split(/[–—]|(?<=\d)-(?=\d)/).filter(Boolean);
      const u = unitAfter(text, after);
      const before = out.length;
      for (const p of parts) pushNumberish(out, p, start, u, text, after);
      const added = out.slice(before);
      const money = added.find((t) => t.kind === 'num' && /^[KMB]$/.test(t.unit || ''));
      if (money) for (const t of added) if (t.kind === 'num' && !t.unit) t.unit = money.unit, (t.unitKind = 'measure');
      continue;
    }
    pushNumberish(out, tok, start, null, text, after);
  }
  return out;
}

function pushNumberish(out, tok, start, rangeUnit, text, after) {
  tok = tok.replace(/[.,]+$/, '');
  if (!tok) return;
  // "$830M" "7.5B" "300k" → number with a money suffix as its unit
  const money = tok.match(/^(\d+(?:,\d{3})*(?:\.\d+)?)([kKMB])$/);
  if (money) return out.push({ kind: 'num', text: tok, value: canon(money[1]), unit: money[2].toUpperCase(), unitKind: 'measure', index: start });
  if (/^\d+(?:\.\d+){2,}[A-Za-z]?$/.test(tok)) return out.push({ kind: 'ref', text: tok, index: start });
  let glued = null;
  let num = tok;
  const g = tok.match(/^(\d+(?:,\d{3})*(?:\.\d+)?)-([A-Za-z][A-Za-z.\-]*)$/); // 24-hour, 0.4-volt, 1-in., one-square-foot
  if (g) {
    num = g[1];
    glued = g[2];
  }
  const ord = tok.match(/^(\d+)(?:st|nd|rd|th)$/);
  if (ord) num = ord[1];
  const oneLetter = tok.match(/^(\d{1,3})[A-Za-z]$/); // "2L" in a formula → 2
  if (oneLetter) num = oneLetter[1];
  if (/^\d+(?:,\d{3})*(?:\.\d+)?$/.test(num)) {
    const value = canon(num);
    let u = rangeUnit;
    if (!u && glued) u = unitAfter(glued, 0);
    if (!u && !glued && !ord && !oneLetter) u = unitAfter(text, after);
    if (u && u.unit === 'yr' && isYear(value)) u = null;
    return out.push({ kind: 'num', text: tok, value, unit: u ? u.unit : null, unitKind: u ? u.kind : null, index: start });
  }
  return out.push({ kind: 'ident', text: tok, index: start });
}

// Code reference tokens: "NFPA 13 §29.2.2" → ["nfpa", "13", "29.2.2"]; "FM Data Sheet 5-32" → ["fm", "5-32"].
const REF_STOP = new Set(['section', 'sect', 'sec', 'table', 'tbl', 'chapter', 'ch', 'para', 'paragraph', 'standard', 'std', 'of', 'the', 'and', 'per', 'data', 'sheet', 'approval', 'article', 'art', 'edition', 'ed']);
export function refTokens(s) {
  return String(s ?? '')
    .toLowerCase()
    .replace(/§/g, ' ')
    .replace(/[-–]\s*(19|20)\d\d\b/g, ' ')
    .replace(/\((19|20)\d\d\)/g, ' ')
    .replace(/[^a-z0-9.\-]+/g, ' ')
    .split(' ')
    .map((x) => x.replace(/^[.\-]+|[.\-]+$/g, ''))
    .filter((x) => x && !REF_STOP.has(x));
}

function tokenRe(tok) {
  const esc = tok.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return new RegExp(`(^|[^0-9A-Za-z])${esc}(?![0-9A-Za-z]|\\.\\d)`, 'i');
}

function lineHasAllTokens(line, toks) {
  return toks.every((t) => tokenRe(t).test(line));
}

// "NFPA 13 §29.2.2", "FM Data Sheet 5-32", "IFC 1207.5.5", "UL 9540A", "NFPA 20 Chapter 14", "NFPA 2001 Annex C"
const REF_PHRASE_RE =
  /\b(NFPA|NEC|IFC|IBC|IMC|CFC|UL|FM(?: Data Sheet| Approval Standard| DS)?|ASHRAE|EPA|OSHA)\s+(\d[\dA-Za-z.\-–]*)(?:\s*(?:\([^)]*\)|-\d{4}))?((?:\s*(?:§|Section|Sec\.|Chapter|Ch\.|Table|Tbl\.|Annex|Article|Art\.)\s*[A-Z0-9][\dA-Za-z.\-]*)*)/g;

export function extractRefPhrases(text) {
  const out = [];
  let m;
  REF_PHRASE_RE.lastIndex = 0;
  while ((m = REF_PHRASE_RE.exec(String(text ?? '')))) {
    out.push({ text: m[0].trim(), tokens: refTokens(m[0]), index: m.index });
  }
  return out;
}

// ---------------------------------------------------------------------------
// Locating facts in a scope
// ---------------------------------------------------------------------------

function lineHasValue(scope, li, value) {
  return scope.byLine[li].some((t) => t.kind === 'num' && t.value === value);
}

function unitRe(unit) {
  const entry = UNITS.find(([, c]) => c === unit);
  if (!entry) return null;
  return new RegExp(`(^|[^A-Za-z])(?:${entry[3]})(?![A-Za-z])`);
}

// Returns { level: 'pair'|'line'|'value'|'value-only'|'none', lines }
function findNumber(scope, value, unit) {
  const lines = [];
  for (let li = 0; li < scope.byLine.length; li++) if (lineHasValue(scope, li, value)) lines.push(li);
  // A number that only occurs inside an identifier or a reference (227 in HFC-227ea, 1207 in IFC 1207.5.5).
  if (!lines.length) return { level: !unit && scope.values.has(value) ? 'value' : 'none', lines };
  if (!unit) return { level: 'value', lines };
  if (scope.pairs.has(`${value}|${unit}`)) {
    const l2 = lines.filter((li) => scope.byLine[li].some((t) => t.kind === 'num' && t.value === value && t.unit === unit));
    return { level: 'pair', lines: l2 };
  }
  const ure = unitRe(unit);
  const l3 = lines.filter((li) => ure && ure.test(scope.lines[li].text));
  if (l3.length) return { level: 'line', lines: l3 };
  return { level: 'value-only', lines };
}

function findVerbatim(scope, tok) {
  const re = tokenRe(tok);
  const lines = [];
  scope.lines.forEach((l, li) => {
    if (re.test(l.text) || re.test(l.plain)) lines.push(li);
  });
  return lines;
}

function findRefPhrase(scope, toks) {
  const lines = [];
  scope.lines.forEach((l, li) => {
    if (lineHasAllTokens(l.text, toks)) lines.push(li);
  });
  return lines;
}

// normalizeText keeps ".", "%" and "/" (for 29.2.2, 95%, ft/s); for word matching a period that
// is not inside a number is punctuation.
const normWords = (s) => normalizeText(s).replace(/(?<!\d)\.|\.(?!\d)/g, ' ').replace(/\s+/g, ' ').trim();

const STOP = new Set(['the', 'and', 'for', 'with', 'per', 'that', 'this', 'from', 'into', 'then', 'than', 'are', 'its', 'your', 'you', 'not', 'but', 'all', 'any', 'one', 'each', 'every', 'has', 'have', 'was', 'were', 'will', 'can', 'out', 'off', 'our', 'what', 'how', 'who', 'they', 'them', 'their', 'there', 'where', 'when', 'which', 'before', 'after', 'about', 'against', 'only', 'just', 'also', 'still', 'both']);
const contentWords = (s) => normWords(s).split(' ').filter((w) => w.length >= 3 && !STOP.has(w));
const wordHit = (w, set) => set.has(w) || (w.length >= 4 && [...set].some((x) => x.length >= 4 && (x.startsWith(w) || w.startsWith(x))));

// Where in `scope` does this step or beat live? Bag-of-words against each line.
// Returns { ratio, best: lineIdx, candidates: [{ li, pos }], snippet }.
function locatePhrase(phrase, scope) {
  const words = contentWords(phrase);
  if (!words.length) return { ratio: 1, best: -1, candidates: [], snippet: '' };
  if (!scope.lines.length) return { ratio: 0, best: -1, candidates: [], snippet: '', words: words.length };
  const scored = scope.lines.map((l, li) => {
    const set = new Set(contentWords(l.text));
    const hit = words.filter((w) => wordHit(w, set)).length;
    return { li, ratio: hit / words.length };
  });
  const bestRatio = Math.max(...scored.map((s) => s.ratio));
  const candidates = scored
    .filter((s) => s.ratio > 0 && s.ratio >= Math.max(0.5, bestRatio - 0.15))
    .map(({ li }) => {
      const lineNorm = normWords(scope.lines[li].text);
      const w = longestWindow(phrase, lineNorm);
      return { li, pos: li * 1e6 + (w.positions[0] ?? 0), snippet: w.snippet };
    });
  const best = scored.find((s) => s.ratio === bestRatio);
  return { ratio: bestRatio, best: best ? best.li : -1, candidates, snippet: candidates[0]?.snippet || '', words: words.length };
}

// Longest run of consecutive words of `needle` that appears in `hay` (both normalized).
function longestWindow(needle, hay) {
  const hayNorm = normWords(hay);
  const words = normWords(needle).split(' ').filter(Boolean);
  const total = words.length;
  for (let k = total; k >= 1; k--) {
    for (let i = 0; i + k <= total; i++) {
      const win = words.slice(i, i + k).join(' ');
      if (win.length < 3 && k === 1) continue;
      const re = new RegExp(`(^| )${win.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}( |$)`);
      if (re.test(hayNorm)) {
        const positions = [];
        let from = 0;
        for (;;) {
          const m = hayNorm.slice(from).match(re);
          if (!m) break;
          const at = from + m.index + m[1].length;
          positions.push(at);
          from = at + 1;
        }
        return { words: k, total, positions, snippet: win };
      }
    }
  }
  return { words: 0, total, positions: [], snippet: '' };
}

// ---------------------------------------------------------------------------
// Hedges: "confirm in your edition" and friends
// ---------------------------------------------------------------------------

const HEDGE_RE = /confirm (?:sections?|table numbers?|them|it|the (?:section|table|numbers?)) in (?:your|the) edition|check whether your edition|confirm the edition's wording|confirm (?:in|them in) the edition/i;
const STD_NAME_RE = /\b(NFPA \d+|IBC|IFC|NEC|UL \d+[A-Z]?|FM)\b/g;

function hedgeSpans(doc) {
  // [{ line, cell: string|null }] — a hedged line, or one hedged table cell.
  const spans = [];
  const sourcesSection = doc.sections.find((s) => s.text === 'Sources');
  const blocks = [];
  let cur = null;
  doc.rawLines.forEach((l, i) => {
    if (l.trim()) {
      if (!cur) cur = { start: i, end: i };
      cur.end = i;
    } else if (cur) {
      blocks.push(cur);
      cur = null;
    }
  });
  if (cur) blocks.push(cur);
  const blockOf = (i) => blocks.findIndex((b) => i >= b.start && i <= b.end);
  const addBlock = (b, onlyStandards = null) => {
    for (let i = b.start; i <= b.end; i++) {
      if (onlyStandards && isTableRow(doc.rawLines[i])) {
        const cells = splitCells(doc.lines[i]);
        if (!onlyStandards.some((s) => cells[0].includes(s) || cells.some((c) => c.includes(s)))) continue;
      }
      spans.push({ line: i, cell: null });
    }
  };
  // ⚑ marks a fact whose source could not be confirmed: that line (a table row: the whole row) is hedged.
  const verifySections = doc.sections.filter((x) => /^To verify\b/.test(x.text));
  doc.lines.forEach((l, i) => {
    if (!l.includes('⚑')) return;
    if (sourcesSection && i >= sourcesSection.start && i < sourcesSection.end) return;
    if (verifySections.some((x) => i >= x.start && i < x.end)) return;
    spans.push({ line: i, cell: null });
  });
  doc.lines.forEach((l, i) => {
    if (!HEDGE_RE.test(l)) return;
    if (sourcesSection && i >= sourcesSection.start && i < sourcesSection.end) return;
    if (isTableRow(doc.rawLines[i])) {
      // a table row: only the cell that carries the hedge
      const cell = splitCells(l).find((c) => HEDGE_RE.test(c));
      spans.push({ line: i, cell });
      return;
    }
    const bi = blockOf(i);
    const b = blocks[bi];
    addBlock(b);
    if (/above/i.test(l) && bi > 0) addBlock(blocks[bi - 1], l.match(STD_NAME_RE));
    // A bold label that ends in the hedge — "Generator numbers (NFPA 110 — confirm sections in your edition)" — hedges the list or table under it.
    if ((b.start === b.end || i === b.end) && bi + 1 < blocks.length && /\)\.?$|:\s*$/.test(l.trim())) addBlock(blocks[bi + 1]);
  });
  return spans;
}
const HEDGES = new Map(DOCS.map((d) => [d.file, hedgeSpans(d)]));

// Is every occurrence of this value (within these scope lines) inside a hedged span?
function hedgedIn(scope, lineIdxs, value) {
  if (!lineIdxs.length) return false;
  const spans = HEDGES.get(scope.file) || [];
  return lineIdxs.every((li) => {
    const abs = scope.lines[li].i;
    const hits = spans.filter((s) => s.line === abs);
    if (!hits.length) return false;
    if (hits.some((h) => h.cell === null)) return true;
    const outside = splitCells(scope.lines[li].text)
      .filter((c) => c && !hits.some((h) => h.cell === c))
      .join(' | ');
    return !extractTokens(outside).some((t) => t.kind === 'num' && t.value === value) && !findVerbatimText(outside, value);
  });
}
const findVerbatimText = (text, tok) => tokenRe(tok).test(text);
// Is this line (absolute index in its file) hedged, wholly or in one cell?
const hedgedLineAt = (file, abs) => (HEDGES.get(file) || []).some((s) => s.line === abs);

// ---------------------------------------------------------------------------
// Allowlist
// ---------------------------------------------------------------------------

const ALLOW_PATH = join(ROOT, 'scripts/audit-allow.json');
const ALLOW = existsSync(ALLOW_PATH) ? JSON.parse(readFileSync(ALLOW_PATH, 'utf8')) : [];
const allowUsed = new Map(ALLOW.map((a) => [a, 0]));
function allowed(f) {
  for (const a of ALLOW) {
    if (a.card !== f.card) continue;
    if (a.where && a.where !== f.where && !(f.where || '').startsWith(a.where)) continue;
    if (a.token && !(String(f.token) === a.token || String(f.token).includes(a.token))) continue;
    if (a.kind && a.kind !== f.kind) continue;
    allowUsed.set(a, allowUsed.get(a) + 1);
    return a;
  }
  return null;
}

// ---------------------------------------------------------------------------
// Auditing one card
// ---------------------------------------------------------------------------

const findings = []; // hard findings
const review = []; // fuzzy, informational
const trace = []; // --card mode

function report(f) {
  const a = allowed(f);
  if (a) f.allowed = a;
  findings.push(f);
}

const stripNumbering = (s) => String(s).replace(/^\s*\d{1,2}[.)]\s+/, '');

// Check every token in a piece of text against the scope chain [sub?, section, file].
//   mnemonic: hooks — hyphens and slashes split, only numbers and acronym identifiers are checked, in both files
//   outsideHard: a fact found only outside its own section is a finding (graded facts); otherwise a review note
//   givens: a situation's hypothetical readings — a number need only exist somewhere in the guides, unit or not
//   skip: number values to leave alone (an explanation quoting an option's wrong value)
function checkText(card, where, text, chain, { mnemonic = false, outsideHard = false, givens = false, skip = null } = {}) {
  const fileOnly = mnemonic;
  // Hooks: "200-for-2", "buck-50", "13/24" split at letters and slashes; "5-32" and "29.2.2" stay references;
  // number words are mnemonic wording, not facts ("a quarter-thousand gallons a minute" = 250 gpm).
  const src = mnemonic ? String(text).replace(/(?<=[A-Za-z])[-–—/]|[-–—/](?=[A-Za-z])|(?<=\d)\/(?=\d)/g, ' ') : stripNumbering(text);
  const toks = extractTokens(src, { words: !mnemonic });
  const phrases = mnemonic ? [] : extractRefPhrases(src);
  const covered = new Set();
  const outside = (f) => (outsideHard ? report(f) : review.push(f));
  for (const p of phrases) {
    const res = locateRef(p.tokens, chain, fileOnly);
    trace.push({ card: card.id, where, token: p.text, result: res.level, at: res.at });
    if (res.level === 'none') report({ kind: 'facts', card: card.id, where, token: p.text, detail: `reference not found in ${chain[chain.length - 1].label}` });
    else if (res.level === 'file') outside({ kind: 'outside', card: card.id, where, token: p.text, detail: `reference found only outside its own section (${res.at})` });
    for (const t of toks) if (t.index >= p.index && t.index < p.index + p.text.length) covered.add(t);
  }
  for (const t of toks) {
    if (covered.has(t)) continue;
    if (t.kind === 'num' && skip && skip.has(t.value)) continue;
    if (t.kind === 'num' && givens) {
      const res = locateNumber(t.value, null, chain, true);
      trace.push({ card: card.id, where, token: t.text, result: res.level, at: res.at });
      if (res.level === 'none') report({ kind: 'facts', card: card.id, where, token: t.text, detail: 'number not found anywhere in the guides' });
      continue;
    }
    if (t.kind === 'num') {
      const res = locateNumber(t.value, t.unit, chain, fileOnly);
      trace.push({ card: card.id, where, token: `${t.text}${t.unit ? ` [${t.unit}]` : ''}`, result: res.level, at: res.at });
      const label = `${t.text}${t.unit && !t.text.toLowerCase().includes(t.unit.toLowerCase()) ? ` ${t.unit}` : ''}`;
      if (res.level === 'none') report({ kind: 'facts', card: card.id, where, token: label, detail: `number not found in ${chain[chain.length - 1].label}` });
      else if (res.level === 'value-only') {
        if (t.unitKind === 'measure') report({ kind: 'facts', card: card.id, where, token: label, detail: `${t.value} is in ${res.at} but never with the unit "${t.unit}"` });
        else review.push({ kind: 'unit', card: card.id, where, token: label, detail: `${t.value} is in ${res.at}, the count noun "${t.unit}" is not on the same line` });
      } else if (res.level === 'file') outside({ kind: 'outside', card: card.id, where, token: label, detail: `found only outside its own section (${res.at})` });
    } else if (t.kind === 'ref' || t.kind === 'ident') {
      if (mnemonic && t.kind === 'ident' && !/^[A-Z]{2,}\d|^\d+[A-Z]$/.test(t.text)) continue;
      // Single-letter identifiers (L4, Q11, I3) are checked in the whole file.
      const single = /^[A-Za-z]\d/.test(t.text);
      let res = locateVerbatim(t.text, chain, fileOnly || single);
      // A hook's "20-14" (NFPA 20 Chapter 14) is two numbers if it is not a reference the guide writes.
      if (res.level === 'none' && mnemonic && t.kind === 'ref') {
        const parts = t.text.split(/[-–—.]/).filter(Boolean);
        if (parts.every((p) => locateNumber(canon(p), null, chain, true).level !== 'none')) res = { level: 'ok', at: 'as separate numbers' };
      }
      trace.push({ card: card.id, where, token: t.text, result: res.level, at: res.at });
      if (res.level === 'none') {
        if (t.kind === 'ident' && single) review.push({ kind: 'ident', card: card.id, where, token: t.text, detail: 'identifier not in either source file' });
        else report({ kind: 'facts', card: card.id, where, token: t.text, detail: `${t.kind === 'ref' ? 'section reference' : 'identifier'} not found in ${chain[chain.length - 1].label}` });
      } else if (res.level === 'file' && !single) outside({ kind: 'outside', card: card.id, where, token: t.text, detail: `found only outside its own section (${res.at})` });
    }
  }
}

// Walk the chain: a hit in a section-level scope is 'ok'; a hit only in a file scope is 'file';
// a value seen without its unit anywhere is 'value-only'; otherwise 'none'.
function locateNumber(value, unit, chain, fileOnly) {
  const scopes = fileOnly ? [chain[chain.length - 1]] : chain;
  let valueOnly = null;
  for (const s of scopes) {
    const r = findNumber(s, value, unit);
    if (r.level === 'pair' || r.level === 'line' || r.level === 'value') return { level: isFileScope(s) && !fileOnly ? 'file' : 'ok', at: s.label, lines: r.lines, scope: s };
    if (r.level === 'value-only' && !valueOnly) valueOnly = { level: 'value-only', at: s.label, lines: r.lines, scope: s };
  }
  return valueOnly || { level: 'none', at: null };
}

function locateVerbatim(tok, chain, fileOnly) {
  const scopes = fileOnly ? [chain[chain.length - 1]] : chain;
  for (const s of scopes) {
    const lines = findVerbatim(s, tok);
    if (lines.length) return { level: isFileScope(s) && !fileOnly ? 'file' : 'ok', at: s.label, lines, scope: s };
  }
  return { level: 'none', at: null };
}

function locateRef(toks, chain, fileOnly) {
  const scopes = fileOnly ? [chain[chain.length - 1]] : chain;
  for (const s of scopes) {
    const lines = findRefPhrase(s, toks);
    if (lines.length) return { level: isFileScope(s) && !fileOnly ? 'file' : 'ok', at: s.label, lines, scope: s };
  }
  return { level: 'none', at: null };
}

// ---------------------------------------------------------------------------
// The question bank (src/data/questions/NN.json) and the lookup tables it cites
// ---------------------------------------------------------------------------
// Every question names its guide section in `source`. What it grades (the right option or options,
// the order steps, a number answer with its unit) must be found in that section, or in the
// sub-label the source names; found only elsewhere in the guides is a finding. In a "one line is
// wrong" question the key is the planted error, so the other options (the true lines) are checked. The situation and
// the question may carry hypothetical readings, so their numbers need only exist somewhere in the
// guides (section references and identifiers must be found). The explanation's facts must be in
// the guides, or be a number one of the options states (the tempting wrong value it explains).
// Distractors are wrong on purpose and are not checked as fact.
//
// A question whose graded fact sits only on a hedged (⚑) line carries confirmInEdition. A
// look-it-up question's section rests on a lookup entry that is not ⚑, its ref is that entry's
// citation, and nothing it shows before Cite-it (the situation, question, options, steps and
// explanation) names the section, or the FM data sheet or class. A number question never states
// its own answer. Across the bank: no answer position above 35% of the four-option questions, the
// right answer the only longest (or only shortest) option in at most 35% of mc questions, no
// question repeated, and every task at its targets (src/engine/qschema.js taskTarget).

const QUESTIONS_DIR = join(ROOT, 'src/data/questions');
const LOOKUPS_DIR = join(ROOT, 'src/data/lookups');
const readDir = (dir, re) => (existsSync(dir) ? readdirSync(dir).filter((f) => re.test(f)).sort() : []);
const loadQuestions = () => readDir(QUESTIONS_DIR, /^\d{2}\.json$/).flatMap((f) => JSON.parse(readFileSync(join(QUESTIONS_DIR, f), 'utf8')));
const loadLookups = () => readDir(LOOKUPS_DIR, /\.json$/).flatMap((f) => JSON.parse(readFileSync(join(LOOKUPS_DIR, f), 'utf8')));
const escRe = (s) => String(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const CITE_UNIT_RE = { chapter: '(?:Chapter|Ch\\.)', article: '(?:Article|Art\\.)', 'data sheet': '(?:Data Sheet|DS)', class: 'Class' };

// "One line in this record is wrong. Which one?": the key is the planted wrong line, and the other
// options are the true lines the student reads past, so those are what the question asserts.
const PLANTED_RE = /\b(line|entry|step|item|setting|reading)\b[^?]*\b(wrong|not acceptable|incorrect|does not belong|is off)\b/i;
const isPlanted = (q) => q.type === 'mc' && PLANTED_RE.test(q.q);

// The texts a question grades: [where, text].
function gradedTexts(q) {
  if (isPlanted(q)) return q.opts.map((o, i) => [`opts[${i}] (a true line)`, o]).filter((_, i) => i !== q.a);
  if (q.type === 'mc' && Array.isArray(q.opts)) return [['key', q.opts[q.a]]];
  if (q.type === 'multi' && Array.isArray(q.opts) && Array.isArray(q.a)) return q.a.map((i) => [`key[${i}]`, q.opts[i]]);
  if (q.type === 'order' && Array.isArray(q.steps)) return q.steps.map((s, i) => [`steps[${i}]`, s]);
  if (q.type === 'num') return [['answer', `${q.a}${q.unit ? ` ${q.unit}` : ''}`]];
  return [];
}

function auditQuestion(q, lookups) {
  const item = { id: q.id };
  const { section, sub, missing } = resolveSource(q.source);
  if (!section) {
    report({ kind: 'source', card: q.id, where: 'source', token: q.source, detail: 'first segment is not a heading in either guide' });
    return;
  }
  for (const m of missing) report({ kind: 'source', card: q.id, where: 'source', token: m, detail: `label not found under "${section.text}"` });
  const sec = sectionScope(section);
  const fil = fileScope(section.file);
  const chain = sub ? [sub, sec, fil, allScope()] : [sec, fil, allScope()];
  const home = sub || sec;

  // The situation and the question: hypothetical readings allowed, but every number exists somewhere.
  if (q.lead) checkText(item, 'lead', q.lead, chain, { givens: true });
  checkText(item, 'q', q.q, chain, { givens: true });

  // What is graded: in the question's own section.
  const graded = gradedTexts(q);
  for (const [where, text] of graded) checkText(item, where, text, chain, { outsideHard: !isPlanted(q) });

  // The explanation: guide facts, or a number an option or the situation states.
  const optionValues = new Set([...(q.opts || []), q.lead || '', q.q].flatMap((o) => extractTokens(stripNumbering(o)).filter((t) => t.kind === 'num').map((t) => t.value)));
  checkText(item, 'ex', q.ex, chain, { skip: optionValues });

  // A number question never states its own answer.
  if (q.type === 'num' && typeof q.a === 'number') {
    const ans = extractTokens(`${q.a}${q.unit ? ` ${q.unit}` : ''}`).find((t) => t.kind === 'num');
    for (const [where, text] of [['lead', q.lead], ['q', q.q]]) {
      if (ans && text && extractTokens(text).some((t) => t.kind === 'num' && t.value === ans.value && (!t.unit || !ans.unit || t.unit === ans.unit))) report({ kind: 'giveaway', card: q.id, where, token: String(q.a), detail: 'the question states its own answer' });
    }
  }

  // Order: the steps follow the guide's sequence (where the guide lists them in one place).
  if (q.type === 'order' && Array.isArray(q.steps)) checkOrder(q, home, sec);

  // Hedges: a graded number found only on ⚑ lines → confirmInEdition.
  let hedged = null;
  let touches = false;
  // Digits only (number words such as "one" are prose), not inside a standard's name ("NFPA 51B"), and
  // hedged only if every line of the section that carries the value is ⚑.
  for (const [, text] of graded) {
    const plainKey = stripNumbering(text);
    const refs = extractRefPhrases(plainKey);
    for (const t of extractTokens(plainKey, { words: false })) {
      if (t.kind !== 'num' || isYear(t.value) || refs.some((r) => t.index >= r.index && t.index < r.index + r.text.length)) continue;
      const lines = findNumber(sec, t.value, t.unit).lines;
      if (!lines.length) continue;
      if (lines.some((li) => hedgedLineAt(sec.file, sec.lines[li].i))) touches = true;
      if (!hedged && hedgedIn(sec, lines, t.value)) hedged = { token: t.text, line: sec.lines[lines[0]].plain.trim() };
    }
    // A phrase drawn from a ⚑ line counts as touching the hedge (for the review note), not as resting on it:
    // the ⚑ marks a value or a section number still to confirm, which the number check above catches.
    const loc = locatePhrase(text, home);
    if (loc.ratio >= 0.75 && loc.best >= 0 && hedgedLineAt(home.file, home.lines[loc.best].i)) touches = true;
  }
  // A look-it-up question whose section rests on a checked (not ⚑) lookup entry is confirmed for that
  // edition, even where the guide's row also carries a ⚑ for another edition's number.
  const restsOnEntry = q.kind === 'lookup' && q.cite && q.cite.sec && lookups.has(lookupId(q.cite.book, q.cite.sec, q.cite.ch)) && lookups.get(lookupId(q.cite.book, q.cite.sec, q.cite.ch)).status !== 'flag';
  if (hedged && !q.confirmInEdition && !restsOnEntry) report({ kind: 'hedge', card: q.id, where: 'confirmInEdition', token: hedged.token, detail: `graded, and only on ⚑ lines ("${hedged.line.slice(0, 100)}"); set confirmInEdition (a look-it-up question then cites the chapter only)` });
  if (q.confirmInEdition && !touches) review.push({ kind: 'hedge', card: q.id, where: 'confirmInEdition', token: q.ref || '', detail: 'confirmInEdition is set, but no line this question draws from carries ⚑' });

  // A know-it question's ref: the standard and section are on one line of the guide.
  if (q.kind === 'know' && q.ref && /§|\bTable\b/.test(q.ref)) {
    const res = locateRef(refTokens(q.ref), chain, false);
    if (res.level === 'none') report({ kind: 'facts', card: q.id, where: 'ref', token: q.ref, detail: 'standard and section never on one line of the guides' });
    else if (res.level === 'file') review.push({ kind: 'outside', card: q.id, where: 'ref', token: q.ref, detail: `found only outside the question's section (${res.at})` });
  }

  // Look-it-up: the cite rests on a lookup entry, and nothing shown before Cite-it gives it away.
  if (q.kind === 'lookup' && q.cite && BOOKS[q.cite.book]) {
    const c = q.cite;
    const book = BOOKS[c.book];
    if (c.sec) {
      const e = lookups.get(lookupId(c.book, c.sec, c.ch));
      if (!e) report({ kind: 'lookup', card: q.id, where: 'cite', token: `${c.book} ${c.sec}`, detail: 'no lookup entry for this section' });
      else {
        if (e.status === 'flag') report({ kind: 'lookup', card: q.id, where: 'cite', token: e.id, detail: 'the entry is ⚑ (chapter level only): cite the chapter and set confirmInEdition' });
        if (q.ref !== e.evidence) report({ kind: 'lookup', card: q.id, where: 'ref', token: q.ref, detail: `the ref is the entry's citation: "${e.evidence}"` });
      }
    } else if (c.ch != null && ![...lookups.values()].some((e) => e.book === c.book && e.ch === c.ch)) review.push({ kind: 'lookup', card: q.id, where: 'cite', token: `${c.book} ${c.ch}`, detail: `no lookup entry in ${book.unit} ${c.ch}` });
    const shown = [q.lead, q.q, ...(q.opts || []), ...(q.steps || []), q.ex].filter(Boolean).join(' \n ');
    if (c.sec) {
      const bare = c.sec.replace(/^(Table|Figure)\s+/, '');
      if (new RegExp(`(^|[^\\d.])${escRe(bare)}(?![\\d])`).test(shown)) report({ kind: 'lookup', card: q.id, where: 'shown', token: c.sec, detail: 'the question, options or explanation show the section, which answers Cite-it before it asks' });
    }
    if (c.ch) {
      if (new RegExp(`${CITE_UNIT_RE[book.unit] || CITE_UNIT_RE.chapter}\\s*${escRe(c.ch)}\\b`, 'i').test(shown)) report({ kind: 'lookup', card: q.id, where: 'shown', token: `${book.unit} ${c.ch}`, detail: `the question, options or explanation name the ${book.unit}` });
      else if (['class', 'data sheet'].includes(book.unit) && new RegExp(`(^|[^\\d.-])${escRe(c.ch)}(?![\\d-])`).test(shown)) report({ kind: 'lookup', card: q.id, where: 'shown', token: c.ch, detail: `the question, options or explanation show the ${book.unit} number` });
    }
  }
}

// Order steps: located in one scope, positions must rise. A step not located is a review note
// (questions paraphrase); a located step that comes before the one listed ahead of it is a finding.
function checkOrder(q, home, sec) {
  let scope = home;
  let located = q.steps.map((s) => locatePhrase(stripNumbering(s), scope));
  if (home !== sec && located.some((l) => l.ratio < 0.5)) {
    const inSec = q.steps.map((s) => locatePhrase(stripNumbering(s), sec));
    if (inSec.filter((l) => l.ratio >= 0.5).length > located.filter((l) => l.ratio >= 0.5).length) {
      scope = sec;
      located = inSec;
    }
  }
  located.forEach((l, i) => {
    if (l.ratio < 0.5) review.push({ kind: 'paraphrase', card: q.id, where: `steps[${i}]`, token: q.steps[i], detail: `step not located in "${scope.label}" (${Math.round(l.ratio * 100)}% of its words on the best line)` });
  });
  // Every line that holds at least half a step's words is a candidate: a section often gives the
  // same sequence twice (How it's tested, Walk me through it), and a step may be worded closer to one.
  const positions = (phrase) => {
    const words = contentWords(phrase);
    return scope.lines
      .map((l, li) => ({ li, set: new Set(contentWords(l.text)) }))
      .filter(({ set }) => words.length && words.filter((w) => wordHit(w, set)).length / words.length >= 0.5)
      .map(({ li }) => li * 1e6 + (longestWindow(phrase, normWords(scope.lines[li].text)).positions[0] ?? 0))
      .sort((x, y) => x - y);
  };
  let prev = -1;
  for (let i = 0; i < located.length; i++) {
    if (located[i].ratio < 0.5) continue;
    const next = positions(stripNumbering(q.steps[i])).find((p) => p > prev);
    if (next == null) {
      report({ kind: 'order', card: q.id, where: `steps[${i}]`, token: q.steps[i], detail: `comes before an earlier step in "${scope.label}": the order differs from the guide` });
      return;
    }
    prev = next;
  }
}

// Bank-level: answer positions, the length tells, repeats, and the task targets.
function auditBank(questions, outline) {
  const mc = questions.filter((q) => q.type === 'mc' && Array.isArray(q.opts) && Number.isInteger(q.a));
  const four = mc.filter((q) => q.opts.length === 4);
  const positions = [0, 0, 0, 0];
  for (const q of four) positions[q.a]++;
  positions.forEach((n, i) => {
    if (four.length && n / four.length > 0.35) report({ kind: 'balance', card: 'bank', where: 'positions', token: 'ABCD'[i], detail: `option ${'ABCD'[i]} is right in ${n} of ${four.length} four-option questions (keep each position at or under 35%)` });
  });
  const only = (q, f) => {
    const l = q.opts.map((o) => o.length);
    const m = f(...l);
    return l[q.a] === m && l.filter((x) => x === m).length === 1;
  };
  const longest = mc.filter((q) => only(q, Math.max)).length;
  const shortest = mc.filter((q) => only(q, Math.min)).length;
  if (mc.length && longest / mc.length > 0.35) report({ kind: 'balance', card: 'bank', where: 'options', token: `${longest} of ${mc.length}`, detail: 'the right answer is the only longest option in more than 35% of mc questions' });
  if (mc.length && shortest / mc.length > 0.35) report({ kind: 'balance', card: 'bank', where: 'options', token: `${shortest} of ${mc.length}`, detail: 'the right answer is the only shortest option in more than 35% of mc questions' });
  // Repeats: the same situation and question with the same options or steps.
  const seen = new Map();
  for (const q of questions) {
    const key = normalizeText(`${q.lead || ''} ${q.q} ${[...(q.opts || [])].sort().join(' ')} ${(q.steps || []).join(' ')}`);
    if (seen.has(key)) report({ kind: 'duplicate', card: q.id, where: 'q', token: q.q, detail: `repeats ${seen.get(key)}` });
    else seen.set(key, q.id);
  }
  // Targets per task (the validator's coverage warnings, which the audit treats as findings).
  const v = validateQuestions(questions, { outline });
  for (const w of v.warnings) if (/^task /.test(w)) report({ kind: 'coverage', card: w.split(':')[0], where: 'targets', token: w.split(': ')[1] || w, detail: w });
  for (const e of v.errors) report({ kind: 'coverage', card: 'bank', where: 'schema', token: e, detail: 'schema error' });
  const tasks = [];
  for (const t of validateOutline(outline).tasks.values()) {
    {
      const qs = questions.filter((q) => q.task === t.id);
      const goal = taskTarget(t);
      tasks.push({
        id: t.id,
        name: t.name,
        target: goal,
        total: qs.length,
        lookup: qs.filter((q) => q.kind === 'lookup').length,
        types: [...new Set(qs.map((q) => q.type))],
        chains: new Set(qs.filter((q) => q.chain).map((q) => q.chain.id)).size,
        confirm: qs.filter((q) => q.confirmInEdition).length,
      });
    }
  }
  return { positions, four: four.length, mc: mc.length, longest, shortest, tasks };
}


// ---------------------------------------------------------------------------
// The BCxP practice exam (src/data/exam.json)
// ---------------------------------------------------------------------------
// Every item cites a section of the BCxP guide. The facts in its stem, its keyed option and its
// rationale (numbers with units, section references, identifiers) must be found in the guide; the
// key's must be in the item's own section, as a card's graded facts are. Distractors are wrong on
// purpose and are not checked as fact. Softer signals go to the review notes: a key whose words are
// mostly not in its section, a distractor the section supports as well as the key, a card prompt
// that shares most of its words with an item's stem (a card may teach an item's principle, never
// reuse its situation). An item whose key or rationale rests on a ⚑ line is listed in the report
// and in VERIFY.md, as a confirmInEdition card is: the key stays right by the guide, the fact is
// still to be confirmed.

const examOnFlag = []; // { id, key, source, line }


// Share of a text's content words that occur anywhere in the scope.
function support(text, scope) {
  const words = contentWords(text);
  if (!words.length) return 1;
  const set = new Set(contentWords(scope.text));
  return words.filter((w) => wordHit(w, set)).length / words.length;
}

function auditExam(exam) {
  const tasks = [];
  for (const d of exam.blueprint.domains) for (const t of d.tasks) tasks.push({ key: `${d.id}${t.id}`, domain: d.id, text: t.text, blueprint: t.questions, items: [] });
  const byKey = new Map(tasks.map((t) => [t.key, t]));
  const answers = [0, 0, 0, 0];
  let longestKey = 0;
  for (const q of exam.items) {
    const key = `${q.domain}${q.task}`;
    if (byKey.has(key)) byKey.get(key).items.push(q);
    else report({ kind: 'exam', card: q.id, where: 'task', token: key, detail: 'not a task in the blueprint' });
    answers[q.answer] = (answers[q.answer] || 0) + 1;
    const lens = q.options.map((o) => o.length);
    if (lens[q.answer] === Math.max(...lens) && lens.filter((n) => n === lens[q.answer]).length === 1) longestKey++;
    const item = { id: q.id };
    const { section, sub, missing } = resolveSource(q.source);
    if (!section) {
      report({ kind: 'exam', card: q.id, where: 'source', token: q.source, detail: 'not a heading in the BCxP guide' });
      continue;
    }
    for (const m of missing) report({ kind: 'exam', card: q.id, where: 'source', token: m, detail: `label not found under "${section.text}"` });
    if (section.file !== 'content/bcxp-guide.md') report({ kind: 'exam', card: q.id, where: 'source', token: q.source, detail: 'practice items cite the BCxP guide' });
    if (!section.text.startsWith(`${key}.`)) review.push({ kind: 'exam', card: q.id, where: 'source', token: section.text, detail: `cites another task's section (the item tests ${key})` });
    const sec = sectionScope(section);
    const fil = fileScope(section.file);
    const chain = sub ? [sub, sec, fil, allScope()] : [sec, fil, allScope()];
    const keyText = q.options[q.answer];
    const nF = findings.length;
    const nR = review.length;
    checkText(item, 'stem', q.stem, chain);
    checkText(item, 'key', keyText, chain, { outsideHard: true });
    checkText(item, 'rationale', q.rationale, chain);
    for (let k = nF; k < findings.length; k++) findings[k].kind = 'exam';
    for (let k = nR; k < review.length; k++) review[k].kind = 'exam';

    // Support: the key's words should mostly come from its section (with the rationale's, which
    // explains it). Distractors use the section's terms too, so word support cannot tell them apart.
    const keySup = support(`${keyText} ${q.rationale}`, sec);
    if (keySup < 0.5) review.push({ kind: 'exam', card: q.id, where: 'key', token: keyText, detail: `only ${Math.round(keySup * 100)}% of the key's and rationale's words are in "${section.text}" (check the support by eye)` });

    // Rests on ⚑? The line the key or the rationale comes from, or a line its numbers come from.
    const home = sub || sec;
    const hit = [];
    for (const text of [keyText, q.rationale]) {
      const loc = locatePhrase(text, home);
      if (loc.ratio >= 0.5 && loc.best >= 0) hit.push(home.lines[loc.best]);
      for (const t of extractTokens(text)) if (t.kind === 'num' && !isYear(t.value)) for (const li of findNumber(home, t.value, t.unit).lines) hit.push(home.lines[li]);
    }
    const flagged = hit.find((l) => hedgedLineAt(section.file, l.i));
    if (flagged) examOnFlag.push({ id: q.id, key, source: q.source, line: flagged.plain.replace(/^\s*(?:[-*]|\d+[.)])\s+/, '').trim() });
  }
  // Test-wise cues: a key that is usually the longest option, or that usually sits in one position,
  // can be found without knowing the material.
  const n = exam.items.length;
  if (n && longestKey / n > 0.35) report({ kind: 'exam', card: 'exam', where: 'options', token: `${longestKey} of ${n}`, detail: `the key is the longest option in ${Math.round((longestKey / n) * 100)}% of items (chance is 25%; keep it at or under 35%)` });
  answers.forEach((k, i) => {
    if (n && k / n > 0.35) report({ kind: 'exam', card: 'exam', where: 'answer', token: 'ABCD'[i], detail: `${Math.round((k / n) * 100)}% of keys are option ${'ABCD'[i]} (keep each position at or under 35%)` });
  });
  for (const t of tasks) if (t.items.length !== 2 * t.blueprint) report({ kind: 'exam', card: `task ${t.key}`, where: 'coverage', token: `${t.items.length} items`, detail: `twice the blueprint's ${t.blueprint} is ${2 * t.blueprint}` });
  return { tasks, answers, longestKey, total: exam.items.length };
}

// ---------------------------------------------------------------------------
// VERIFY.md — everything still to be confirmed, for the reader with the standards in hand
// ---------------------------------------------------------------------------
// Built from the guides' "To verify" lists, the questions marked confirmInEdition, the practice items
// whose key rests on a ⚑ line, and the evidence rows that show only an NFPA draft report. Ticks the
// reader puts in VERIFY.md are kept when it is rewritten (matched by the item's text).

const EVIDENCE_DIR = join(ROOT, 'content/evidence');

function draftRows() {
  const out = [];
  if (!existsSync(EVIDENCE_DIR)) return out;
  for (const f of readdirSync(EVIDENCE_DIR).filter((x) => x.endsWith('.md') && x !== 'README.md').sort()) {
    for (const row of readFileSync(join(EVIDENCE_DIR, f), 'utf8').split(/\r?\n/).filter((l) => /^\|/.test(l))) {
      const cells = row.replace(/^\||\|\s*$/g, '').split('|').map((c) => c.trim());
      const ed = cells[cells.length - 1] || '';
      if (cells.length < 4 || !/draft/i.test(ed) || /published/i.test(ed)) continue;
      out.push({ file: f, citation: cells[0].replace(/`/g, ''), first: /first[- ]draft/i.test(ed) && !/second[- ]draft|second draft report/i.test(ed) });
    }
  }
  return out;
}

function writeVerify(path, { questions, outline, examResult, stamp }) {
  const ticked = new Set();
  if (existsSync(path)) for (const l of readFileSync(path, 'utf8').split(/\r?\n/)) {
    const m = l.match(/^\s*- \[[xX]\] (.*?)\s*$/);
    if (m) ticked.add(m[1]);
  }
  const box = (text) => `- [${ticked.has(text) ? 'x' : ' '}] ${text}`;
  const taskName = new Map(outline.domains.flatMap((d) => d.tasks.map((t) => [t.id, t.name])));
  const groups = [];
  for (const d of DOCS) {
    for (const v of d.sections.filter((s) => /^To verify\b/.test(s.text))) {
      const part = d.sections.filter((s) => s.level < v.level && s.start <= v.start && s.end >= v.end).pop();
      const items = [];
      for (let i = v.start + 1; i < v.end; i++) {
        const m = d.rawLines[i].match(/^\s*- \[[ xX]\]\s+(.*?)\s*$/);
        if (m) items.push(plainText(m[1]));
      }
      const inPart = (source) => {
        const r = resolveSource(source);
        return r.section && r.section.file === d.file && part && r.section.start >= part.start && r.section.end <= part.end;
      };
      const flagged = questions.filter((q) => q.confirmInEdition && inPart(q.source));
      const byTask = new Map();
      for (const q of flagged) byTask.set(q.task, [...(byTask.get(q.task) || []), q.id]);
      const exam = examOnFlag.filter((e) => inPart(e.source));
      groups.push({ file: d.file, title: part ? part.text : v.text.replace(/^To verify:\s*/, ''), items, byTask, exam });
    }
  }
  const drafts = draftRows();
  const nItems = groups.reduce((n, g) => n + g.items.length, 0);
  const nTicked = groups.reduce((n, g) => n + g.items.filter((t) => ticked.has(t)).length, 0);
  const nQuestions = questions.filter((q) => q.confirmInEdition).length;
  const out = [];
  out.push('# VERIFY — facts to confirm against your copies of the standards');
  out.push('');
  out.push(`Generated by \`node scripts/audit.js\` (${stamp}) from the guides' *To verify* lists. **${nItems} items** (${nTicked} ticked), **${nQuestions} questions** marked "confirm in your edition", **${examResult ? examOnFlag.length : 0} practice-exam items** whose answer rests on an unconfirmed fact, and **${drafts.length} printed citations** checked only against an NFPA draft report.`);
  out.push('');
  out.push('Every fact in the guides is either cited to a section that was checked against a public source (listed in `content/evidence/`) or marked ⚑ and listed here. Most standards are behind a paywall or a login, so these are the ones that need your copy.');
  out.push('');
  out.push('**Closing an item.** Look it up in the edition named.');
  out.push('');
  out.push('- **It matches.** In the part file (`content/field-guide/NN-*.md` or `content/bcxp/NN-*.md`), print the section where the guide cites only the chapter, remove the ⚑ (from every line that repeats the fact), add a row to the part\'s evidence file naming the published edition as the source, and delete the item from the part\'s *To verify* list. Then `npm run check`: the audit lists the questions still marked "confirm in your edition" that no longer need it (review notes, `npm run audit -- --review`); clear `confirmInEdition` on those, and give a look-it-up question its section (`cite.sec`, with the new lookup entry\'s citation as its `ref`).');
  out.push('- **It differs.** Correct the guide (value, section, or both) and its evidence row, then `npm run check`. The audit lists every question and practice item whose fact no longer matches the guide; fix those and run it again.');
  out.push('- Tick it here as you go if you like; the audit keeps your ticks when it rewrites this file.');
  out.push('');
  for (const g of groups) {
    out.push(`## ${g.title}`);
    out.push('');
    if (!g.items.length) out.push('_Nothing to verify._');
    for (const t of g.items) out.push(box(t));
    out.push('');
    if (g.byTask.size) {
      const n = [...g.byTask.values()].reduce((k, l) => k + l.length, 0);
      out.push(`<details><summary>${n} question${n === 1 ? '' : 's'} resting on these facts (confirmInEdition), by task</summary>`);
      out.push('');
      for (const [tid, ids] of [...g.byTask.entries()].sort((a, b) => a[0].localeCompare(b[0], 'en', { numeric: true }))) out.push(`- **${tid}** ${taskName.get(tid) || ''}: ${ids.join(', ')}`);
      out.push('');
      out.push('</details>');
      out.push('');
    }
    if (g.exam.length) {
      out.push(`Practice-exam items whose answer rests on a ⚑ line here (the key is right by the guide; confirm the fact):`);
      out.push('');
      for (const e of g.exam) out.push(`- **${e.id}** (task ${e.key}) — "${e.line.length > 140 ? `${e.line.slice(0, 140)}…` : e.line}"`);
      out.push('');
    }
  }
  out.push('## Citations checked only against an NFPA draft report');
  out.push('');
  out.push('NFPA publishes each revision cycle\'s first- and second-draft reports with the full text. A second draft is the text that went to the final ballot, so these citations are printed without ⚑; the published edition can still differ in places (a late amendment, a renumbered section). Confirm them against the edition you use. Citations seen only in a first draft carry ⚑ and are in the lists above.');
  out.push('');
  const byFile = new Map();
  for (const r of drafts) byFile.set(r.file, [...(byFile.get(r.file) || []), r]);
  for (const [f, rows] of byFile) {
    const std = new Map();
    for (const r of rows) {
      const m = r.citation.match(/^(.*?\d{4})\s+(.*)$/);
      const [k, rest] = m ? [m[1], m[2]] : [r.citation, ''];
      std.set(k, [...(std.get(k) || []), `${rest}${r.first ? ' (first draft; numbering kept in the second)' : ''}`]);
    }
    out.push(`- **${f.replace(/\.md$/, '')}** — ${[...std.entries()].map(([k, l]) => `${k}: ${[...new Set(l)].join(', ')}`).join('; ')}`);
  }
  out.push('');
  writeFileSync(path, out.join('\n'));
  return { items: nItems, questions: nQuestions, exam: examOnFlag.length, drafts: drafts.length };
}

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------

const SECTIONS = [
  ['facts', 'Facts that could not be located in the guides'],
  ['outside', "Graded facts found only outside the question's section (fix the source label or the fact)"],
  ['hedge', 'Graded facts on ⚑ lines without confirmInEdition'],
  ['giveaway', 'Number questions that state their own answer'],
  ['order', "Order questions whose steps are not the guide's sequence"],
  ['lookup', 'Look-it-up questions: the lookup entry, the ref, and what Cite-it asks'],
  ['duplicate', 'Repeated questions'],
  ['balance', 'Answer positions and option-length tells across the bank'],
  ['coverage', 'Tasks short of their targets, and schema errors'],
  ['source', 'Source labels that do not resolve'],
  ['exam', 'Practice exam: facts not in the guide, sources that do not resolve, task counts'],
];

const REVIEW_GROUPS = [
  ['outside', "Facts found only outside the question's section (situations, explanations, refs)"],
  ['paraphrase', 'Order steps that paraphrase the guide (checked by eye)'],
  ['unit', 'Counts whose noun is not on the same guide line'],
  ['ident', 'Identifiers not in either guide'],
  ['hedge', 'confirmInEdition set without a ⚑ on the lines the question draws from'],
  ['lookup', 'Chapter-only cites with no lookup entry in that chapter'],
  ['exam', 'Practice exam: support, distractors and sources to read by eye'],
];

function fmt(f) {
  const tok = String(f.token).replace(/\n/g, ' ');
  return `- **${f.card}** · ${f.where} · \`${tok.length > 90 ? `${tok.slice(0, 90)}…` : tok}\` — ${f.detail}`;
}

function main() {
  const outline = JSON.parse(readFileSync(join(ROOT, 'content/outline.json'), 'utf8'));
  const questions = loadQuestions();
  const lookupList = loadLookups();
  const lookups = new Map(lookupList.map((e) => [e.id, e]));
  const examPath = join(ROOT, EXAM_FILE);
  const exam = existsSync(examPath) ? JSON.parse(readFileSync(examPath, 'utf8')) : null;

  const only = opt('--question');
  for (const q of questions) if (!only || q.id === only) auditQuestion(q, lookups);
  let bank = null;
  let examResult = null;
  if (!only) {
    bank = auditBank(questions, outline);
    if (exam) examResult = auditExam(exam);
  }

  if (only) {
    const q = questions.find((x) => x.id === only);
    if (!q) {
      console.error(`No question ${only}`);
      process.exitCode = 2;
      return;
    }
    const { section, sub, missing } = resolveSource(q.source);
    console.log(`${q.id} (${q.kind} ${q.type}) — source "${q.source}"`);
    console.log(`  section: ${section ? `${section.file} lines ${section.start + 1}–${section.end} "${section.text}"` : 'NOT FOUND'}${sub ? ` · sub-scope "${sub.label}" (${sub.lines.length} lines)` : ''}${missing.length ? ` · unresolved labels: ${missing.join(', ')}` : ''}`);
    for (const t of trace) console.log(`  ${t.result === 'ok' ? '✓' : t.result === 'none' ? '✗' : '·'} ${t.where} · ${String(t.token).slice(0, 80)} → ${t.result}${t.at ? ` (${String(t.at).slice(0, 70)})` : ''}`);
    const mine = findings.filter((f) => f.card === only);
    console.log(`\n${mine.length} finding(s)${mine.length ? ':' : ''}`);
    for (const f of mine) console.log(fmt(f) + (f.allowed ? `  [allowed: ${f.allowed.why}]` : ''));
    const rev = review.filter((f) => f.card === only);
    if (rev.length) {
      console.log(`\n${rev.length} review note(s):`);
      for (const f of rev) console.log(fmt(f));
    }
    return;
  }

  // Allowlist entries with "decision": true are not accepted facts — they are the items that need the
  // reader's decision and get their own section.
  const active = findings.filter((f) => !f.allowed);
  const decisions = findings.filter((f) => f.allowed && f.allowed.decision);
  const allowedList = findings.filter((f) => f.allowed && !f.allowed.decision);
  const unused = ALLOW.filter((a) => !allowUsed.get(a));
  const stamp = new Date().toLocaleDateString('en-CA');
  const pct = (n, d) => `${Math.round((n / (d || 1)) * 100)}%`;
  const out = [];
  out.push(`# ENERGIZE accuracy audit — ${stamp}`);
  out.push('');
  out.push(`Generated by \`node scripts/audit.js\`. ${questions.length} questions in \`src/data/questions/\`${examResult ? ` and ${examResult.total} practice-exam items in \`${EXAM_FILE}\`` : ''}, checked against \`content/study-guide.md\` and \`content/bcxp-guide.md\`, and the look-it-up questions against the ${lookupList.length} entries in \`src/data/lookups/\`.`);
  out.push('');
  out.push(`**${active.length} finding${active.length === 1 ? '' : 's'}.** ${decisions.length} item${decisions.length === 1 ? '' : 's'} need${decisions.length === 1 ? 's' : ''} your decision (next section). ${allowedList.length} item${allowedList.length === 1 ? '' : 's'} allowlisted in \`scripts/audit-allow.json\` (listed in the appendix).${unused.length ? ` ${unused.length} allowlist entr${unused.length === 1 ? 'y' : 'ies'} no longer match${unused.length === 1 ? 'es' : ''} anything.` : ''} The questions marked "confirm in your edition"${examResult ? ` and the ${examOnFlag.length} practice item${examOnFlag.length === 1 ? '' : 's'} resting on an unconfirmed (⚑) fact` : ''} are listed in \`VERIFY.md\`.`);
  out.push('');
  out.push('## What is checked');
  out.push('');
  out.push("- **Questions.** What a question grades (the right option or options, the order steps, a number answer with its unit) must be found in the guide section its `source` names; found only elsewhere is a finding. Numbers in the situation and the question may be hypothetical readings, so they need only exist somewhere in the guides; their section references and identifiers must be found. The explanation's facts must be in the guides, or be a number one of the options states. Distractors are wrong on purpose and are not checked as fact. A question grading a fact on a ⚑ line carries `confirmInEdition`. Order steps follow the guide's sequence. A number question never states its own answer.");
  out.push("- **Look-it-up questions.** The cited section has a lookup entry, the entry is not ⚑ (a ⚑ fact is cited by chapter, with `confirmInEdition`), the ref is the entry's citation, and nothing shown before Cite-it names the section, or the FM data sheet or class. The entries themselves are checked against the evidence rows and the guides by `scripts/lookups.js`.");
  out.push('- **The bank.** No answer position above 35% of four-option questions; the right answer the only longest, or only shortest, option in at most 35% of mc questions; no question repeated; every task at its targets.');
  out.push("- **Practice exam.** Each item's source resolves in the BCxP guide; the numbers, references and identifiers in its stem, key and rationale are in the guide (the key's in its own section); each blueprint task has twice its exam count. Items whose key or rationale rests on a ⚑ line are listed below and in `VERIFY.md`.");
  out.push('');
  out.push(`## Needs your decision (${decisions.length})`);
  out.push('');
  if (!decisions.length) out.push('_none_');
  for (const f of decisions) out.push(`${fmt(f)} · _${f.allowed.why}_`);
  out.push('');
  for (const [kind, title] of SECTIONS) {
    const list = active.filter((f) => f.kind === kind);
    out.push(`## ${title} (${list.length})`);
    out.push('');
    if (!list.length) out.push('_none_');
    else for (const f of list) out.push(fmt(f));
    out.push('');
  }
  out.push('## Coverage per task');
  out.push('');
  out.push(`**Answer positions** in the ${bank.four} four-option questions: ${bank.positions.map((k, i) => `${'ABCD'[i]} ${k} (${pct(k, bank.four)})`).join(' · ')}. **The right answer is the only longest option** in ${bank.longest} of ${bank.mc} mc questions (${pct(bank.longest, bank.mc)}), and the only shortest in ${bank.shortest} (${pct(bank.shortest, bank.mc)}).`);
  out.push('');
  out.push('| Task | Questions (target) | Look-it-up (target) | Types | Chains | confirmInEdition |');
  out.push('| --- | --- | --- | --- | --- | --- |');
  for (const t of bank.tasks) {
    const needLookup = Math.ceil(t.total * t.target.lookupShare);
    out.push(`| ${t.id} ${t.name} | ${t.total} (${t.target.min}) | ${t.lookup}${needLookup ? ` (${needLookup})` : ''} | ${t.types.join(', ') || '—'} | ${t.chains || (t.target.chain ? '0' : '—')} | ${t.confirm || '—'} |`);
  }
  out.push('');
  if (examResult) {
    const flaggedBy = new Map();
    for (const e of examOnFlag) flaggedBy.set(e.key, (flaggedBy.get(e.key) || 0) + 1);
    out.push('## Practice exam per task');
    out.push('');
    out.push('| Task | Blueprint questions | Items | Items on a ⚑ fact |');
    out.push('| --- | --- | --- | --- |');
    for (const t of examResult.tasks) out.push(`| ${t.key}. ${t.text.split(/,\s*e\.g\./)[0].trim()} | ${t.blueprint} | ${t.items.length} | ${flaggedBy.get(t.key) || '—'} |`);
    out.push('');
    const n = examResult.total;
    out.push(`**Answer positions:** ${examResult.answers.map((k, i) => `${'ABCD'[i]} ${k} (${pct(k, n)})`).join(' · ')}. **The key is the longest option** in ${examResult.longestKey} of ${n} items (${pct(examResult.longestKey, n)}; a quarter is chance).`);
    out.push('');
    out.push(`## Practice items whose answer rests on a ⚑ fact (${examOnFlag.length})`);
    out.push('');
    if (!examOnFlag.length) out.push('_none_');
    for (const e of examOnFlag) out.push(`- **${e.id}** · ${e.source} — "${e.line.length > 120 ? `${e.line.slice(0, 120)}…` : e.line}"`);
    out.push('');
  }
  out.push('## Appendix — allowlisted items');
  out.push('');
  if (!allowedList.length) out.push('_none_');
  for (const f of allowedList) out.push(`${fmt(f)} · _allowed: ${f.allowed.why}_`);
  if (unused.length) {
    out.push('');
    out.push('Unused allowlist entries (remove them):');
    for (const a of unused) out.push(`- ${a.card} · ${a.where || '*'} · ${a.token || '*'} — ${a.why}`);
  }
  out.push('');
  if (flag('--review')) {
    out.push('## Appendix — review notes (fuzzy, informational)');
    out.push('');
    for (const [kind, title] of REVIEW_GROUPS) {
      const list = review.filter((f) => f.kind === kind);
      out.push(`### ${title} (${list.length})`);
      out.push('');
      if (!list.length) out.push('_none_');
      else for (const f of list) out.push(fmt(f));
      out.push('');
    }
  }
  const outPath = resolve(opt('--out', join(ROOT, 'audit-report.md')));
  writeFileSync(outPath, out.join('\n'));
  console.log(`${active.length} finding(s), ${allowedList.length} allowlisted, ${review.length} review note(s) → ${outPath}`);
  // VERIFY.md sits beside the report (the repo root by default; a test's temp folder with --out).
  const vPath = resolve(opt('--verify-out', join(dirname(outPath), 'VERIFY.md')));
  const v = writeVerify(vPath, { questions, outline, examResult, stamp });
  console.log(`${v.items} to-verify items, ${v.questions} confirmInEdition questions, ${v.exam} practice items on ⚑, ${v.drafts} draft-report citations → ${vPath}`);
  for (const [kind, title] of SECTIONS) {
    const n = active.filter((f) => f.kind === kind).length;
    if (n) console.log(`  ${String(n).padStart(3)}  ${title}`);
  }
  process.exitCode = active.length ? 1 : 0;
}

main();
