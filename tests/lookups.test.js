// The lookup tables: built from the evidence rows and the guides' chapter citations
// (scripts/lookups.js), the writer fields checked, and the shipped files in step with both.

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseCitation, parseChapterCitation, pathFor, lookupFacts, checkEntries, loadLookupFiles, NOT_DRILLED } from '../scripts/lookups.js';
import { validateLookups, lookupId, chapterLookupId } from '../src/engine/qschema.js';
import { drillable } from '../src/engine/select.js';
import { ROOT, outlineJson } from './helpers.js';
import { evidenceCitations } from '../tools/bank.js';

const { facts, skipped } = lookupFacts(ROOT);
const files = loadLookupFiles(ROOT);
const all = Object.values(files).flat();

test('citations: sections, tables, NEC articles and FM data sheets parse; notes do not', () => {
  assert.deepEqual(parseCitation('NFPA 72-2025 Table 14.4.3.2'), { book: 'nfpa72', edition: '2025', sec: 'Table 14.4.3.2' });
  assert.deepEqual(parseCitation('NFPA 13-2025 §8.3.2.3.1.2'), { book: 'nfpa13', edition: '2025', sec: '8.3.2.3.1.2' });
  assert.deepEqual(parseCitation('NEC-2023 §695.4(B)(2)(a)(1)'), { book: 'nfpa70', edition: '2023', sec: '695.4(B)(2)(a)(1)' });
  assert.deepEqual(parseCitation('IFC-2024 §1207.5.1'), { book: 'ifc', edition: '2024', sec: '1207.5.1' });
  assert.deepEqual(parseCitation('FM DS 5-28 (Oct 2025) §2.3.2.1'), { book: 'fmds', ds: '5-28', edition: '2025-10', sec: '2.3.2.1' });
  assert.equal(parseCitation('NFPA 25 pre-action frequencies (priming water, low-air alarms)'), null);
  assert.equal(parseCitation('NFPA 7-2025 §1.1'), null, 'not a known book');
  assert.deepEqual(parseChapterCitation('NFPA 13-2025 Ch. 8'), { book: 'nfpa13', ch: '8', edition: '2025' });
  assert.deepEqual(parseChapterCitation('NEC-2026 Art. 700'), { book: 'nfpa70', ch: '700', edition: '2026' });
  assert.deepEqual(parseChapterCitation('FM DS 5-32'), { book: 'fmds', ch: '5-32', edition: null });
  assert.deepEqual(parseChapterCitation('FM DS 5-28 (Oct 2025)'), { book: 'fmds', ch: '5-28', edition: '2025-10' });
});

test('ids: sections by book and section; an FM section carries its data sheet; chapter entries by unit', () => {
  assert.equal(lookupId('nfpa72', 'Table 14.4.3.2', '14'), 'nfpa72-Table-14.4.3.2');
  assert.equal(lookupId('fmds', '2.3.2.1', '5-28'), 'fmds-5-28-2.3.2.1');
  assert.equal(chapterLookupId('nfpa13', '8'), 'nfpa13-ch-8');
  assert.equal(chapterLookupId('nfpa70', '695'), 'nfpa70-art-695');
  assert.equal(chapterLookupId('fmds', '5-32'), 'fmds-ds-5-32');
});

test('paths: the chapter with its title only where checked for that edition, the first-level section, the section', () => {
  const titles = { nfpa72: { 2025: { 14: { title: 'Inspection, Testing, and Maintenance' } } }, fmds: { current: { '5-32': { title: 'Data Centers' } } } };
  assert.deepEqual(pathFor('nfpa72', '14', 'Table 14.4.3.2', '2025', titles), ['Chapter 14 Inspection, Testing, and Maintenance', '14.4', 'Table 14.4.3.2']);
  assert.deepEqual(pathFor('nfpa72', '14', '14.4.3', '2022', titles), ['Chapter 14', '14.4', '14.4.3'], 'no title for another edition');
  assert.deepEqual(pathFor('ifc', '12', '1207.5.1', '2024', {}), ['Chapter 12', '1207', '1207.5.1']);
  assert.deepEqual(pathFor('nfpa70', '695', '695.4(B)(2)', '2023', {}), ['Article 695', '695.4', '695.4(B)(2)']);
  assert.deepEqual(pathFor('nfpa13', '8', '8.3', '2025', {}), ['Chapter 8', '8.3'], 'no repeat when the section is first-level');
  assert.deepEqual(pathFor('fmds', '5-32', null, null, titles), ['Data Sheet 5-32 Data Centers'], 'an undated data sheet uses the current title');
});

test('status: ⚑ in the guide or a first draft → flag; a draft report → draft; else confirmed', () => {
  const st = (id) => facts.get(id) && facts.get(id).status;
  assert.equal(st('nfpa2001-4.3.2.4'), 'flag', 'printed with ⚑');
  assert.equal(st('nfpa13-8.3.2.3.1.2'), 'confirmed');
  assert.ok([...facts.values()].filter((f) => f.book === 'nfpa110' && f.sec).some((f) => f.status === 'draft'), 'second-draft report rows are draft');
  for (const f of facts.values()) {
    if (f.sec !== null && /first[- ]draft/i.test(f.row.shows) && !/second[- ]draft/i.test(f.row.shows)) assert.equal(f.status, 'flag', `${f.id}: first draft only`);
    if (f.sec !== null && f.occs.some((o) => o.flagged)) assert.equal(f.status, 'flag', `${f.id}: ⚑ in the guide`);
  }
});

test('chapter entries: every chapter the guide cites for a drilled book; always flag, never drilled at section level', () => {
  const chapters = [...facts.values()].filter((f) => f.sec === null);
  assert.ok(chapters.length > 50, `${chapters.length} chapter entries`);
  for (const f of chapters) {
    assert.equal(f.status, 'flag', f.id);
    assert.equal(f.id, chapterLookupId(f.book, f.ch));
    assert.ok(!drillable(f, 'sec') && drillable(f, 'ch'), f.id);
  }
  for (const b of ['nfpa76', 'nfpa92', 'nfpa80', 'nfpa101']) assert.ok(chapters.some((f) => f.book === b), `${b} has chapter drills`);
  assert.ok(chapters.filter((f) => f.book === 'fmds').length >= 10, 'which data sheet covers what');
});

test('renumbering notes and older editions are left out, with the reason', () => {
  for (const id of Object.keys(NOT_DRILLED)) assert.ok(!facts.has(id), id);
  assert.ok(skipped.some((s) => /renumbering note/.test(s.why)));
  assert.ok(skipped.some((s) => /^older than /.test(s.why)));
  assert.ok(!facts.has('nfpa72-17.7.4.6') || facts.get('nfpa72-17.7.4.6').edition === '2025', 'the newer edition wins');
});

test('the writer-field checks: give-aways, numbers not in the raw material, stale derived fields, blanks, repeats', () => {
  const f = facts.get('nfpa13-8.3.2.3.1.2');
  const base = { id: f.id, book: f.book, ch: f.ch, sec: f.sec, path: f.path, topic: 'Double-interlock pre-action water delivery', value: 'Over 500 gal: water delivered within 60 s', find: 'Chapter 8: the pre-action size rules', edition: f.edition, status: f.status, evidence: f.evidence, tasks: f.tasks };
  assert.deepEqual(checkEntries([base], facts), { errors: [], warnings: [] });
  const errs = (patch) => checkEntries([{ ...base, ...patch }], facts).errors.join(' | ');
  assert.match(errs({ value: 'See 8.3.2.3.1.2 for the 60 s rule' }), /gives away the section/);
  assert.match(errs({ topic: 'Chapter 8 pre-action rules' }), /gives away the chapter/);
  assert.match(errs({ value: 'Over 500 gal: water delivered within 90 s' }), /the number 90 is not in the guide lines/);
  assert.match(errs({ status: 'flag' }), /status is "flag", the evidence says "confirmed"/);
  assert.match(errs({ path: ['Chapter 8'] }), /path is out of date/);
  assert.match(checkEntries([{ ...base, find: '' }], facts).warnings.join(), /find is blank/);
  const other = facts.get('nfpa13-ch-8');
  const twin = { id: other.id, book: other.book, ch: other.ch, sec: null, path: other.path, topic: base.topic, value: 'Pre-action and deluge rules', find: 'Chapter 8: system types', edition: other.edition, status: 'flag', evidence: other.evidence, tasks: other.tasks };
  assert.match(checkEntries([base, twin], facts).warnings.join(), /same topic as/);
});

test('the schema takes chapter entries and FM sections, and refuses a chapter entry drilled at section level', () => {
  const outline = outlineJson();
  const evidence = evidenceCitations(ROOT);
  const ch = all.find((e) => e.sec === null);
  const fm = all.find((e) => e.book === 'fmds' && e.sec);
  assert.ok(ch && fm);
  assert.deepEqual(validateLookups([ch, fm], { outline, evidence }).errors, []);
  assert.match(validateLookups([{ ...ch, status: 'confirmed' }], { outline, evidence }).errors.join(), /chapter entry \(sec null\) is drilled at chapter level only/);
  assert.match(validateLookups([{ ...ch, evidence: 'NFPA 13-2025' }], { outline, evidence }).errors.join(), /chapter citation as the guide prints it/);
});

test('the shipped lookup files: one entry per fact, in step with the evidence and the guides, every field written', () => {
  const ids = new Set(all.map((e) => e.id));
  assert.equal(ids.size, all.length, 'no duplicate ids');
  assert.deepEqual([...facts.keys()].filter((id) => !ids.has(id)), [], 'every fact has an entry');
  const problems = [];
  for (const [book, entries] of Object.entries(files)) {
    for (const e of entries) assert.equal(e.book, book, `${e.id} is filed under ${book}`);
    const r = checkEntries(entries, facts);
    problems.push(...r.errors, ...r.warnings.filter((w) => /is blank/.test(w)));
  }
  assert.deepEqual(problems, []);
  assert.deepEqual(validateLookups(all, { outline: outlineJson(), evidence: evidenceCitations(ROOT) }).errors, []);
});
