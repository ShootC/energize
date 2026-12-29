// The BCxP practice exam screens: start (sizes and past results), one question at a time with
// flag and review, and the scored result by domain. The engine (src/engine/exam.js) draws and
// scores; these only draw. Practice only: a finished exam earns XP (2 per correct answer) and
// never changes the job questions' progress.

import { h } from './dom.js';
import { presentItem, weakestDomains, examClock, examSeconds, duration, EXAM_SIZES } from '../engine/exam.js';
import { formatDay } from '../engine/dates.js';
import { XP } from '../engine/progress.js';

const LETTERS = ['A', 'B', 'C', 'D'];
const share = (c, t) => (t ? Math.round((c / t) * 100) : 0);

// The time left on a run; the app redraws it every second (drawExamClock in app.js).
export function examClockEl(run) {
  const c = examClock(run.seconds, run.ids.length);
  return h('span', { class: `x-clock num${c.over ? ' over' : ''}`, id: 'x-clock', role: 'timer' }, c.text);
}

function domainOf(exam, id) {
  return exam.blueprint.domains.find((d) => d.id === id);
}

function taskLine(exam, item) {
  const d = domainOf(exam, item.domain);
  const t = d && d.tasks.find((x) => x.id === item.task);
  return `Domain ${item.domain} · ${d ? d.name : ''}${t ? ` — ${t.id}. ${t.text}` : ''}`;
}

function bar(value) {
  return h('span', { class: 'x-bar', 'aria-hidden': 'true' }, h('i', { style: { width: `${Math.round(Math.max(0, Math.min(1, value)) * 100)}%` } }));
}

// Per-domain scores in blueprint order.
function domainTable(exam, byDomain, id = 'x-domains') {
  return h(
    'table',
    { class: 'x-domains', id },
    h('thead', {}, h('tr', {}, h('th', {}, 'Domain'), h('th', { class: 'num' }, 'Score'), h('th', {}, ''))),
    h(
      'tbody',
      {},
      exam.blueprint.domains.map((d) => {
        const [c, t] = byDomain[d.id] || [0, 0];
        return h(
          'tr',
          { class: t ? '' : 'none' },
          h('td', {}, h('b', {}, `${d.id}. `), d.name, h('small', { class: 'block' }, `${d.weight}% of the exam`)),
          h('td', { class: 'num' }, t ? `${c}/${t}` : '—'),
          h('td', {}, t ? bar(c / t) : null),
        );
      }),
    ),
  );
}

// ---------- start ----------

export function examStartScreen({ exam, history = [], resume = null, onStart, onResume, onBack }) {
  const n = exam ? exam.items.length : 0;
  const last = history[history.length - 1];
  const sizeBtn = (key, label, sub) =>
    h('button', { class: `btn ${key === 'quick' ? 'primary' : ''} big`, type: 'button', id: `x-start-${key}`, disabled: !n, onclick: () => onStart(EXAM_SIZES[key]) }, label, h('small', { class: 'block' }, sub));
  return h(
    'main',
    { class: 'exam' },
    h('button', { class: 'btn back', type: 'button', id: 'x-back', onclick: onBack }, '← Exams'),
    h('h1', {}, 'BCxP practice exam'),
    h('p', { class: 'hint' }, "Original multiple-choice questions written from the BCxP guide and drawn to the ASHRAE blueprint's domain weights. No answers until you submit, like the real thing. Practice only: 2 XP per correct answer when you finish; your question progress doesn't change."),
    h('p', { class: 'hint', id: 'x-pace' }, "The clock allows a minute a question. That is a practice pace, not ASHRAE's limit: check ASHRAE's candidate materials for that. The clock stops when you pause or leave the app, and running over doesn't end the exam."),
    h('p', { class: 'hint', id: 'x-bank' }, n ? `${n} question${n === 1 ? '' : 's'} in the bank. Questions you haven't seen come first, then the ones you missed.${n < EXAM_SIZES.full ? ' Until the bank is bigger, an exam draws what it can and says which domains ran short.' : ''}` : 'No practice questions in this build yet.'),
    resume
      ? h('button', { class: 'btn primary huge', type: 'button', id: 'x-resume', onclick: onResume }, `Resume exam · ${Object.keys(resume.picks || {}).length} of ${resume.ids.length} answered · ${examClock(resume.seconds, resume.ids.length).text}`)
      : h('div', { class: 'actions stack' }, sizeBtn('quick', `Quick · ${EXAM_SIZES.quick} questions`, '30 minutes'), sizeBtn('full', `Full · ${EXAM_SIZES.full} questions`, '2 hours · the blueprint’s 120, domain for domain')),
    history.length
      ? h(
          'section',
          { class: 'panel', id: 'x-history' },
          h('h2', { class: 'section-title' }, 'Your results'),
          h(
            'ul',
            { class: 'x-history' },
            [...history].reverse().slice(0, 5).map((r) => h('li', {}, h('span', {}, formatDay(r.date)), h('span', { class: 'num' }, `${r.size} q`), h('b', { class: 'num' }, `${share(r.correct, r.total)}%`), h('span', { class: 'num' }, `${r.correct}/${r.total}`))),
          ),
          last ? h('h3', { class: 'x-sub' }, 'Last exam by domain') : null,
          last ? domainTable(exam, last.byDomain, 'x-last-domains') : null,
        )
      : null,
  );
}

// ---------- one question ----------

export function examQuestionScreen({ exam, run, item, onPick, onFlag, onMove, onReview, onPause }) {
  const i = run.index;
  const total = run.ids.length;
  const shown = presentItem(item, run.seed);
  const picked = run.picks[item.id];
  const flagged = (run.flagged || []).includes(item.id);
  const answered = Object.keys(run.picks).length;
  const options = shown.options.map((text, k) => {
    const orig = shown.order[k];
    const on = picked === orig;
    return h(
      'button',
      { class: `x-option${on ? ' on' : ''}`, type: 'button', 'aria-pressed': String(on), 'data-k': String(k), onclick: () => onPick(item.id, orig) },
      h('span', { class: 'x-letter' }, LETTERS[k]),
      h('span', {}, text),
    );
  });
  const last = i === total - 1;
  return h(
    'main',
    { class: 'exam exam-q' },
    h(
      'div',
      { class: 'progress' },
      h('div', { class: 'progress-top' }, h('div', { class: 'progress-label num', id: 'x-count' }, `Question ${i + 1} of ${total}`), examClockEl(run), h('button', { class: 'btn ghost small', type: 'button', id: 'x-pause', onclick: onPause }, 'Pause')),
      h('div', { class: 'x-progress', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(total), 'aria-valuenow': String(answered) }, h('i', { style: { width: `${(answered / total) * 100}%` } })),
    ),
    h('h2', { class: 'prompt x-stem' }, item.stem),
    h('div', { class: 'x-options', role: 'group', 'aria-label': 'Answers' }, options),
    h(
      'div',
      { class: 'x-nav' },
      h('button', { class: 'btn', type: 'button', id: 'x-prev', disabled: i === 0, onclick: () => onMove(i - 1) }, '← Back'),
      h('button', { class: `btn quiet${flagged ? ' on' : ''}`, type: 'button', id: 'x-flag', 'aria-pressed': String(flagged), onclick: () => onFlag(item.id) }, flagged ? 'Flagged' : 'Flag'),
      last
        ? h('button', { class: 'btn primary', type: 'button', id: 'x-review', onclick: onReview }, 'Review')
        : h('button', { class: 'btn primary', type: 'button', id: 'x-next', onclick: () => onMove(i + 1) }, 'Next →'),
    ),
    last ? null : h('p', { class: 'hint center' }, h('a', { href: '#', id: 'x-review-link', onclick: (e) => { e.preventDefault(); onReview(); } }, 'Review all and submit')),
  );
}

// ---------- review before submitting ----------

export function examReviewScreen({ run, onJump, onSubmit, onBack }) {
  const flagged = new Set(run.flagged || []);
  const open = run.ids.filter((id) => run.picks[id] == null).length;
  const grid = run.ids.map((id, k) =>
    h('button', { class: `x-cell${run.picks[id] != null ? ' done' : ''}${flagged.has(id) ? ' flag' : ''}`, type: 'button', 'aria-label': `Question ${k + 1}${run.picks[id] != null ? ', answered' : ', not answered'}${flagged.has(id) ? ', flagged' : ''}`, onclick: () => onJump(k) }, String(k + 1)),
  );
  const submit = h('button', { class: 'btn primary big', type: 'button', id: 'x-submit' }, 'Submit exam');
  submit.addEventListener('click', () => {
    if (open && !confirm(`${open} question${open === 1 ? ' is' : 's are'} not answered and will count as wrong. Submit anyway?`)) return;
    onSubmit();
  });
  return h(
    'main',
    { class: 'exam exam-review' },
    h('button', { class: 'btn back', type: 'button', onclick: onBack }, '← Back to the question'),
    h('div', { class: 'x-review-top' }, h('h1', {}, 'Review'), examClockEl(run)),
    h('p', { class: 'hint', id: 'x-open' }, `${run.ids.length - open} of ${run.ids.length} answered${open ? ` · ${open} open` : ''}${flagged.size ? ` · ${flagged.size} flagged` : ''}. Tap a number to go back to it.`),
    h('div', { class: 'x-grid' }, grid),
    h('div', { class: 'legend' }, h('span', {}, h('i', { class: 'sw x-done' }), 'answered'), h('span', {}, h('i', { class: 'sw x-flag' }), 'flagged'), h('span', {}, h('i', { class: 'sw x-open' }), 'open')),
    h('div', { class: 'actions stack' }, submit),
  );
}

// ---------- result ----------

export function examResultScreen({ exam, result, run, onSource, onAgain, onHome }) {
  const byId = new Map(exam.items.map((q) => [q.id, q]));
  const weak = weakestDomains(exam, result.byDomain).filter((d) => d.share < 1).slice(0, 2);
  const shortNote = Object.entries(run.short || {}).filter(([, n]) => n > 0);
  const missed = result.missed.map((id) => byId.get(id)).filter(Boolean);
  return h(
    'main',
    { class: 'exam exam-result' },
    h('h1', {}, 'Practice exam result'),
    h('p', { class: 'x-score num', id: 'x-score' }, `${share(result.correct, result.total)}%`),
    h('p', { class: 'center' }, `${result.correct} of ${result.total} correct${run.seconds ? ` · ${duration(run.seconds)} of ${duration(examSeconds(run.ids.length))}` : ''}`),
    shortNote.length ? h('p', { class: 'hint center' }, `The bank ran short in ${shortNote.map(([d, n]) => `Domain ${d} (${n})`).join(', ')}, so this exam had ${run.ids.length} questions.`) : null,
    h('p', { class: 'hint center', id: 'x-xp' }, `Practice only: +${result.correct * XP.examItem} XP (${XP.examItem} per correct answer); your question progress doesn't change.`),
    h('section', { class: 'panel' }, h('h2', { class: 'section-title' }, 'By domain'), domainTable(exam, result.byDomain)),
    weak.length
      ? h(
          'section',
          { class: 'panel', id: 'x-weak' },
          h('h2', { class: 'section-title' }, 'Study next'),
          h('ul', { class: 'x-weak' }, weak.map((d) => h('li', {}, h('b', {}, `Domain ${d.id}. ${d.name}`), ` — ${d.correct}/${d.total}, ${d.weight}% of the exam `, h('a', { href: '#', onclick: (e) => { e.preventDefault(); onSource(`Domain ${d.id} — ${d.name}`); } }, 'read it')))),
        )
      : null,
    missed.length
      ? h(
          'section',
          { class: 'panel', id: 'x-missed' },
          h('h2', { class: 'section-title' }, `Missed (${missed.length})`),
          h(
            'ul',
            { class: 'x-missed' },
            missed.map((q) => {
              const mine = run.picks[q.id];
              return h(
                'li',
                {},
                h('p', { class: 'tiny' }, taskLine(exam, q)),
                h('p', { class: 'x-stem-small' }, q.stem),
                h('p', { class: 'x-yours' }, mine == null ? 'Not answered' : `Yours: ${q.options[mine]}`),
                h('p', { class: 'x-right' }, `Answer: ${q.options[q.answer]}`),
                h('p', { class: 'hint' }, q.rationale),
                h('a', { href: '#', onclick: (e) => { e.preventDefault(); onSource(q.source); } }, q.source),
              );
            }),
          ),
        )
      : h('p', { class: 'hint center' }, 'No misses.'),
    h('div', { class: 'actions stack' }, h('button', { class: 'btn primary big', type: 'button', id: 'x-again', onclick: onAgain }, 'Another exam'), h('button', { class: 'btn', type: 'button', id: 'x-home', onclick: onHome }, 'Home')),
  );
}
