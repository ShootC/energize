// Tiny DOM helpers shared by every screen.

const SVG_NS = 'http://www.w3.org/2000/svg';

function setAttrs(el, attrs, isSvg) {
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') isSvg ? el.setAttribute('class', v) : (el.className = v);
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'style' && typeof v === 'object') {
      for (const [p, val] of Object.entries(v)) {
        if (p.startsWith('--')) el.style.setProperty(p, val);
        else el.style[p] = val;
      }
    } else if (v === true) el.setAttribute(k, '');
    else el.setAttribute(k, String(v));
  }
}

export function h(tag, attrs = {}, ...children) {
  const el = document.createElement(tag);
  setAttrs(el, attrs, false);
  append(el, children);
  return el;
}

// SVG twin of h().
export function s(tag, attrs = {}, ...children) {
  const el = document.createElementNS(SVG_NS, tag);
  setAttrs(el, attrs, true);
  append(el, children);
  return el;
}

function append(el, children) {
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
}

export function mount(root, ...children) {
  root.replaceChildren();
  append(root, children);
  return root;
}

// A thin progress bar (mastery, XP to the next level). Decorative: the text beside it says the same.
export function bar(share, cls = '') {
  const pct = Math.round(Math.max(0, Math.min(1, share || 0)) * 1000) / 10;
  return h('span', { class: `bar${cls ? ` ${cls}` : ''}${pct >= 100 ? ' full' : ''}`, 'aria-hidden': 'true' }, h('i', { style: { width: `${pct}%` } }));
}

export const plural = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;

export function vibrate(enabled, pattern = 15) {
  try {
    if (enabled && navigator.vibrate) navigator.vibrate(pattern);
  } catch {
    /* not supported */
  }
}

// A soft two-note chime on a right answer (Settings → Sound). Web Audio only,
// created lazily after a tap; silent wherever it isn't available.
let audioCtx = null;
export function chime(enabled) {
  if (!enabled) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = audioCtx || new AC();
    const t0 = audioCtx.currentTime;
    [659.25, 987.77].forEach((f, i) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.value = f;
      const at = t0 + i * 0.09;
      gain.gain.setValueAtTime(0.0001, at);
      gain.gain.exponentialRampToValueAtTime(0.05, at + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, at + 0.28);
      osc.connect(gain).connect(audioCtx.destination);
      osc.start(at);
      osc.stop(at + 0.3);
    });
  } catch {
    /* no audio */
  }
}

export function reducedMotion() {
  try {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  } catch {
    return false;
  }
}

// Short notes that float up from the bottom (XP, level-ups, badges) and go by themselves.
// One live region, so a screen reader reads each once.
export function toast(text, kind = '') {
  let region = document.getElementById('toasts');
  if (!region) {
    region = h('div', { id: 'toasts', class: 'toasts', role: 'status', 'aria-live': 'polite' });
    document.body.append(region);
  }
  const t = h('div', { class: `toast${kind ? ` t-${kind}` : ''}` }, text);
  region.append(t);
  // Three at most: a burst (an answer, a badge, a level-up) never covers the screen.
  while (region.children.length > 3) region.firstElementChild.remove();
  setTimeout(() => t.classList.add('out'), reducedMotion() ? 2600 : 2200);
  setTimeout(() => t.remove(), 2800);
  return t;
}

export function mmss(seconds) {
  const s = Math.max(0, Math.round(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
