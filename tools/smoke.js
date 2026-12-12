#!/usr/bin/env node
// Headless smoke test of dist/index.html in real Chrome, over the DevTools protocol (no npm
// dependencies). Runs at 390×844 with the network disabled, on the sample deck
// (?deck=sample) so its expectations stay stable as the card bank changes:
//
//   · a fresh start: readiness at zero, the Day 1 milestone with no date, the campus map
//   · a shift played through (one deliberate miss, one follow-up chain), its debrief,
//     ratings and persistence; a drill from a building; every card type on screen
//   · a follow-up chain with interrupt mode (?interruptAt=1) and the walkthrough label
//   · the milestone states through the ?milestone= / ?focus= overrides, at two phone sizes:
//     no date, a countdown, the sweep, day-of in both focuses played to the stop screen,
//     the day after and setting the next milestone
//   · the card bank itself (no ?deck=sample): it loads whole, and a first shift on it plays
//     through with every card answered right grading Clean
//   · the BCxP practice exam: start, answer, flag, review, submit, score by domain, resume,
//     the deep link into the BCxP guide; ratings untouched
//   · Browse with both guides; Settings: export / import / reset, topics.json by paste and
//     by file picker, the earlier (interview-prep) record kept and exported untouched
//   · other phone sizes and landscape, boot time under 4× CPU throttling, card-top stability
//   · the installable app served over http (service worker, offline reload, a new build's
//     Reload note) and, where the v1.1-round2 tag exists, an installed v1.1 app upgrading
//     in place: a fresh start, with its old save kept for export
//
//   node tools/smoke.js [--chrome <path>] [--shots <dir>] [--keep]
//
// Exit code 0 = all checks passed.

import { spawn, execFileSync } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdirSync, writeFileSync, mkdtempSync, rmSync, existsSync, readFileSync, readdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, dirname, resolve, extname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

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
const PAGE = pathToFileURL(join(ROOT, 'dist/index.html')).href;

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
  // The fake media flags give the story card a microphone to record from. The no-throttling flags
  // keep a long run's timers and frames at full speed: a backgrounded headless page otherwise
  // stalls an evaluate or a screenshot now and then, minutes in.
  const proc = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--disable-gpu', '--allow-file-access-from-files', '--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows', '--disable-features=IntensiveWakeUpThrottling', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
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
  const { proc, profile, cdp, ws, exe, wsUrl } = await launch();
  browser = { proc, wsUrl };
  console.log(`Chrome: ${exe}\nPage: ${PAGE}\nScreenshots: ${SHOTS}\n`);
  const errors = [];
  const requests = [];
  cdp.on((m) => {
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (m.method === 'Runtime.consoleAPICalled' && (m.params.type === 'error' || m.params.type === 'warning')) errors.push(`console.${m.params.type}: ${m.params.args.map((a) => a.value ?? a.description).join(' ')}`);
    if (m.method === 'Network.requestWillBeSent') requests.push(m.params.request.url);
    if (m.method === 'Page.javascriptDialogOpening') cdp.send('Page.handleJavaScriptDialog', { accept: true });
  });
  await cdp.send('Page.enable');
  await cdp.send('Runtime.enable');
  await cdp.send('Network.enable');
  await cdp.send('Network.emulateNetworkConditions', { offline: true, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });

  const evaluate = async (expression) => {
    const r = await cdp.send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true });
    if (r.exceptionDetails) throw new Error(`page eval failed: ${r.exceptionDetails.exception?.description || r.exceptionDetails.text}`);
    return r.result.value;
  };
  const online = (on) => cdp.send('Network.emulateNetworkConditions', { offline: !on, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
  const open = async (query = '') => {
    const loaded = cdp.waitFor('Page.loadEventFired');
    await cdp.send('Page.navigate', { url: /^https?:/.test(query) ? query : PAGE + query });
    await loaded;
    await evaluate('new Promise((r) => setTimeout(r, 150))');
  };
  // Screenshots are for reviewing by eye, not checks. Headless Edge occasionally never
  // answers a capture (seen after follow-up chains, intermittently); retry once after a
  // repaint, then skip that picture with a note instead of failing the run.
  const skippedShots = [];
  const shot = async (name) => {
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
  const screenCheck = async (name, ok, detail = '') => {
    const noScroll = await fits();
    check(`screen: ${name}`, ok && noScroll, `${detail}${noScroll ? '' : ' · scrolls sideways'}`);
    await shot(`20-${name.replace(/[^a-z0-9]+/gi, '-').toLowerCase().slice(0, 60)}`);
  };
  const button = (label) => evaluate(`(() => { const b = [...document.querySelectorAll('button')].find((x) => x.textContent === ${JSON.stringify(label)}); if (!b) return false; b.click(); return true; })()`);

  // Plays the card on screen: right answers, or wrong ones when `wrong`; then every follow-up
  // layer. Returns the card id and the result heading.
  const playCard = `async (wrong) => {
    const s = energize.state.currentShift; const slot = s.slots.find((x) => !x.done);
    const card = energize.cardById.get(slot.cardId); const a = card.answer;
    const fire = (el, v) => { el.value = v; el.dispatchEvent(new Event('input', { bubbles: true })); };
    const btn = (label) => [...document.querySelectorAll('button')].find((b) => b.textContent === label);
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    if (card.type === 'number') {
      a.fields.forEach((f, i) => fire(document.getElementById('f' + i), wrong ? '999' : String(f.value)));
      const code = document.getElementById('fcode'); if (code) fire(code, wrong ? 'NFPA 25' : a.codeRef || '');
      btn('Submit').click();
    } else if (card.type === 'order') {
      const order = wrong ? [...a.steps].reverse() : a.steps;
      for (const step of order) [...document.querySelectorAll('.pool button')].find((b) => b.textContent === step).click();
      btn('Submit order').click();
    } else if (card.type === 'matrix') {
      const cells = [...document.querySelectorAll('button.cell')];
      a.grid.cells.flat().forEach((v, i) => { let n = 0; while (cells[i].textContent !== v && n++ < 5) cells[i].click(); });
      btn('Submit matrix').click();
    } else if (card.type === 'scenario') {
      btn('Reveal').click(); await sleep(20);
      document.querySelectorAll('.beats input, #bnum, #bcode').forEach((x) => { x.checked = !wrong; });
      document.getElementById('grade-main').click(); await sleep(20);
      document.getElementById('grade-miss')?.click(); // a blank answer asks first
    } else if (card.type === 'story') {
      document.querySelectorAll('.chip').forEach((c) => c.click());
      btn('Done speaking').click(); await sleep(50);
      document.getElementById('grade-miss')?.click();
    } else if (card.type === 'defect') {
      document.querySelectorAll('.lines button')[wrong ? (a.defectIndex + 1) % a.lines.length : a.defectIndex].click();
      btn('This line').click();
    }
    // Follow-up chains: each layer slides in; Reveal (unless it already cut in), tick, next.
    const chain = slot.chain === false ? [] : a.followUps || [];
    for (let k = 1; k <= chain.length; k++) {
      await sleep(20);
      if (!document.getElementById('followup-' + k)) break; // a missed main layer ends the card
      document.getElementById('followup-' + k + '-reveal')?.click(); await sleep(20);
      document.querySelectorAll('#followup-' + k + ' .beats input').forEach((x) => { x.checked = !wrong; });
      document.getElementById('followup-' + k + '-next').click(); await sleep(20);
      document.getElementById('grade-miss')?.click();
    }
    await sleep(20);
    return { id: card.id, result: document.querySelector('.result h2')?.firstChild?.textContent };
  }`;
  const nextCard = () => evaluate(`(() => { const b = [...document.querySelectorAll('.result button')].pop(); b.click(); return b.textContent; })()`);
  const playAll = async ({ wrongAt = [], max = 40, onCard = null } = {}) => {
    const played = [];
    for (let i = 0; i < max; i++) {
      if (!(await evaluate('!!document.querySelector(".card")'))) break;
      if (onCard) await onCard(i);
      played.push(await evaluate(`(${playCard})(${wrongAt.includes(i)})`));
      const next = await nextCard();
      await settle(30);
      if (next === 'Finish') break;
    }
    return played;
  };

  const topics = JSON.parse(readFileSync(join(ROOT, 'content/topics.json'), 'utf8'));
  const field = topics.filter((t) => t.area !== 'BCxP exam');
  const DAY = '2026-12-11'; // a Friday
  const base = `?date=${DAY}&deck=sample`;
  // The interview-prep app's save, as it sits in a browser that ran v1.x: never read in, kept.
  const legacyTopics = JSON.parse(readFileSync(join(ROOT, 'tests/fixtures/topics-fixture.json'), 'utf8'));
  const legacy = JSON.stringify({ version: 1, topics: legacyTopics, history: [{ topicId: 'C1', cardId: 'C1-num-01', type: 'number', result: 'clean', date: '2026-10-24' }], xp: 161 });

  // ---- a fresh start, Fri Dec 11 ----
  await open(base);
  await evaluate(`(localStorage.clear(), localStorage.setItem('energize.state.v1', ${JSON.stringify(legacy)}))`);
  await open(base);
  await shot('01-home');
  const fresh = await evaluate(`({
    focus: document.getElementById('r-focus')?.textContent, overall: document.getElementById('r-overall')?.textContent,
    count: document.getElementById('r-count')?.textContent, slice: document.querySelector('#r-focus + span')?.textContent,
    when: document.getElementById('milestone-when')?.textContent, banner: document.getElementById('milestone-banner')?.textContent || '',
    history: energize.state.history.length, legacy: energize.legacy, v1: localStorage.getItem('energize.state.v1'),
    stored: !!localStorage.getItem('energize.state.v2'), sample: energize.usingSample, bank: energize.bank.length,
  })`);
  console.log(`  home: ${JSON.stringify({ ...fresh, legacy: !!fresh.legacy, v1: !!fresh.v1 })}`);
  check('readiness: a fresh start — field 0.0%, overall 0.0%, 0 of the field topics tested', fresh.focus === '0.0%' && fresh.overall === '0.0%' && fresh.count === `0 of ${field.length}` && /field/.test(fresh.slice || ''), JSON.stringify(fresh));
  check('home: no date set → the banner asks for Day 1’s date', /Day 1 has no date yet/.test(fresh.banner) && fresh.when === 'Day 1 · date not set', fresh.when);
  check('state: saved under the v2 key; the interview-prep save is not read in and left exactly as it was', fresh.stored && fresh.history === 0 && fresh.legacy === legacy && fresh.v1 === legacy);
  check('bank: ?deck=sample runs the six-card sample deck', fresh.sample && fresh.bank === 6, `${fresh.bank} cards`);
  const homeInfo = await evaluate('({ blds: document.querySelectorAll(".map .bld").length, rows: document.querySelectorAll(".bld-row").length, labels: [...document.querySelectorAll(".map text")].map((t) => t.textContent).join(" "), gear: !!document.getElementById("nav-settings"), nav: [...document.querySelectorAll("nav.secondary .btn")].map((b) => b.id).join(" ") })');
  await screenCheck('home campus map: ten buildings, the alarm room and the exam room labelled', homeInfo.blds === 10 && homeInfo.rows === 10 && /ALARM/.test(homeInfo.labels) && /EXAM/.test(homeInfo.labels) && homeInfo.gear && homeInfo.nav === 'nav-blitz nav-exam nav-browse', JSON.stringify(homeInfo));
  const startLabel = await text('#start-shift');
  check('home: Start shift shows card count and minutes', /Start shift · \d+ cards? · ~\d+ min/.test(startLabel || ''), startLabel);

  // ---- a field-focus shift on the sample deck ----
  // No field topic has a sample card yet, so the shift is the two BCxP slots: X1 (its defect
  // card: a quick type before order / matrix / number) and X6 (a scenario with two follow-ups).
  await click('#start-shift');
  const planned = await evaluate('energize.state.currentShift.slots.map((s) => s.topicId + ":" + s.type + ":" + s.slot)');
  console.log(`  shift: ${planned.join(' ')}`);
  check('shift: built from the due topics that have sample cards', planned.join(' ') === 'X1:defect:exam X6:scenario:exam', planned.join(' '));
  const played = await playAll({ wrongAt: [0], onCard: (i) => shot(`02-card-${i}`) });
  console.log(`  played: ${played.map((p) => `${p.id}=${p.result}`).join(' ')}`);
  check('grading: the deliberate miss is Missed; the chain card is Clean on every layer', played.length === 2 && played[0].result === 'Missed' && played[1].result === 'Clean', JSON.stringify(played));
  const chainEntry = await evaluate('energize.state.history.find((h) => h.cardId === "X6-scn-01")');
  check('history: the chain card keeps every layer', chainEntry && chainEntry.layers.map((l) => `${l.id}:${l.result}`).join(' ') === 'main:clean X6-scn-01-f1:clean X6-scn-01-f2:clean', JSON.stringify(chainEntry && chainEntry.layers));
  await shot('03-debrief');
  const debrief = await evaluate('({ headline: document.querySelector(".debrief .headline")?.textContent, delta: document.querySelector(".debrief .delta")?.textContent, next: [...document.querySelectorAll(".debrief button")].map((b) => b.textContent).filter((t) => /^(Practice exam|Keep going)/.test(t)).length })');
  check('debrief: headline, readiness before → after, and what next (Keep going or the practice exam)', /^\d+ of \d+ framework right · \d+ close · \d+ clean$/.test(debrief.headline || '') && /→/.test(debrief.delta || '') && debrief.next > 0, JSON.stringify(debrief));
  const after = await evaluate('({ x1: energize.state.topics.find((t) => t.id === "X1"), x6: energize.state.topics.find((t) => t.id === "X6"), history: energize.state.history.length, xp: energize.state.xp, last: energize.state.lastShiftDate })');
  check('ratings: the missed defect card (framework wrong) → X1 Not Ready, review tomorrow', after.x1.rating === 'Not Ready' && after.x1.next_review === '2026-12-12', `${after.x1.rating} ${after.x1.next_review}`);
  check('ratings: X6 clean (its only sample card) → Minor Refresh, streak 1, review in 2 days', after.x6.rating === 'Minor Refresh' && after.x6.streak === 1 && after.x6.next_review === '2026-12-13', `${after.x6.rating} ${after.x6.streak} ${after.x6.next_review}`);
  check('state: 2 results, shift completed, XP awarded', after.history === 2 && after.last === DAY && after.xp >= 50, `xp ${after.xp}`);

  await open(base);
  const persisted = await evaluate('({ history: energize.state.history.length, label: document.querySelector("#start-shift")?.textContent || document.querySelector(".done")?.textContent, overall: document.getElementById("r-overall")?.textContent })');
  check('persistence: reload keeps history, knows the shift is done, readiness moved', persisted.history === 2 && /Shift done/.test(persisted.label || '') && persisted.overall !== '0.0%', JSON.stringify(persisted));

  // ---- the exam room: a drill on X1 (four cards, every quick type) ----
  await evaluate('document.querySelector(".map .bld[data-building=\\"conf\\"]").dispatchEvent(new MouseEvent("click", { bubbles: true }))');
  await settle();
  const bInfo = await evaluate('({ title: document.querySelector(".building-view h1")?.textContent, topics: document.querySelectorAll(".building-view .topic").length, drills: [...document.querySelectorAll(".building-view .btn.drill")].filter((b) => !b.disabled).length, quote: document.querySelector(".building-view blockquote, .building-view .quote")?.textContent || "" })');
  await screenCheck('building view: the exam room, its topics, drills only where there are cards', bInfo.title === 'Exam room' && bInfo.topics === topics.filter((t) => t.area === 'BCxP exam').length && bInfo.drills === 3, JSON.stringify(bInfo));
  await evaluate('[...document.querySelectorAll(".building-view .topic")].find((t) => /X1/.test(t.textContent)).querySelector(".btn.drill").click()');
  await settle();
  const tops = [];
  const drill = await playAll({ onCard: async () => tops.push(await evaluate('(() => { let el = document.querySelector(".card"); let y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; })()')) });
  check('drill: every X1 card — number, order, matrix, defect — grades Clean on its right answer', (await evaluate('energize.state.history.at(-1)?.mode')) !== undefined && drill.length === 4 && drill.every((p) => p.result === 'Clean'), drill.map((p) => `${p.id}=${p.result}`).join(' '));
  check('layout: the card starts at the same height on every swap', tops.length === 4 && Math.max(...tops) - Math.min(...tops) <= 2, `card tops ${tops.join(' ')}`);

  // ---- every card type on screen ----
  for (const [type, id, control] of [
    ['number', 'X1-num-01', '#f0'],
    ['order', 'X1-ord-01', '.pool .btn.step'],
    ['matrix', 'X1-mat-01', 'button.cell'],
    ['scenario', 'X6-scn-01', '.timer'],
    ['defect', 'X1-def-01', '.lines .line'],
  ]) {
    await open(`${base}&card=${id}`);
    const ok = await evaluate(`!!document.querySelector(".card.type-${type}") && !!document.querySelector(${JSON.stringify(control)})`);
    await screenCheck(`card ${type}`, ok, id);
  }
  await open(`${base}&card=X9-scn-01`);
  const wt = await evaluate('({ type: document.querySelector(".card-type")?.textContent, meta: document.querySelector(".card-meta")?.textContent, cls: document.querySelector(".card").className })');
  await screenCheck('walkthrough card: labelled, par 120, one follow-up', wt.type === 'Walkthrough' && /par 120 s · 1 follow-up/.test(wt.meta || '') && /walkthrough/.test(wt.cls), JSON.stringify(wt));
  await open(`${base}&card=X6-scn-01`);
  await button('Reveal');
  await settle(100);
  await click('#grade-main');
  await settle(200);
  const scnAsked = await evaluate('!!document.querySelector("#nudge") && !document.querySelector(".result")');
  check('scenario: Grade it with nothing ticked asks first', scnAsked);

  // A miss shows the hook and a re-read link that deep-links into Browse (the BCxP guide).
  await open(`${base}&card=X1-num-01`);
  await evaluate(`(() => { ['1','2'].forEach((v, i) => { const e = document.getElementById('f' + i); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); }); [...document.querySelectorAll('button')].find((b) => b.textContent === 'Submit').click(); })()`);
  await settle();
  const rInfo = await evaluate('({ head: document.querySelector(".result h2")?.firstChild?.textContent, hook: !!document.querySelector(".result .hook"), level: document.querySelector(".result").className })');
  await screenCheck('result after a miss: the hook, Not Ready level', rInfo.head === 'Missed' && rInfo.hook && /lvl-nr/.test(rInfo.level), JSON.stringify(rInfo));
  await click('.result .reread a');
  await settle(300);
  const dl = await evaluate('({ flashed: document.querySelector(".doc .flash")?.textContent, tab: document.querySelector(".tabs .btn.on")?.textContent })');
  await screenCheck('browse deep link into the BCxP guide', dl.flashed === 'About the exam' && dl.tab === 'BCxP', JSON.stringify(dl));
  await click('.browse-bar .btn.back');
  await settle();
  check('browse: Back returns to the drill (its debrief)', !!(await text('.debrief, .card')));

  // ---- a follow-up chain with interrupt mode: follow-up 1 cuts in at 1 s ----
  await open(`${base}&card=X6-scn-01&interruptAt=1`);
  await settle(1400);
  const cut = await evaluate('({ panel: !!document.getElementById("interrupt"), paused: document.querySelector(".card .timer").classList.contains("paused"), reveal: [...document.querySelectorAll("button")].find((b) => b.textContent === "Reveal").disabled, label: document.querySelector(".card .timer .timer-label").textContent })');
  await screenCheck('interrupt: follow-up 1 cuts in mid-answer', cut.panel && cut.paused && cut.reveal === true, JSON.stringify(cut));
  await settle(700);
  const held = await evaluate('document.querySelector(".card .timer .timer-label").textContent');
  check('interrupt: the main clock holds while the follow-up runs', held === cut.label, `${cut.label} → ${held}`);
  await click('#interrupt-back');
  await settle(600);
  const resumed = await evaluate('({ note: !!document.getElementById("interrupt-done"), paused: document.querySelector(".card .timer").classList.contains("paused"), label: document.querySelector(".card .timer .timer-label").textContent })');
  check('interrupt: back to the answer — the clock resumes with its remaining time', resumed.note && !resumed.paused && resumed.label !== held, JSON.stringify(resumed));
  await button('Reveal');
  await settle(50);
  await evaluate('document.querySelectorAll(".beats input, #bnum, #bcode").forEach((x) => (x.checked = true))');
  await click('#grade-main');
  await settle(100);
  const fuBeats = await evaluate('energize.cardById.get("X6-scn-01").answer.followUps.map((f) => f.beats.length)');
  const f1 = await evaluate('({ panel: !!document.getElementById("followup-1"), reveal: !!document.getElementById("followup-1-reveal"), boxes: document.querySelectorAll("#followup-1 .beats input").length })');
  check('chain: the follow-up that cut in goes straight to its ticks', f1.panel && !f1.reveal && f1.boxes === fuBeats[0], JSON.stringify(f1));
  await evaluate('document.querySelectorAll("#followup-1 .beats input").forEach((x) => (x.checked = true))');
  await click('#followup-1-next');
  await settle(100);
  const f2 = await evaluate('({ panel: !!document.getElementById("followup-2"), timer: !!document.querySelector("#followup-2 .timer"), prompt: document.querySelector("#followup-2 .fu-prompt")?.textContent })');
  await screenCheck('chain: follow-up 2 slides in with its prompt and a timer', f2.panel && f2.timer && !!f2.prompt, JSON.stringify(f2));
  await click('#followup-2-reveal');
  await settle(50);
  await evaluate(`[...document.querySelectorAll("#followup-2 .beats input")].slice(0, ${fuBeats[1] - 1}).forEach((x) => (x.checked = true))`);
  await click('#followup-2-next');
  await settle(200);
  const chainRes = await evaluate('({ head: document.querySelector(".result h2")?.firstChild?.textContent, dots: [...document.querySelectorAll(".result .ldot")].map((d) => d.className.replace("ldot ", "")), layers: energize.state.history.at(-1).layers.map((l) => l.result) })');
  await screenCheck('chain: clean, clean, one beat short → Slipped, one dot per layer', chainRes.head === 'Slipped' && chainRes.dots.join() === 'l-clean,l-clean,l-slipped' && chainRes.layers.join() === 'clean,clean,slipped', JSON.stringify(chainRes));

  // ---- the milestone date, via the ?milestone= / ?focus= QA overrides, at two phone sizes ----
  const states = [
    [base, '#milestone-when', /^Day 1 · date not set$/, 'date unset: no countdown, the banner asks for a date'],
    [`${base}&milestone=2026-12-18`, '#milestone-when', /^7 days to Day 1 · Fri Dec 18$/, 'date set 7 days out: the countdown'],
    [`${base}&milestone=2026-12-12`, '.mode', /^Sweep day — Day 1 is tomorrow\. Every field topic not Locked In/, 'the sweep day (date − 1)'],
    [`${base}&milestone=2026-12-12&focus=exam`, '.mode', /^Sweep day — Day 1 is tomorrow\. Every BCxP topic not Locked In/, 'the sweep day, exam focus'],
    [`${base}&milestone=2026-12-11`, '.mode', /^Day 1 today — six quick cards from your strongest topics and one walkthrough warm-up/, 'day-of, field focus'],
    [`${base}&milestone=2026-12-11&focus=exam`, '.mode', /^Day 1 today — six quick BCxP cards from your strongest topics, then stop\./, 'day-of, exam focus'],
    [`${base}&milestone=2026-12-10`, '.milestone-done h1', /^Day 1 is done — set the next one\.$/, 'the day after: set the next milestone'],
  ];
  for (const [w, hgt] of [[390, 844], [430, 932]]) {
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: hgt, deviceScaleFactor: 2, mobile: true });
    for (const [q, sel, expect, name] of states) {
      await open(q);
      const t = (await text(sel)) || '';
      const noScroll = await fits();
      check(`milestone at ${w}×${hgt}: ${name}`, expect.test(t) && noScroll, `${t.slice(0, 90)}${noScroll ? '' : ' · scrolls sideways'}`);
      await shot(`08-${w}-${name.split(':')[0].replace(/[^a-z0-9]+/gi, '-')}`);
    }
  }
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });
  await open(`${base}&milestone=2026-12-18`);
  check('milestone: no banner once the date is set', !(await evaluate('!!document.getElementById("milestone-banner")')));
  await open(`?date=2026-12-14&deck=sample&milestone=2026-12-15&focus=exam`);
  const sweepSlots = await evaluate('(() => { document.getElementById("start-shift")?.click(); return energize.state.currentShift?.slots.map((s) => s.slot + ":" + s.topicId) || []; })()');
  check('sweep day, exam focus: the BCxP topics not Locked In that have a card, sweep slots only', sweepSlots.length > 0 && sweepSlots.every((s) => /^sweep:X/.test(s)), sweepSlots.join(' '));
  await click('#pause-shift');

  // Day-of, both focuses, played to the stop screen: nothing rated, nothing else offered.
  const playDayOf = async (q, name) => {
    await open(q);
    const ratings = await evaluate('JSON.stringify(energize.state.topics)');
    const home = await evaluate('({ gear: !!document.getElementById("nav-settings"), nav: document.querySelectorAll("nav.secondary .btn").length })');
    const started = await click('#start-shift');
    const slots = started ? await evaluate('energize.state.currentShift?.slots.map((s) => s.slot) || []') : [];
    for (let i = 0; i < 20; i++) {
      if (!(await evaluate('!!energize.state.currentShift?.slots.find((x) => !x.done) && !!document.querySelector(".card")'))) break;
      await evaluate(`(${playCard})(false)`);
      await nextCard();
      await settle(40);
    }
    const end = await evaluate(`({ go: document.querySelector('.final .go')?.textContent, title: document.querySelector('.final .section-title')?.textContent, checklist: document.querySelectorAll('.checklist li').length, gear: !!document.getElementById('nav-settings'), same: JSON.stringify(energize.state.topics) === ${JSON.stringify(ratings)} })`);
    await shot(`11-dayof-${name}`);
    return { home, slots, end };
  };
  // X1 and X6 at Minor Refresh: X1 has quick cards for the exam day-of; X6 has only a scenario.
  await open(base);
  await evaluate('(() => { for (const id of ["X1", "X6"]) Object.assign(energize.state.topics.find((x) => x.id === id), { rating: "Minor Refresh", points: 75, tests: 1, streak: 1 }); localStorage.setItem("energize.state.v2", JSON.stringify(energize.state)); })()');
  const dayField = await playDayOf('?date=2026-12-16&deck=sample&milestone=2026-12-16', 'field');
  check('day-of (field): only the shift on the home screen', !dayField.home.gear && dayField.home.nav === 0, JSON.stringify(dayField.home));
  // No field topic has a sample card, so there is nothing to warm up on: straight to the stop screen.
  check('day-of (field): no field cards in the sample deck → straight to the stop screen', dayField.slots.length === 0, JSON.stringify(dayField.slots));
  check('day-of (field): ends on "Go commission it." with the Day 1 checklist; ratings unchanged', /Go commission it\.$/.test(dayField.end.go || '') && dayField.end.checklist === 7 && !dayField.end.gear && dayField.end.same, JSON.stringify(dayField.end));
  const dayExam = await playDayOf('?date=2026-12-17&deck=sample&milestone=2026-12-17&focus=exam', 'exam');
  check('day-of (exam): one quick card from each Locked In / Minor Refresh BCxP topic that has one (X1), then stop', dayExam.slots.join() === 'confidence', JSON.stringify(dayExam.slots));
  check('day-of (exam): ends on "Go pass it." with the exam-day checklist; ratings unchanged', /Go pass it\.$/.test(dayExam.end.go || '') && dayExam.end.checklist === 4 && dayExam.end.same, JSON.stringify(dayExam.end));

  // After the milestone: the form starts the next one, ratings untouched.
  await open(`${base}&milestone=2026-12-10`);
  const ratingsBefore = await evaluate('JSON.stringify(energize.state.topics)');
  await evaluate(`(() => { const set = (id, v) => { const e = document.getElementById(id); e.value = v; e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); }; set('next-milestone-label', 'BCxP exam'); set('next-milestone-focus', 'exam'); set('next-milestone-date', '2026-12-18'); document.getElementById('next-milestone-save').click(); })()`);
  await settle(100);
  const afterSave = await evaluate('({ when: document.getElementById("milestone-when")?.textContent, ms: energize.state.settings.milestone, same: JSON.stringify(energize.state.topics), slice: document.querySelector("#r-focus + span")?.textContent })');
  check('after the milestone: saving the next one (BCxP exam, exam focus, Dec 18) returns home, ratings carried over', afterSave.when === '7 days to BCxP exam · Fri Dec 18' && afterSave.ms.focus === 'exam' && afterSave.same === ratingsBefore, JSON.stringify({ when: afterSave.when, ms: afterSave.ms }));
  check('exam focus: the header leads with BCxP readiness', /BCxP/.test(afterSave.slice || ''), afterSave.slice);
  // Back to Day 1 for the rest of the run.
  await evaluate('(energize.state.settings.milestone = { label: "Day 1", focus: "field", date: null }, localStorage.setItem("energize.state.v2", JSON.stringify(energize.state)))');

  // ---- the BCxP practice exam ----
  const examItems = JSON.parse(readFileSync(join(ROOT, 'src/data/exam.json'), 'utf8')).items.length;
  await open(`${base}&seed=smoke`);
  const ratingsPre = await evaluate('JSON.stringify(energize.state.topics)');
  await click('#nav-exam');
  await settle();
  const xStart = await evaluate('({ h1: document.querySelector("h1")?.textContent, quick: !document.getElementById("x-start-quick")?.disabled, full: !document.getElementById("x-start-full")?.disabled, bank: document.getElementById("x-bank")?.textContent || "", resume: !!document.getElementById("x-resume") })');
  await screenCheck('exam start: quick and full, the bank size, nothing to resume', xStart.h1 === 'BCxP practice exam' && xStart.quick && xStart.full && !xStart.resume && xStart.bank.includes(String(examItems)), JSON.stringify(xStart));
  const quickN = Math.min(30, examItems);
  await click('#x-start-quick');
  await settle();
  const xQ = await evaluate('({ count: document.getElementById("x-count")?.textContent, options: document.querySelectorAll(".x-option").length, ids: energize.state.currentExam?.ids.length })');
  // A quick exam is 30 questions, or every item when the bank has fewer.
  await screenCheck('exam question: four options, "Question 1 of N"', xQ.options === 4 && xQ.count === `Question 1 of ${quickN}` && xQ.ids === quickN, JSON.stringify(xQ));
  // Answer: the first N−2 right, then one wrong, the last left blank; flag question 2.
  const answer = (right) => evaluate(`(() => {
    const ex = energize.state.currentExam; const id = ex.ids[ex.index]; const item = energize.data.exam.items.find((q) => q.id === id);
    for (const b of document.querySelectorAll('.x-option')) { b.click(); const p = energize.state.currentExam.picks[id]; if ((p === item.answer) === ${right}) return id; }
    return null;
  })()`);
  for (let i = 0; i < quickN; i++) {
    if (i < quickN - 2) await answer(true);
    else if (i === quickN - 2) await answer(false);
    if (i === 1) await click('#x-flag');
    if (i < quickN - 1) await click('#x-next');
    await settle(20);
  }
  await shot('30-exam-question');
  // Pause mid-exam and resume it from the home screen.
  await click('#x-pause');
  await settle();
  const navExam = await text('#nav-exam');
  check('exam: paused, the home screen offers to resume it', /resume/i.test(navExam || ''), navExam);
  await evaluate('energize.go("exam", { view: "start" })');
  await settle();
  const resumeLabel = await text('#x-resume');
  check('exam: the start screen offers Resume with how many are answered', resumeLabel === `Resume exam · ${quickN - 1} of ${quickN} answered`, resumeLabel);
  await open(`${base}&seed=smoke`);
  await click('#nav-exam');
  await settle();
  check('exam: Practice exam on the home screen resumes on the question it was paused on', (await text('#x-count')) === `Question ${quickN} of ${quickN}`, await text('#x-count'));
  await click('#x-review');
  await settle();
  const review = await evaluate('({ h1: document.querySelector("h1")?.textContent, text: document.querySelector("main")?.innerText || "" })');
  await screenCheck('exam review: lists the flagged and the unanswered', review.h1 === 'Review' && new RegExp(`${quickN - 1} of ${quickN} answered · 1 open · 1 flagged`).test(review.text), review.text.slice(0, 120));
  await click('#x-submit'); // one unanswered → a confirm(), accepted by the dialog handler
  await settle(200);
  const xr = await evaluate(`({ score: document.getElementById('x-score')?.textContent, weak: document.querySelectorAll('#x-weak li').length, missed: document.querySelectorAll('#x-missed li, #x-missed .x-missed > *').length, history: energize.state.examHistory.length, last: energize.state.examHistory.at(-1), current: energize.state.currentExam, same: JSON.stringify(energize.state.topics) === ${JSON.stringify(ratingsPre)} })`);
  const pct = `${Math.round(((quickN - 2) / quickN) * 100)}%`;
  await screenCheck('exam result: score, weakest domains, the two missed questions', xr.score === pct && xr.weak > 0 && xr.missed === 2, JSON.stringify({ ...xr, last: undefined }));
  check('exam: kept in examHistory (correct, total, by domain, answers); ratings untouched; nothing left to resume', xr.history === 1 && xr.last.correct === quickN - 2 && xr.last.total === quickN && Object.keys(xr.last.byDomain).length > 0 && xr.last.answers.length === quickN && !xr.current && xr.same, JSON.stringify(xr.last));
  await evaluate('document.querySelector("#x-weak a")?.click()');
  await settle(300);
  const xdl = await evaluate('({ flashed: document.querySelector(".doc .flash")?.textContent, tab: document.querySelector(".tabs .btn.on")?.textContent })');
  check('exam: "read it" on a weak domain opens that domain in the BCxP guide', /^Domain \d — /.test(xdl.flashed || '') && xdl.tab === 'BCxP', JSON.stringify(xdl));
  // The next exam prefers questions not yet seen, then the missed ones: the same seed draws a different order.
  await open(`${base}&seed=smoke`);
  await click('#nav-exam');
  await settle();
  check('exam start: the last result is listed', /\d+%/.test((await text('#x-history')) || ''), await text('#x-history'));

  // ---- Browse: both guides ----
  await open(base);
  await click('#nav-browse');
  await settle();
  const guideTab = await evaluate('({ tabs: [...document.querySelectorAll(".tabs .btn")].map((b) => b.textContent).join("|"), on: document.querySelector(".tabs .btn.on")?.textContent, h2: document.querySelectorAll(".doc h2").length })');
  await screenCheck('browse: two tabs, the field guide first', guideTab.tabs === 'Field guide|BCxP' && guideTab.on === 'Field guide' && guideTab.h2 >= 10, JSON.stringify(guideTab));
  await button('BCxP');
  await settle(100);
  const bcxpTab = await evaluate('({ on: document.querySelector(".tabs .btn.on")?.textContent, h2: [...document.querySelectorAll(".doc h2")].map((x) => x.textContent) })');
  await screenCheck('browse: the BCxP guide — about the exam and the seven domains', bcxpTab.on === 'BCxP' && bcxpTab.h2.includes('About the exam') && bcxpTab.h2.filter((x) => /^Domain \d — /.test(x)).length === 7, JSON.stringify(bcxpTab.h2));
  await evaluate(`(() => { const s = document.getElementById('browse-search'); s.value = 'Domain 6'; s.dispatchEvent(new Event('input')); })()`);
  await settle(100);
  const hits = await evaluate('[...document.querySelectorAll(".search-results li a")].map((a) => a.textContent)');
  check('browse: search covers both guides ("Domain 6" found in the BCxP guide)', hits.some((x) => /^BCxP › /.test(x)), hits.slice(0, 3).join(' | '));

  // ---- Settings ----
  await open(base);
  await click('#nav-settings');
  await settle();
  const setInfo = await evaluate('({ date: !!document.getElementById("milestone-form-date"), focus: document.getElementById("milestone-form-focus")?.value, interrupt: document.getElementById("set-interrupt")?.checked, legacy: !!document.getElementById("legacy-panel") && !!document.getElementById("export-legacy"), app: !!document.getElementById("app-panel") })');
  await screenCheck('settings: the milestone (name, focus, date), interrupt on by default in field focus, the earlier record', setInfo.date && setInfo.focus === 'field' && setInfo.interrupt === true && setInfo.legacy, JSON.stringify(setInfo));
  // The earlier record downloads exactly as stored.
  const legacyOut = await evaluate(`(async () => {
    const orig = HTMLAnchorElement.prototype.click; let got = null;
    HTMLAnchorElement.prototype.click = function () { got = { name: this.download, href: this.href }; };
    document.getElementById('export-legacy').click();
    HTMLAnchorElement.prototype.click = orig;
    return got ? { name: got.name, text: await (await fetch(got.href)).text() } : null;
  })()`);
  check('settings: the earlier record exports byte for byte', legacyOut && /^energize-interview-prep-record-2026-12-11\.json$/.test(legacyOut.name) && legacyOut.text === legacy, JSON.stringify(legacyOut && legacyOut.name));
  await click('#export-state');
  const exported = await evaluate('document.getElementById("export-text").value');
  await shot('06-settings');
  await button('Reset progress');
  await settle(50);
  const resetHistory = await evaluate('energize.state.history.length + energize.state.examHistory.length');
  await click('#nav-settings');
  await settle();
  await evaluate(`(() => { const t = document.querySelector('textarea.paste'); t.value = ${JSON.stringify(exported)}; document.getElementById('import-paste').click(); })()`);
  const importMsg = await text('#settings-msg');
  const reExported = await evaluate('(() => { document.getElementById("export-state").click(); return document.getElementById("export-text").value; })()');
  check('reset: progress and practice exams cleared', resetHistory === 0);
  check('export → import JSON round-trips exactly (practice exams included)', reExported === exported && JSON.parse(exported).examHistory.length === 1, importMsg);
  await click('#export-topics');
  const topicsOut = JSON.parse(await evaluate('document.getElementById("export-text").value'));
  check('topics export has the topics.json shape', Array.isArray(topicsOut) && topicsOut.length === topics.length && Object.keys(topicsOut[0]).join() === Object.keys(topics[0]).join());
  await evaluate(`(() => { const t = document.querySelector('textarea.paste'); t.value = ${JSON.stringify(legacy)}; document.getElementById('import-paste').click(); })()`);
  check('import: the interview-prep record is refused with a reason', /different topic list/.test((await text('#settings-msg')) || ''), await text('#settings-msg'));
  const topicsText = readFileSync(join(ROOT, 'content/topics.json'), 'utf8');
  await evaluate(`(() => { const t = document.querySelector('textarea.paste'); t.value = ${JSON.stringify(topicsText)}; document.getElementById('import-paste').click(); })()`);
  const pasteMsg = await text('#settings-msg');
  check(`import: content/topics.json pasted → ${topics.length} topics`, new RegExp(`Imported ${topics.length} topics`).test(pasteMsg || ''), pasteMsg);
  const doc = await cdp.send('DOM.getDocument', { depth: -1 });
  const fileInput = await cdp.send('DOM.querySelector', { nodeId: doc.root.nodeId, selector: 'input.file' });
  await evaluate('document.getElementById("settings-msg").textContent = ""');
  await cdp.send('DOM.setFileInputFiles', { nodeId: fileInput.nodeId, files: [join(ROOT, 'content/topics.json')] });
  await settle(300);
  const fileMsg = await text('#settings-msg');
  check('import: topics.json through the file picker', new RegExp(`Imported ${topics.length} topics`).test(fileMsg || ''), fileMsg);
  await button('Reset progress');
  await settle(100);
  const afterReset = await evaluate('(() => { const s = JSON.parse(localStorage.getItem("energize.state.v2")); return { history: s.history.length, exams: s.examHistory.length, xp: s.xp, tested: s.topics.filter((t) => t.tests).length, legacy: localStorage.getItem("energize.state.v1") }; })()');
  check('reset: a fresh state in localStorage; the earlier record still there', afterReset.history === 0 && afterReset.exams === 0 && afterReset.xp === 0 && afterReset.tested === 0 && afterReset.legacy === legacy, JSON.stringify({ ...afterReset, legacy: !!afterReset.legacy }));

  // ---- Blitz ----
  // X1 at Minor Refresh gives Blitz a number card.
  await open(base);
  await evaluate('(() => { const t = energize.state.topics.find((x) => x.id === "X1"); Object.assign(t, { rating: "Minor Refresh", points: 75, tests: 1, streak: 1 }); localStorage.setItem("energize.state.v2", JSON.stringify(energize.state)); })()');
  await open(base);
  await click('#nav-blitz');
  await settle();
  await click('.blitz-card .btn.primary');
  await settle();
  await screenCheck('number blitz', (await evaluate('!![...document.querySelectorAll(".blitz button")].find((b) => b.textContent === "Knew it")')), 'reveal → Knew it / Nope');

  // ---- the card bank itself: no ?deck=sample ----
  // Storage is saved first and put back after, so the sections below see the sample-deck state.
  {
    const bankDir = join(ROOT, 'src/data/cards');
    const bankFiles = readdirSync(bankDir).filter((f) => /^[A-Z]\.json$/.test(f));
    const bankSize = bankFiles.reduce((n, f) => n + JSON.parse(readFileSync(join(bankDir, f), 'utf8')).length, 0);
    const keep = await evaluate('JSON.stringify(Object.fromEntries(Object.keys(localStorage).map((k) => [k, localStorage.getItem(k)])))');
    await evaluate('localStorage.clear()');
    await open(`?date=${DAY}`);
    const real = await evaluate(`({ sample: energize.usingSample, bank: energize.bank.length, note: document.querySelector('.deck-note')?.textContent || '', start: document.getElementById('start-shift')?.textContent || '' })`);
    console.log(`  card bank: ${JSON.stringify(real)}`);
    check(`bank: without ?deck=sample the app runs the card bank (${bankSize} cards in ${bankFiles.length} area files), no sample-deck note`, !real.sample && real.bank === bankSize && !real.note && /Start shift · \d+ cards?/.test(real.start), JSON.stringify(real));
    await click('#start-shift');
    const realPlan = await evaluate('energize.state.currentShift.slots.map((s) => s.cardId)');
    const realPlayed = await playAll({ onCard: (i) => (i === 0 ? shot('15-bank-card') : null) });
    console.log(`  card-bank shift: ${realPlayed.map((p) => `${p.id}=${p.result}`).join(' ')}`);
    const notClean = realPlayed.filter((p) => p.result !== 'Clean');
    // A clean first answer on a topic that needs two clean cards brings a second card on that
    // topic straight after it, so the shift grows; every added card follows one on its own topic.
    const ids = realPlayed.map((p) => p.id);
    const topicOf = (id) => id.split('-')[0];
    const added = ids.map((id, i) => [id, ids[i - 1]]).filter(([id]) => !realPlan.includes(id));
    const inOrder = ids.filter((id) => realPlan.includes(id)).join(' ') === realPlan.join(' ');
    const addedOk = added.every(([id, prev]) => prev && topicOf(id) === topicOf(prev));
    check(`shift on the card bank: all ${realPlan.length} planned cards played in order (+${added.length} same-topic cards after clean answers), each answered right grades Clean`, realPlan.length > 0 && inOrder && addedOk && notClean.length === 0, JSON.stringify({ notClean: notClean.slice(0, 3), inOrder, addedOk }));
    await evaluate(`(() => { localStorage.clear(); const o = ${keep}; for (const k in o) localStorage.setItem(k, o[k]); })()`);
  }

  // ---- other phone sizes and landscape ----
  for (const [w, hgt, label] of [[430, 932, '430×932'], [844, 390, 'landscape 844×390']]) {
    await cdp.send('Emulation.setDeviceMetricsOverride', { width: w, height: hgt, deviceScaleFactor: 2, mobile: true });
    await open(base);
    await screenCheck(`home at ${label}`, (await evaluate('document.querySelectorAll(".map .bld").length')) === 10 && !!(await text('#start-shift')), label);
    await open(`${base}&card=X1-num-01`);
    const reach = await evaluate(`(() => { const b = [...document.querySelectorAll('button')].find((x) => x.textContent === 'Submit'); if (!b) return false; b.scrollIntoView({ block: 'end' }); const r = b.getBoundingClientRect(); return r.width > 0 && r.bottom <= innerHeight + 1; })()`);
    await screenCheck(`number card at ${label}`, reach, 'Submit reachable');
    await open(base);
    await click('#nav-exam');
    await click('#x-start-quick');
    await settle();
    const opts = await evaluate(`(() => { const o = [...document.querySelectorAll('.x-option')]; const last = o.at(-1); if (!last) return false; last.scrollIntoView({ block: 'end' }); return o.length === 4 && last.getBoundingClientRect().bottom <= innerHeight + 1; })()`);
    await screenCheck(`exam question at ${label}`, opts, 'four options, all reachable');
    await click('#x-pause');
  }
  await cdp.send('Emulation.setDeviceMetricsOverride', { width: 390, height: 844, deviceScaleFactor: 2, mobile: true });

  // ---- performance: boot under 4× CPU throttling ----
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
  await open(base);
  await evaluate('localStorage.clear()');
  await open(base);
  const perf = await evaluate('(() => { const nav = performance.getEntriesByType("navigation")[0]; const paint = performance.getEntriesByType("paint").find((p) => p.name === "first-contentful-paint"); return { fcp: paint ? Math.round(paint.startTime) : null, dcl: Math.round(nav.domContentLoadedEventEnd), boot: energize.bootMs }; })()');
  await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
  console.log(`  perf at 4× CPU throttle (file://): first contentful paint ${perf.fcp} ms · DOMContentLoaded ${perf.dcl} ms · home screen drawn at ${perf.boot} ms`);
  check('perf: home screen drawn under 1 s at 4× CPU throttle', perf.boot != null && perf.boot < 1000, `${perf.boot} ms`);

  // ---- the installable app over http: service worker, offline reload, update ----
  const site = await serveDist(join(ROOT, 'dist'));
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
  await open(`${site.url}index.html?date=${DAY}&milestone=2026-12-12`);
  const offlineInfo = await evaluate('({ cards: energize.bank.length, sweep: document.body.innerText.includes("Sweep day"), controller: !!navigator.serviceWorker.controller, exam: energize.data.exam.items.length })');
  check('pwa: opens offline from the cache, whatever the ?query', offlineInfo.cards >= 6 && offlineInfo.exam === examItems && offlineInfo.sweep && offlineInfo.controller, JSON.stringify(offlineInfo));
  const offlineAssets = await evaluate(`Promise.all(['./manifest.webmanifest', './icon-192.png', './apple-touch-icon.png'].map((u) => fetch(u).then((r) => r.ok).catch(() => false)))`);
  check('pwa: manifest and icons come from the cache offline', offlineAssets.every(Boolean), JSON.stringify(offlineAssets));
  await online(true);
  await settle(500);
  site.variant = 'smoke-v2';
  await open(`${site.url}index.html?date=${DAY}`);
  const noteShown = await evaluate(`(async () => { for (let i = 0; i < 200; i++) { if (document.getElementById('update-note')) return true; await new Promise((r) => setTimeout(r, 100)); } return false; })()`);
  await screenCheck('pwa: a new build shows the Reload note on the campus screen', noteShown, noteShown ? 'update-note' : `no note within 20 s · server hits: ${site.hits.slice(-12).join(' ')}`);
  const reloaded = cdp.waitFor('Page.loadEventFired');
  await click('#reload-app');
  await reloaded;
  await settle(300);
  // The marker is a comment after </html>, which the parser hangs off the document itself.
  const v2 = await evaluate('(async () => ({ marker: [...document.childNodes].some((n) => n.nodeType === 8 && n.nodeValue.includes("smoke-v2")), keys: await caches.keys(), cards: energize.bank.length }))()');
  check('pwa: Reload runs the new build and only its cache remains', v2.marker && v2.cards >= 6 && v2.keys.length === 1 && v2.keys[0] === 'energize-smoke-v2', JSON.stringify(v2));
  await online(false);
  site.srv.close();

  // ---- an installed v1.1 app (the interview-prep build) upgrades in place ----
  // The v1.1-round2 build is served and installed, makes its own save, then the server
  // switches to this build. The next open lets the service worker update behind the page; the
  // open after that runs this build: a fresh start under the v2 key, the v1 save untouched and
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
    const v1Save = await evaluate(`(() => { const s = JSON.parse(localStorage.getItem('energize.state.v1')); s.xp = 161; localStorage.setItem('energize.state.v1', JSON.stringify(s)); return localStorage.getItem('energize.state.v1'); })()`);
    check('upgrade: the v1.1 build is installed and has its own save', v1Ready && !!v1Save && JSON.parse(v1Save).xp === 161 && !localStorage_v2(v1Save), `controller ${v1Ready}`);
    up.dir = join(ROOT, 'dist');
    await open(upPage);
    const swapped = await evaluate(`(async () => { for (let i = 0; i < 200; i++) { const k = await caches.keys(); if (k.includes('energize-${newVersion}') && !k.includes('energize-${oldVersion}')) return k; await new Promise((r) => setTimeout(r, 100)); } return caches.keys(); })()`);
    const v1Last = await evaluate("localStorage.getItem('energize.state.v1')");
    check('upgrade: opening the installed app updates its service worker and drops the v1.1 cache', swapped.length === 1 && swapped[0] === `energize-${newVersion}`, JSON.stringify(swapped));
    await open(upPage);
    const upgraded = await evaluate(`({ version: energize.data.build.version, history: energize.state.history.length, xp: energize.state.xp, topics: energize.state.topics.length, when: document.getElementById('milestone-when')?.textContent, v1: localStorage.getItem('energize.state.v1'), legacy: energize.legacy })`);
    const kept = {
      version: upgraded.version === newVersion,
      fresh: upgraded.history === 0 && upgraded.xp === 0 && upgraded.topics === topics.length,
      home: upgraded.when === 'Day 1 · date not set',
      v1Untouched: upgraded.v1 === v1Last && JSON.parse(v1Last).xp === 161,
      offered: upgraded.legacy === v1Last,
    };
    await click('#nav-settings');
    await settle();
    kept.panel = !!(await evaluate('document.getElementById("legacy-panel")'));
    await screenCheck('upgrade: the reopened app runs the new build, starts fresh, keeps the v1.1 save for export', Object.values(kept).every(Boolean), JSON.stringify(kept));
    await online(false);
    up.srv.close();
    try {
      rmSync(oldDist, { recursive: true, force: true });
    } catch {
      /* best effort */
    }
  }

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
  console.log(`\n${results.length - failed.length}/${results.length} checks passed${skippedShots.length ? ` · ${skippedShots.length} screenshot(s) skipped: ${skippedShots.join(', ')}` : ''}`);
  process.exitCode = failed.length ? 1 : 0;
}

// A v1.x save never carries the v2 fields.
function localStorage_v2(raw) {
  try {
    return 'examHistory' in JSON.parse(raw);
  } catch {
    return false;
  }
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
  if (browser) closeBrowser(browser);
});
