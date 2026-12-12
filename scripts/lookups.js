#!/usr/bin/env node
// The lookup tables (src/data/lookups/<book>.json), built from the evidence rows.
//
// Every section or table citation the guides print has an evidence row in content/evidence/
// (scripts/lint-guide.js enforces it). Each row whose book has drills becomes one lookup entry.
// This script owns the entry's derived fields and re-derives them on every run:
//
//   id, book, ch, sec, path, edition, status, evidence, tasks
//
//   status  flag       the guide prints the citation with ⚑, or the only source was a first
//                      draft: drilled at chapter level only, "confirm in your edition"
//           draft      checked against an NFPA draft report (second draft, public input,
//                      committee output) but not the published edition: drilled at section
//                      level, and the drill says so
//           confirmed  checked against the published edition, or a source quoting it
//   tasks   the outline tasks whose guide topics print the citation
//   path    chapter (with its title from content/lookups/chapters.json, where checked),
//           the first-level section, then the section itself
//
// Writers own three fields: topic (what the section covers), value (the rule or number, in the
// guide's words, paraphrased), find (how to get there in the book). Every number in a value
// must appear in the guide lines that print the citation or in its evidence row.
//
//   node scripts/lookups.js            check the files against the evidence and the guides
//   node scripts/lookups.js --write    refresh the derived fields; add a draft entry (topic and
//                                      value from the guide's table row, find blank) for every
//                                      evidence row not yet in a file; drop entries whose row
//                                      is gone
//   node scripts/lookups.js --stats    counts by book and status

import { readFileSync, readdirSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { BOOKS, lookupId, chapterLookupId } from '../src/engine/qschema.js';
import { citationsIn } from './lint-guide.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const LOOKUPS_DIR = 'src/data/lookups';
const CHAPTERS_FILE = 'content/lookups/chapters.json';
const AUTHORED = ['topic', 'value', 'find'];
const KEY_ORDER = ['id', 'book', 'ch', 'sec', 'path', 'topic', 'value', 'find', 'edition', 'status', 'evidence', 'tasks'];

const read = (root, f) => readFileSync(join(root, f), 'utf8').replace(/\r\n?/g, '\n');

// ---------- evidence rows ----------

function evidenceRows(root) {
  const dir = join(root, 'content/evidence');
  const rows = [];
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.md') && x !== 'README.md').sort()) {
    let inTable = false;
    for (const line of read(root, `content/evidence/${f}`).split('\n')) {
      if (!/^\|/.test(line)) {
        inTable = false;
        continue;
      }
      if (/^\|\s*-+/.test(line)) continue;
      const cells = line.replace(/^\|/, '').replace(/\|\s*$/, '').split('|').map((c) => c.replace(/`/g, '').trim());
      if (cells[0] === 'Citation') {
        inTable = cells.length >= 4;
        continue;
      }
      if (inTable) rows.push({ file: f, citation: cells[0], what: cells[1] || '', source: cells[2] || '', shows: cells[3] || '' });
    }
  }
  return rows;
}

// "NFPA 72-2025 Table 14.4.3.2" → { book: 'nfpa72', edition: '2025', sec: 'Table 14.4.3.2' };
// "NEC-2023 §695.3(A)" → nfpa70, '2023', '695.3(A)'; "FM DS 5-28 (Oct 2025) §2.2.4" → fmds,
// '2025-10', '2.2.4', ds '5-28'; "FM Class 5600 (Jan 2023) §1.9" → fmclass, '2023-01', '1.9', ds '5600'.
// Null when the row is not a single section citation.
const MONTHS = { Jan: '01', Feb: '02', Mar: '03', Apr: '04', May: '05', Jun: '06', Jul: '07', Aug: '08', Sep: '09', Sept: '09', Oct: '10', Nov: '11', Dec: '12' };
export function parseCitation(citation) {
  let m = citation.match(/^FM DS (\d+-\d+) \(([A-Z][a-z]{2,4})\.? (\d{4})\) (§|Table )\s?([0-9][0-9A-Za-z.()]*)$/);
  if (m) return { book: 'fmds', ds: m[1], edition: `${m[3]}-${MONTHS[m[2]] || '01'}`, sec: m[4] === '§' ? m[5] : `Table ${m[5]}` };
  m = citation.match(/^FM Class (\d{4}) \(([A-Z][a-z]{2,4})\.? (\d{4})\) (§|Table )\s?([0-9][0-9A-Za-z.()]*)$/);
  if (m) return { book: 'fmclass', ds: m[1], edition: `${m[3]}-${MONTHS[m[2]] || '01'}`, sec: m[4] === '§' ? m[5] : `Table ${m[5]}` };
  m = citation.match(/^(NFPA \d+[A-Z]?|NEC|IFC|IBC)-(\d{4}) (§|Table )\s?([A-Z]?\d[0-9A-Za-z.()]*)$/);
  if (!m) return null;
  const name = m[1] === 'NEC' ? 'NFPA 70' : m[1];
  const book = Object.keys(BOOKS).find((k) => BOOKS[k].ref.test(name) && BOOKS[k].name === name) || Object.keys(BOOKS).find((k) => BOOKS[k].ref.test(m[1]));
  if (!book) return null;
  return { book, edition: m[2], sec: m[3] === '§' ? m[4] : `Table ${m[4]}` };
}

// ---------- the guides: where each citation is printed ----------

// Field-guide topic headings → outline tasks.
function topicTasks(root) {
  const topics = JSON.parse(read(root, 'content/topics.json'));
  const outline = JSON.parse(read(root, 'content/outline.json'));
  const taskOf = new Map();
  for (const d of outline.domains) for (const t of d.tasks) for (const x of t.topics) taskOf.set(x, t.id);
  return new Map(topics.map((t) => [t.topic, { id: t.id, task: taskOf.get(t.id) || null }]));
}

// A chapter-level citation: "NFPA 13-2025 Ch. 8" (or "Chapter 8"), "NEC-2023 Art. 695", "FM DS 5-32",
// "FM DS 5-28 (Oct 2025)" when no section follows. Token forms as the evidence field stores them.
const CHAPTER_RE = /\b(NFPA \d+[A-Z]?|NEC|IFC|IBC)-(\d{4}) (?:Ch\.|Chapter|Art\.|Article) ?(\d+)\b(?![.\d])|\bFM DS (\d+-\d+)\b(?: \(([A-Z][a-z]{2,8})\.? (\d{4})\))?(?!\s*(?:§|Table\s|\())/g;
function chapterCitationsIn(line) {
  const out = [];
  for (const m of line.matchAll(CHAPTER_RE)) {
    if (m[4]) out.push(`FM DS ${m[4]}${m[5] ? ` (${m[5]} ${m[6]})` : ''}`);
    else out.push(m[1] === 'NEC' ? `NEC-${m[2]} Art. ${m[3]}` : `${m[1]}-${m[2]} Ch. ${m[3]}`);
  }
  return out;
}

// "NFPA 13-2025 Ch. 8" → { book: 'nfpa13', edition: '2025', ch: '8' }; "FM DS 5-32" → fmds, null, '5-32'.
export function parseChapterCitation(token) {
  let m = token.match(/^FM DS (\d+-\d+)(?: \(([A-Z][a-z]{2,4})\.? (\d{4})\))?$/);
  if (m) return { book: 'fmds', ch: m[1], edition: m[2] ? `${m[3]}-${MONTHS[m[2]] || '01'}` : null };
  m = token.match(/^(NFPA \d+[A-Z]?|NEC|IFC|IBC)-(\d{4}) (?:Ch\.|Art\.) (\d+)$/);
  if (!m) return null;
  const name = m[1] === 'NEC' ? 'NFPA 70' : m[1];
  const book = Object.keys(BOOKS).find((k) => BOOKS[k].name === name);
  return book ? { book, ch: m[3], edition: m[2] } : null;
}

// Every printed citation: { line, text, topic, task, label, value, flagged }. `label` and
// `value` are the first two cells when the line is a table row.
export function guideOccurrences(root = ROOT) {
  const byTopic = topicTasks(root);
  const out = new Map();
  const files = [
    ...readdirSync(join(root, 'content/field-guide')).filter((f) => /^(0[1-9]|1\d)-.*\.md$/.test(f)).map((f) => `content/field-guide/${f}`),
    ...readdirSync(join(root, 'content/bcxp')).filter((f) => /^\d\d-.*\.md$/.test(f)).map((f) => `content/bcxp/${f}`),
  ].sort();
  for (const f of files) {
    let topic = null;
    let verify = false;
    read(root, f).split('\n').forEach((line, i) => {
      const h = line.match(/^(#{2,4})\s+(.*?)\s*$/);
      if (h && h[1] === '###') {
        verify = /^To verify\b/.test(h[2]);
        topic = byTopic.get(h[2]) || null;
      }
      if (verify || h) return;
      const cells = /^\|/.test(line) ? line.replace(/^\|/, '').replace(/\|\s*$/, '').split('|').map((c) => c.trim()) : null;
      for (const c of citationsIn(line)) {
        if (c.problem) continue;
        const flagged = /^\s*⚑/.test(line.slice(c.end));
        const occ = { file: f, line: i + 1, text: line.trim(), topic: topic ? topic.id : null, task: topic ? topic.task : null, flagged, label: cells ? cells[0] : null, value: cells && cells.length > 2 ? cells[1] : null };
        if (!out.has(c.token)) out.set(c.token, []);
        out.get(c.token).push(occ);
      }
      for (const token of chapterCitationsIn(line)) {
        const occ = { file: f, line: i + 1, text: line.trim(), topic: topic ? topic.id : null, task: topic ? topic.task : null, flagged: true, label: cells ? cells[0] : null, value: cells && cells.length > 2 ? cells[1] : null, chapter: true };
        if (!out.has(token)) out.set(token, []);
        out.get(token).push(occ);
      }
    });
  }
  return out;
}

// ---------- chapters and paths ----------

// content/lookups/chapters.json: { books: { <book>: { <edition>: { <ch>: { title, source } } } } },
// each title checked against the public source named beside it, for that edition.
function chapterTitles(root) {
  if (!existsSync(join(root, CHAPTERS_FILE))) return {};
  return JSON.parse(read(root, CHAPTERS_FILE)).books || {};
}

// The first-level section a section sits in: NFPA "14.4" of "14.4.3.2", I-code "1207" of
// "1207.5.1", NEC "695.4" of "695.4(B)(2)", FM "2.3" of "2.3.2.1".
function firstLevel(book, bare) {
  const b = BOOKS[book];
  if (b.unit === 'article') return bare.match(/^\d+\.\d+/)?.[0] || null;
  if (['ibc', 'ifc'].includes(book)) return bare.match(/^\d{3,4}/)?.[0] || null;
  return bare.match(/^\d+\.\d+/)?.[0] || null;
}

export function pathFor(book, ch, sec, edition, titles) {
  const b = BOOKS[book];
  const unit = b.unit === 'data sheet' ? 'Data Sheet' : b.unit.charAt(0).toUpperCase() + b.unit.slice(1);
  const t = titles[book]?.[edition ?? 'current']?.[ch]?.title || null;
  const path = [t ? `${unit} ${ch} ${t}` : `${unit} ${ch}`];
  if (sec === null) return path;
  const bare = sec.replace(/^(Table|Figure) /, '');
  const first = firstLevel(book, bare);
  if (first && first !== sec && first !== ch) path.push(first);
  path.push(sec);
  return path;
}

// ---------- facts per citation ----------

const STATUS_RANK = { flag: 0, draft: 1, confirmed: 2 };

// Citations the guide prints only to say a number moved between editions: nothing to drill.
export const NOT_DRILLED = {
  'nfpa24-10.10.2.2': 'renumbering note (the older private mains section number)',
  'nfpa13-19.2.3.2': 'renumbering note (where the 30% rule sat in 2022)',
  'nfpa13-19.3.3.2': 'renumbering note (where the 30% rule sat in 2019)',
  'ifc-Table-1207.1.1': 'renumbering note (2021 numbering of the energy storage thresholds)',
  'ifc-1207.1.4': 'renumbering note (2021 numbering of the hazard mitigation analysis)',
};

function statusOf(row, occs) {
  const why = [];
  const shows = row.shows.toLowerCase();
  if (occs.some((o) => o.flagged)) why.push('the guide prints it with ⚑');
  if (/first[- ]draft/.test(shows) && !/second[- ]draft/.test(shows)) why.push('checked only against a first draft');
  if (why.length) return { status: 'flag', why };
  if (/draft|public input|working|not stated/.test(shows)) return { status: 'draft', why: [`source: ${row.shows}`] };
  return { status: 'confirmed', why: [`source: ${row.shows}`] };
}

// One fact per drillable citation: the derived fields, plus what writers draw on (the guide
// lines, the evidence row). Returns { facts: Map(id → fact), skipped: [{ citation, why }] }.
export function lookupFacts(root = ROOT) {
  const occ = guideOccurrences(root);
  const titles = chapterTitles(root);
  const facts = new Map();
  const skipped = [];
  for (const row of evidenceRows(root)) {
    const p = parseCitation(row.citation);
    if (!p) continue; // not a section citation (a "changes to watch" note and the like)
    const b = BOOKS[p.book];
    if (!b.drill) continue;
    const occs = occ.get(row.citation) || [];
    if (!occs.length) {
      skipped.push({ citation: row.citation, why: 'not printed in the guides' });
      continue;
    }
    const ch = p.ds != null ? p.ds : b.chOf(p.sec);
    const sec = p.sec;
    const id = lookupId(p.book, sec, ch);
    if (NOT_DRILLED[id]) {
      skipped.push({ citation: row.citation, why: NOT_DRILLED[id] });
      continue;
    }
    const { status, why } = statusOf(row, occs);
    const tasks = [...new Set(occs.map((o) => o.task).filter(Boolean))].sort((x, y) => x.localeCompare(y, 'en', { numeric: true }));
    const fact = { id, book: p.book, ch, sec, path: pathFor(p.book, ch, sec, p.edition, titles), edition: p.edition, status, why, evidence: row.citation, tasks, row, occs };
    const prev = facts.get(id);
    if (prev) {
      // The same section cited in two editions (or listed in two areas): keep the newer
      // edition; on a tie, the weaker status.
      if (prev.evidence === row.citation) {
        if (STATUS_RANK[status] < STATUS_RANK[prev.status]) Object.assign(prev, { status, why });
        continue;
      }
      if (prev.edition >= p.edition) {
        skipped.push({ citation: row.citation, why: `older than ${prev.evidence}` });
        continue;
      }
      skipped.push({ citation: prev.evidence, why: `older than ${row.citation}` });
    }
    facts.set(id, fact);
  }

  // Chapter entries: every chapter-level citation the guide prints for a drilled book. Always
  // flag (the guide cites by chapter where a section was not confirmed); the newest edition wins.
  const chapters = new Map();
  for (const [token, occs] of occ) {
    const p = parseChapterCitation(token);
    if (!p || !BOOKS[p.book].drill) continue;
    const id = chapterLookupId(p.book, p.ch);
    const prev = chapters.get(id);
    if (prev && (prev.edition || '') >= (p.edition || '')) {
      skipped.push({ citation: token, why: `older than ${prev.evidence}` });
      continue;
    }
    if (prev) skipped.push({ citation: prev.evidence, why: `older than ${token}` });
    const tasks = [...new Set(occs.map((o) => o.task).filter(Boolean))].sort((x, y) => x.localeCompare(y, 'en', { numeric: true }));
    chapters.set(id, { id, book: p.book, ch: p.ch, sec: null, path: pathFor(p.book, p.ch, null, p.edition, titles), edition: p.edition, status: 'flag', why: ['a chapter citation'], evidence: token, tasks, row: { what: '', source: '', shows: 'chapter citation printed in the guide' }, occs });
  }
  for (const [id, f] of chapters) facts.set(id, f);
  return { facts, skipped };
}

// ---------- drafts and checks ----------

const numbersIn = (s) => (String(s).replace(/(\d),(\d{3})\b/g, '$1$2').match(/\d+(?:\.\d+)?/g) || []);

// A first draft of the writer's fields, from the guide's table row where there is one.
function draftAuthored(fact) {
  const rows = fact.occs.filter((o) => o.label && o.value);
  if (rows.length === 1) return { topic: strip(rows[0].label), value: strip(rows[0].value), find: '' };
  if (rows.length > 1) return { topic: strip(rows[0].label), value: rows.map((r) => `${strip(r.label)}: ${strip(r.value)}`).join(' · '), find: '' };
  return { topic: strip(fact.row.what).split(/[:;]/)[0], value: strip(fact.row.what), find: '' };
}
const strip = (s) => String(s || '').replace(/\*\*|`/g, '').replace(/\s*⚑\s*/g, ' ').replace(/\s+/g, ' ').trim();

// Problems with one file's entries against the facts: derived fields out of date, a number in a
// value that the guide lines and evidence row don't have, a blank writer field.
export function checkEntries(entries, facts) {
  const errors = [];
  const warnings = [];
  for (const e of entries) {
    const f = facts.get(e.id);
    if (!f) {
      errors.push(`${e.id}: no evidence row for this section any more (run node scripts/lookups.js --write)`);
      continue;
    }
    for (const k of ['book', 'ch', 'sec', 'edition', 'status', 'evidence']) {
      if (e[k] !== f[k]) errors.push(`${e.id}: ${k} is ${JSON.stringify(e[k])}, the evidence says ${JSON.stringify(f[k])} (run --write)`);
    }
    for (const k of ['path', 'tasks']) if (JSON.stringify(e[k]) !== JSON.stringify(f[k])) errors.push(`${e.id}: ${k} is out of date (run --write)`);
    for (const k of AUTHORED) if (!String(e[k] || '').trim()) warnings.push(`${e.id}: ${k} is blank`);
    // The drill asks for the chapter and the section, so the prompt must not say them.
    const prompt = `${e.topic || ''} ${e.value || ''}`;
    const bare = f.sec === null ? null : f.sec.replace(/^(Table|Figure) /, '');
    if (bare && prompt.includes(bare)) errors.push(`${e.id}: topic or value gives away the section (${bare})`);
    const chRe = new RegExp(`\\b(chapter|ch\\.|article|art\\.|data sheet|DS|class)\\s*${f.ch.replace(/[-.]/g, (c) => `\\${c}`)}(?![\\d.])`, 'i');
    if (chRe.test(prompt)) errors.push(`${e.id}: topic or value gives away the ${BOOKS[f.book].unit} (${f.ch})`);
    // An FM Approvals class number gives the class away on its own ("the 3230 standard").
    if (f.book === 'fmclass' && new RegExp(`\\b${f.ch}\\b`).test(prompt)) errors.push(`${e.id}: topic or value gives away the class (${f.ch})`);
    if (String(e.topic || '').length > 80) warnings.push(`${e.id}: topic is ${e.topic.length} characters (80 at most)`);
    if (String(e.value || '').length > 200) warnings.push(`${e.id}: value is ${e.value.length} characters (200 at most)`);
    if (String(e.find || '').length > 140) warnings.push(`${e.id}: find is ${e.find.length} characters (140 at most)`);
    const pool = new Set(numbersIn([f.row.what, ...f.occs.map((o) => o.text)].join(' ')));
    const secNums = new Set(f.sec === null ? [] : numbersIn(f.sec));
    for (const n of numbersIn(`${e.topic || ''} ${e.value || ''}`)) {
      if (!pool.has(n) && !secNums.has(n)) errors.push(`${e.id}: the number ${n} is not in the guide lines that print ${f.evidence} or its evidence row`);
    }
  }
  const topics = new Map();
  for (const e of entries) {
    const k = String(e.topic || '').trim().toLowerCase();
    if (!k) continue;
    if (topics.has(k)) warnings.push(`${e.id}: same topic as ${topics.get(k)} ("${e.topic}"): make each prompt distinct`);
    else topics.set(k, e.id);
  }
  return { errors, warnings };
}

export function loadLookupFiles(root = ROOT) {
  const dir = join(root, LOOKUPS_DIR);
  if (!existsSync(dir)) return {};
  const out = {};
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.json')).sort()) out[f.replace(/\.json$/, '')] = JSON.parse(read(root, `${LOOKUPS_DIR}/${f}`));
  return out;
}

const ordered = (e) => Object.fromEntries(KEY_ORDER.filter((k) => e[k] !== undefined).map((k) => [k, e[k]]));
const secOrder = (a, b) => (a.sec === null ? -1 : b.sec === null ? 1 : 0) || a.sec.replace(/^(Table|Figure) /, '').localeCompare(b.sec.replace(/^(Table|Figure) /, ''), 'en', { numeric: true }) || a.sec.localeCompare(b.sec);

export function writeLookups(root = ROOT) {
  const { facts } = lookupFacts(root);
  const files = loadLookupFiles(root);
  const old = new Map(Object.values(files).flat().map((e) => [e.id, e]));
  const byBook = {};
  let added = 0;
  for (const f of facts.values()) {
    const prev = old.get(f.id);
    const authored = prev ? Object.fromEntries(AUTHORED.map((k) => [k, prev[k] ?? ''])) : draftAuthored(f);
    if (!prev) added++;
    (byBook[f.book] ||= []).push(ordered({ id: f.id, book: f.book, ch: f.ch, sec: f.sec, path: f.path, ...authored, edition: f.edition, status: f.status, evidence: f.evidence, tasks: f.tasks }));
  }
  const dropped = [...old.keys()].filter((id) => !facts.has(id));
  mkdirSync(join(root, LOOKUPS_DIR), { recursive: true });
  for (const [book, entries] of Object.entries(byBook)) {
    entries.sort((a, b) => (a.ch === b.ch ? 0 : a.ch.localeCompare(b.ch, 'en', { numeric: true })) || secOrder(a, b));
    writeFileSync(join(root, LOOKUPS_DIR, `${book}.json`), JSON.stringify(entries, null, 1) + '\n');
  }
  return { added, dropped, books: Object.keys(byBook).length, entries: facts.size };
}

// ---------- CLI ----------

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const arg = process.argv[2] || '';
  if (arg === '--write') {
    const r = writeLookups();
    console.log(`✓ ${r.entries} entries in ${r.books} books · ${r.added} new (drafts) · ${r.dropped.length} dropped${r.dropped.length ? `: ${r.dropped.join(', ')}` : ''}`);
  } else if (arg === '--stats') {
    const { facts, skipped } = lookupFacts();
    const by = {};
    for (const f of facts.values()) {
      const s = (by[f.book] ||= { confirmed: 0, draft: 0, flag: 0, chapters: new Set() });
      s[f.status]++;
      s.chapters.add(f.ch);
    }
    for (const [k, s] of Object.entries(by).sort((a, b) => b[1].confirmed + b[1].draft + b[1].flag - (a[1].confirmed + a[1].draft + a[1].flag))) {
      console.log(`${BOOKS[k].name.padEnd(22)} ${String(s.confirmed + s.draft + s.flag).padStart(4)}  confirmed ${String(s.confirmed).padStart(3)} · draft ${String(s.draft).padStart(3)} · flag ${String(s.flag).padStart(3)} · ${BOOKS[k].unit === 'class' ? 'classes' : `${BOOKS[k].unit}s`} ${[...s.chapters].sort((a, b) => a.localeCompare(b, 'en', { numeric: true })).join(', ')}`);
    }
    console.log(`${facts.size} entries; skipped ${skipped.length}`);
    for (const s of skipped) console.log(`  skipped ${s.citation}: ${s.why}`);
  } else {
    const { facts } = lookupFacts();
    const files = loadLookupFiles();
    let errors = 0;
    let warnings = 0;
    const listed = new Set();
    for (const [book, entries] of Object.entries(files)) {
      const r = checkEntries(entries, facts);
      for (const e of entries) listed.add(e.id);
      for (const x of r.errors) console.log(`✗ ${book}: ${x}`);
      errors += r.errors.length;
      warnings += r.warnings.length;
    }
    const missing = [...facts.keys()].filter((id) => !listed.has(id));
    for (const id of missing) console.log(`✗ ${id}: evidence row with no lookup entry (run --write)`);
    errors += missing.length;
    console.log(`${errors ? '✗' : '✓'} lookups: ${listed.size} entries checked against the evidence and the guides · ${errors} error(s) · ${warnings} blank writer field(s)`);
    process.exitCode = errors ? 1 : 0;
  }
}
