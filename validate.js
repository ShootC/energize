#!/usr/bin/env node
// Validate the card bank and the BCxP practice exam against the ENERGIZE schema.
//
//   node validate.js                         everything: src/data/cards/*.json as one bank,
//                                            sample.json, exam.json
//   node validate.js src/data/cards/P.json   one file (an area's cards, or exam.json)
//   node validate.js … --strict              warnings fail too
//   node validate.js --headings              every heading a `source` may start with
//
// Cards: id <topic>-<type>-<nn>, a source heading in study-guide.md or bcxp-guide.md,
// answer.followUps (id <card>-f<n>, kind, prompt, beats, source, par; find-out only on
// confirmInEdition cards), walkthrough, answer.dontSay. Exam: blueprint arithmetic, ids
// BX-<domain><task>-<nn>, four options, answer index, rationale, a bcxp-guide.md source.
//
// ENERGIZE 3 (src/engine/qschema.js): content/outline.json (domains, tasks, weights, every
// topic mapped once), the question bank (src/data/questions/*.json, one file per domain, plus
// src/data/sample-questions.json) and the lookup tables (src/data/lookups/<book>.json, plus
// src/data/sample-lookups.json), each lookup tied to an evidence row.
//
// Exit code 0 = clean (warnings allowed unless --strict), 1 = errors.

import { readFileSync } from 'node:fs';
import { dirname, join, resolve, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateBank, validateExam, EXTRA_SOURCES } from './src/engine/schema.js';
import { extractHeadings } from './tools/markdown.js';
import { validateOutline, validateQuestions, validateLookups } from './src/engine/qschema.js';
import { cardFiles, cardFileProblems, loadCards, readJson, EXAM_FILE, SAMPLE_FILE, OUTLINE_FILE, QUESTIONS_DIR, LOOKUPS_DIR, SAMPLE_QUESTIONS, SAMPLE_LOOKUPS, jsonFiles, evidenceCitations } from './tools/bank.js';

const ROOT = dirname(fileURLToPath(import.meta.url));
export const DOCS = ['content/study-guide.md', 'content/bcxp-guide.md'];

export function loadReference(root = ROOT) {
  const topics = JSON.parse(readFileSync(join(root, 'content/topics.json'), 'utf8'));
  const headings = new Set();
  const bcxpHeadings = new Set();
  for (const f of DOCS) {
    for (const h of extractHeadings(readFileSync(join(root, f), 'utf8'))) {
      headings.add(h.text);
      if (f.endsWith('bcxp-guide.md')) bcxpHeadings.add(h.text);
    }
  }
  const outline = readJson(root, OUTLINE_FILE, null);
  return { topics, headings, bcxpHeadings, outline, evidence: evidenceCitations(root) };
}

const isQuestions = (data) => Array.isArray(data) && data.length > 0 && data.every((x) => x && typeof x === 'object' && 'task' in x && 'kind' in x);
const isLookups = (data) => Array.isArray(data) && data.length > 0 && data.every((x) => x && typeof x === 'object' && 'book' in x && 'sec' in x);

function check(data, ref, label) {
  if (data && Array.isArray(data.domains)) return { label, kind: 'outline', ...validateOutline(data, { topics: ref.topics }), outline: data };
  if (isQuestions(data)) return { label, kind: 'questions', ...validateQuestions(data, { outline: ref.outline, headings: ref.headings, targets: !label.endsWith(SAMPLE_QUESTIONS) }), questions: data };
  if (isLookups(data)) return { label, kind: 'lookups', ...validateLookups(data, { book: label.startsWith(LOOKUPS_DIR) ? label.split('/').pop().replace(/\.json$/, '') : null, outline: ref.outline, evidence: ref.evidence }), lookups: data };
  if (Array.isArray(data)) return { label, kind: 'cards', ...validateBank(data, label.endsWith('sample.json') ? { headings: ref.headings } : ref), cards: data };
  if (data && Array.isArray(data.items) && data.blueprint) return { label, kind: 'exam', ...validateExam(data, { headings: ref.bcxpHeadings }), items: data.items };
  return { label, kind: 'unknown', errors: [`${label}: expected a JSON array of cards or the exam ({ blueprint, items })`], warnings: [] };
}

// One file.
export function validateFile(file, root = ROOT) {
  const ref = loadReference(root);
  let data;
  try {
    data = JSON.parse(readFileSync(file, 'utf8'));
  } catch (e) {
    return { label: file, kind: 'unreadable', errors: [`${file}: ${e.message}`], warnings: [] };
  }
  return check(data, ref, relative(root, file).split('\\').join('/'));
}

// Everything the build reads: the joined bank (plus the file layout), the sample deck, the exam.
export function validateAll(root = ROOT) {
  const ref = loadReference(root);
  const files = cardFiles(root, ref.topics);
  const bank = check(loadCards(root, ref.topics), ref, 'card bank');
  bank.errors.unshift(...cardFileProblems(files, ref.topics));
  bank.files = files.map((f) => `${f.letter} ${Array.isArray(f.cards) ? f.cards.length : '?'}`);
  const out = [bank, check(readJson(root, SAMPLE_FILE, []), ref, SAMPLE_FILE)];
  const exam = readJson(root, EXAM_FILE, null);
  if (exam) out.push(check(exam, ref, EXAM_FILE));
  if (ref.outline) out.push(check(ref.outline, ref, OUTLINE_FILE));
  else out.push({ label: OUTLINE_FILE, kind: 'outline', errors: [`${OUTLINE_FILE} is missing`], warnings: [] });
  const sampleQ = readJson(root, SAMPLE_QUESTIONS, null);
  if (sampleQ) out.push(check(sampleQ, ref, SAMPLE_QUESTIONS));
  const qFiles = jsonFiles(root, QUESTIONS_DIR);
  if (qFiles.length) {
    const bank = qFiles.flatMap((f) => (Array.isArray(f.data) ? f.data : []));
    const r = { label: 'question bank', kind: 'questions', ...validateQuestions(bank, { outline: ref.outline, headings: ref.headings }), questions: bank };
    for (const f of qFiles) {
      if (!Array.isArray(f.data)) r.errors.unshift(`${f.file}: must be a JSON array of questions`);
      else for (const q of f.data) if (q && typeof q.task === 'string' && String(Number(f.name)) !== q.task.split('.')[0]) r.errors.unshift(`${f.file}: ${q.id || '(no id)'} is in task ${q.task}, which belongs in ${QUESTIONS_DIR}/${q.task.split('.')[0].padStart(2, '0')}.json`);
    }
    r.files = qFiles.map((f) => `${f.name} ${Array.isArray(f.data) ? f.data.length : '?'}`);
    out.push(r);
  }
  const sampleL = readJson(root, SAMPLE_LOOKUPS, null);
  if (sampleL) out.push(check(sampleL, ref, SAMPLE_LOOKUPS));
  for (const f of jsonFiles(root, LOOKUPS_DIR)) out.push(check(f.data, ref, f.file));
  return out;
}

function report(r, strict) {
  console.log(`\n${r.label} — ${r.kind}`);
  if (r.kind === 'cards') {
    const byType = {};
    for (const c of r.cards) byType[c.type] = (byType[c.type] || 0) + 1;
    if (r.files) console.log(`  files: ${r.files.join(' · ') || 'none yet'}`);
    console.log(`  ${r.cards.length} cards · ${Object.entries(byType).map(([k, v]) => `${k} ${v}`).join(' · ') || 'empty'}`);
    const topics = Object.keys(r.counts || {}).sort();
    if (topics.length) console.log(`  topics with cards (${topics.length}): ${topics.map((t) => `${t}:${r.counts[t].total}`).join(' ')}`);
  }
  if (r.kind === 'exam') {
    const byDomain = {};
    for (const q of r.items) byDomain[q.domain] = (byDomain[q.domain] || 0) + 1;
    console.log(`  ${r.items.length} questions · ${Object.entries(byDomain).map(([d, n]) => `D${d} ${n}`).join(' · ') || 'empty'}`);
  }
  if (r.kind === 'outline') {
    const d = r.outline.domains;
    console.log(`  ${d.length} domains · ${d.reduce((n, x) => n + x.tasks.length, 0)} tasks · exams: ${(r.outline.exams || []).map((x) => `${x.name} (${x.status})`).join(', ')}`);
  }
  if (r.kind === 'questions') {
    const by = (k) => Object.entries(r.questions.reduce((m, q) => ({ ...m, [q[k]]: (m[q[k]] || 0) + 1 }), {})).map(([x, n]) => `${x} ${n}`).join(' · ');
    if (r.files) console.log(`  files: ${r.files.join(' · ')}`);
    console.log(`  ${r.questions.length} questions · ${by('type')} · ${by('kind')}`);
    const tasks = Object.keys(r.counts || {}).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
    if (tasks.length) console.log(`  tasks with questions (${tasks.length}): ${tasks.map((t) => `${t}:${r.counts[t].total}`).join(' ')}`);
  }
  if (r.kind === 'lookups') console.log(`  ${r.lookups.length} lookup entries · ${[...new Set(r.lookups.map((x) => x.book))].join(', ')}`);
  for (const e of r.errors) console.log(`  ERROR   ${e}`);
  for (const w of r.warnings) console.log(`  warning ${w}`);
  const bad = r.errors.length > 0 || (strict && r.warnings.length > 0);
  console.log(bad ? `  ✗ ${r.errors.length} error(s), ${r.warnings.length} warning(s)` : `  ✓ valid (${r.warnings.length} warning(s))`);
  return bad;
}

function main(argv) {
  const args = argv.filter((a) => !a.startsWith('--'));
  const strict = argv.includes('--strict');
  if (argv.includes('--headings')) {
    for (const f of DOCS) {
      console.log(`\n${f}`);
      for (const hd of extractHeadings(readFileSync(join(ROOT, f), 'utf8'))) console.log(`${'  '.repeat(hd.level - 1)}${hd.text}`);
    }
    console.log(`\nalso accepted as a source's first segment\n${EXTRA_SOURCES.join('\n')}`);
    return 0;
  }
  const results = args.length ? args.map((f) => validateFile(resolve(f))) : validateAll();
  let failed = false;
  for (const r of results) failed = report(r, strict) || failed;
  return failed ? 1 : 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  process.exitCode = main(process.argv.slice(2));
}
