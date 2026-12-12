// The BCxP practice exam: original multiple-choice items drawn to the ASHRAE blueprint's domain
// and task counts, then scored by domain and task. Practice only: a result is kept in
// state.examHistory and never changes a topic's rating.

export const EXAM_SIZES = { quick: 30, full: 120 };

// A small seeded generator (xorshift32 over an FNV-1a hash of the seed), so a given seed always
// draws the same exam — the tests depend on it, and a resumed exam keeps its order.
function rng(seed) {
  let x = 2166136261;
  for (const ch of String(seed)) x = Math.imul(x ^ ch.charCodeAt(0), 16777619);
  if (!x) x = 1;
  return () => {
    x ^= x << 13;
    x ^= x >>> 17;
    x ^= x << 5;
    return (x >>> 0) / 4294967296;
  };
}

export function shuffle(items, seed) {
  const rand = rng(seed);
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Split `size` across parts in proportion to each part's `questions`, by largest remainder
// (ties go to the earlier part). At the blueprint's own total, every part gets its own count.
export function apportion(parts, size) {
  const total = parts.reduce((s, p) => s + p.questions, 0);
  if (!total || size <= 0) return parts.map(() => 0);
  const exact = parts.map((p) => (p.questions * size) / total);
  const out = exact.map(Math.floor);
  let left = size - out.reduce((s, n) => s + n, 0);
  const order = exact.map((e, i) => [e - Math.floor(e), i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (const [, i] of order) {
    if (left <= 0) break;
    out[i]++;
    left--;
  }
  return out;
}

// Questions per domain for an exam of `size`: { 1: 18, 2: 24, … } at 120.
export function domainCounts(blueprint, size) {
  const n = apportion(blueprint.domains, size);
  return Object.fromEntries(blueprint.domains.map((d, i) => [d.id, n[i]]));
}

// What the history says about each item: { id: { last: exam index, ok: boolean } }.
export function itemRecord(examHistory = []) {
  const rec = {};
  examHistory.forEach((e, i) => {
    for (const [id, ok] of e.answers || []) rec[id] = { last: i, ok: !!ok };
  });
  return rec;
}

// Never seen first, then missed last time, then the rest, longest ago first.
function freshness(rec) {
  return (item) => {
    const r = rec[item.id];
    if (!r) return [0, 0];
    return [r.ok ? 2 : 1, r.last];
  };
}

function byKey(key) {
  return (a, b) => {
    const ka = key(a);
    const kb = key(b);
    for (let i = 0; i < ka.length; i++) if (ka[i] !== kb[i]) return ka[i] - kb[i];
    return 0;
  };
}

// Draw one domain's `count` items, spreading them over its tasks in proportion to the
// blueprint's task counts. A task with too few items hands its share to the others.
function drawDomain(domain, items, count, key, seed) {
  const pools = domain.tasks.map((t) => shuffle(items.filter((q) => q.task === t.id), `${seed}:${domain.id}${t.id}`).sort(byKey(key)));
  const want = apportion(domain.tasks, count);
  const taken = pools.map((p, i) => p.slice(0, want[i]));
  let short = count - taken.reduce((s, t) => s + t.length, 0);
  // Hand the shortfall round the tasks in blueprint order of size (largest first).
  const bySize = domain.tasks.map((t, i) => [t.questions, i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).map(([, i]) => i);
  while (short > 0) {
    let moved = false;
    for (const i of bySize) {
      if (short <= 0) break;
      if (taken[i].length < pools[i].length) {
        taken[i].push(pools[i][taken[i].length]);
        short--;
        moved = true;
      }
    }
    if (!moved) break; // the domain has no more items
  }
  return taken.flat();
}

// Build an exam: { size, seed, ids: [...], short: { domainId: missing } }. Items come in
// shuffled order; options are shuffled per item by presentItem().
export function buildExam(exam, { size = EXAM_SIZES.quick, seed = 'exam', history = [] } = {}) {
  const counts = domainCounts(exam.blueprint, size);
  const key = freshness(itemRecord(history));
  const picked = [];
  const short = {};
  for (const d of exam.blueprint.domains) {
    const own = exam.items.filter((q) => q.domain === d.id);
    const got = drawDomain(d, own, counts[d.id], key, seed);
    if (got.length < counts[d.id]) short[d.id] = counts[d.id] - got.length;
    picked.push(...got);
  }
  return { size, seed, ids: shuffle(picked, `${seed}:order`).map((q) => q.id), short };
}

// The item as shown: options in a seeded order, with the right answer's new position.
export function presentItem(item, seed) {
  const order = shuffle(item.options.map((_, i) => i), `${seed}:${item.id}`);
  return { ...item, options: order.map((i) => item.options[i]), answer: order.indexOf(item.answer), order };
}

// Score a finished exam. `picks` maps item id → the original index of the chosen option (or
// null for a skipped question). Returns counts overall, by domain and by task, and the misses.
export function scoreExam(exam, ids, picks = {}) {
  const byId = new Map(exam.items.map((q) => [q.id, q]));
  const byDomain = {};
  const byTask = {};
  const answers = [];
  let correct = 0;
  for (const id of ids) {
    const q = byId.get(id);
    if (!q) continue;
    const ok = picks[id] === q.answer;
    if (ok) correct++;
    const d = (byDomain[q.domain] ??= [0, 0]);
    const t = (byTask[`${q.domain}${q.task}`] ??= [0, 0]);
    d[0] += ok ? 1 : 0;
    d[1]++;
    t[0] += ok ? 1 : 0;
    t[1]++;
    answers.push([id, ok ? 1 : 0]);
  }
  return { correct, total: answers.length, byDomain, byTask, answers, missed: answers.filter(([, ok]) => !ok).map(([id]) => id) };
}

// The domains to study next: lowest share correct first (domains with no questions left out),
// ties broken by blueprint weight (heavier first).
export function weakestDomains(exam, byDomain) {
  return exam.blueprint.domains
    .filter((d) => byDomain[d.id] && byDomain[d.id][1])
    .map((d) => ({ id: d.id, name: d.name, weight: d.weight, correct: byDomain[d.id][0], total: byDomain[d.id][1], share: byDomain[d.id][0] / byDomain[d.id][1] }))
    .sort((a, b) => a.share - b.share || b.weight - a.weight || a.id - b.id);
}
