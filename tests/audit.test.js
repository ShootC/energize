// The accuracy audit (scripts/audit.js) is a verification gate: every fact in every question in
// src/data/questions/ and every practice item in src/data/exam.json must be located in the guides
// (content/study-guide.md, content/bcxp-guide.md), or be listed with a reason in
// scripts/audit-allow.json. Items marked "decision" there are open questions for the reader;
// they do not fail the build. The audit also writes VERIFY.md, the list of facts still to be
// confirmed, from the guides' "To verify" lists.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, readdirSync, rmSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ROOT, readJson } from './helpers.js';

// Every "To verify" item in the two guides, as the audit lists it in VERIFY.md.
function verifyItemsInGuides() {
  const items = [];
  for (const f of ['content/study-guide.md', 'content/bcxp-guide.md']) {
    let inList = false;
    for (const l of readFileSync(join(ROOT, f), 'utf8').split(/\r?\n/)) {
      if (/^#{1,6}\s/.test(l)) inList = /^#{1,6}\s+To verify\b/.test(l);
      const m = inList && l.match(/^\s*- \[[ xX]\]\s+(.*?)\s*$/);
      if (m) items.push(m[1]);
    }
  }
  return items;
}
const verifyItemsIn = (text) => text.split(/\r?\n/).map((l) => l.match(/^- \[[ xX]\] (.*)$/)).filter(Boolean).map((m) => m[1]);
// Markdown in the guide's item (`code`, *emphasis*) is printed as plain text in VERIFY.md.
const plain = (s) => plainText(s);
import { plainText } from '../tools/markdown.js';

test('scripts/audit.js reports no findings against the current question bank', () => {
  const dir = mkdtempSync(join(tmpdir(), 'energize-audit-'));
  try {
    const out = join(dir, 'audit-report.md');
    const r = spawnSync(process.execPath, [join(ROOT, 'scripts/audit.js'), '--out', out], { cwd: ROOT, encoding: 'utf8' });
    assert.equal(r.status, 0, `audit exit ${r.status}\n${r.stdout}\n${r.stderr}`);
    const report = readFileSync(out, 'utf8');
    assert.match(report, /\*\*0 findings\.\*\*/, report.split('\n').slice(0, 6).join('\n'));
    assert.match(report, /\d+ questions in `src\/data\/questions\/`/);
    assert.match(report, /checked against `content\/study-guide.md` and `content\/bcxp-guide.md`/);
    assert.match(report, /## Coverage per task/);
    assert.match(report, /and \d+ practice-exam items in `src\/data\/exam.json`/);
    assert.match(report, /## Practice exam per task/);
    // VERIFY.md is written beside the report, with every To verify item of the guides.
    assert.ok(existsSync(join(dir, 'VERIFY.md')), 'VERIFY.md written beside the report');
    const listed = new Set(verifyItemsIn(readFileSync(join(dir, 'VERIFY.md'), 'utf8')));
    for (const item of verifyItemsInGuides()) assert.ok(listed.has(plain(item)), `VERIFY.md is missing: ${item.slice(0, 80)}`);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
});

test('VERIFY.md in the repo lists exactly the To verify items of the current guides', () => {
  assert.ok(existsSync(join(ROOT, 'VERIFY.md')), 'VERIFY.md is missing: run npm run audit');
  const listed = verifyItemsIn(readFileSync(join(ROOT, 'VERIFY.md'), 'utf8'));
  const want = verifyItemsInGuides().map(plain);
  assert.deepEqual([...new Set(listed)].sort(), [...new Set(want)].sort(), 'VERIFY.md is stale: run npm run audit');
});

test('every allowlist entry names a question or practice item that exists and says why', () => {
  const allow = readJson('scripts/audit-allow.json');
  assert.ok(Array.isArray(allow));
  const questions = readdirSync(join(ROOT, 'src/data/questions')).filter((f) => /^\d{2}\.json$/.test(f)).flatMap((f) => readJson(`src/data/questions/${f}`));
  const ids = new Set([...questions.map((q) => q.id), ...readJson('src/data/exam.json').items.map((q) => q.id)]);
  for (const a of allow) {
    assert.ok(ids.has(a.card), `${a.card}: no such question or practice item`);
    assert.ok(typeof a.why === 'string' && a.why.length > 20, `${a.card}: needs a reason`);
  }
});
