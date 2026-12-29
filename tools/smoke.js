#!/usr/bin/env node
// Headless smoke test in real Chrome, over the DevTools protocol (no npm dependencies). Runs at
// 390×844 with the network disabled. The pinned flows run on a copy of the app built with the
// 10-question sample bank (src/data/sample-questions.json) and the real lookup tables, so they
// don't move when the question bank changes; dist/index.html itself, the full bank, is checked
// at the end:
//
//   · a fresh start: level, XP, streak, the Today button, the sample notice, the outline;
//     the earlier v1 and v2 saves left untouched
//   · a Today set through all four types and the chain, one deliberate miss, a number that
//     doesn't parse; Cite-it right, wrong and skipped, and a confirm-in-edition question;
//     XP, level-up and badge toasts; the set summary; persistence
//   · task practice from the outline and Quit with a confirm; the next day, Review picking up
//     the miss, then Review with nothing due
//   · lookup drill rounds on the real tables: a chapter-only book, NFPA 72 exact sections, an FM data sheet, an FM Approvals class round
//   · Exams: the tracks; the BCxP start and a submitted short exam; its deep link
//   · Progress and badges; the Browse deep link from an explanation
//   · Settings: Today size and sound, export → reset → import round trip (paste and file
//     picker), a refused v2 (and v1) import, the earlier records downloaded byte for byte, reset;
//     a corrupt save set aside
//   · each question type at 390×844, 430×932 and landscape 844×390; reduced motion; boot
//     time under 4× CPU throttling
//   · dist/index.html: the full bank loads, Today and a task run, look-it-up and Cite-it work
//   · the installable app served over http (service worker, offline reload, a new build's
//     Reload note) and, where the v1.1-round2 tag exists, an installed v1.1 app upgrading
//     in place: a fresh start, with its old save kept for export
//
//   node tools/smoke.js [--chrome <path>] [--shots <dir>]
//
// Exit code 0 = all checks passed. Screenshots go to <tmp>/energize-smoke.

import { spawn, execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdirSync, writeFileSync, mkdtempSync, rmSync, existsSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve, extname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from '../build.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const arg = (name, dflt) => {
  const i = process.argv.indexOf(name);
  return i > 0 ? process.argv[i + 1] : dflt;
};
const CHROME_CANDIDATES = [
  arg('--chrome'),
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);
const SHOTS = resolve(arg('--shots', join(tmpdir(), 'energize-smoke')));
// The sample-bank copy the pinned flows run on, built fresh each run.
const SAMPLE_BUILD = join(tmpdir(), 'energize-smoke-build');
build({ out: join(SAMPLE_BUILD, 'index.html'), questions: JSON.parse(readFileSync(join(ROOT, 'src/data/sample-questions.json'), 'utf8')), sample: true, log: () => {} });
const PAGE = pathToFileURL(join(SAMPLE_BUILD, 'index.html')).href;
const DIST = pathToFileURL(join(ROOT, 'dist/index.html')).href;

const results = [];
function check(name, ok, detail = '') {
  results.push({ name, ok: !!ok, detail });
  console.log(`${ok ? '✓' : '✗'} ${name}${detail ? ` — ${detail}` : ''}`);
}

class CDP {
  constructor(ws) {
    this.ws = ws;
    this.id = 0;
    this.pending = new Map();
    this.handlers = [];
    ws.addEventListener('message', (ev) => {
      const msg = JSON.parse(ev.data);
      if (msg.id && this.pending.has(msg.id)) {
        const { resolve: ok, reject } = this.pending.get(msg.id);
        this.pending.delete(msg.id);
        msg.error ? reject(new Error(`${msg.error.message}`)) : ok(msg.result);
      } else if (msg.method) for (const h of this.handlers) h(msg);
    });
  }
  // Every call times out, so a page promise that never settles fails the run instead of hanging it.
  send(method, params = {}, timeout = 30000) {
    const id = ++this.id;
    this.ws.send(JSON.stringify({ id, method, params }));
    return new Promise((ok, reject) => {
      const t = setTimeout(() => {
        this.pending.delete(id);
        reject(new Error(`${method} timed out after ${timeout} ms`));
      }, timeout);
      this.pending.set(id, {
        resolve: (v) => {
          clearTimeout(t);
          ok(v);
        },
        reject: (e) => {
          clearTimeout(t);
          reject(e);
        },
      });
    });
  }
  on(fn) {
    this.handlers.push(fn);
  }
  waitFor(method, timeout = 10000) {
    return new Promise((ok, reject) => {
      const t = setTimeout(() => reject(new Error(`timeout waiting for ${method}`)), timeout);
      this.on((m) => {
        if (m.method === method) {
          clearTimeout(t);
          ok(m.params);
        }
      });
    });
  }
}

async function launch() {
  const exe = CHROME_CANDIDATES.find((p) => existsSync(p));
  if (!exe) throw new Error('No Chrome/Edge found; pass --chrome <path>');
  const profile = mkdtempSync(join(tmpdir(), 'energize-chrome-'));
  // The no-throttling flags keep a long run's timers and frames at full speed: a backgrounded
  // headless page otherwise stalls an evaluate or a screenshot now and then, minutes in.
  const proc = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--allow-file-access-from-files', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', '--disable-features=IntensiveWakeUpThrottling', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
  // The port comes on stderr ("DevTools listening on ws://…") or, where the browser hands
  // off to another process and prints nothing (current Edge on Windows), in the profile's
  // DevToolsActivePort file.
  const wsUrl = await new Promise((ok, reject) => {
    let buf = '';
    const done = (url) => {
      clearTimeout(t);
      clearInterval(poll);
      ok(url);
    };
    const t = setTimeout(() => {
      clearInterval(poll);
      reject(new Error('Chrome did not report a DevTools port'));
    }, 20000);
    const portFile = join(profile, 'DevToolsActivePort');
    const poll = setInterval(() => {
      if (!existsSync(portFile)) return;
      const [port, path] = readFileSync(portFile, 'utf8').split(/\r?\n/);
      if (port && path) done(`ws://127.0.0.1:${port}${path}`);
    }, 100);
    proc.stderr.on('data', (d) => {
      buf += d;
      const m = buf.match(/DevTools listening on (ws:\/\/\S+)/);
      if (m) done(m[1]);
    });
  });
  const port = new URL(wsUrl).port;
  const list = await (await globalThis.fetch(`http://127.0.0.1:${port}/json/list`)).json();
  const page = list.find((t) => t.type === 'page');
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((ok) => ws.addEventListener('open', ok));
  return { proc, profile, cdp: new CDP(ws), ws, exe, wsUrl };
}

// Close the whole browser over DevTools: killing the spawned process is not enough where
// it handed off to another process (current Edge on Windows).
async function closeBrowser(b) {
  try {
    const sock = new WebSocket(b.wsUrl);
    await new Promise((ok, no) => {
      sock.addEventListener('open', ok);
      sock.addEventListener('error', no);
    });
    sock.send(JSON.stringify({ id: 1, method: 'Browser.close' }));
    await new Promise((r) => setTimeout(r, 300));
    sock.close();
  } catch {
    /* already gone */
  }
  b.proc.kill();
}

// Serve dist/ over http for the installable-app checks. `site.variant`, once set,
// serves a "new build": sw.js with that version and index.html with a marker. `site.dir` can be
// switched to serve another build from the same origin (the v1.0 → round-2 upgrade check).
function serveDist(dir) {
  const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml', '.png': 'image/png' };
  const site = { variant: null, hits: [], dir };
  const srv = createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (p === '/') p = '/index.html';
    const file = join(site.dir, p.replace(/^\/+/, ''));
    site.hits.push(p);
    if (!existsSync(file)) {
      res.writeHead(404);
      res.end();
      return;
    }
    let body = readFileSync(file);
    if (site.variant && p === '/sw.js') body = Buffer.from(body.toString('utf8').replace(/const VERSION = '[^']+'/, `const VERSION = '${site.variant}'`));
    if (site.variant && p === '/index.html') body = Buffer.concat([body, Buffer.from(`\n<!-- ${site.variant} -->\n`)]);
    res.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream', 'cache-control': 'no-cache' });
    res.end(body);
  });
  return new Promise((ok) =>
    srv.listen(0, '127.0.0.1', () => {
      site.srv = srv;
      site.url = `http://127.0.0.1:${srv.address().port}/`;
      ok(site);
    }),
  );
}

let browser = null;

async function main() {
  mkdirSync(SHOTS, { recursive: true });
  // A fresh set of pictures each run.
  for (const f of readdirSync(SHOTS)) if (f.endsWith('.png')) rmSync(join(SHOTS, f), { force: true });
  const { proc, profile, cdp, ws, exe, wsUrl } = await launch();
  browser = { proc, wsUrl };
  console.log(`Chrome: ${exe}\nPage: ${PAGE}\nScreenshots: ${SHOTS}\n`);
  const errors = [];
  const requests = [];
  const dialogs = [];
  cdp.on((m) => {
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === 'Runtime.consoleAPICalled' && (m.params.type === 'error' || m.params.type === 'warning')) errors.push(`console.${m.params.type}: ${m.params.args.map((a) => a.value ?? a.description).join(' ')}`);
    if (m.method === 'Network.requestWillBeSent') requests.push(m.params.request.url);
    if (m.method === 'Page.javascriptDialogOpening') {
      dialogs.push(m.params.message);
      cdp.send('Page.handleJavaScriptDialog', { accept: true });
    }
  });
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  const size = (width, height) => cdp.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 2, mobile: true });
  await size(390, 844);

  const evaluate = async (expression) => {
    const r = await cdp.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(`page eval failed: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
    return r.result.value;
  };
  const online = (on) => cdp.send('Network.emulateNetworkConditions', { offline: !on, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  const open = async (query = '') => {
    const loaded = cdp.waitFor('Page.loadEventFired');
    await cdp.send('Page.navigate', { url: /^(https?|file):/.test(query) ? query : PAGE + query });
    await loaded;
    await evaluate('new Promise((r) => setTimeout(r, 150))');
  };
  // Screenshots are for reviewing by eye, not checks. A headless capture occasionally never
  // answers; retry once after a repaint, then skip that picture with a note.
  const skippedShots = [];
  // Every pictured screen is also read for leaked placeholders: a bare null, undefined or NaN
  // in the visible text means a missing value reached the page.
  const leaks = [];
  const shot = async (name) => {
    const leak = await evaluate(`(() => { const m = (document.querySelector('#app') || document.body).innerText.match(/(^|[^\\w-])(null|undefined|NaN)(?![\\w-])/); return m ? m[2] : ''; })()`);
    if (leak) leaks.push(`${name}: ${leak}`);
    // Toasts come in bursts at test speed; they are checked as they appear, not pictured.
    await cdp.send('Runtime.evaluate', { expression: 'document.querySelectorAll(".toast").forEach((t) => t.remove())' });
    for (let attempt = 1; attempt <= 2; attempt++) {
      try {
        const { data } = await cdp.send('Page.captureScreenshot', { format: 'png' }, 10000);
        writeFileSync(join(SHOTS, `${name}.png`), Buffer.from(data, 'base64'));
        return;
      } catch (e) {
        if (attempt === 2) {
          skippedShots.push(name);
          console.log(`  (screenshot ${name} skipped: ${e.message})`);
          return;
        }
        await cdp.send('Runtime.evaluate', { expression: 'new Promise((r) => requestAnimationFrame(() => setTimeout(r, 300)))', awaitPromise: true });
      }
    }
  };
  const text = (sel) => evaluate(`document.querySelector(${JSON.stringify(sel)})?.textContent ?? null`);
  const click = (sel) => evaluate(`(() => { const el = document.querySelector(${JSON.stringify(sel)}); if (!el) return false; el.click(); return true; })()`);
  const settle = (ms = 80) => evaluate(`new Promise((r) => setTimeout(r, ${ms}))`);
  const fits = () => evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1');
  // Every button, input, select and textarea on screen has an accessible name.
  const unnamed = () =>
    evaluate(`[...document.querySelectorAll('button, input, select, textarea, summary')].filter((el) => {
      if (el.type === 'hidden' || (el.disabled && el.closest('.doc'))) return false; // the guides' task-list boxes
      const aria = el.getAttribute('aria-label') || el.getAttribute('aria-labelledby');
      const label = el.id && document.querySelector('label[for="' + CSS.escape(el.id) + '"]');
      const wrapped = el.closest('label');
      const own = (el.tagName === 'BUTTON' || el.tagName === 'SUMMARY') && el.textContent.trim();
      return !(aria || label || wrapped || own);
    }).map((el) => el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className ? '.' + String(el.className).split(' ')[0] : ''))`);
  const screenCheck = async (name, ok, detail = '', file = null) => {
    const noScroll = await fits();
    const missing = await unnamed();
    check(`screen: ${name}`, ok && noScroll && !missing.length, `${detail}${noScroll ? '' : ' · scrolls sideways'}${missing.length ? ` · unnamed: ${missing.slice(0, 3).join(' ')}` : ''}`);
    await shot(file || `20-${name.replace(/[^a-z0-9]+/gi, '-').toLowerCase().slice(0, 60)}`);
  };
  const watchToasts = () => evaluate(`(() => { window.__toasts = []; new MutationObserver((ms) => { for (const m of ms) for (const n of m.addedNodes) if (n.classList && n.classList.contains('toast')) window.__toasts.push(n.textContent); }).observe(document.body, { childList: true, subtree: true }); return true; })()`);
  const toasts = () => evaluate('window.__toasts || []');

  // Answers the question on screen: 'right', 'wrong', or { text } for a typed number.
  const answer = (how = 'right') =>
    evaluate(`(async () => {
      const how = ${JSON.stringify(how)};
      const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
      const c = energize.state.current; const id = c.ids[c.index]; const q = energize.qById.get(id);
      const tick = (i) => document.getElementById('q-' + id + '-' + i).click();
      if (q.type === 'mc') tick(how === 'wrong' ? (q.a + 1) % q.opts.length : q.a);
      else if (q.type === 'multi') {
        const off = q.opts.map((_, i) => i).find((i) => !q.a.includes(i));
        for (const i of how === 'wrong' ? [q.a[0], off] : q.a) tick(i);
      } else if (q.type === 'num') {
        const f = document.getElementById('num-' + id);
        f.value = how.text != null ? how.text : how === 'wrong' ? String(q.a + 1) : String(q.a) + (q.unit ? ' ' + q.unit : '');
        f.dispatchEvent(new Event('input', { bubbles: true }));
      } else if (q.type === 'order') {
        for (const step of how === 'wrong' ? [...q.steps].reverse() : q.steps) {
          [...document.querySelectorAll('.pool button')].find((b) => b.textContent === step).click();
          await sleep(5);
        }
      }
      await sleep(10);
      const btn = document.getElementById('q-check');
      const enabled = !!btn && !btn.disabled;
      if (btn) btn.click();
      await sleep(40);
      return { id, type: q.type, kind: q.kind, enabled, head: document.getElementById('q-result-head')?.textContent || null, recorded: !!energize.state.current?.answers[id] };
    })()`);
  const cite = (step, typed) =>
    evaluate(`(async () => {
      const f = document.getElementById('cite-${step}'); if (!f) return null;
      f.value = ${JSON.stringify(typed)}; document.getElementById('cite-${step}-check').click();
      await new Promise((r) => setTimeout(r, 40));
      return { lines: [...document.querySelectorAll('#cite .cite-line')].map((l) => l.textContent), sec: !!document.getElementById('cite-sec'), ref: document.getElementById('cite-ref')?.textContent || '', confirm: document.getElementById('cite-confirm')?.textContent || '' };
    })()`);
  const current = () => evaluate('(() => { const c = energize.state.current; return c ? { id: c.ids[c.index], index: c.index, n: c.ids.length, kind: c.kind } : null; })()');

  const DAY = '2026-12-11'; // a Friday
  const NEXT = '2026-12-12';
  const base = `?date=${DAY}`;
  const examItems = JSON.parse(readFileSync(join(ROOT, 'src/data/exam.json'), 'utf8')).items.length;
  const outline = JSON.parse(readFileSync(join(ROOT, 'content/outline.json'), 'utf8'));
  // Saves from the earlier versions as they sit in a browser that ran them: never read in, kept.
  const v1Save = JSON.stringify({ version: 1, topics: [{ id: 'C1', topic: 'Commissioning levels', rating: 'Locked In', points: 100 }], history: [{ topicId: 'C1', cardId: 'C1-num-01', type: 'number', result: 'clean', date: '2026-10-24' }], xp: 161 });
  const v2Save = JSON.stringify({ version: 2, topics: [{ id: 'C1', rating: 'Minor Refresh', points: 75 }], history: [{ cardId: 'C1-num-01', result: 'clean', date: '2026-11-20' }], examHistory: [], xp: 420, settings: { milestone: { label: 'Day 1', focus: 'field', date: null } } });

  // ---- a fresh start, Fri Dec 11 ----
  await open(base);
  await evaluate(`(localStorage.clear(), localStorage.setItem('energize.state.v1', ${JSON.stringify(v1Save)}), localStorage.setItem('energize.state.v2', ${JSON.stringify(v2Save)}))`);
  await open(base);
  const fresh = await evaluate(`({
    level: document.getElementById('h-level')?.textContent, title: document.getElementById('h-title')?.textContent, xp: document.getElementById('h-xp')?.textContent,
    streak: document.getElementById('h-streak')?.textContent, today: document.getElementById('start-today')?.textContent,
    note: document.getElementById('sample-note')?.textContent || '', due: document.getElementById('review-due')?.textContent,
    nav: [...document.querySelectorAll('nav.secondary .btn')].map((b) => b.id).join(' '), gear: !!document.getElementById('nav-settings'),
    domains: document.querySelectorAll('.domain').length, v3: !!localStorage.getItem('energize.state.v3'),
    v1: localStorage.getItem('energize.state.v1'), v2: localStorage.getItem('energize.state.v2'), questions: energize.questions.length, lookups: energize.lookups.length,
  })`);
  console.log(`  home: ${JSON.stringify({ ...fresh, v1: !!fresh.v1, v2: !!fresh.v2 })}`);
  check('home: level 1 Trainee, 0 XP, streak 0', fresh.level === 'Level 1' && fresh.title === 'Trainee' && /^0 XP · 100 to level 2$/.test(fresh.xp || '') && /^0/.test(fresh.streak || ''), JSON.stringify(fresh));
  check('home: the Today button shows the set before starting ("Today · 10 questions · 0 due")', fresh.today === 'Today · 10 questions · 0 due', fresh.today);
  check('home: the sample notice names only what is still sample (the questions; the lookups are real)', /^Sample bank: 10 questions; the full bank comes in later steps\.$/.test(fresh.note) && fresh.lookups > 700, `${fresh.note} · ${fresh.lookups} lookups`);
  check('home: Review (0 due), Drills, Exams, Browse, Progress; Settings in the header', fresh.nav === 'nav-review nav-drills nav-exams nav-browse nav-progress' && fresh.gear && fresh.due === '0', fresh.nav);
  check('state: saved under the v3 key; the v1 and v2 saves are not read in and left exactly as they were', fresh.v3 && fresh.v1 === v1Save && fresh.v2 === v2Save);
  const outlineInfo = await evaluate(`({
    domains: [...document.querySelectorAll('.domain summary')].map((s) => s.textContent),
    open: document.querySelectorAll('.domain[open]').length,
  })`);
  check('home: the outline, ten domains with weight and mastery, collapsed', outlineInfo.domains.length === 10 && outlineInfo.open === 0 && /^1 Cx process.*15% · 0 of 4$/.test(outlineInfo.domains[0]) && outlineInfo.domains.some((d) => /coming$/.test(d)), outlineInfo.domains.slice(0, 2).join(' | '));
  await screenCheck('home at 390×844', !!fresh.today, '', '01-home-390');
  await evaluate('document.querySelector("#domain-1 summary").click()');
  await settle();
  const d1 = await evaluate(`({ tasks: [...document.querySelectorAll('#domain-1 .task')].map((t) => t.textContent), coming: [...document.querySelectorAll('#domain-1 .task.coming')].length, button: !!document.getElementById('task-1-1') })`);
  await screenCheck('home: a domain expands to its tasks ("n of m", or "coming" with no questions yet)', d1.tasks.length === outline.domains[0].tasks.length && d1.button && d1.coming === d1.tasks.length - 2 && d1.tasks.some((t) => /^1\.1.*0 of 3$/.test(t)) && d1.tasks.some((t) => /coming$/.test(t)), d1.tasks.slice(0, 3).join(' | '), '02-home-outline');

  // ---- the Today set: every type, the chain, Cite-it right / wrong / skipped, one miss ----
  await click('#start-today');
  await settle();
  await watchToasts();
  const set = await evaluate('energize.state.current && { kind: energize.state.current.kind, ids: energize.state.current.ids }');
  console.log(`  Today: ${set.ids.join(' ')}`);
  const chainAt = set.ids.indexOf('1.1-01');
  check('Today: the whole sample bank, the chain in one piece and in order', set.kind === 'today' && set.ids.length === 10 && new Set(set.ids).size === 10 && set.ids[chainAt + 1] === '1.1-02' && set.ids[chainAt + 2] === '1.1-03', set.ids.join(' '));
  const plan = {
    '7.2-01': { how: 'wrong' },
    '2.4-01': { invalid: 'thirty', cite: [['ch', 'Chapter 14'], ['sec', '14.4.3.2']] },
    '2.4-02': { cite: [['ch', '12']] },
    '4.2-01': { skip: true },
    '5.1-01': { cite: [['ch', 'ch. 14']] },
    '6.1-01': { cite: [['ch', '7']] },
    '1.3-01': { browse: true },
  };
  const seenTypes = new Set();
  const played = [];
  for (let i = 0; i < set.ids.length; i++) {
    const cur = await current();
    const p = plan[cur.id] || {};
    const head = await evaluate(`({ count: document.getElementById('q-count')?.textContent, kind: document.getElementById('q-kind')?.textContent, task: document.querySelector('.q-task')?.textContent, lead: document.getElementById('q-lead')?.textContent || null, step: document.getElementById('q-step')?.textContent || null, type: energize.qById.get(${JSON.stringify(cur.id)}).type })`);
    if (!/^Question \d+ of 10/.test(head.count || '')) check(`question ${cur.id}: "Question k of n"`, false, head.count);
    if (cur.id.startsWith('1.1-')) {
      const step = Number(cur.id.slice(-1));
      check(`chain: step ${step} of 3 with the lead above it`, head.step === `Step ${step} of 3` && /^The situation/.test(head.lead || ''), JSON.stringify({ step: head.step, lead: (head.lead || '').slice(0, 40) }));
    }
    if (!seenTypes.has(head.type)) {
      seenTypes.add(head.type);
      await screenCheck(`question (${head.type}): ${head.kind}`, /^\d\.\d /.test(head.task || '') && (head.kind === 'Know it' || /^Look it up: /.test(head.kind)), `${cur.id} · ${head.kind}`, `10-q-${head.type}`);
    }
    if (p.invalid) {
      const bad = await answer({ text: p.invalid });
      const msg = await text(`#num-msg-${cur.id.replace(/\./g, '\\.')}`);
      check('number: text that is not a number asks again (no grade, no miss)', bad.enabled && !bad.recorded && !bad.head && /doesn’t read as a number/.test(msg || ''), msg);
      await shot('10-q-num-ask-again');
      const other = await answer({ text: '30 ft' });
      const unitMsg = await text(`#num-msg-${cur.id.replace(/\./g, '\\.')}`);
      check('number: another unit asks again (no grade, no miss)', other.enabled && !other.recorded && !other.head && /The answer is in %/.test(unitMsg || ''), unitMsg);
    }
    const r = await answer(p.how || 'right');
    played.push(`${cur.id}=${r.head}`);
    if (r.head !== (p.how === 'wrong' ? 'Not quite' : 'Right')) check(`question ${cur.id}: graded`, false, JSON.stringify(r));
    if (!seenTypes.has(`r-${r.type}`)) {
      seenTypes.add(`r-${r.type}`);
      const res = await evaluate(`({ ex: !!document.querySelector('#q-result .explanation')?.textContent, ref: document.querySelector('#q-result .q-ref')?.textContent || '', src: !!document.querySelector('#q-result .q-source a'), next: !!document.getElementById('q-next') })`);
      await screenCheck(`result (${r.type}): right or wrong, the answer, the explanation, the source link; a look-it-up reference held back for Cite-it`, res.ex && res.src && res.next && (!head.kind.startsWith('Look') || res.ref === ''), JSON.stringify(res), `11-result-${r.type}`);
    }
    if (cur.id === '7.2-01') {
      const miss = await evaluate(`({ head: document.getElementById('q-result-head')?.textContent, answer: [...document.querySelectorAll('#q-result .answer-list li')].length, note: document.querySelector('#q-result .note')?.textContent || '', wrong: document.querySelectorAll('.opt.wrong').length, missed: document.querySelectorAll('.opt.right.missed').length })`);
      await screenCheck('multi, the deliberate miss: the right answers, the wrong pick and the missed ones', miss.head === 'Not quite' && miss.answer === 3 && miss.wrong === 1 && miss.missed === 2 && /1 pick that isn't right and 2 right ones missed/.test(miss.note), JSON.stringify(miss), '11-result-multi-miss');
    }
    if (p.cite) {
      const plan0 = await evaluate(`({ ask: document.querySelector('#cite .cite-q')?.textContent, hint: document.querySelector('#cite .hint')?.textContent })`);
      let last = null;
      for (const [step, typed] of p.cite) last = await cite(step, typed);
      await evaluate('document.getElementById("cite")?.scrollIntoView({ block: "end" })');
      if (cur.id === '2.4-01') {
        check('Cite-it right: chapter (+5), then the exact section without "Table" (+10)', plan0.ask === 'Which chapter of NFPA 72?' && last.lines.length === 2 && /Chapter 14 \+5 XP/.test(last.lines[0]) && /^✓Table 14\.4\.3\.2 \+10 XP$/.test(last.lines[1]) && last.ref === 'CitationNFPA 72, chapter 14, Table 14.4.3.2', JSON.stringify(last));
        await screenCheck('Cite-it: both steps right, the citation shown', true, '', '12-cite-right');
      } else if (cur.id === '2.4-02') {
        check('Cite-it wrong: the right chapter shown, no section asked, the citation shown', last.lines.length === 1 && /It's chapter 14 \(you said 12\)/.test(last.lines[0]) && !last.sec && /NFPA 72, chapter 14/.test(last.ref), JSON.stringify(last));
        await shot('12-cite-wrong');
      } else if (cur.id === '5.1-01') {
        check('Cite-it, a confirm-in-edition question: the chapter only, then "Confirm the section in your edition."', /Name the chapter \(\+5 XP\)\.$/.test(plan0.hint || '') && last.lines.length === 1 && /Chapter 14 \+5 XP/.test(last.lines[0]) && !last.sec && /Confirm the section in your edition\./.test(last.confirm) && last.ref === 'CitationNFPA 20, chapter 14', JSON.stringify({ plan0, last }));
        await screenCheck('Cite-it: confirm in your edition', true, '', '12-cite-confirm');
      }
    }
    if (p.skip) {
      await click('#cite-ch-skip');
      await settle(40);
      await evaluate('document.getElementById("cite")?.scrollIntoView({ block: "end" })');
      const sk = await evaluate(`({ skipped: document.getElementById('cite-skipped')?.textContent, ref: document.getElementById('cite-ref')?.textContent, rec: energize.state.cite['4.2-01'] || null })`);
      check('Cite-it skipped: nothing paid, nothing recorded, the citation still shown', /^Skipped/.test(sk.skipped || '') && sk.rec === null && sk.ref === 'CitationNFPA 13, chapter 8, §8.3.2.3.1.2', JSON.stringify(sk));
      await shot('12-cite-skipped');
    }
    if (p.browse) {
      await click('#q-result .q-source a');
      await settle(300);
      const dl = await evaluate('({ flashed: document.querySelector(".doc .flash")?.textContent, tab: document.querySelector(".tabs .btn.on")?.textContent, back: document.getElementById("browse-back")?.textContent })');
      await screenCheck('Browse deep link from an explanation: the heading flashes in the field guide', dl.flashed === 'Test scripts: prerequisites, isolation and return to normal' && dl.tab === 'Field guide' && dl.back === '← Question', JSON.stringify(dl), '13-browse-deeplink');
      await click('#browse-back');
      await settle(100);
      const backAt = await evaluate('({ id: energize.state.current.ids[energize.state.current.index], result: !!document.getElementById("q-result"), next: !!document.getElementById("q-next") })');
      check('Browse: Back returns to the same question with its result', backAt.id === '1.3-01' && backAt.result && backAt.next, JSON.stringify(backAt));
    }
    await click('#q-next');
    await settle(60);
  }
  console.log(`  played: ${played.join(' ')}`);
  check('Today: every question graded; the deliberate miss is the only one', played.length === 10 && played.filter((x) => /=Not quite$/.test(x)).length === 1 && played.includes('7.2-01=Not quite'), played.join(' '));
  check('Today: all four types and the chain came up', ['mc', 'multi', 'num', 'order'].every((t) => seenTypes.has(t)), [...seenTypes].join(' '));
  const ts = await toasts();
  check('toasts: XP after answers and Cite-it, the level-up, new badges', ts.includes('+10 XP') && ts.includes('+2 XP') && ts.includes('+5 XP') && ts.some((t) => /^Level up: 2 · Trainee$/.test(t)) && ts.some((t) => /^Badge: /.test(t)), ts.join(' | '));
  const sum = await evaluate(`({ h1: document.querySelector('.summary h1')?.textContent, score: document.getElementById('sum-score')?.textContent, xp: document.getElementById('sum-xp')?.textContent, bonus: document.getElementById('sum-bonus')?.textContent || '', up: document.getElementById('sum-levelup')?.textContent || '', badges: [...document.querySelectorAll('#sum-badges li b')].map((b) => b.textContent), misses: [...document.querySelectorAll('#sum-misses li')].length, review: document.querySelector('#sum-misses .hint')?.textContent || '', state: { xp: energize.state.xp, todaySets: energize.state.todaySets, current: energize.state.current, days: energize.state.days, cites: energize.state.cite } })`);
  console.log(`  summary: ${JSON.stringify({ ...sum, state: { ...sum.state, cites: Object.keys(sum.state.cites) } })}`);
  // 9 right ×10 + 1 miss ×2 + Cite-it (5+10, 0, skipped, 5, 5) + 20 for the Today set = 137.
  await screenCheck('set summary: 9 of 10 right, XP, the level-up, new badges, the miss "in Review"', sum.h1 === 'Today: done' && sum.score === '9 of 10 right' && sum.xp === '+137' && /\+20 XP/.test(sum.bonus) && /Level up: 1 → 2/.test(sum.up) && sum.badges.includes('First call') && sum.badges.includes('Day one done') && sum.badges.includes('Chapter and verse') && sum.misses === 1 && /They're in Review/.test(sum.review), JSON.stringify({ score: sum.score, xp: sum.xp, badges: sum.badges }), '14-summary');
  check('state: 137 XP, one Today set, the set closed, one study day; Cite-it recorded once per question, the skip not at all', sum.state.xp === 137 && sum.state.todaySets === 1 && sum.state.current === null && sum.state.days.join() === DAY && Object.keys(sum.state.cites).sort().join() === '2.4-01,2.4-02,5.1-01,6.1-01', JSON.stringify(sum.state.cites));
  const recs = await evaluate('energize.state.q');
  check('progress: right → box 3, due in 8 days; the miss → box 0, due tomorrow', recs['1.3-01'].box === 3 && recs['1.3-01'].due === '2026-12-19' && recs['7.2-01'].box === 0 && recs['7.2-01'].due === NEXT, `${JSON.stringify(recs['1.3-01'])} ${JSON.stringify(recs['7.2-01'])}`);
  await click('#sum-home');
  await settle();

  // ---- persistence, and Today done for the day ----
  await open(base);
  const after = await evaluate(`({ level: document.getElementById('h-level')?.textContent, today: document.getElementById('start-today')?.textContent, due: document.getElementById('review-due')?.textContent, streak: document.getElementById('h-streak')?.textContent, d1: [...document.querySelectorAll('.domain summary')][0]?.textContent })`);
  check('persistence: reload keeps the progress; Today now offers another set; mastery on the outline', after.level === 'Level 2' && /^Another set · /.test(after.today || '') && after.due === '0' && /^1/.test(after.streak || '') && /4 of 4$/.test(after.d1 || ''), JSON.stringify(after));

  // ---- task practice from the outline; Quit with a confirm mid-set ----
  await evaluate('document.querySelector("#domain-1 summary").click()');
  await click('#task-1-1');
  await settle();
  const task = await evaluate('({ kind: energize.state.current?.kind, ids: energize.state.current?.ids, count: document.getElementById("q-count")?.textContent })');
  check('task practice: tapping a task starts its questions (the chain whole)', task.kind === 'task' && task.ids.join() === '1.1-01,1.1-02,1.1-03' && /Question 1 of 3 · Task practice/.test(task.count || ''), JSON.stringify(task));
  const again = await answer('right');
  const xpAgain = await evaluate('energize.state.current.answers["1.1-01"].xp');
  check('XP: a right answer to a question already answered earns 5', again.head === 'Right' && xpAgain === 5, `+${xpAgain}`);
  const before = dialogs.length;
  await click('#q-next');
  await settle();
  await click('#q-quit');
  await settle(100);
  const quit = await evaluate('({ current: energize.state.current, home: !!document.getElementById("start-today") })');
  check('Quit mid-set asks first, then goes home with the answers kept', dialogs.length === before + 1 && /Quit this set\?/.test(dialogs.at(-1) || '') && quit.current === null && quit.home, dialogs.at(-1));

  // ---- the next day: Review picks up the miss ----
  await open(`?date=${NEXT}`);
  const next = await evaluate(`({ due: document.getElementById('review-due')?.textContent, today: document.getElementById('start-today')?.textContent })`);
  check('next day: the miss is due — Review shows 1, Today puts it first', next.due === '1' && /^Today · \d+ questions? · 1 due$/.test(next.today || ''), JSON.stringify(next));
  await click('#nav-review');
  await settle();
  const rv = await evaluate('({ kind: energize.state.current?.kind, ids: energize.state.current?.ids })');
  check('Review: the missed question', rv.kind === 'review' && rv.ids.join() === '7.2-01', JSON.stringify(rv));
  await watchToasts();
  const rvAns = await answer('right');
  await click('#q-next');
  await settle(100);
  const rvSum = await evaluate(`({ h1: document.querySelector('.summary h1')?.textContent, score: document.getElementById('sum-score')?.textContent, badges: [...document.querySelectorAll('#sum-badges li b')].map((b) => b.textContent), rec: energize.state.q['7.2-01'] })`);
  check('Review: answered right → box 1, due in 2 days; "Review cleared" earned', rvAns.head === 'Right' && rvSum.h1 === 'Review: done' && rvSum.score === '1 of 1 right' && rvSum.badges.includes('Review cleared') && rvSum.rec.box === 1 && rvSum.rec.due === '2026-12-14', JSON.stringify(rvSum));
  await click('#sum-home');
  await settle();
  await click('#nav-review');
  await settle();
  const none = await evaluate('({ none: document.getElementById("review-none")?.textContent, next: document.querySelector(".review-empty .hint")?.textContent })');
  await screenCheck('Review with nothing due: when the next ones come', none.none === 'Nothing due right now.' && /Next due: Mon Dec 14 \(1 question\)\./.test(none.next || ''), JSON.stringify(none), '15-review-empty');

  // ---- lookup drills: the real tables, both modes, chapter-only books, an FM data sheet ----
  await open(`?date=${NEXT}`);
  // Every entry as the app has it, to answer whatever the round shows.
  const LK = await evaluate('JSON.parse(document.getElementById("energize-data").textContent).lookups.map((e) => ({ id: e.id, book: e.book, ch: e.ch, sec: e.sec, topic: e.topic, value: e.value, status: e.status }))');
  const lkBooks = [...new Set(LK.map((e) => e.book))];
  await click('#nav-drills');
  await settle();
  const booksInfo = await evaluate('[...document.querySelectorAll(".book-row")].map((b) => b.id + ": " + b.textContent)');
  const n92 = LK.filter((e) => e.book === 'nfpa92').length;
  await screenCheck('drills: every book with entries, with counts; a chapter-only book says so', booksInfo.length === lkBooks.length && /^book-nfpa72: NFPA 72/.test(booksInfo[0]) && booksInfo.some((b) => new RegExp(`^book-nfpa92: .*${n92} ⚑ at chapter level only`).test(b)), `${booksInfo.length} books · ${booksInfo.slice(0, 3).join(' | ')}`, '16-drills-books');
  // A whole round: answer(entry, i) gives the text to type. Returns the first question and
  // result, every result head, and the summary.
  const round = async (book, mode, answer, shots = {}) => {
    await evaluate('energize.go("drills")');
    await click(`#book-${book}`);
    await settle();
    const modes = await evaluate('({ ch: !document.getElementById("mode-ch")?.disabled, sec: !document.getElementById("mode-sec")?.disabled, secText: document.getElementById("mode-sec")?.textContent })');
    if (shots.modes) await shot(shots.modes);
    if (!modes[mode]) return { modes };
    await click(`#mode-${mode}`);
    await settle();
    const out = { modes, heads: [], xp: [], missing: 0 };
    for (let i = 0; i < 12; i++) {
      const q = await evaluate('({ count: document.getElementById("d-count")?.textContent, topic: document.querySelector(".d-topic")?.textContent, value: document.querySelector(".d-value")?.textContent, ask: document.querySelector(".d-ask")?.textContent, flag: document.getElementById("d-flag")?.textContent || null })');
      const e = LK.find((x) => x.book === book && x.topic === q.topic && x.value === q.value);
      if (!e) out.missing++;
      const typed = e ? answer(e, i) : '?';
      await evaluate(`(() => { const f = document.getElementById('d-answer'); f.value = ${JSON.stringify(typed)}; document.getElementById('d-check').click(); })()`);
      await settle(40);
      const res = await evaluate('({ head: document.getElementById("d-result-head")?.textContent, answer: document.querySelector("#d-result .answer-line")?.textContent, path: document.getElementById("d-path")?.textContent, find: document.querySelector(".d-find")?.textContent, edition: document.querySelector("#d-result .tiny")?.textContent, xp: document.querySelector("#d-result .xp-gain")?.textContent || null, next: document.getElementById("d-next")?.textContent })');
      if (i === 0) Object.assign(out, { q, res, entry: e });
      if (i === 0 && shots.first) await shot(shots.first);
      out.heads.push(res.head);
      out.xp.push(res.xp);
      await click('#d-next');
      await settle(40);
      if (res.next === 'Finish') break;
    }
    out.summary = await evaluate('({ score: document.getElementById("d-score")?.textContent, cleared: document.querySelector(".drills .level-up")?.textContent || "" })');
    return out;
  };
  const xp0 = await evaluate('energize.state.xp');
  // NFPA 92: chapter entries only. No section mode; a full chapter round clears the book.
  const ch92 = await round('nfpa92', 'ch', (e) => `Chapter ${e.ch}`, { modes: '16-drills-modes-flag', first: '17-drill-chapter' });
  check('drills: a chapter-only book has no "Exact section" (every entry ⚑ at chapter level)', ch92.modes.ch && !ch92.modes.sec && /Nothing at section level yet/.test(ch92.modes.secText || ''), JSON.stringify(ch92.modes));
  check('drill, "Which chapter?" on a chapter entry: marked as cited by chapter only, right, +3 XP, the path and a find hint', ch92.q.flag === '⚑ cited by chapter only; confirm in your edition' && /^1 of \d+ · NFPA 92 · Which chapter\?$/.test(ch92.q.count) && ch92.heads[0] === 'Right' && ch92.xp[0] === '+3 XP' && /^Where ?Chapter \d+/.test(ch92.res.path || '') && /^Find it ?Chapter \d+:/.test(ch92.res.find || '') && !ch92.missing, JSON.stringify({ q: ch92.q, res: ch92.res }));
  await screenCheck('drill summary: n of m right, the book cleared', ch92.summary.score === `${n92} of ${n92} right` && /NFPA 92 cleared/.test(ch92.summary.cleared), JSON.stringify(ch92.summary), '18-drill-summary');
  // NFPA 72, exact section: a near miss first, then every one right, typed with "§" (and
  // without "Table" where the section is a table).
  const near = (sec) => sec.replace(/^Table /, '').replace(/\.[^.]+$/, '');
  const sec72 = await round('nfpa72', 'sec', (e, i) => (i === 0 ? near(e.sec) : `§ ${e.sec.replace(/^Table /, '')}`), { first: '17-drill-section-miss' });
  check('drill, "Exact section": a near miss is wrong, with the answer and the path shown', sec72.heads[0] === 'Not quite' && !sec72.xp[0] && sec72.res.answer.includes(sec72.entry.sec) && (sec72.res.path || '').includes(sec72.entry.sec) && /edition/.test(sec72.res.edition || ''), JSON.stringify({ entry: sec72.entry && sec72.entry.id, res: sec72.res }));
  check('drill, "Exact section": right with "§" typed (and "Table" left off), +6 XP each; a round is 10; no flag entry asked', sec72.heads.length === 10 && sec72.heads.slice(1).every((x) => x === 'Right') && sec72.xp.slice(1).every((x) => x === '+6 XP') && sec72.summary.score === '9 of 10 right' && !sec72.missing, JSON.stringify({ heads: sec72.heads, summary: sec72.summary }));
  // FM data sheets: the section question names the data sheet.
  const fm = await round('fmds', 'sec', (e) => e.sec, { first: '17-drill-fm-section' });
  check('drill, FM data sheets: "Which section of data sheet 5-28?", right, the revision shown', fm.q && fm.q.ask === 'Which section of data sheet 5-28?' && fm.heads.every((x) => x === 'Right') && /October 2025 revision/.test(fm.res.edition || '') && !fm.missing, JSON.stringify({ q: fm.q, edition: fm.res && fm.res.edition, heads: fm.heads }));
  // FM Approvals: the class first; typed as "FM Class 5600" it is right.
  const fmc = await round('fmclass', 'ch', (e) => `FM Class ${e.ch}`, { first: '17-drill-fm-class' });
  check('drill, FM Approvals: "Which FM Approvals class?", typed as "FM Class 5600", right, the class title and the standard\'s date shown', fmc.q && fmc.q.ask === 'Which FM Approvals class?' && fmc.heads.every((x) => x === 'Right') && /(January|February|March|April|May|June|July|August|September|October|November|December) \d{4} revision/.test(fmc.res.edition || '') && /^Where ?Class \d{4} [A-Z]/.test(fmc.res.path || '') && !fmc.missing, JSON.stringify({ q: fmc.q, res: fmc.res, heads: fmc.heads }));
  const dxp = await evaluate('({ xp: energize.state.xp, drills: energize.state.drills })');
  const keys = Object.keys(dxp.drills);
  const want = 3 * n92 + 6 * 9 + 6 * fm.heads.length + 3 * fmc.heads.length;
  check('drills: recorded per entry and mode; XP 3 per chapter, 6 per section', dxp.xp - xp0 === want && keys.length === n92 + 10 + fm.heads.length + fmc.heads.length && keys.filter((k) => k.startsWith('ch:nfpa92-')).length === n92 && keys.filter((k) => k.startsWith('sec:nfpa72-')).length === 10, `xp +${dxp.xp - xp0} (want ${want}) · ${keys.length} records`);
  await evaluate('energize.go("drills")');
  await settle();
  const cleared = await evaluate('[...document.querySelectorAll(".book-row.cleared")].map((b) => b.id)');
  check('drills: the books cleared in their hardest mode are marked', cleared.join() === 'book-nfpa92', cleared.join());

  // ---- exams: the tracks; BCxP start and a submitted short exam ----
  await open(`?date=${NEXT}&seed=smoke`);
  await click('#nav-exams');
  await settle();
  const tracks = await evaluate('[...document.querySelectorAll(".track-row")].map((t) => t.id + ": " + t.textContent)');
  await screenCheck('exams: BCxP ready; CxA and CCP coming', tracks.length === 3 && /^track-bcxp: .*BCxP/.test(tracks[0]) && /track-cxa: .*coming/.test(tracks[1]) && /track-ccp: .*coming/.test(tracks[2]), tracks.join(' | '), '19-exams');
  await click('#track-bcxp');
  await settle();
  const xStart = await evaluate('({ h1: document.querySelector("h1")?.textContent, quick: !document.getElementById("x-start-quick")?.disabled, full: !document.getElementById("x-start-full")?.disabled, bank: document.getElementById("x-bank")?.textContent || "", back: document.getElementById("x-back")?.textContent })');
  await screenCheck('exam start: quick and full, the bank size', xStart.h1 === 'BCxP practice exam' && xStart.quick && xStart.full && xStart.bank.includes(String(examItems)) && xStart.back === '← Exams', JSON.stringify(xStart));
  const quickN = Math.min(30, examItems);
  await click('#x-start-quick');
  await settle();
  const xQ = await evaluate('({ count: document.getElementById("x-count")?.textContent, options: document.querySelectorAll(".x-option").length, ids: energize.state.currentExam?.ids.length })');
  await screenCheck('exam question: four options, "Question 1 of N"', xQ.options === 4 && xQ.count === `Question 1 of ${quickN}` && xQ.ids === quickN, JSON.stringify(xQ), '20-exam-question');
  // The clock: a minute a question; it runs on the question and the review, not while hidden.
  const clock = () => evaluate('({ text: document.getElementById("x-clock")?.textContent, s: energize.state.currentExam?.seconds, track: energize.state.currentExam?.track })');
  const c0 = await clock();
  await settle(2200);
  const c1 = await clock();
  const visible = (v) => evaluate(`(Object.defineProperty(document, 'visibilityState', { value: '${v}', configurable: true }), document.dispatchEvent(new Event('visibilitychange')))`);
  await visible('hidden');
  const c2 = await clock();
  await settle(1500);
  const c3 = await clock();
  await visible('visible');
  await settle(1200);
  const c4 = await clock();
  check('exam clock: counts down from a minute a question, stops while the app is hidden, then goes on', new RegExp(`^(${quickN}:00|${quickN - 1}:5\\d) left$`).test(c0.text) && c1.s - c0.s > 1.5 && c1.text < c0.text && c3.s === c2.s && c4.s > c3.s + 0.8 && c0.track === 'bcxp', JSON.stringify([c0, c1, c2, c3, c4]));
  const xAnswer = (right) =>
    evaluate(`(() => {
      const ex = energize.state.currentExam; const id = ex.ids[ex.index]; const item = energize.data.exam.items.find((q) => q.id === id);
      for (const b of document.querySelectorAll('.x-option')) { b.click(); const p = energize.state.currentExam.picks[id]; if ((p === item.answer) === ${right}) return id; }
      return null;
    })()`);
  // Five answered (four right, one wrong), the rest left open: a short exam.
  for (let i = 0; i < 5; i++) {
    await xAnswer(i < 4);
    await click('#x-next');
    await settle(20);
  }
  const xpBefore = await evaluate('energize.state.xp');
  await click('#x-review-link');
  await settle();
  const r0 = await clock();
  await settle(1200);
  const r1 = await clock();
  await evaluate('(energize.state.currentExam.seconds = 60 * energize.state.currentExam.ids.length + 64)');
  await settle(1200);
  const r2 = await clock();
  await screenCheck('exam clock: runs on the review too, and past the time says how far over', r1.s > r0.s && /^1:0\d over$/.test(r2.text), `${r0.text} → ${r2.text}`, '20-exam-review-over');
  await click('#x-submit'); // open questions → a confirm(), accepted by the dialog handler
  await settle(200);
  const xr = await evaluate(`({ score: document.getElementById('x-score')?.textContent, xp: document.getElementById('x-xp')?.textContent, history: energize.state.examHistory.length, last: energize.state.examHistory.at(-1), current: energize.state.currentExam, gained: energize.state.xp - ${xpBefore} })`);
  await screenCheck('exam result: the score, XP for the correct answers, kept in the v3 history', xr.score === `${Math.round((4 / quickN) * 100)}%` && /\+8 XP \(2 per correct answer\)/.test(xr.xp || '') && xr.gained === 8 && xr.history === 1 && xr.last.correct === 4 && xr.last.total === quickN && xr.last.track === 'bcxp' && !xr.current, JSON.stringify({ ...xr, last: xr.last && { correct: xr.last.correct, total: xr.last.total } }), '21-exam-result');
  check('exam: saved under the v3 key with the rest of the progress', (await evaluate('JSON.parse(localStorage.getItem("energize.state.v3")).examHistory.length')) === 1);
  await evaluate('document.querySelector("#x-weak a")?.click()');
  await settle(300);
  const xdl = await evaluate('({ flashed: document.querySelector(".doc .flash")?.textContent, tab: document.querySelector(".tabs .btn.on")?.textContent })');
  check('exam: "read it" on a weak domain opens that domain in the BCxP guide', /^Domain \d — /.test(xdl.flashed || '') && xdl.tab === 'BCxP', JSON.stringify(xdl));

  // ---- Progress and badges ----
  await open(`?date=${NEXT}`);
  await click('#nav-progress');
  await settle();
  const pg = await evaluate(`({
    level: document.getElementById('p-level')?.textContent, xp: document.getElementById('p-xp')?.textContent, streak: document.querySelector('#p-streak')?.parentElement.textContent,
    answered: document.querySelector('#p-answered')?.parentElement.textContent, cites: document.querySelector('#p-cites')?.parentElement.textContent,
    earned: [...document.querySelectorAll('#badges .badge-tile.earned')].map((b) => b.dataset.badge), locked: [...document.querySelectorAll('#badges .badge-tile.locked')].map((b) => b.textContent),
    tiles: document.querySelectorAll('#badges .badge-tile').length, domains: document.querySelectorAll('#mastery .m-domain').length, d1: document.querySelector('#mastery .m-domain .m-row')?.textContent,
  })`);
  console.log(`  progress: ${JSON.stringify({ ...pg, locked: pg.locked.length })}`);
  await screenCheck('Progress: level, title, XP, streak (current and best), totals, badges earned and locked, mastery', /^Level 3 · Trainee$/.test(pg.level || '') && /XP · \d+ to level 4$/.test(pg.xp || '') && /^2day streak · best 2$/.test(pg.streak || '') && /^12answered · 92% right$/.test(pg.answered || '') && /^1exact section cited · 3 chapters$/.test(pg.cites || '') && pg.tiles === 14 && pg.earned.includes('first-answer') && pg.earned.includes('review-cleared') && pg.earned.includes('book-cleared') && pg.locked.some((t) => /Week on siteStudy 7 days in a row\./.test(t.replace('Not yet: ', ''))) && pg.domains === 10, JSON.stringify({ level: pg.level, streak: pg.streak, answered: pg.answered, cites: pg.cites, earned: pg.earned }), '22-progress');
  const earnedDate = await text('#badges .badge-tile.earned span');
  check('Progress: an earned badge shows its date', /^Earned Fri Dec 11$/.test(earnedDate || ''), earnedDate);

  // ---- Settings: export → import, a refused v2 import, earlier records, file picker, reset ----
  await open(`?date=${NEXT}`);
  await click('#nav-settings');
  await settle();
  const setInfo = await evaluate(`({ size: document.getElementById('today-size')?.value, sound: document.getElementById('set-sound')?.checked, haptics: document.getElementById('set-haptics')?.checked, earlier: [...document.querySelectorAll('#earlier-panel button')].map((b) => b.id), build: document.getElementById('build-info')?.textContent })`);
  await screenCheck('Settings: Today size, sound, vibration, export / import, earlier records (v2 and v1), reset, build', setInfo.size === '10' && setInfo.sound && setInfo.haptics && setInfo.earlier.join() === 'export-v2,export-v1' && /^Build \d{4}-\d\d-\d\d \d\d:\d\d · v[0-9a-f]{10} · 10 questions \(sample\)/.test(setInfo.build || ''), JSON.stringify(setInfo), '23-settings');
  await evaluate(`(() => { const s = document.getElementById('today-size'); s.value = '20'; s.dispatchEvent(new Event('change')); const b = document.getElementById('set-sound'); b.click(); })()`);
  const settingsNow = await evaluate('JSON.parse(localStorage.getItem("energize.state.v3")).settings');
  check('Settings: Today size and sound are saved', settingsNow.todaySize === 20 && settingsNow.sound === false && settingsNow.haptics === true, JSON.stringify(settingsNow));
  const grab = (id) =>
    evaluate(`(async () => {
      const orig = HTMLAnchorElement.prototype.click; let got = null;
      HTMLAnchorElement.prototype.click = function () { got = { name: this.download, href: this.href }; };
      document.getElementById(${JSON.stringify(id)}).click();
      HTMLAnchorElement.prototype.click = orig;
      return got ? { name: got.name, text: await (await fetch(got.href)).text() } : null;
    })()`);
  const outV2 = await grab('export-v2');
  const outV1 = await grab('export-v1');
  check('earlier records: the ENERGIZE 2 and interview-prep saves download byte for byte', outV2 && outV2.name === `energize-2-record-${NEXT}.json` && outV2.text === v2Save && outV1 && outV1.name === `energize-interview-prep-record-${NEXT}.json` && outV1.text === v1Save, `${outV2 && outV2.name} ${outV1 && outV1.name}`);
  const exp = await grab('export-state');
  const exported = await evaluate('document.getElementById("export-text").value');
  check('export: the v3 save, as a download and in the text box (1-space JSON)', exp && exp.name === `energize-3-progress-${NEXT}.json` && exp.text === exported && exported.startsWith('{\n "app": "energize",\n "version": 3,') && JSON.parse(exported).examHistory.length === 1, exp && exp.name);
  const paste = (t) => evaluate(`(() => { const x = document.getElementById('import-text'); x.value = ${JSON.stringify(t)}; document.getElementById('import-paste').click(); return document.getElementById('settings-msg').textContent; })()`);
  const refusedV2 = await paste(v2Save);
  check('import: an ENERGIZE 2 save is refused with the reason', /This is an ENERGIZE 2 save \(topic ratings\)/.test(refusedV2) && (await evaluate('document.getElementById("settings-msg").classList.contains("bad")')), refusedV2);
  await shot('23-settings-refused-v2');
  const refusedV1 = await paste(v1Save);
  check('import: the interview-prep save is refused with the reason', /interview-prep version/.test(refusedV1), refusedV1);
  const xpKept = await evaluate('energize.state.xp');
  check('import: a refused file changes nothing', xpKept === JSON.parse(exported).xp, String(xpKept));
  const resetDialogs = dialogs.length;
  await click('#reset-progress');
  await settle(100);
  const afterReset = await evaluate(`(() => { const s = JSON.parse(localStorage.getItem('energize.state.v3')); return { xp: s.xp, q: Object.keys(s.q).length, exams: s.examHistory.length, badges: Object.keys(s.badges).length, v1: localStorage.getItem('energize.state.v1'), v2: localStorage.getItem('energize.state.v2'), home: !!document.getElementById('start-today') }; })()`);
  check('reset: asks first; a fresh v3 save; the earlier records still there, untouched', dialogs.length === resetDialogs + 1 && afterReset.xp === 0 && afterReset.q === 0 && afterReset.exams === 0 && afterReset.badges === 0 && afterReset.v1 === v1Save && afterReset.v2 === v2Save && afterReset.home, JSON.stringify({ ...afterReset, v1: !!afterReset.v1, v2: !!afterReset.v2 }));
  await click('#nav-settings');
  await settle();
  const importMsg = await paste(exported);
  const reExported = await evaluate('(() => { document.getElementById("export-state").click(); return document.getElementById("export-text").value; })()');
  check('export → reset → import round-trips exactly (practice exams, Cite-it, drills, badges, settings)', reExported === exported && /^Loaded: 12 answers, \d+ XP, \d+ badges\.$/.test(importMsg), importMsg);
  // The same save through the file picker.
  await click('#reset-progress');
  await settle(100);
  await click('#nav-settings');
  await settle();
  const saveFile = join(SHOTS, 'energize-3-export.json');
  writeFileSync(saveFile, exported);
  const doc = await cdp.send('DOM.getDocument', { depth: -1 });
  const fileInput = await cdp.send('DOM.querySelector', { nodeId: doc.root.nodeId, selector: '#import-file' });
  await cdp.send('DOM.setFileInputFiles', { nodeId: fileInput.nodeId, files: [saveFile] });
  await settle(300);
  const fileMsg = await text('#settings-msg');
  check('import: the save through the file picker', /^Loaded: 12 answers/.test(fileMsg || '') && (await evaluate('energize.state.examHistory.length')) === 1, fileMsg);

  // The imported save's settings show at once.
  const other = JSON.parse(exported);
  other.settings = { ...other.settings, todaySize: 30, sound: !other.settings.sound };
  await paste(JSON.stringify(other));
  const shown = await evaluate('({ size: document.getElementById("today-size").value, sound: document.getElementById("set-sound").checked })');
  check('import: the Settings screen shows the imported settings', shown.size === '30' && shown.sound === other.settings.sound, JSON.stringify(shown));

  // ---- the app left open overnight: no reload, the next day ----
  await open('');
  const overnight = await evaluate(`(async () => {
    const e = energize; const day1 = e.today;
    e.state.days = [day1]; e.state.todayDone = day1; e.state.current = null; e.go('home');
    const before = document.getElementById('start-today').textContent;
    const Real = Date;
    window.Date = class extends Real { constructor(...a) { if (a.length) super(...a); else super(Real.now() + 86400000); } };
    document.dispatchEvent(new Event('visibilitychange'));
    const after = document.getElementById('start-today').textContent;
    const q = e.questions.find((x) => x.type === 'mc' && !x.chain);
    e.state.current = { kind: 'one', task: null, date: e.today, ids: [q.id], index: 0, answers: {}, start: { xp: 0, badges: [] } };
    e.go('set');
    document.getElementById('q-' + q.id + '-' + q.a).click();
    document.getElementById('q-check').click();
    const out = { day1, day2: e.today, before, after, days: e.state.days, last: e.state.q[q.id].last };
    window.Date = Real;
    return out;
  })()`);
  check('left open overnight: home moves to the new day, and an answer is saved under it', /^Another set/.test(overnight.before) && /^Today/.test(overnight.after) && overnight.day2 > overnight.day1 && overnight.days.join() === `${overnight.day1},${overnight.day2}` && overnight.last === overnight.day2, JSON.stringify(overnight));

  // ---- a save that can't be read is set aside, never lost ----
  await evaluate("localStorage.setItem('energize.state.v3', '{\"app\":\"energize\",\"version\":3,\"q\":')");
  await open(base);
  const aside = await evaluate(`({ note: document.getElementById('set-aside-note')?.textContent || '', kept: localStorage.getItem('energize.state.v3.unreadable-${DAY}'), fresh: energize.state.xp === 0 })`);
  check('a corrupt save: set aside under another key, a fresh start, a note on home', /could not be read/.test(aside.note) && aside.kept === '{"app":"energize","version":3,"q":' && aside.fresh, JSON.stringify(aside));
  await click('#nav-settings');
  await settle();
  check('Settings: the set-aside save is offered under Earlier records', (await evaluate('!!document.getElementById("export-unreadable-1")')));
  await evaluate(`localStorage.removeItem('energize.state.v3.unreadable-${DAY}')`);

  // ---- each question type on its own (?q=), at the phone sizes and in landscape ----
  await open(base);
  await evaluate('localStorage.removeItem("energize.state.v3")');
  for (const [w, hgt, label, tag] of [[390, 844, '390×844', '390'], [430, 932, '430×932', '430'], [844, 390, 'landscape 844×390', 'landscape']]) {
    await size(w, hgt);
    await open(base);
    const home = await evaluate('({ today: !!document.getElementById("start-today"), nav: document.querySelectorAll("nav.secondary .btn").length })');
    if (w !== 390) await screenCheck(`home at ${label}`, home.today && home.nav === 5, label, `01-home-${tag}`);
    for (const id of ['2.4-02', '7.2-01', '2.4-01', '1.3-01']) {
      await open(`${base}&q=${id}`);
      const t = await evaluate(`({ type: energize.qById.get(${JSON.stringify(id)}).type, n: energize.state.current?.ids.length })`);
      const r = await answer('right');
      // The Next button (after Check, and Cite-it on a lookup) can be reached on screen.
      const reach = await evaluate(`(() => { const b = document.getElementById('q-next'); if (!b) return false; b.scrollIntoView({ block: 'end' }); const r = b.getBoundingClientRect(); return r.width > 0 && r.bottom <= innerHeight + 1; })()`);
      await screenCheck(`${t.type} question at ${label}`, r.enabled && r.head === 'Right' && reach && t.n === 1, `${id}${reach ? '' : ' · Next out of reach'}`, w === 390 ? null : `24-q-${t.type}-${tag}`);
    }
    await open(`${base}&q=1.1-02`);
    const ch = await evaluate('({ ids: energize.state.current?.ids, step: document.getElementById("q-step")?.textContent })');
    check(`?q= on a chain step opens the whole chain from step 1 (${label})`, ch.ids.join() === '1.1-01,1.1-02,1.1-03' && ch.step === 'Step 1 of 3', JSON.stringify(ch));
    await click('#q-quit');
    await open(base);
    await click('#nav-exams');
    await click('#track-bcxp');
    await settle();
    await click('#x-start-quick');
    await settle();
    const opts = await evaluate(`(() => { const o = [...document.querySelectorAll('.x-option')]; const last = o.at(-1); if (!last) return false; last.scrollIntoView({ block: 'end' }); return o.length === 4 && last.getBoundingClientRect().bottom <= innerHeight + 1; })()`);
    await screenCheck(`exam question at ${label}`, opts, 'four options, all reachable');
    await click('#x-pause');
    await evaluate('(energize.state.currentExam = null, localStorage.removeItem("energize.state.v3"))');
  }
  await size(390, 844);

  // ---- reduced motion ----
  await cdp.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await open(`${base}&q=2.4-02`);
  const motion = await evaluate('getComputedStyle(document.querySelector(".q-card")).animationDuration');
  check('reduced motion: animations cut to nothing', parseFloat(motion) <= 0.002, motion);
  await cdp.send('Emulation.setEmulatedMedia', { features: [] });
  await click('#q-quit');

  // ---- performance: boot under 4× CPU throttling ----
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await open(base);
  await evaluate('localStorage.removeItem("energize.state.v3")');
  await open(base);
  const perf = await evaluate('(() => { const nav = performance.getEntriesByType("navigation")[0]; const paint = performance.getEntriesByType("paint").find((p) => p.name === "first-contentful-paint"); return { fcp: paint ? Math.round(paint.startTime) : null, dcl: Math.round(nav.domContentLoadedEventEnd), boot: energize.bootMs }; })()');
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  console.log(`  perf at 4× CPU throttle (file://): first contentful paint ${perf.fcp} ms · DOMContentLoaded ${perf.dcl} ms · home screen drawn at ${perf.boot} ms`);
  check('perf: home screen drawn under 1 s at 4× CPU throttle', perf.boot != null && perf.boot < 1000, `${perf.boot} ms`);

  // ---- the installable app over http: service worker, offline reload, update ----
  const site = await serveDist(SAMPLE_BUILD);
  await online(true);
  const manifest = await (await globalThis.fetch(`${site.url}manifest.webmanifest`)).json();
  const iconsOk = (await Promise.all(manifest.icons.map((i) => globalThis.fetch(site.url + i.src).then((r) => r.ok)))).every(Boolean);
  check('pwa: manifest served with its icons', manifest.display === 'standalone' && manifest.start_url === './' && iconsOk && /BCxP/.test(manifest.description || ''), `${manifest.icons.length} icons`);
  await open(`${site.url}index.html?date=${DAY}`);
  await evaluate('localStorage.clear()');
  const sw = await evaluate(`(async () => { const reg = await navigator.serviceWorker.ready; for (let i = 0; i < 100 && !navigator.serviceWorker.controller; i++) await new Promise((r) => setTimeout(r, 100)); const keys = await caches.keys(); const hit = await caches.match('./index.html', { ignoreSearch: true }); return { active: !!reg.active, controller: !!navigator.serviceWorker.controller, keys, cached: !!hit, version: energize.data.build.version }; })()`);
  check('pwa: service worker registered, page controlled, shell cached under the build version', sw.active && sw.controller && sw.cached && sw.keys.includes(`energize-${sw.version}`), JSON.stringify(sw));
  await click('#nav-settings');
  await settle();
  const appPanel = await text('#app-panel');
  await screenCheck('pwa: Settings explains Add to Home Screen when served', /Add to Home Screen/.test(appPanel || ''), (appPanel || '').slice(0, 70));
  await online(false);
  await open(`${site.url}index.html?date=${DAY}&q=1.3-01`);
  const offlineInfo = await evaluate('({ questions: energize.questions.length, lookups: energize.lookups.length, controller: !!navigator.serviceWorker.controller, exam: energize.data.exam.items.length, q: energize.state.current?.ids.join() })');
  check('pwa: opens offline from the cache, whatever the ?query', offlineInfo.questions === 10 && offlineInfo.lookups === LK.length && offlineInfo.exam === examItems && offlineInfo.controller && offlineInfo.q === '1.3-01', JSON.stringify(offlineInfo));
  await answer('right');
  await open(`${site.url}index.html?date=${DAY}`);
  const offlineSaved = await evaluate('({ rec: energize.state.q["1.3-01"], home: !!document.getElementById("start-today") })');
  check('pwa: an answer given offline is saved and still there after an offline reload', offlineSaved.rec && offlineSaved.rec.ok && offlineSaved.home, JSON.stringify(offlineSaved));
  const offlineAssets = await evaluate(`Promise.all(['./manifest.webmanifest', './icon-192.png', './apple-touch-icon.png'].map((u) => fetch(u).then((r) => r.ok).catch(() => false)))`);
  check('pwa: manifest and icons come from the cache offline', offlineAssets.every(Boolean), JSON.stringify(offlineAssets));
  await online(true);
  await settle(500);
  site.variant = 'smoke-v2';
  await open(`${site.url}index.html?date=${DAY}`);
  const noteShown = await evaluate(`(async () => { for (let i = 0; i < 200; i++) { if (document.getElementById('update-note')) return true; await new Promise((r) => setTimeout(r, 100)); } return false; })()`);
  await screenCheck('pwa: a new build shows the Reload note on the home screen', noteShown, noteShown ? 'update-note' : `no note within 20 s · server hits: ${site.hits.slice(-12).join(' ')}`);
  const reloaded = cdp.waitFor('Page.loadEventFired');
  await click('#reload-app');
  await reloaded;
  await settle(300);
  // The marker is a comment after </html>, which the parser hangs off the document itself.
  const v2 = await evaluate('(async () => ({ marker: [...document.childNodes].some((n) => n.nodeType === 8 && n.nodeValue.includes("smoke-v2")), keys: await caches.keys(), questions: energize.questions.length }))()');
  check('pwa: Reload runs the new build and only its cache remains', v2.marker && v2.questions === 10 && v2.keys.length === 1 && v2.keys[0] === 'energize-smoke-v2', JSON.stringify(v2));
  await online(false);
  site.srv.close();

  // ---- an installed v1.1 app (the interview-prep build) upgrades in place ----
  // The v1.1-round2 build is served and installed, makes its own save, then the server
  // switches to this build. The next open lets the service worker update behind the page; the
  // open after that runs this build: a fresh start under the v3 key, the v1 save untouched and
  // offered in Settings. Skipped where the tag is not in this clone.
  let up = null;
  let hasTag = false;
  try {
    execFileSync('git', ['-C', ROOT, 'rev-parse', '--verify', '--quiet', 'refs/tags/v1.1-round2'], { stdio: 'ignore' });
    hasTag = true;
  } catch {
    console.log('  (upgrade check skipped: no v1.1-round2 tag in this clone)');
  }
  if (hasTag) {
    const oldDist = mkdtempSync(join(tmpdir(), 'energize-v1-'));
    const oldFiles = execFileSync('git', ['-C', ROOT, 'ls-tree', '--name-only', 'v1.1-round2', 'dist/'], { encoding: 'utf8' }).split(/\r?\n/).filter(Boolean);
    for (const f of oldFiles) writeFileSync(join(oldDist, f.replace(/^dist\//, '')), execFileSync('git', ['-C', ROOT, 'show', `v1.1-round2:${f}`], { maxBuffer: 64 * 1024 * 1024 }));
    const swVersion = (file) => /const VERSION = '([^']+)'/.exec(readFileSync(file, 'utf8'))[1];
    const oldVersion = swVersion(join(oldDist, 'sw.js'));
    const newVersion = swVersion(join(ROOT, 'dist/sw.js'));
    check('upgrade: the service worker cache version changes from the installed v1.1 build', oldVersion !== newVersion, `energize-${oldVersion} → energize-${newVersion}`);
    up = await serveDist(oldDist);
    await online(true);
    const upPage = `${up.url}index.html?date=${DAY}`;
    await open(upPage);
    await evaluate('localStorage.clear()');
    await open(upPage);
    const v1Ready = await evaluate(`(async () => { await navigator.serviceWorker.ready; for (let i = 0; i < 100 && !navigator.serviceWorker.controller; i++) await new Promise((r) => setTimeout(r, 100)); return !!navigator.serviceWorker.controller; })()`);
    const v1Own = await evaluate(`(() => { const s = JSON.parse(localStorage.getItem('energize.state.v1')); s.xp = 161; localStorage.setItem('energize.state.v1', JSON.stringify(s)); return localStorage.getItem('energize.state.v1'); })()`);
    check('upgrade: the v1.1 build is installed and has its own save', v1Ready && !!v1Own && JSON.parse(v1Own).xp === 161, `controller ${v1Ready}`);
    up.dir = join(ROOT, 'dist');
    await open(upPage);
    const swapped = await evaluate(`(async () => { for (let i = 0; i < 200; i++) { const k = await caches.keys(); if (k.includes('energize-${newVersion}') && !k.includes('energize-${oldVersion}')) return k; await new Promise((r) => setTimeout(r, 100)); } return caches.keys(); })()`);
    const v1Last = await evaluate("localStorage.getItem('energize.state.v1')");
    check('upgrade: opening the installed app updates its service worker and drops the v1.1 cache', swapped.length === 1 && swapped[0] === `energize-${newVersion}`, JSON.stringify(swapped));
    await open(upPage);
    const upgraded = await evaluate(`({ version: energize.data.build.version, state: energize.state.version, answered: Object.keys(energize.state.q).length, xp: energize.state.xp, today: document.getElementById('start-today')?.textContent || '', v1: localStorage.getItem('energize.state.v1') })`);
    const kept = {
      version: upgraded.version === newVersion,
      fresh: upgraded.state === 3 && upgraded.answered === 0 && upgraded.xp === 0,
      home: /^Today · 10 questions/.test(upgraded.today),
      v1Untouched: upgraded.v1 === v1Last && JSON.parse(v1Last).xp === 161,
    };
    await click('#nav-settings');
    await settle();
    kept.offered = !!(await evaluate('document.getElementById("export-v1")'));
    await screenCheck('upgrade: the reopened app runs the new build, starts fresh, keeps the v1.1 save for export', Object.values(kept).every(Boolean), JSON.stringify(kept));
    await online(false);
    up.srv.close();
    try {
      rmSync(oldDist, { recursive: true, force: true });
    } catch {
      /* best effort */
    }
  }

  // ---- dist/index.html: the full bank ----
  // Every question is played: shown on its own, answered with its key (which must grade
  // Right), and on a look-it-up question Cite-it is answered with its cite (both steps ✓).
  await online(false);
  const bankFiles = existsSync(join(ROOT, 'src/data/questions')) ? readdirSync(join(ROOT, 'src/data/questions')).filter((n) => n.endsWith('.json')) : [];
  const bank = bankFiles.flatMap((n) => JSON.parse(readFileSync(join(ROOT, 'src/data/questions', n), 'utf8')));
  if (bank.length) {
    await open(`${DIST}?date=${DAY}`);
    await evaluate('localStorage.clear()');
    await open(`${DIST}?date=${DAY}`);
    const real = await evaluate('({ questions: energize.questions.length, sample: energize.data.sample.questions, today: document.getElementById("start-today")?.textContent || "", notes: document.getElementById("sample-note")?.textContent || "" })');
    await screenCheck('dist: the full bank loads with no sample notice', real.questions === bank.length && !real.sample && !/Sample bank/.test(real.notes) && /^Today · 10 questions/.test(real.today), JSON.stringify(real), '30-dist-home');
    const sweep = { shown: 0, right: 0, wrong: [], cites: 0, citeBad: [], leaks: [], inches: 0, inchBad: [], confirms: 0, confirmBad: [] };
    for (let i = 0; i < bank.length; i += 40) {
      const ids = bank.slice(i, i + 40).map((q) => q.id);
      const part = await evaluate(`(async () => {
        const out = { shown: 0, right: 0, wrong: [], cites: 0, citeBad: [], leaks: [], inches: 0, inchBad: [], confirms: 0, confirmBad: [] };
        // An inch answer in sixteenths is typed as a fraction ("1/8 in.") and shown as one.
        const inchFrac = (n) => { const w = Math.trunc(n), s16 = (n - w) * 16; if (!(n > 0) || Number.isInteger(n) || Math.abs(s16 - Math.round(s16)) > 1e-9) return null; let a = Math.round(s16), b = 16; while (a % 2 === 0) { a /= 2; b /= 2; } return (w ? w + ' ' : '') + a + '/' + b; };
        const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
        for (const id of ${JSON.stringify(ids)}) {
          const q = energize.qById.get(id);
          energize.state.current = { kind: 'one', task: null, date: energize.today, ids: [id], index: 0, answers: {}, start: { xp: energize.state.xp, badges: Object.keys(energize.state.badges) } };
          energize.go('set');
          if (!document.getElementById('q-prompt-' + id)) { out.wrong.push(id + ': not shown'); continue; }
          out.shown++;
          const tick = (k) => document.getElementById('q-' + id + '-' + k).click();
          if (q.type === 'mc') tick(q.a);
          else if (q.type === 'multi') for (const k of q.a) tick(k);
          else if (q.type === 'num') { const frac = /^in\.?$/.test(q.unit) ? inchFrac(q.a) : null; const f = document.getElementById('num-' + id); f.value = (frac || String(q.a)) + (q.unit ? ' ' + q.unit : ''); f.dispatchEvent(new Event('input', { bubbles: true })); if (frac) { out.inches++; q.frac = frac; } }
          else if (q.type === 'order') for (const step of q.steps) [...document.querySelectorAll('.pool button')].find((b) => b.textContent === step).click();
          document.getElementById('q-check')?.click();
          await sleep(0);
          const head = document.getElementById('q-result-head')?.textContent;
          if (head === 'Right') out.right++; else out.wrong.push(id + ': ' + head);
          if (q.frac) { const shown = document.querySelector('.answer-line b')?.textContent || ''; if (!shown.startsWith(q.frac + ' ')) out.inchBad.push(id + ': ' + shown); delete q.frac; }
          const main = document.querySelector('main')?.innerText || '';
          if (/\\b(undefined|null|NaN)\\b/.test(main)) out.leaks.push(id);
          const noted = !!document.getElementById('q-confirm');
          if (noted) out.confirms++;
          if (noted !== !!(q.confirmInEdition && !(document.getElementById('cite-ch') && q.cite && q.cite.sec == null))) out.confirmBad.push(id);
          if (document.getElementById('cite-ch')) {
            out.cites++;
            const step = async (k, typed) => { const f = document.getElementById('cite-' + k); if (!f) return false; f.value = typed; document.getElementById('cite-' + k + '-check').click(); await sleep(0); return true; };
            await step('ch', q.cite.ch);
            if (q.cite.sec) await step('sec', q.cite.sec);
            const lines = [...document.querySelectorAll('#cite .cite-line')].map((l) => l.textContent);
            if (!lines.length || lines.some((l) => !l.startsWith('✓')) || lines.length !== (q.cite.sec ? 2 : 1)) out.citeBad.push(id + ': ' + lines.join(' / '));
          }
        }
        return out;
      })()`);
      sweep.shown += part.shown;
      sweep.right += part.right;
      sweep.cites += part.cites;
      sweep.wrong.push(...part.wrong);
      sweep.citeBad.push(...part.citeBad);
      sweep.leaks.push(...part.leaks);
      sweep.inches += part.inches;
      sweep.inchBad.push(...part.inchBad);
      sweep.confirms += part.confirms;
      sweep.confirmBad.push(...part.confirmBad);
    }
    const lookupN = bank.filter((q) => q.kind === 'lookup' && q.cite && q.cite.ch != null).length;
    console.log(`  full bank: ${sweep.shown} shown · ${sweep.right} right · ${sweep.cites} Cite-its`);
    check('dist: every question in the bank shows and grades its own key as Right', sweep.shown === bank.length && sweep.right === bank.length, sweep.wrong.slice(0, 8).join(' | '));
    check('dist: Cite-it on every look-it-up question with a chapter; the right chapter and section are accepted', sweep.cites === lookupN && !sweep.citeBad.length, `${sweep.cites} of ${lookupN} · ${sweep.citeBad.slice(0, 6).join(' | ')}`);
    check('dist: no question shows null, undefined or NaN', !sweep.leaks.length, sweep.leaks.slice(0, 8).join(' '));
    check('dist: a question resting on a ⚑ fact says "Confirm this in your edition" (or its chapter-only Cite-it does), and no other does', !sweep.confirmBad.length && sweep.confirms > 0, `${sweep.confirms} notes · ${sweep.confirmBad.slice(0, 8).join(' ')}`);
    check('dist: an inch answer in sixteenths is accepted typed as a fraction and shown as one', sweep.inches > 0 && !sweep.inchBad.length, `${sweep.inches} typed as fractions · ${sweep.inchBad.slice(0, 4).join(' | ')}`);
    await evaluate('localStorage.clear()');
  }

  check('no null, undefined or NaN shown on any pictured screen', leaks.length === 0, leaks.slice(0, 5).join(' | '));
  check('no console errors or exceptions', errors.length === 0, errors.slice(0, 3).join(' | '));
  const remote = requests.filter((u) => !/^(file|data|blob|about|chrome|chrome-extension|edge|extension):/.test(u) && !u.startsWith(site.url) && !(up && u.startsWith(up.url)));
  check('no network requests beyond the local test server', remote.length === 0, remote.slice(0, 3).join(' '));

  ws.close();
  await closeBrowser(browser);
  await new Promise((r) => setTimeout(r, 300));
  try {
    rmSync(profile, { recursive: true, force: true });
  } catch {
    /* Chrome may still hold the profile on Windows */
  }
  const failed = results.filter((r) => !r.ok);
  console.log(`\n${results.length - failed.length}/${results.length} checks passed${failed.length ? ` · ${failed.length} failed` : ''}${skippedShots.length ? ` · ${skippedShots.length} screenshot(s) skipped: ${skippedShots.join(', ')}` : ''}`);
  process.exitCode = failed.length ? 1 : 0;
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
  if (browser) closeBrowser(browser);
});
