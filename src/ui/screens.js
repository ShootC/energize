// Screens: home (level, streak, Today, the outline), Review with nothing due, Exams, Progress,
// Settings and Browse. The data each screen needs is computed by the engine; these only draw.

import { h, s, bar, plural } from './dom.js';
import { formatDay } from '../engine/dates.js';

const FLAME = 'M7 0c1 4 6 6 6 10.5a6 6 0 0 1-12 0C1 8 3 6.5 4 5c.5 2 1.5 3 2.5 3C6 5 7 2.5 7 0Z';
const flame = (on) => s('svg', { class: `flame${on ? ' on' : ''}`, viewBox: '0 0 14 17', 'aria-hidden': 'true' }, s('path', { d: FLAME }));

function gearIcon() {
  return s(
    'svg',
    { class: 'icon', viewBox: '0 0 24 24', 'aria-hidden': 'true' },
    s('path', { d: 'M4 7h9M17 7h3M4 17h3M11 17h9', 'stroke-width': '2', 'stroke-linecap': 'round' }),
    s('circle', { cx: '15', cy: '7', r: '2.4', 'stroke-width': '2' }),
    s('circle', { cx: '9', cy: '17', r: '2.4', 'stroke-width': '2' }),
  );
}

const back = (label, onBack, id = 'back') => h('button', { class: 'btn back', type: 'button', id, onclick: onBack }, `← ${label}`);
const nOf = (right, total) => `${right} of ${total}`;

// "A newer build is ready — Reload", on the home screen.
function updateBar(updateReady, onReload) {
  if (!updateReady) return null;
  return h('div', { class: 'update-note', role: 'status', id: 'update-note' }, h('span', {}, 'A newer build is ready.'), h('button', { class: 'btn small', type: 'button', id: 'reload-app', onclick: onReload }, 'Reload'));
}

// ---------- home ----------

// The top of home: level, title and the XP bar to the next level; the streak; Settings.
function homeHeader({ level, streak, today, devDate, onSettings }) {
  return h(
    'header',
    { class: 'top' },
    h(
      'div',
      { class: 'top-line' },
      h('div', { class: 'lvl' }, h('span', { class: 'lvl-n', id: 'h-level' }, `Level ${level.level}`), h('span', { class: 'lvl-title', id: 'h-title' }, level.title)),
      h(
        'div',
        { class: 'top-right' },
        h('span', { class: 'streak num', id: 'h-streak', title: 'Study streak (days in a row)' }, flame(streak.current > 0), `${streak.current}`, h('span', { class: 'sr-only' }, ` day${streak.current === 1 ? '' : 's'} in a row`)),
        h('button', { class: 'btn ghost icon-btn', type: 'button', id: 'nav-settings', 'aria-label': 'Settings', onclick: onSettings }, gearIcon()),
      ),
    ),
    h('div', { class: 'xp-row' }, bar(level.share, 'xp-bar'), h('span', { class: 'xp-text num', id: 'h-xp' }, `${level.xp.toLocaleString('en-US')} XP · ${(level.next - level.xp).toLocaleString('en-US')} to level ${level.level + 1}`)),
    devDate ? h('p', { class: 'tiny dev' }, h('span', { class: 'badge dev', title: 'Date overridden with ?date=' }, 'dev date'), ` ${formatDay(today)}`) : null,
  );
}

function taskRow(t, onTask) {
  if (!t.total) {
    return h('li', { class: 'task coming' }, h('div', { class: 'task-row', 'aria-disabled': 'true' }, h('span', { class: 'task-id num' }, t.id), h('span', { class: 'task-name' }, t.name), h('span', { class: 'task-n' }, 'coming')));
  }
  return h(
    'li',
    { class: 'task' },
    h(
      'button',
      { class: 'task-row', type: 'button', id: `task-${t.id.replace('.', '-')}`, 'aria-label': `Practice task ${t.id}: ${t.name}. ${nOf(t.right, t.total)} right.`, onclick: () => onTask(t.id) },
      h('span', { class: 'task-id num' }, t.id),
      h('span', { class: 'task-name' }, t.name),
      h('span', { class: 'task-n num' }, nOf(t.right, t.total)),
      bar(t.share, 'task-bar'),
    ),
  );
}

function outlineSection({ domains, open, onToggle, onTask }) {
  return h(
    'section',
    { class: 'outline', id: 'outline' },
    h('h2', { class: 'section-title' }, 'The job, by domain'),
    h(
      'ul',
      { class: 'domains' },
      domains.map((d) => {
        const det = h(
          'details',
          { class: `domain${d.total ? '' : ' coming'}`, id: `domain-${d.id}`, open: open.has(d.id) },
          h(
            'summary',
            {},
            h('span', { class: 'dom-name' }, h('b', { class: 'num' }, `${d.id}`), ` ${d.name}`),
            h('span', { class: 'dom-meta num' }, `${d.weight}% · ${d.total ? nOf(d.right, d.total) : 'coming'}`),
            bar(d.share, 'dom-bar'),
          ),
          h('ul', { class: 'tasks' }, d.tasks.map((t) => taskRow(t, onTask))),
        );
        det.addEventListener('toggle', () => onToggle(d.id, det.open));
        return h('li', {}, det);
      }),
    ),
  );
}

// primary: { label, sub, onClick } (Today, or Resume). nav: { reviewDue, examResume }.
export function homeScreen({ level, streak, today, devDate, sampleNote, primary, nav, domains, openDomains, updateReady, onReload, onSettings, onToggleDomain, onTask, go }) {
  const navBtn = (id, label, onclick, extra = null) => h('button', { class: 'btn nav', type: 'button', id, onclick }, label, extra);
  return h(
    'main',
    { class: 'home' },
    updateBar(updateReady, onReload),
    homeHeader({ level, streak, today, devDate, onSettings }),
    sampleNote ? h('p', { class: 'deck-note', id: 'sample-note' }, sampleNote) : null,
    h(
      'div',
      { class: 'primary-actions' },
      primary.onClick
        ? h('button', { class: 'btn primary huge', type: 'button', id: 'start-today', onclick: primary.onClick }, primary.label)
        : h('p', { class: 'done', id: 'start-today' }, primary.label),
      primary.sub ? h('p', { class: 'hint center', id: 'today-sub' }, primary.sub) : null,
    ),
    h(
      'nav',
      { class: 'secondary', 'aria-label': 'Study' },
      navBtn('nav-review', 'Review', () => go('review'), h('span', { class: `count num${nav.reviewDue ? ' on' : ''}`, id: 'review-due' }, String(nav.reviewDue))),
      navBtn('nav-drills', 'Drills', () => go('drills')),
      navBtn('nav-exams', nav.examResume ? 'Exams · resume' : 'Exams', () => go('exams')),
      navBtn('nav-browse', 'Browse', () => go('browse')),
      navBtn('nav-progress', 'Progress', () => go('progress')),
    ),
    outlineSection({ domains, open: openDomains, onToggle: onToggleDomain, onTask }),
  );
}

// ---------- Review with nothing due ----------

export function reviewEmptyScreen({ next, onBack }) {
  return h(
    'main',
    { class: 'review-empty' },
    back('Home', onBack),
    h('h1', {}, 'Review'),
    h('p', { class: 'done', id: 'review-none' }, 'Nothing due right now.'),
    h('p', { class: 'hint' }, next ? `Next due: ${formatDay(next.date)} (${plural(next.count, 'question')}).` : 'Questions you answer come back here: a miss the next day, a right answer in 8 days, then 16 and 32.'),
    h('p', { class: 'tiny' }, 'A miss drops a question back to tomorrow; each right answer pushes it further out: 1, 2, 4, 8, 16, then 32 days.'),
  );
}

// ---------- exams ----------

// tracks: outline.exams with { ready, items, last, resume }.
export function examsScreen({ tracks, onTrack, onBack }) {
  return h(
    'main',
    { class: 'exams' },
    back('Home', onBack),
    h('h1', {}, 'Exams'),
    h('p', { class: 'hint' }, 'Practice exams for the commissioning certifications, each built from its published outline. Practice only: they earn XP (2 per correct answer) and never change your question progress.'),
    h(
      'ul',
      { class: 'track-list' },
      tracks.map((t) =>
        h(
          'li',
          {},
          t.ready
            ? h(
                'button',
                { class: 'track-row', type: 'button', id: `track-${t.id}`, onclick: () => onTrack(t.id) },
                h('span', { class: 'track-name' }, t.name),
                h('span', { class: 'track-n' }, t.resume ? 'resume' : `${t.items} questions`),
                h('span', { class: 'track-last tiny' }, t.last ? `Last: ${t.last.share}% on ${formatDay(t.last.date)} (${t.last.size} q)` : 'Quick (30) or full (120), drawn to the blueprint'),
              )
            : h('div', { class: 'track-row coming', id: `track-${t.id}`, 'aria-disabled': 'true' }, h('span', { class: 'track-name' }, t.name), h('span', { class: 'track-n' }, 'coming')),
        ),
      ),
    ),
  );
}

// ---------- progress ----------

export function progressScreen({ level, streak, totals, badges, domains, onTask, onBack }) {
  const pct = totals.answered ? Math.round((totals.right / totals.answered) * 100) : 0;
  const stat = (id, value, label) => h('div', { class: 'stat' }, h('b', { class: 'num', id }, value), h('span', {}, label));
  return h(
    'main',
    { class: 'progress-screen' },
    back('Home', onBack),
    h('h1', {}, 'Progress'),
    h(
      'section',
      { class: 'panel level-card' },
      h('p', { class: 'lvl-big', id: 'p-level' }, `Level ${level.level} · ${level.title}`),
      h('p', { class: 'hint num', id: 'p-xp' }, `${level.xp.toLocaleString('en-US')} XP · ${(level.next - level.xp).toLocaleString('en-US')} to level ${level.level + 1}`),
      bar(level.share, 'xp-bar'),
    ),
    h(
      'div',
      { class: 'stats' },
      stat('p-streak', `${streak.current}`, `day streak · best ${streak.best}`),
      stat('p-answered', totals.answered.toLocaleString('en-US'), `answered · ${pct}% right`),
      stat('p-cites', `${totals.citeSec}`, `${totals.citeSec === 1 ? 'exact section' : 'exact sections'} cited · ${plural(totals.citeCh, 'chapter')}`),
      stat('p-drills', `${totals.drills}`, 'drill answers'),
    ),
    h('h2', { class: 'section-title' }, `Badges · ${badges.filter((b) => b.date).length} of ${badges.length}`),
    h(
      'ul',
      { class: 'badge-grid', id: 'badges' },
      badges.map((b) =>
        h(
          'li',
          { class: `badge-tile ${b.date ? 'earned' : 'locked'}`, 'data-badge': b.id },
          h('b', {}, b.name),
          h('span', {}, b.date ? `Earned ${formatDay(b.date)}` : h('span', {}, h('span', { class: 'sr-only' }, 'Not yet: '), b.rule)),
        ),
      ),
    ),
    h('h2', { class: 'section-title' }, 'Mastery'),
    h('p', { class: 'tiny' }, 'A question counts once its latest answer is right.'),
    h(
      'ul',
      { class: 'mastery', id: 'mastery' },
      domains.map((d) =>
        h(
          'li',
          { class: 'm-domain' },
          h('div', { class: 'm-row' }, h('b', {}, `${d.id} ${d.name}`), h('span', { class: 'num' }, d.total ? nOf(d.right, d.total) : 'coming'), bar(d.share)),
          h(
            'ul',
            { class: 'm-tasks' },
            d.tasks.map((t) =>
              h('li', { class: t.total ? '' : 'coming' }, t.total ? h('a', { href: '#', onclick: (e) => { e.preventDefault(); onTask(t.id); } }, `${t.id} ${t.name}`) : h('span', {}, `${t.id} ${t.name}`), h('span', { class: 'num' }, t.total ? nOf(t.right, t.total) : 'coming'), t.total ? bar(t.share) : null),
            ),
          ),
        ),
      ),
    ),
  );
}

// ---------- settings ----------

function appPanel(pwa) {
  if (!pwa) return null;
  let line;
  if (pwa.standalone) line = h('p', { class: 'hint' }, 'Installed on this phone. It opens offline; a newer build shows a Reload note on the home screen.');
  else if (!pwa.served) line = h('p', { class: 'hint' }, 'Opened as a file: everything works, and progress stays in this browser. For a home-screen icon that opens offline, open the hosted link instead (see README).');
  else line = h('p', { class: 'hint' }, 'iPhone: Share → Add to Home Screen. Android: menu → Install app (or the button below). Works offline once installed.');
  return h(
    'section',
    { class: 'panel', id: 'app-panel' },
    h('h2', { class: 'section-title' }, 'App'),
    line,
    pwa.canInstall ? h('button', { class: 'btn', type: 'button', id: 'install-app', onclick: pwa.onInstall }, 'Install on this phone') : null,
  );
}

export function settingsScreen({ settings, sizes, earlier, onSetting, onImport, onExport, onDownloadEarlier, onReset, onBack, buildInfo, storageOk, pwa = null }) {
  const paste = h('textarea', { class: 'paste', rows: 4, id: 'import-text', placeholder: 'Paste an ENERGIZE 3 save here', 'aria-label': 'Paste an ENERGIZE 3 save' });
  const file = h('input', { type: 'file', accept: 'application/json,.json', class: 'file', id: 'import-file', 'aria-label': 'Choose a save file to import' });
  const msg = h('p', { class: 'msg', id: 'settings-msg', 'aria-live': 'polite' });
  const say = (t, bad) => {
    msg.textContent = t;
    msg.classList.toggle('bad', !!bad);
  };
  const controls = {}; // the setting switches, to show an imported save's settings
  const tryImport = (text) => {
    try {
      const done = onImport(text);
      sel.value = String(done.settings.todaySize);
      for (const [key, box] of Object.entries(controls)) box.checked = !!done.settings[key];
      say(done.message);
    } catch (e) {
      say(e.message, true);
    }
  };
  file.addEventListener('change', async () => {
    const f = file.files && file.files[0];
    if (f) tryImport(await f.text());
  });
  const out = h('textarea', { class: 'paste', rows: 4, readonly: true, id: 'export-text', placeholder: 'The exported save appears here (and downloads)', 'aria-label': 'Exported save' });
  const sel = h('select', { id: 'today-size' }, sizes.map((n) => h('option', { value: String(n), selected: settings.todaySize === n }, `${n} questions`)));
  sel.addEventListener('change', () => onSetting('todaySize', Number(sel.value)));
  const toggle = (key, label, sub) => {
    const box = h('input', { type: 'checkbox', checked: !!settings[key], id: `set-${key}` });
    box.addEventListener('change', () => onSetting(key, box.checked));
    controls[key] = box;
    return h('label', { class: 'row-check toggle', for: `set-${key}` }, box, h('span', {}, label, sub ? h('small', { class: 'block' }, sub) : null));
  };
  return h(
    'main',
    { class: 'settings' },
    back('Home', onBack),
    h('h1', {}, 'Settings'),
    storageOk ? null : h('p', { class: 'msg bad' }, 'This browser is blocking local storage: progress will not survive a reload. Export before you close.'),
    h(
      'section',
      { class: 'panel' },
      h('h2', { class: 'section-title' }, 'Study'),
      h('label', { class: 'row', for: 'today-size' }, h('span', {}, 'Today’s set'), sel),
      toggle('sound', 'Sound', 'A soft chime on a right answer'),
      toggle('haptics', 'Vibration', 'A tick on a right answer, where the phone supports it'),
    ),
    h(
      'section',
      { class: 'panel' },
      h('h2', { class: 'section-title' }, 'Export'),
      h('p', { class: 'hint' }, 'A full backup of your ENERGIZE 3 progress: every question, Cite-it, drill, practice exam, XP, badges and settings.'),
      h('button', { class: 'btn', type: 'button', id: 'export-state', onclick: () => { out.value = onExport(); } }, 'Export my progress'),
      out,
    ),
    h(
      'section',
      { class: 'panel' },
      h('h2', { class: 'section-title' }, 'Import'),
      h('p', { class: 'hint' }, 'Loads an exported ENERGIZE 3 save in place of the progress here. A save from ENERGIZE 2 or the interview-prep version is refused: ENERGIZE 3 tracks each question, not topic ratings.'),
      file,
      paste,
      h('button', { class: 'btn', type: 'button', id: 'import-paste', onclick: () => tryImport(paste.value) }, 'Import pasted save'),
      msg,
    ),
    earlier.length
      ? h(
          'section',
          { class: 'panel', id: 'earlier-panel' },
          h('h2', { class: 'section-title' }, 'Earlier records'),
          h('p', { class: 'hint' }, 'This browser still holds progress from earlier versions of ENERGIZE. This version doesn’t read it, change it or delete it. Download a copy to keep.'),
          h('ul', { class: 'earlier' }, earlier.map((r) => h('li', {}, h('button', { class: 'btn', type: 'button', id: `export-${r.id}`, onclick: () => { out.value = onDownloadEarlier(r); } }, `Download: ${r.label}`)))),
        )
      : null,
    h(
      'section',
      { class: 'panel' },
      h('h2', { class: 'section-title' }, 'Reset'),
      h('p', { class: 'hint' }, 'Clears your ENERGIZE 3 progress: every answer, XP, badges and practice exams. Earlier records are kept.'),
      h('button', { class: 'btn quiet', type: 'button', id: 'reset-progress', onclick: () => { if (confirm('Reset all ENERGIZE 3 progress? This cannot be undone (export first if you want a copy).')) onReset(); } }, 'Reset progress'),
    ),
    appPanel(pwa),
    h('p', { class: 'build tiny', id: 'build-info' }, buildInfo),
  );
}

// ---------- browse ----------

function highlightSnippet(text, q) {
  const i = text.toLowerCase().indexOf(q);
  if (i < 0) return text.slice(0, 120);
  const from = Math.max(0, i - 50);
  const pre = (from > 0 ? '…' : '') + text.slice(from, i);
  const hit = text.slice(i, i + q.length);
  const post = text.slice(i + q.length, i + q.length + 70) + '…';
  return [pre, h('mark', { class: 'hit' }, hit), post];
}

// A question's `source` ("Pre-action › Data center points to make") → the best heading: the
// longest heading path it starts with, else the first segment's heading.
export function findSource(source, docs) {
  const s = String(source || '').trim();
  let best = null;
  for (const [doc, d] of Object.entries(docs)) {
    for (const hd of d.headings) {
      const hit = s === hd.path || s.startsWith(`${hd.path} › `) || s === hd.text || s.startsWith(`${hd.text} › `);
      if (hit && (!best || hd.path.length > best.len)) best = { doc, id: hd.id, len: hd.path.length };
    }
  }
  return best;
}

export function browseScreen({ docs, onBack, target, backLabel = 'Back' }) {
  const tabs = { guide: 'Field guide', bcxp: 'BCxP' };
  let current = target?.doc || 'guide';
  const content = h('div', { class: 'doc' });
  const results = h('ul', { class: 'search-results' });
  const search = h('input', { type: 'search', class: 'field', placeholder: 'Search both guides', id: 'browse-search', autocomplete: 'off', enterkeyhint: 'search', 'aria-label': 'Search both guides' });
  const toc = h('details', { class: 'toc' }, h('summary', {}, 'Contents'));
  const tocList = h('ol', {});
  toc.append(tocList);
  const tabBtns = Object.entries(tabs).map(([k, label]) => h('button', { class: 'btn tab', type: 'button', onclick: () => show(k) }, label));

  function jump(id) {
    const el = content.querySelector(`#${CSS.escape(id)}`);
    if (!el) return;
    el.scrollIntoView({ block: 'start' });
    el.classList.remove('flash');
    void el.offsetWidth;
    el.classList.add('flash');
  }

  function show(doc, anchor) {
    current = doc;
    tabBtns.forEach((b, i) => {
      const on = Object.keys(tabs)[i] === doc;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', String(on));
    });
    content.replaceChildren(docs[doc].template.content.cloneNode(true));
    tocList.replaceChildren(
      ...docs[doc].headings
        .filter((x) => x.level >= 2 && x.level <= 3)
        .map((x) => h('li', { class: `lv${x.level}` }, h('a', { href: '#', onclick: (e) => { e.preventDefault(); toc.open = false; jump(x.id); } }, x.text))),
    );
    if (anchor) setTimeout(() => jump(anchor), 0);
    else window.scrollTo(0, 0);
  }

  search.addEventListener('input', () => {
    const q = search.value.trim().toLowerCase();
    results.replaceChildren();
    if (q.length < 2) return;
    let n = 0;
    for (const [doc, d] of Object.entries(docs)) {
      for (const sec of d.sections) {
        if (!sec.text.toLowerCase().includes(q)) continue;
        n++;
        results.append(
          h(
            'li',
            {},
            h('a', { href: '#', onclick: (e) => { e.preventDefault(); show(doc, sec.id); results.replaceChildren(); } }, `${tabs[doc]} › ${sec.path}`),
            h('p', { class: 'snip' }, highlightSnippet(sec.text.replace(/\s+/g, ' '), q)),
          ),
        );
      }
    }
    if (!n) results.append(h('li', { class: 'none' }, 'No match.'));
  });

  const root = h(
    'main',
    { class: 'browse' },
    h('div', { class: 'browse-bar' }, h('button', { class: 'btn back', type: 'button', id: 'browse-back', onclick: onBack }, `← ${backLabel}`), h('div', { class: 'tabs', role: 'group', 'aria-label': 'Guide' }, tabBtns)),
    search,
    results,
    toc,
    content,
  );
  show(current, target?.id);
  return root;
}
