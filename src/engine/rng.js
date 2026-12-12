// Seeded randomness: xorshift32 over an FNV-1a hash of the seed, so a given seed always gives
// the same draw. The practice exam, Today's weighted task draw and the order questions' shuffled
// steps all use it (a set is stable for the day; a resumed exam keeps its order).

export function rng(seed) {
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

// The index of one item drawn in proportion to its weight. All weights zero: an even draw.
export function weightedIndex(weights, rand) {
  const total = weights.reduce((s, w) => s + Math.max(0, w), 0);
  if (!weights.length) return -1;
  if (total <= 0) return Math.min(weights.length - 1, Math.floor(rand() * weights.length));
  let r = rand() * total;
  for (let i = 0; i < weights.length; i++) {
    r -= Math.max(0, weights[i]);
    if (r < 0) return i;
  }
  return weights.length - 1;
}
