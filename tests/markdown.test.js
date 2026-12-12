import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderMarkdown, renderInline, renderTex, plainText, slugify } from '../tools/markdown.js';
import { BUILDINGS } from '../src/engine/campus.js';
import { readText } from './helpers.js';

test('inline: bold, italic, code, links, escapes, entities', () => {
  assert.equal(renderInline('**Governing:** NFPA 13'), '<strong>Governing:</strong> NFPA 13');
  assert.equal(renderInline('*Who witnesses the test?*'), '<em>Who witnesses the test?</em>');
  assert.equal(renderInline('\\[Fill in\\] \\_\\_\\_'), '[Fill in] ___');
  assert.equal(renderInline('&#91;Result'), '[Result');
  assert.equal(renderInline('a < b & c'), 'a &lt; b &amp; c');
  assert.equal(renderInline('[IFC 1207](https://x.test/a)'), '<a href="https://x.test/a" target="_blank" rel="noopener">IFC 1207</a>');
  assert.equal(plainText('Domain 3 — **Conducting** Commissioning Activities'), 'Domain 3 — Conducting Commissioning Activities');
  assert.equal(slugify('Aspirating smoke detection (ASD)'), 'aspirating-smoke-detection-asd');
});

test('blocks: headings with paths, tables, nested lists, task boxes', () => {
  const md = '# Doc\n\n## Pre-action\n\nIntro **bold**.\n\n### Sub\n\n| A | B |\n| --- | --- |\n| 1 | 2 |\n\n- one\n  - nested\n- two\n\n1. first\n2. second\n\n- [ ] open\n- [x] done\n';
  const { html, headings } = renderMarkdown(md, { idPrefix: 'g-' });
  assert.deepEqual(headings.map((h) => [h.level, h.text, h.id, h.path]), [
    [1, 'Doc', 'g-doc', 'Doc'],
    [2, 'Pre-action', 'g-pre-action', 'Pre-action'],
    [3, 'Sub', 'g-sub', 'Pre-action › Sub'],
  ]);
  assert.match(html, /<table><thead><tr><th>A<\/th><th>B<\/th><\/tr><\/thead><tbody><tr><td>1<\/td><td>2<\/td><\/tr><\/tbody><\/table>/);
  assert.match(html, /<ul><li>one<ul><li>nested<\/li><\/ul><\/li><li>two<\/li><\/ul>/);
  assert.match(html, /<ol><li>first<\/li><li>second<\/li><\/ol>/);
  assert.match(html, /<li class="task"><input type="checkbox" disabled> open<\/li><li class="task"><input type="checkbox" disabled checked> done<\/li>/);
});

// Hydraulics the field guide leans on: affinity laws, net pump pressure, K-factor, Hazen–Williams.
const FIELD_FORMULAS = [
  '\\frac{Q_2}{Q_1} = \\frac{N_2}{N_1} \\qquad P_{net} = P_{discharge} - P_{suction}',
  'Q = K \\sqrt{P}',
  'p = \\frac{4.52\\, Q^{1.85}}{C^{1.85}\\, d^{4.87}}',
];

test('TeX subset renders the guide formulas without leftover commands', () => {
  const html = renderTex(FIELD_FORMULAS[0]);
  assert.match(html, /tex-frac/);
  assert.match(html, /P<sub>net<\/sub>/);
  const blocks = [...FIELD_FORMULAS];
  for (const file of ['content/study-guide.md', 'content/bcxp-guide.md']) blocks.push(...[...readText(file).matchAll(/```latex\n([\s\S]*?)```/g)].map((m) => m[1]));
  for (const b of blocks) {
    const out = renderTex(b);
    assert.ok(!/\\[a-zA-Z]/.test(out), `leftover TeX command in: ${b}`);
    assert.ok(!/[{}]/.test(out.replace(/<[^>]+>/g, '')), `stray brace in: ${b}`);
  }
});

test('the field guide and the BCxP guide render fully', () => {
  for (const [file, prefix] of [['content/study-guide.md', 'g-'], ['content/bcxp-guide.md', 'b-']]) {
    const { html, headings } = renderMarkdown(readText(file), { idPrefix: prefix });
    assert.ok(headings.length >= 10, file);
    assert.equal(new Set(headings.map((h) => h.id)).size, headings.length, `${file}: duplicate heading ids`);
    const text = html.replace(/<[^>]+>/g, '');
    assert.ok(!/\*\*/.test(text), `${file}: leftover bold markers`);
    assert.ok(!/\\[\[\]_~]/.test(text), `${file}: leftover backslash escapes`);
    assert.ok(!/^\s*\|/m.test(text), `${file}: an unrendered table row`);
  }
});

test('every building quote is verbatim from its guide (the exam room from the BCxP guide)', () => {
  const text = (f) => plainText(readText(f).replace(/\r\n?/g, '\n'));
  const guide = text('content/study-guide.md');
  const bcxp = text('content/bcxp-guide.md');
  assert.equal(BUILDINGS.length, 10);
  for (const b of BUILDINGS) assert.ok((b.area === 'BCxP exam' ? bcxp : guide).includes(b.quote.replace(/\.$/, '')), `${b.id}: ${b.quote}`);
});
