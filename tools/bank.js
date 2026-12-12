// The card bank on disk: one file per area, src/data/cards/<letter>.json (C.json, A.json, …),
// each a JSON array of cards whose topic ids start with that letter. The bank is the files
// joined in topic order (the order the area letters first appear in content/topics.json).
// Used by build.js, validate.js, scripts/audit.js and the tests.

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';

export const CARDS_DIR = 'src/data/cards';
export const EXAM_FILE = 'src/data/exam.json';
export const SAMPLE_FILE = 'src/data/sample.json';

const letterOf = (id) => String(id || '').match(/^[A-Z]/)?.[0] || '';

// Area letters in topic order: ['C', 'A', 'S', …].
export function areaLetters(topics) {
  const out = [];
  for (const t of topics) {
    const l = letterOf(t.id);
    if (l && !out.includes(l)) out.push(l);
  }
  return out;
}

// [{ file: 'src/data/cards/C.json', letter: 'C', cards: [...] }] in topic order. A file whose
// name is not an area letter is listed last, so the validator can name it.
export function cardFiles(root, topics) {
  const dir = join(root, CARDS_DIR);
  if (!existsSync(dir)) return [];
  const order = areaLetters(topics);
  const rank = (l) => (order.includes(l) ? order.indexOf(l) : order.length);
  return readdirSync(dir)
    .filter((f) => f.endsWith('.json'))
    .map((f) => ({ file: `${CARDS_DIR}/${f}`, letter: f.replace(/\.json$/, '') }))
    .sort((a, b) => rank(a.letter) - rank(b.letter) || a.letter.localeCompare(b.letter))
    .map((f) => {
      const text = readFileSync(join(root, f.file), 'utf8');
      let cards;
      try {
        cards = JSON.parse(text);
      } catch (e) {
        throw new Error(`${f.file}: not valid JSON (${e.message})`);
      }
      return { ...f, cards };
    });
}

// Problems with the file layout itself: a file that isn't an array, a card filed under the
// wrong letter, a file named for no area.
export function cardFileProblems(files, topics) {
  const letters = areaLetters(topics);
  const out = [];
  for (const f of files) {
    if (!letters.includes(f.letter)) out.push(`${f.file}: no area has the letter ${f.letter}`);
    if (!Array.isArray(f.cards)) {
      out.push(`${f.file}: must be a JSON array of cards`);
      continue;
    }
    for (const c of f.cards) if (c && c.topicId && letterOf(c.topicId) !== f.letter) out.push(`${f.file}: ${c.id || '(no id)'} is for topic ${c.topicId}, which belongs in ${CARDS_DIR}/${letterOf(c.topicId)}.json`);
  }
  return out;
}

export function loadCards(root, topics) {
  return cardFiles(root, topics).flatMap((f) => (Array.isArray(f.cards) ? f.cards : []));
}

export function readJson(root, p, fallback) {
  const f = join(root, p);
  if (!existsSync(f)) return fallback;
  return JSON.parse(readFileSync(f, 'utf8'));
}
