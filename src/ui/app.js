// ENERGIZE app controller: boot, state, the question sets, drills, exams and screen routing.
// Every rule lives in src/engine; this file only wires it to the DOM.

import { mount, vibrate, chime, toast, h } from './dom.js';
import { setupPwa, promptInstall } from './pwa.js';
import { homeScreen, reviewEmptyScreen, examsScreen, progressScreen, settingsScreen, browseScreen, findSource } from './screens.js';
import { questionScreen, summaryScreen } from './question.js';
import { drillBooksScreen, drillModesScreen, drillQuestionScreen, drillSummaryScreen } from './drills.js';
import { examStartScreen, examQuestionScreen, examReviewScreen, examResultScreen } from './exam.js';
import { isIsoDate, localToday } from '../engine/dates.js';
import { gradeAnswer, citeMatches, citePlan } from '../engine/qgrade.js';
import { levelInfo, levelFor, titleFor, streakOf, outlineMastery } from '../engine/progress.js';
import { buildToday, taskSet, reviewSet, dueIds, nextDue, drillBooks, drillRound, bookCleared, drillKey, drillable, TODAY_SIZES } from '../engine/select.js';
import { BADGES, newBadges, totals, badgeById } from '../engine/badges.js';
import { buildExam, scoreExam, examClock, trackHistory } from '../engine/exam.js';
import {
  createState, load, save, clear, recordAnswer, recordCite, citeSection, closeCite, recordDrill, recordExam, finishToday, markReviewCleared, awardBadges, exportState, importJson, earlierRecords,
} from '../engine/state.js';

// today is read from the clock every time: the installed app can stay open for days.
const app = {
  fixedDate: null,
  get today() {
    return this.fixedDate || localToday();
  },
};
const SET_NAME = { today: 'Today', task: 'task practice', review: 'Review', one: 'practice' };

function memoryStorage() {
  const m = new Map();
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) };
}

function pickStorage() {
  try {
    const k = '__energize_probe__';
    window.localStorage.setItem(k, '1');
    window.localStorage.removeItem(k);
    return { storage: window.localStorage, ok: true };
  } catch {
    return { storage: memoryStorage(), ok: false };
  }
}

function readData() {
  return JSON.parse(document.getElementById('energize-data').textContent);
}

// QA overrides, never saved: ?date=2026-12-12 sets today's date; ?seed=<text> fixes the
// practice exam's draw; ?q=<question id> opens that question (its whole chain) as a set.
function params() {
  const p = new URLSearchParams(location.search);
  const d = p.get('date');
  return { fixedDate: d && isIsoDate(d) ? d : null, examSeed: p.get('seed') || null, devQuestion: p.get('q') || null };
}

function persist() {
  try {
    save(app.storage, app.state);
  } catch (e) {
    console.warn('save failed', e);
  }
}

// Text with a space between every text node, so table cells don't run together.
function spacedText(node) {
  const walker = node.ownerDocument.createTreeWalker(node, NodeFilter.SHOW_TEXT);
  const parts = [];
  while (walker.nextNode()) parts.push(walker.currentNode.nodeValue);
  return parts.join(' ').replace(/\s+/g, ' ');
}

function docSections(template, headings) {
  const pathById = new Map(headings.map((x) => [x.id, x.path]));
  const sections = [];
  let cur = null;
  for (const node of template.content.children) {
    if (/^H[1-4]$/.test(node.tagName)) {
      cur = { id: node.id, path: pathById.get(node.id) || node.textContent, text: node.textContent };
      sections.push(cur);
    } else if (cur) cur.text += ` ${spacedText(node)}`;
  }
  return sections;
}

// The search index over the guides is built the first time Browse opens.
function ensureDocIndex() {
  for (const d of Object.values(app.docs)) if (!d.sections) d.sections = docSections(d.template, d.headings);
  return app.docs;
}

function boot() {
  app.data = readData();
  app.root = document.getElementById('app');
  const { storage, ok } = pickStorage();
  app.storage = storage;
  app.storageOk = ok;
  Object.assign(app, params());

  app.questions = app.data.questions;
  app.qById = new Map(app.questions.map((q) => [q.id, q]));
  app.chains = new Map();
  for (const q of app.questions) if (q.chain) app.chains.set(q.chain.id, [...(app.chains.get(q.chain.id) || []), q].sort((a, b) => a.chain.step - b.chain.step));
  app.tasks = new Map();
  for (const d of app.data.outline.domains) for (const t of d.tasks) app.tasks.set(t.id, { ...t, domain: d.id });
  app.lookups = app.data.lookups;
  app.lookupById = new Map(app.lookups.map((e) => [e.id, e]));
  app.docs = {};
  for (const doc of ['guide', 'bcxp']) app.docs[doc] = { template: document.getElementById(`doc-${doc}`), headings: app.data.docs[doc].headings, sections: null };
  app.openDomains = new Set();

  const loaded = load(app.storage, { today: app.today });
  app.state = loaded.state;
  app.setAside = loaded.setAside;
  persist();
  window.energize = app; // debugging / headless checks
  app.go = go;
  document.addEventListener('visibilitychange', redrawOnNewDay);
  document.addEventListener('visibilitychange', examClockOnVisibility);
  window.addEventListener('focus', redrawOnNewDay);
  app.updateReady = false;
  app.pwa = setupPwa({
    onUpdateReady: () => {
      app.updateReady = true;
      // Never mid-question: only the home screen carries the note.
      if (app.route === 'home') home();
    },
    onInstallable: () => {
      if (app.route === 'settings') settings();
    },
  });
  const devQ = app.devQuestion && app.qById.get(app.devQuestion);
  if (devQ) return startSet('one', { ids: unitOf(devQ), replace: true });
  go('home');
  app.bootMs = Math.round(performance.now());
}

// Back on screen on a later day: redraw the screens that show what is due and the streak.
function redrawOnNewDay() {
  if (document.visibilityState !== 'visible' || app.shownOn === app.today) return;
  app.shownOn = app.today;
  if (['home', 'review-empty', 'progress'].includes(app.route)) go(app.route);
}

// ---------- routing ----------

function go(route, arg) {
  stopExamClock();
  app.route = route;
  app.shownOn = app.today;
  window.scrollTo(0, 0);
  const screens = { home, set: showSet, summary, review: () => startSet('review'), 'review-empty': reviewEmpty, drills, exams, exam, browse, progress, settings };
  (screens[route] || home)(arg);
}

// After anything that earns XP: the XP toast, a level-up, new badges.
function gained(prevXp, xp) {
  if (xp) toast(`+${xp} XP`, 'xp');
  const before = levelFor(prevXp);
  const after = levelFor(app.state.xp);
  if (after > before) toast(`Level up: ${after} · ${titleFor(after)}`, 'level');
  const ids = newBadges(app.state, badgeCtx());
  if (ids.length) {
    app.state = awardBadges(app.state, ids, app.today);
    for (const id of ids) toast(`Badge: ${badgeById(id).name}`, 'badge');
  }
}
const badgeCtx = () => ({ questions: app.questions, outline: app.data.outline, lookups: app.lookups, today: app.today });
const recs = () => ({ questions: app.questions, recs: app.state.q, today: app.today });
const cheer = () => {
  vibrate(app.state.settings.haptics);
  chime(app.state.settings.sound);
};

// ---------- home ----------

function home() {
  const st = app.state;
  const due = dueIds(app.questions, st.q, app.today).length;
  let primary;
  if (st.current) {
    const c = st.current;
    primary = { label: `Resume ${SET_NAME[c.kind]} · question ${Math.min(c.index + 1, c.ids.length)} of ${c.ids.length}`, onClick: () => go('set'), sub: c.kind === 'task' ? `Task ${c.task}` : null };
  } else {
    const t = buildToday({ ...recs(), outline: app.data.outline, size: st.settings.todaySize });
    const done = st.todayDone === app.today;
    primary = t.ids.length
      ? {
          label: `${done ? 'Another set' : 'Today'} · ${t.ids.length} question${t.ids.length === 1 ? '' : 's'} · ${t.due} due`,
          onClick: () => startSet('today'),
          sub: done ? 'Today’s set is done. Another set takes the next questions.' : 'Due questions first, then new ones across the outline.',
        }
      : { label: 'No questions in this build yet.' };
  }
  const notes = [];
  if (app.data.sample.questions) notes.push(`Sample bank: ${app.questions.length} questions${app.data.sample.lookups ? ` and ${app.lookups.length} lookups` : ''}; the full bank comes in later steps.`);
  mount(
    app.root,
    app.setAside ? h('p', { class: 'msg bad', id: 'set-aside-note' }, 'Your saved progress could not be read, so ENERGIZE started fresh. The old save is kept: Settings → Earlier records.') : null,
    homeScreen({
      level: levelInfo(st.xp),
      streak: streakOf(st.days, app.today),
      today: app.today,
      devDate: !!app.fixedDate,
      sampleNote: notes.join(' '),
      primary,
      nav: { reviewDue: due, examResume: !!st.currentExam },
      domains: outlineMastery(app.data.outline, app.questions, st.q),
      openDomains: app.openDomains,
      updateReady: app.updateReady,
      onReload: () => location.reload(),
      onSettings: () => go('settings'),
      onToggleDomain: (id, open) => (open ? app.openDomains.add(id) : app.openDomains.delete(id)),
      onTask: (task) => startSet('task', { task }),
      go,
    }),
  );
}

// ---------- question sets ----------

// A question's unit: its whole chain, in step order, or just itself.
function unitOf(q) {
  return q.chain ? (app.chains.get(q.chain.id) || [q]).map((x) => x.id) : [q.id];
}

function chainInfo(q) {
  if (!q.chain) return null;
  const steps = app.chains.get(q.chain.id) || [q];
  const first = steps.find((x) => x.chain.step === 1);
  return { step: q.chain.step, of: steps.length, lead: first && first.lead ? first.lead : null };
}

// Close any Cite-it left open on the section step (the player moved on).
function closeOpenCites(ids) {
  for (const id of ids) if (app.state.cite[id] && app.state.cite[id].open) app.state = closeCite(app.state, id);
}

function startSet(kind, opts = {}) {
  const cur = app.state.current;
  if (cur && !opts.replace && Object.keys(cur.answers).length && cur.index < cur.ids.length) {
    if (!confirm(`Leave the ${SET_NAME[cur.kind]} set you are in the middle of? Your answers so far are saved.`)) return go('home');
  }
  let ids = [];
  if (kind === 'today') ids = buildToday({ ...recs(), outline: app.data.outline, size: app.state.settings.todaySize }).ids;
  else if (kind === 'task') ids = taskSet({ ...recs(), task: opts.task }).ids;
  else if (kind === 'review') ids = reviewSet(recs()).ids;
  else ids = opts.ids || [];
  if (!ids.length) return go(kind === 'review' ? 'review-empty' : 'home');
  if (cur) closeOpenCites(cur.ids);
  app.state.current = { kind, task: opts.task || null, date: app.today, ids, index: 0, answers: {}, start: { xp: app.state.xp, badges: Object.keys(app.state.badges) } };
  persist();
  go('set');
}

function showSet(arg = {}) {
  const c = app.state.current;
  if (!c) return go('home');
  if (c.index >= c.ids.length) return finishSet();
  const q = app.qById.get(c.ids[c.index]);
  if (!q) {
    // The bank changed under a saved set: drop the question that is gone.
    c.ids.splice(c.index, 1);
    persist();
    return showSet(arg);
  }
  const answer = c.answers[q.id] || null;
  mount(
    app.root,
    questionScreen({
      q,
      k: c.index + 1,
      n: c.ids.length,
      kind: c.kind,
      chain: chainInfo(q),
      task: app.tasks.get(q.task),
      books: app.data.books,
      answer,
      citeRec: app.state.cite[q.id] || null,
      seed: c.date,
      nextLabel: c.index + 1 >= c.ids.length ? 'Finish' : 'Next',
      onCheck: (response) => checkAnswer(q, response),
      onCite: (step, typed) => citeStep(q, step, typed),
      onCiteSkip: () => citeSkip(q),
      onNext: nextQuestion,
      onQuit: quitSet,
      onSource: (src) => go('browse', { source: src, back: 'set' }),
    }),
  );
  if (arg.focus) {
    const el = document.querySelector(arg.focus);
    if (el) {
      el.scrollIntoView({ block: 'nearest' });
      el.focus({ preventScroll: true });
    }
  } else if (arg.at) document.querySelector(arg.at)?.scrollIntoView({ block: 'start' });
}

function checkAnswer(q, response) {
  const g = gradeAnswer(q, response);
  if (g.invalid) return g;
  const prev = app.state.xp;
  const r = recordAnswer(app.state, { q, ok: g.ok, date: app.today });
  app.state = r.state;
  app.state.current.answers[q.id] = { ok: g.ok, response, xp: r.xp, grade: g };
  gained(prev, r.xp);
  persist();
  if (g.ok) cheer();
  showSet({ focus: '#q-result-head' });
  return g;
}

function citeStep(q, step, typed) {
  const plan = citePlan(q, app.data.books);
  const a = app.state.current.answers[q.id];
  a.cite = { ...(a.cite || {}), started: true, [step === 'ch' ? 'chTyped' : 'secTyped']: typed };
  const prev = app.state.xp;
  const r =
    step === 'ch'
      ? recordCite(app.state, { qid: q.id, ch: citeMatches(typed, plan.ch), date: app.today, more: !plan.chapterOnly })
      : citeSection(app.state, { qid: q.id, sec: citeMatches(typed, plan.sec) });
  app.state = r.state;
  gained(prev, r.xp);
  persist();
  if (r.xp) cheer();
  showSet({ focus: app.state.cite[q.id] && app.state.cite[q.id].open ? '#cite-sec' : '#cite-head' });
}

function citeSkip(q) {
  const a = app.state.current.answers[q.id];
  if (app.state.cite[q.id] && app.state.cite[q.id].open) app.state = closeCite(app.state, q.id);
  else a.cite = { ...(a.cite || {}), skipped: true };
  persist();
  showSet({ focus: '#cite-head' });
}

function nextQuestion() {
  const c = app.state.current;
  closeOpenCites([c.ids[c.index]]);
  app.state.current.index++;
  persist();
  window.scrollTo(0, 0);
  showSet();
}

function quitSet() {
  const c = app.state.current;
  const mid = c && Object.keys(c.answers).length > 0 && c.index < c.ids.length;
  if (mid && !confirm('Quit this set? Your answers so far are saved.')) return;
  if (c) closeOpenCites(c.ids);
  app.state.current = null;
  persist();
  go('home');
}

function finishSet() {
  const c = app.state.current;
  const answered = c.ids.filter((id) => c.answers[id]);
  const prev = app.state.xp;
  let bonus = 0;
  if (c.kind === 'today' && answered.length === c.ids.length) {
    const r = finishToday(app.state, app.today);
    app.state = r.state;
    bonus = r.xp;
  }
  if (c.kind === 'review' && !dueIds(app.questions, app.state.q, app.today).length) app.state = markReviewCleared(app.state, app.today);
  gained(prev, bonus);
  app.summary = {
    kind: c.kind,
    task: c.task,
    right: answered.filter((id) => c.answers[id].ok).length,
    total: answered.length,
    xp: app.state.xp - c.start.xp,
    bonus,
    levelBefore: levelFor(c.start.xp),
    levelAfter: levelFor(app.state.xp),
    badges: Object.keys(app.state.badges).filter((id) => !c.start.badges.includes(id)),
    misses: answered.filter((id) => !c.answers[id].ok),
  };
  app.state.current = null;
  persist();
  go('summary');
}

function summary() {
  if (!app.summary) return go('home');
  mount(
    app.root,
    summaryScreen({
      summary: app.summary,
      questionById: (id) => app.qById.get(id),
      levelInfoAfter: levelInfo(app.state.xp),
      badgeList: BADGES,
      dueNow: dueIds(app.questions, app.state.q, app.today).length,
      onHome: () => go('home'),
      onReview: () => startSet('review'),
      onSource: (src) => go('browse', { source: src, back: 'summary' }),
    }),
  );
}

function reviewEmpty() {
  mount(app.root, reviewEmptyScreen({ next: nextDue(app.questions, app.state.q, app.today), onBack: () => go('home') }));
}

// ---------- lookup drills ----------

function bookList() {
  return drillBooks(app.lookups, app.data.books).map((b) => ({ ...b, cleared: bookCleared(app.lookups, b.id, app.state.drills) }));
}

function drills(arg = {}) {
  const view = arg.view || 'books';
  if (view === 'question') return showDrill();
  if (view === 'summary') return drillDone();
  const books = bookList();
  const book = arg.book && books.find((b) => b.id === arg.book);
  if (view === 'modes' && book) {
    const own = app.lookups.filter((e) => e.book === book.id);
    const right = (mode) => own.filter((e) => drillable(e, mode) && app.state.drills[drillKey(e, mode)] && app.state.drills[drillKey(e, mode)].ok).length;
    return mount(app.root, drillModesScreen({ book, stats: { ch: { right: right('ch') }, sec: { right: right('sec') } }, onMode: (mode) => startDrill(book.id, mode), onBack: () => go('drills') }));
  }
  mount(app.root, drillBooksScreen({ books, onBook: (id) => go('drills', { view: 'modes', book: id }), onBack: () => go('home') }));
}

function startDrill(book, mode) {
  const ids = drillRound({ lookups: app.lookups, book, mode, recs: app.state.drills, today: app.today });
  if (!ids.length) return go('drills', { view: 'modes', book });
  app.drill = { book, mode, ids, index: 0, answers: {}, xp0: app.state.xp, cleared0: bookCleared(app.lookups, book, app.state.drills) };
  go('drills', { view: 'question' });
}

function showDrill(focus = null) {
  const d = app.drill;
  if (!d) return go('drills');
  if (d.index >= d.ids.length) return drillDone();
  const entry = app.lookupById.get(d.ids[d.index]);
  const book = bookList().find((b) => b.id === d.book);
  mount(
    app.root,
    drillQuestionScreen({
      book,
      mode: d.mode,
      entry,
      k: d.index + 1,
      n: d.ids.length,
      answer: d.answers[entry.id] || null,
      onCheck: (typed) => {
        const ok = citeMatches(typed, d.mode === 'sec' ? entry.sec : entry.ch);
        const prev = app.state.xp;
        const r = recordDrill(app.state, { entry, mode: d.mode, ok, date: app.today });
        app.state = r.state;
        d.answers[entry.id] = { typed, ok, xp: r.xp };
        gained(prev, r.xp);
        persist();
        if (ok) cheer();
        showDrill('#d-result-head');
      },
      onNext: () => {
        d.index++;
        window.scrollTo(0, 0);
        showDrill();
      },
      onQuit: () => {
        app.drill = null;
        go('drills', { view: 'modes', book: d.book });
      },
    }),
  );
  if (focus) document.querySelector(focus)?.focus();
}

function drillDone() {
  const d = app.drill;
  if (!d) return go('drills');
  const book = bookList().find((b) => b.id === d.book);
  const answered = d.ids.filter((id) => d.answers[id]);
  mount(
    app.root,
    drillSummaryScreen({
      book,
      mode: d.mode,
      right: answered.filter((id) => d.answers[id].ok).length,
      total: answered.length,
      xp: app.state.xp - d.xp0,
      misses: answered.filter((id) => !d.answers[id].ok).map((id) => app.lookupById.get(id)),
      cleared: !d.cleared0 && book.cleared,
      onAgain: () => startDrill(d.book, d.mode),
      onBooks: () => go('drills'),
      onHome: () => go('home'),
    }),
  );
}

// ---------- exams ----------

// The track the build's exam (data.exam) belongs to; every result is saved under its track.
const EXAM_TRACK = 'bcxp';

function exams() {
  const tracks = (app.data.outline.exams || []).map((x) => {
    const ready = x.status === 'ready' && x.id === EXAM_TRACK && !!app.data.exam;
    const last = trackHistory(app.state.examHistory, x.id).at(-1);
    return {
      id: x.id,
      name: x.name,
      ready,
      items: ready ? app.data.exam.items.length : 0,
      resume: ready && !!app.state.currentExam,
      last: ready && last ? { date: last.date, size: last.size, share: last.total ? Math.round((last.correct / last.total) * 100) : 0 } : null,
    };
  });
  mount(app.root, examsScreen({ tracks, onTrack: () => go('exam'), onBack: () => go('home') }));
}

// The exam clock runs while a question or the review is on screen; pausing, leaving the exam or
// hiding the app stops it. Time is added every second, a few seconds at most each time, so a
// computer that slept with the exam open doesn't lose the night.
const EXAM_TICK_MAX = 5;

function addExamTime() {
  const run = app.state.currentExam;
  const now = performance.now();
  if (run) run.seconds = (run.seconds || 0) + Math.min(EXAM_TICK_MAX, (now - app.examT0) / 1000);
  app.examT0 = now;
}

function startExamClock() {
  app.examT0 = performance.now();
  app.examTimer = setInterval(() => {
    addExamTime();
    const run = app.state.currentExam;
    const el = document.getElementById('x-clock');
    if (!run || !el) return;
    const c = examClock(run.seconds, run.ids.length);
    el.textContent = c.text;
    el.classList.toggle('over', c.over);
  }, 1000);
}

function stopExamClock() {
  if (!app.examTimer) return false;
  clearInterval(app.examTimer);
  app.examTimer = null;
  addExamTime();
  persist();
  return true;
}

function examClockOnVisibility() {
  if (document.visibilityState === 'hidden') app.examClockHeld = stopExamClock();
  else if (app.examClockHeld) {
    app.examClockHeld = false;
    startExamClock();
  }
}

function exam(arg = {}) {
  const ex = app.data.exam;
  const run = app.state.currentExam;
  const view = arg.view || (run ? 'question' : 'start');
  const history = trackHistory(app.state.examHistory, EXAM_TRACK);
  if (!ex) return mount(app.root, examStartScreen({ exam: null, onBack: () => go('exams') }));
  if (view === 'result' && app.examResult) return examResult();
  if (view === 'start' || !run) {
    return mount(
      app.root,
      examStartScreen({
        exam: ex,
        history,
        resume: run,
        onStart: (size) => {
          const seed = app.examSeed || `${app.today}:${history.length}`;
          const drawn = buildExam(ex, { size, seed, history });
          app.state.currentExam = { track: EXAM_TRACK, ...drawn, picks: {}, flagged: [], index: 0, seconds: 0, startedOn: app.today };
          persist();
          go('exam', { view: 'question' });
        },
        onResume: () => go('exam', { view: 'question' }),
        onBack: () => go('exams'),
      }),
    );
  }
  if (view === 'review') {
    mount(
      app.root,
      examReviewScreen({
        run,
        onJump: (k) => {
          run.index = k;
          persist();
          go('exam', { view: 'question' });
        },
        onSubmit: submitExam,
        onBack: () => go('exam', { view: 'question' }),
      }),
    );
    return startExamClock();
  }
  const item = ex.items.find((q) => q.id === run.ids[run.index]);
  if (!item) {
    // The bank changed under a saved exam: start over.
    app.state.currentExam = null;
    persist();
    return go('exam', { view: 'start' });
  }
  const redraw = () => go('exam', { view: 'question' });
  mount(
    app.root,
    examQuestionScreen({
      exam: ex,
      run,
      item,
      onPick: (id, orig) => {
        run.picks[id] = orig;
        persist();
        redraw();
      },
      onFlag: (id) => {
        const f = new Set(run.flagged || []);
        if (f.has(id)) f.delete(id);
        else f.add(id);
        run.flagged = [...f];
        persist();
        redraw();
      },
      onMove: (k) => {
        run.index = Math.max(0, Math.min(run.ids.length - 1, k));
        persist();
        redraw();
      },
      onReview: () => go('exam', { view: 'review' }),
      onPause: () => go('home'),
    }),
  );
  startExamClock();
}

function submitExam() {
  stopExamClock();
  const ex = app.data.exam;
  const run = app.state.currentExam;
  const result = scoreExam(ex, run.ids, run.picks);
  const prev = app.state.xp;
  const r = recordExam(app.state, { track: run.track || EXAM_TRACK, date: app.today, size: run.size, seconds: Math.round(run.seconds || 0), correct: result.correct, total: result.total, byDomain: result.byDomain, answers: result.answers });
  app.state = r.state;
  app.state.currentExam = null;
  gained(prev, r.xp);
  persist();
  app.examResult = { result, run };
  examResult();
}

function examResult() {
  const { result, run } = app.examResult;
  mount(
    app.root,
    examResultScreen({
      exam: app.data.exam,
      result,
      run,
      onSource: (src) => go('browse', { source: src, back: 'exam' }),
      onAgain: () => {
        app.examResult = null;
        go('exam', { view: 'start' });
      },
      onHome: () => {
        app.examResult = null;
        go('home');
      },
    }),
  );
  window.scrollTo(0, 0);
}

// ---------- browse, progress, settings ----------

function browse(arg = {}) {
  const docs = ensureDocIndex();
  const target = arg.source ? findSource(arg.source, docs) : null;
  const back = { set: ['set', 'Question', { at: '#q-result' }], exam: ['exam', 'Result', { view: 'result' }], summary: ['summary', 'Summary'] }[arg.back] || ['home', 'Home'];
  mount(app.root, browseScreen({ docs, target, backLabel: back[1], onBack: () => go(back[0], back[2]) }));
}

function progress() {
  mount(
    app.root,
    progressScreen({
      level: levelInfo(app.state.xp),
      streak: streakOf(app.state.days, app.today),
      totals: totals(app.state),
      badges: BADGES.map((b) => ({ ...b, date: app.state.badges[b.id] || null })),
      domains: outlineMastery(app.data.outline, app.questions, app.state.q),
      onTask: (task) => startSet('task', { task }),
      onBack: () => go('home'),
    }),
  );
}

function download(name, text) {
  try {
    const url = URL.createObjectURL(new Blob([text], { type: 'application/json' }));
    const a = h('a', { href: url, download: name });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  } catch (e) {
    console.warn('download failed; use the text box', e);
  }
}

function settings() {
  const b = app.data.build;
  mount(
    app.root,
    settingsScreen({
      settings: app.state.settings,
      sizes: TODAY_SIZES,
      earlier: earlierRecords(app.storage),
      storageOk: app.storageOk,
      pwa: {
        served: app.pwa.served,
        standalone: app.pwa.standalone,
        canInstall: !!app.pwa.installPrompt,
        onInstall: () => promptInstall(app.pwa).then(() => settings()),
      },
      buildInfo: `Build ${b.time} · v${b.version || '?'} · ${app.questions.length} questions${app.data.sample.questions ? ' (sample)' : ''} · ${app.lookups.length} lookups${app.data.sample.lookups ? ' (sample)' : ''} · ${app.data.exam ? app.data.exam.items.length : 0} exam questions`,
      onSetting: (k, v) => {
        app.state.settings = { ...app.state.settings, [k]: v };
        persist();
      },
      onExport: () => {
        const text = exportState(app.state);
        download(`energize-3-progress-${app.today}.json`, text);
        return text;
      },
      onImport: (text) => {
        app.state = importJson(text);
        persist();
        const t = totals(app.state);
        return { message: `Loaded: ${t.answered} answers, ${app.state.xp} XP, ${Object.keys(app.state.badges).length} badges.`, settings: app.state.settings };
      },
      onDownloadEarlier: (r) => {
        download(`${r.file}-${app.today}.json`, r.raw);
        return r.raw;
      },
      onReset: () => {
        clear(app.storage);
        app.state = createState({ today: app.today });
        app.setAside = null;
        persist();
        go('home');
      },
      onBack: () => go('home'),
    }),
  );
}

export function start() {
  try {
    boot();
  } catch (e) {
    console.error(e);
    const el = document.getElementById('app');
    if (el) el.textContent = `ENERGIZE failed to start: ${e && e.message}`;
  }
}
