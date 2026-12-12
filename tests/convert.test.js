// ENERGIZE 3 step 4: the v2 cards were converted into questions. Every card, and every follow-up
// on it, lives on as a question (its id is in some question's `from`) or is listed in PROGRESS.md
// under "Dropped v2 cards" with the reason. Skipped while the build still uses the sample bank.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { ROOT, readText, shippedTopics } from './helpers.js';
import { loadCards, loadQuestionBank } from '../tools/bank.js';

const bank = loadQuestionBank(ROOT);

// The "#### Dropped v2 cards" table: | `card id` | reason |
function droppedInProgress() {
  const text = readText('PROGRESS.md');
  const at = text.indexOf('#### Dropped v2 cards');
  assert.ok(at >= 0, 'PROGRESS.md has a "#### Dropped v2 cards" table');
  const rows = new Map();
  for (const line of text.slice(at).split('\n').slice(1)) {
    if (/^#{1,4} /.test(line)) break;
    const m = line.match(/^\|\s*`([^`]+)`\s*\|\s*(.*?)\s*\|\s*$/);
    if (m) rows.set(m[1], m[2]);
  }
  return rows;
}

test('every v2 card and follow-up lives on as a question, or PROGRESS says why it was dropped', { skip: bank.sample && 'the full bank is not written yet' }, () => {
  const ids = new Set();
  for (const c of loadCards(ROOT, shippedTopics())) {
    ids.add(c.id);
    for (const f of c.answer?.followUps || []) ids.add(f.id);
  }
  assert.equal(ids.size > 664, true, 'the 664 v2 cards and their follow-ups');
  const from = new Set(bank.items.flatMap((q) => [].concat(q.from || [])));
  for (const id of from) assert.ok(ids.has(id), `a question names ${id} in from, which is not a v2 card or follow-up`);
  const dropped = droppedInProgress();
  for (const [id, why] of dropped) {
    assert.ok(ids.has(id), `dropped ${id} is not a v2 card or follow-up`);
    assert.ok(why.length >= 15, `dropped ${id}: say why`);
    assert.ok(!from.has(id), `${id} is listed as dropped, but a question names it in from`);
  }
  const card = (id) => id.replace(/-f\d+$/, '');
  const lost = [...ids].filter((id) => !from.has(id) && !dropped.has(id) && !dropped.has(card(id)));
  assert.deepEqual(lost, [], 'converted or listed as dropped');
});
