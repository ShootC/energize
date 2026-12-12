import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');

export function readJson(rel) {
  return JSON.parse(readFileSync(join(ROOT, rel), 'utf8'));
}

export function readText(rel) {
  return readFileSync(join(ROOT, rel), 'utf8');
}

export const shippedTopics = () => readJson('content/topics.json');
export const sampleCards = () => readJson('src/data/sample.json');
export const examBank = () => readJson('src/data/exam.json');

// ENERGIZE 3: the sample bank (the app falls back to it until the full bank is written) and
// the job-task outline.
export const sampleQuestions = () => readJson('src/data/sample-questions.json');
export const sampleLookups = () => readJson('src/data/sample-lookups.json');
export const outlineJson = () => readJson('content/outline.json');

// localStorage in memory. length / key() too, so earlierRecords can list the keys.
export class MemoryStorage {
  constructor() {
    this.map = new Map();
  }
  getItem(k) {
    return this.map.has(k) ? this.map.get(k) : null;
  }
  setItem(k, v) {
    this.map.set(k, String(v));
  }
  removeItem(k) {
    this.map.delete(k);
  }
  get length() {
    return this.map.size;
  }
  key(i) {
    return [...this.map.keys()][i] ?? null;
  }
}
