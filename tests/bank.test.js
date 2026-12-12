// The card bank as shipped (src/data/cards/<letter>.json, one file per area) and the sample
// deck: every card must be answerable — its own model answer grades clean and every alias it
// offers is accepted by the grader — and each area, once its file is written, is covered:
// every topic in it has cards within the range for its weight.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ROOT, readText, shippedTopics, sampleCards } from './helpers.js';
import { validateAll } from '../validate.js';
import { cardFiles, cardFileProblems, areaLetters } from '../tools/bank.js';
import { CARD_MINIMUMS, MIN_TYPES_CORE } from '../src/engine/schema.js';
import { gradeCard, codeRefMatches, textMatches, DEFAULT_STORY_TIMING, beatKind } from '../src/engine/grader.js';

// Topics added in ENERGIZE 3 have graded questions, written straight from the guide, and no v2 cards.
const V3_TOPICS = new Set(['C11', 'C12', 'D1', 'D2', 'D3', 'D4']);
const topics = shippedTopics().filter((t) => !V3_TOPICS.has(t.id));
const files = cardFiles(ROOT, topics);
const bank = files.flatMap((f) => f.cards);
const every = [...bank, ...sampleCards()];

function perfect(card) {
  const a = card.answer;
  switch (card.type) {
    case 'number':
      return { fields: a.fields.map((f) => String(f.value)), codeRef: a.codeRef || '' };
    case 'order':
      return { order: a.steps.map((_, i) => i) };
    case 'matrix':
      return { cells: a.grid.cells.map((r) => [...r]) };
    case 'scenario':
      return { hits: a.beats.map(() => true), saidNumber: true, saidCode: true };
    case 'story': {
      const t = { ...DEFAULT_STORY_TIMING, ...(a.timing || {}) };
      return { hits: a.beats.map(() => true), seconds: t.max };
    }
    case 'defect':
      return { index: a.defectIndex };
    default:
      throw new Error(`unknown type ${card.type}`);
  }
}

// Markdown escapes resolved the way the cards resolve them.
const sources = (readText('content/study-guide.md') + '\n' + readText('content/bcxp-guide.md'))
  .replace(/\\([[\]_~*])/g, '$1')
  .replace(/&#91;/g, '[')
  .replace(/&#93;/g, ']');

test('the card files are laid out one per area and the bank validates with no errors', () => {
  assert.deepEqual(cardFileProblems(files, topics), []);
  const [bankReport] = validateAll(ROOT);
  assert.equal(bankReport.label, 'card bank');
  assert.deepEqual(bankReport.errors, []);
});

test('every area that has a card file covers all its topics: the range for the weight, ≥3 types on Core', () => {
  const counts = {};
  for (const c of bank) {
    counts[c.topicId] ??= { total: 0, types: new Set() };
    counts[c.topicId].total++;
    counts[c.topicId].types.add(c.type);
  }
  const written = new Set(files.map((f) => f.letter));
  for (const t of topics.filter((x) => written.has(x.id[0]))) {
    const n = counts[t.id];
    assert.ok(n, `${t.id} has no cards`);
    const [lo, hi] = CARD_MINIMUMS[t.weight];
    assert.ok(n.total >= lo && n.total <= hi, `${t.id} (${t.weight}): ${n.total} cards, aim for ${lo}–${hi}`);
    if (t.weight === 'Core') assert.ok(n.types.size >= MIN_TYPES_CORE, `${t.id}: types ${[...n.types].join(', ')}`);
  }
});

const missing = areaLetters(topics).filter((l) => !files.some((f) => f.letter === l));
test('every v2 area has a card file', { todo: missing.length ? `step 4 writes the cards; missing: ${missing.join(' ')}` : false }, () => {
  assert.deepEqual(missing, []);
});

test('every card grades clean on its own model answer (every follow-up layer too)', () => {
  for (const card of every) {
    const response = { ...perfect(card), followUps: (card.answer.followUps || []).map((f) => ({ hits: f.beats.map(() => true) })) };
    const g = gradeCard(card, response);
    assert.equal(g.result, 'clean', `${card.id}: ${g.note}`);
  }
});

test('number cards: the codeRef, every codeRef alias and every field alias are accepted', () => {
  for (const card of every.filter((c) => c.type === 'number')) {
    const a = card.answer;
    if (a.codeRef) {
      assert.ok(codeRefMatches(a.codeRef, a.codeRef, a.codeRefAliases), `${card.id}: codeRef "${a.codeRef}" does not match itself`);
      for (const alias of a.codeRefAliases || []) assert.ok(codeRefMatches(alias, a.codeRef, a.codeRefAliases), `${card.id}: alias "${alias}" not accepted for ${a.codeRef}`);
    }
    for (const f of a.fields) {
      if (typeof f.value === 'string') for (const alias of f.aliases || []) assert.ok(textMatches(alias, f), `${card.id}: field "${f.label}" alias "${alias}" not accepted`);
    }
  }
});

test('scenario cards with a codeRef accept their aliases', () => {
  for (const card of every.filter((c) => c.type === 'scenario' && c.answer.codeRef)) {
    for (const alias of card.answer.codeRefAliases || []) assert.ok(codeRefMatches(alias, card.answer.codeRef, card.answer.codeRefAliases), `${card.id}: alias "${alias}"`);
  }
});

test('"Talk it through" cards: script paragraphs and beat quotes are verbatim from the guides; exactly one lesson beat', () => {
  for (const card of every.filter((c) => c.type === 'story')) {
    const a = card.answer;
    for (const para of a.script.split(/\n\n+/)) {
      const p = para.trim();
      if (p) assert.ok(sources.includes(p), `${card.id}: paragraph not verbatim: "${p.slice(0, 60)}…"`);
    }
    const lessons = a.beats.filter((b) => !b.fillIn && beatKind(b) === 'lesson');
    assert.equal(lessons.length, 1, `${card.id}: ${lessons.length} lesson beats`);
    for (const b of a.beats) if (b.quote) assert.ok(a.script.includes(b.quote) || sources.includes(b.quote), `${card.id}: quote not in script: "${String(b.quote).slice(0, 60)}…"`);
  }
});

test('confirmInEdition cards name the standard only; number cards with a codeRef have aliases', () => {
  for (const card of every) {
    const a = card.answer;
    if (card.confirmInEdition) assert.ok(!/§|\d+\.\d+/.test(a.codeRef || ''), `${card.id}: ${a.codeRef}`);
    if (card.type === 'number' && a.codeRef) assert.ok((a.codeRefAliases || []).length >= 3, `${card.id}: ${(a.codeRefAliases || []).length} aliases`);
  }
});

test('order steps and defect lines are unique; prompts are not multiple choice', () => {
  for (const card of every) {
    const a = card.answer;
    if (card.type === 'order') assert.equal(new Set(a.steps).size, a.steps.length, card.id);
    if (card.type === 'defect') assert.equal(new Set(a.lines).size, a.lines.length, card.id);
    if (card.type !== 'matrix' && card.type !== 'defect') assert.ok(!/(^|[\s(])[A-D]\)\s|\(a\)\s|\bA\.\s.*\bB\.\s/.test(card.prompt), `${card.id}: prompt looks like multiple choice`);
  }
});
