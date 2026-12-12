#!/usr/bin/env node
// scripts/join-guide.js — join each guide's part files into one document.
//
//   node scripts/join-guide.js          content/field-guide/*.md → content/study-guide.md
//                                       content/bcxp/*.md        → content/bcxp-guide.md
//   node scripts/join-guide.js --check  exit 1 if either joined file is out of date
//
// Each guide is written in parts (the field guide one file per area, the BCxP guide one
// file per domain) so parts can be written and reviewed separately; the build, the
// validator, Browse and the audit all read the joined files. Never edit those by hand.

import { readdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
export const GUIDE_DIR = 'content/field-guide';
export const GUIDE_FILE = 'content/study-guide.md';
export const BCXP_DIR = 'content/bcxp';
export const BCXP_FILE = 'content/bcxp-guide.md';
export const GUIDES = [
  { dir: GUIDE_DIR, file: GUIDE_FILE },
  { dir: BCXP_DIR, file: BCXP_FILE },
];

export function guideParts(root = ROOT, dir = GUIDE_DIR) {
  return readdirSync(join(root, dir))
    .filter((f) => f.endsWith('.md'))
    .sort();
}

// The parts in file-name order, separated by a blank line, with one trailing newline.
export function joinGuide(root = ROOT, dir = GUIDE_DIR) {
  return `${guideParts(root, dir)
    .map((f) => readFileSync(join(root, dir, f), 'utf8').replace(/\r\n?/g, '\n').trim())
    .join('\n\n')}\n`;
}

export function partsAreCurrent(root, { dir, file }) {
  const f = join(root, file);
  return existsSync(f) && readFileSync(f, 'utf8').replace(/\r\n?/g, '\n') === joinGuide(root, dir);
}

// Both joined guides match their parts.
export function guideIsCurrent(root = ROOT) {
  return GUIDES.every((g) => partsAreCurrent(root, g));
}

function main(argv) {
  if (argv.includes('--check')) {
    let ok = true;
    for (const g of GUIDES) {
      const cur = partsAreCurrent(ROOT, g);
      console.log(cur ? `${g.file} is current` : `${g.file} is out of date — run node scripts/join-guide.js`);
      ok &&= cur;
    }
    return ok ? 0 : 1;
  }
  for (const g of GUIDES) {
    writeFileSync(join(ROOT, g.file), joinGuide(ROOT, g.dir));
    console.log(`${g.file} ← ${guideParts(ROOT, g.dir).join(', ')}`);
  }
  return 0;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) process.exitCode = main(process.argv.slice(2));
