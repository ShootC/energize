// The question screen (all four types, chains, the result, Cite-it) and the set summary.
// The engine grades (src/engine/qgrade.js) and records (src/engine/state.js); these only draw.
// Every control is a native input or button, so the screen works by keyboard and screen reader.

import { h, bar, plural } from './dom.js';
import { shownOrder, citePlan } from '../engine/qgrade.js';
import { formatDay } from '../engine/dates.js';

const KIND_LABEL = { know: 'Know it', lookup: 'Look it up' };
const SET_LABEL = { today: 'Today', task: 'Task practice', review: 'Review', one: 'Practice' };
const fmtNum = (n) => (Number.isInteger(n) ? n.toLocaleString('en-US') : String(n));
// Inches are read as fractions on site: 0.125 in. shows as 1/8 in., 1.5 in. as 1 1/2 in.
function inchFraction(n) {
  if (!(n > 0) || Number.isInteger(n)) return null;
  const whole = Math.trunc(n);
  const sixteenths = (n - whole) * 16;
  if (Math.abs(sixteenths - Math.round(sixteenths)) > 1e-9) return null;
  let [num, den] = [Math.round(sixteenths), 16];
  while (num % 2 === 0) [num, den] = [num / 2, den / 2];
  return `${whole ? `${whole} ` : ''}${num}/${den}`;
}
const withUnit = (n, unit) => {
  if (!unit) return fmtNum(n);
  const shown = (/^in\.?$/.test(unit) && inchFraction(n)) || fmtNum(n);
  return `${shown}${/^[%×°]/.test(unit) ? '' : ' '}${unit}`;
};

function sourceLink(source, onSource, label = 'Read it in the guide') {
  if (!source) return null;
  return h('p', { class: 'q-source' }, h('span', { class: 'label' }, label), h('a', { href: '#', class: 'source-link', onclick: (e) => { e.preventDefault(); onSource(source); } }, source));
}

// ---------- answer inputs ----------

function choiceInputs(q, answer, onChange) {
  const multi = q.type === 'multi';
  const done = !!answer;
  const chosen = done ? (multi ? answer.response.chosen || [] : [answer.response.choice]) : [];
  const right = multi ? q.a : [q.a];
  const name = `q-${q.id}`;
  const rows = q.opts.map((text, i) => {
    const isRight = right.includes(i);
    const mine = chosen.includes(i);
    let cls = 'opt';
    let tag = null;
    if (done) {
      if (isRight && mine) [cls, tag] = [`${cls} right mine`, multi ? 'Right, and you picked it' : 'Your answer: right'];
      else if (isRight) [cls, tag] = [`${cls} right missed`, multi ? 'Right, you missed it' : 'The right answer'];
      else if (mine) [cls, tag] = [`${cls} wrong mine`, multi ? 'Not this one' : 'Your answer'];
    }
    const input = h('input', { type: multi ? 'checkbox' : 'radio', name, value: String(i), id: `${name}-${i}`, checked: mine, disabled: done, onchange: onChange });
    return h('label', { class: cls, for: `${name}-${i}` }, input, h('span', { class: 'opt-text' }, text), tag ? h('span', { class: 'opt-tag' }, tag) : null);
  });
  return h('fieldset', { class: `opts${multi ? ' multi' : ''}`, 'aria-describedby': `q-hint-${q.id}` }, h('legend', { class: 'sr-only' }, q.q), rows);
}

function numInput(q, answer, onEnter) {
  const input = h('input', {
    class: 'field num-field',
    type: 'text',
    inputmode: 'decimal',
    autocomplete: 'off',
    enterkeyhint: 'done',
    id: `num-${q.id}`,
    'aria-describedby': `q-hint-${q.id} num-msg-${q.id}`,
    value: answer ? answer.response.text : '',
    disabled: !!answer,
  });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      onEnter();
    }
  });
  return h(
    'div',
    { class: 'num-row' },
    h('label', { class: 'sr-only', for: `num-${q.id}` }, 'Your answer'),
    input,
    q.unit ? h('span', { class: 'num-unit', 'aria-hidden': 'true' }, q.unit) : null,
  );
}

// Tap the steps in order: each tap moves a step from the pool to the next slot; tap a placed
// step to send it back.
function orderInput(q, seed, answer, onChange) {
  const shown = shownOrder(q, seed);
  const placed = answer ? [...answer.response.order] : [];
  const wrap = h('div', { class: 'order' });
  const draw = () => {
    const pool = shown.filter((i) => !placed.includes(i));
    const parts = [
      h(
        'ol',
        { class: 'placed', 'aria-label': 'Your order' },
        q.steps.map((_, k) => {
          const i = placed[k];
          // Only the next empty slot is drawn, so the steps left to tap stay in view on a phone.
          if (i == null) return k === placed.length ? h('li', { class: 'slot empty' }, h('span', { class: 'slot-n' }, String(k + 1)), h('span', { class: 'slot-ghost' }, `next · ${placed.length} of ${q.steps.length} placed`)) : null;
          let cls = 'slot filled';
          if (answer) cls += i === k ? ' right' : ' wrong';
          return h(
            'li',
            { class: cls },
            h('span', { class: 'slot-n' }, String(k + 1)),
            answer
              ? h('span', { class: 'placed-step static' }, q.steps[i], h('span', { class: 'sr-only' }, i === k ? ' (right place)' : ' (wrong place)'))
              : h('button', { class: 'placed-step', type: 'button', 'aria-label': `Step ${k + 1}: ${q.steps[i]}. Tap to take it back.`, onclick: () => { placed.splice(k, 1); draw(); onChange(placed); } }, q.steps[i]),
          );
        }),
      ),
      answer || !pool.length
        ? null
        : h(
            'div',
            { class: 'pool', role: 'group', 'aria-label': 'Steps to place' },
            pool.map((i) => h('button', { class: 'btn step', type: 'button', 'aria-label': `Place as step ${placed.length + 1}: ${q.steps[i]}`, onclick: () => { placed.push(i); draw(); onChange(placed); } }, q.steps[i])),
          ),
    ];
    wrap.replaceChildren(...parts.filter(Boolean));
  };
  draw();
  return { el: wrap, order: () => [...placed] };
}

// ---------- the result ----------

function answerLine(q, answer) {
  const g = answer.grade || {};
  if (q.type === 'mc') return answer.ok ? null : h('p', { class: 'answer-line' }, h('span', { class: 'label' }, 'Answer'), q.opts[q.a]);
  if (q.type === 'multi') {
    if (answer.ok) return null;
    const notes = [];
    if (g.wrong && g.wrong.length) notes.push(`${plural(g.wrong.length, 'pick')} that ${g.wrong.length === 1 ? "isn't" : "aren't"} right`);
    if (g.missed && g.missed.length) notes.push(`${g.missed.length} right ${g.missed.length === 1 ? 'one' : 'ones'} missed`);
    return h('div', { class: 'answer-line' }, h('span', { class: 'label' }, 'Answer'), h('ul', { class: 'answer-list' }, q.a.map((i) => h('li', {}, q.opts[i]))), notes.length ? h('p', { class: 'note' }, `You had ${notes.join(' and ')}.`) : null);
  }
  if (q.type === 'num') {
    return h(
      'p',
      { class: 'answer-line num' },
      h('span', { class: 'label' }, 'Answer'),
      h('b', {}, withUnit(q.a, q.unit)),
      q.tol ? ` (± ${withUnit(q.tol, q.unit)})` : '',
      answer.ok ? '' : h('span', { class: 'yours' }, ` · yours: ${withUnit(g.value, q.unit)}`),
    );
  }
  if (q.type === 'order') {
    return h(
      'div',
      { class: 'answer-line' },
      h('span', { class: 'label' }, answer.ok ? 'Every step in place' : `${g.inPlace} of ${g.total} in the right place · the order`),
      answer.ok ? null : h('ol', { class: 'answer-list steps' }, q.steps.map((st) => h('li', {}, st))),
    );
  }
  return null;
}

// A question with Cite-it shows its reference only in the Cite-it panel's citation, once
// Cite-it is done or skipped: printed here, it would answer Cite-it before it is asked.
// A question resting on a ⚑ fact says so here, unless its chapter-only Cite-it already does.
function resultPanel(q, answer, onSource, cites = false) {
  const confirm = q.confirmInEdition && !(cites && q.cite && q.cite.sec == null);
  return h(
    'section',
    { class: `result ${answer.ok ? 'is-right' : 'is-wrong'}`, id: 'q-result', 'aria-labelledby': 'q-result-head' },
    h('div', { class: 'result-head' }, h('h2', { id: 'q-result-head', tabindex: '-1' }, answer.ok ? 'Right' : 'Not quite'), h('span', { class: 'xp-gain num' }, `+${answer.xp} XP`)),
    answerLine(q, answer),
    h('p', { class: 'explanation' }, q.ex),
    q.ref && !cites ? h('p', { class: 'q-ref' }, h('span', { class: 'label' }, 'Reference'), q.ref) : null,
    confirm ? h('p', { class: 'flag-note', id: 'q-confirm' }, '⚑ Confirm this in your edition of the standard.') : null,
    sourceLink(q.source, onSource),
  );
}

// ---------- Cite-it ----------

// rec: the saved Cite-it record (state.cite[q.id]); mine: this attempt's { started, skipped,
// chTyped, secTyped }.
function citePanel({ q, plan, rec, mine, onCite, onSkip }) {
  const unit = plan.unit;
  const panel = h('section', { class: 'cite', id: 'cite', 'aria-labelledby': 'cite-head' });
  const head = h('h3', { id: 'cite-head', class: 'cite-head' }, 'Cite it');
  // The citation is always shown, whether Cite-it was paid, missed or skipped.
  const citation = h('p', { class: 'cite-ref', id: 'cite-ref' }, h('span', { class: 'label' }, 'Citation'), citationText(plan));
  const confirmNote = plan.chapterOnly ? h('p', { class: 'flag-note', id: 'cite-confirm' }, '⚑ Confirm the section in your edition.') : null;
  const ask = (step) => {
    const id = `cite-${step}`;
    const input = h('input', { class: 'field', type: 'text', id, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'done', inputmode: 'text' });
    const go = () => {
      if (!input.value.trim()) {
        input.focus();
        return;
      }
      onCite(step, input.value);
    };
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        go();
      }
    });
    const label = step === 'ch' ? (unit === 'class' ? 'Which FM Approvals class?' : `Which ${unit} of ${plan.name}?`) : `And the exact section in ${unit === 'class' ? 'Class' : unit} ${plan.ch}?`;
    return h(
      'div',
      { class: 'cite-ask' },
      h('label', { for: id, class: 'cite-q' }, label),
      h('div', { class: 'cite-row' }, input, h('button', { class: 'btn primary', type: 'button', id: `${id}-check`, onclick: go }, 'Check')),
      h('button', { class: 'btn quiet small', type: 'button', id: `${id}-skip`, onclick: onSkip }, 'Skip Cite-it'),
    );
  };
  const line = (ok, text, xp) => h('p', { class: `cite-line ${ok ? 'ok' : 'bad'}` }, h('span', { class: 'mk', 'aria-hidden': 'true' }, ok ? '✓' : '✗'), h('span', {}, text), ok && xp ? h('span', { class: 'xp-gain' }, ` +${xp} XP`) : null);

  if (rec && !(mine && mine.started)) {
    // Paid on an earlier attempt: show the citation, don't ask again.
    const parts = [`${unit} ${rec.ch ? '✓' : '✗'}`];
    if (rec.sec !== null) parts.push(`section ${rec.sec ? '✓' : '✗'}`);
    panel.append(head, h('p', { class: 'hint', id: 'cite-done' }, `Cited ${formatDay(rec.date)}: ${parts.join(', ')}.`), citation, ...(confirmNote ? [confirmNote] : []));
    return panel;
  }
  if (!rec && mine && mine.skipped) {
    panel.append(head, h('p', { class: 'hint', id: 'cite-skipped' }, 'Skipped. It comes up again next time you answer this one.'), citation, ...(confirmNote ? [confirmNote] : []));
    return panel;
  }
  panel.append(head);
  if (!rec) {
    panel.append(h('p', { class: 'hint' }, plan.chapterOnly ? `Name the ${unit} (+5 XP).` : `Name the ${unit} (+5 XP), then the exact section (+10 XP).`), ask('ch'));
    return panel;
  }
  panel.append(line(rec.ch, rec.ch ? `${cap(unit)} ${plan.ch}` : `It's ${unit} ${plan.ch}${mine && mine.chTyped ? ` (you said ${mine.chTyped.trim()})` : ''}.`, 5));
  if (rec.open) {
    panel.append(ask('sec'));
    return panel;
  }
  if (rec.sec !== null) panel.append(line(rec.sec, rec.sec ? secLabel(plan.sec) : `It's ${secLabel(plan.sec)}${mine && mine.secTyped ? ` (you said ${mine.secTyped.trim()})` : ''}.`, 10));
  panel.append(citation, ...(confirmNote ? [confirmNote] : []));
  return panel;
}
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// "NFPA 72, chapter 14, Table 14.4.3.2", "NFPA 13, chapter 8, §8.3.2.3.1.2", "NFPA 20, chapter 14", "FM Approvals, Class 3230, §4.4.2".
const secLabel = (sec) => (/^(Table|Figure)\b/.test(sec) ? sec : `§${sec}`);
function citationText(plan) {
  return [plan.name, `${plan.unit === 'class' ? 'Class' : plan.unit} ${plan.ch}`, plan.sec ? secLabel(plan.sec) : null].filter(Boolean).join(', ');
}

// ---------- the screen ----------

// q: the question; k, n: its place in the set; chain: { step, of, lead } or null; task: the
// outline task; answer: this set's answer to it ({ ok, response, xp, grade, cite }) or null;
// citeRec: state.cite[q.id]. Callbacks: onCheck(response) → grade (or { invalid }), onCite(step,
// typed), onCiteSkip(), onNext(), onQuit(), onSource(source).
export function questionScreen({ q, k, n, kind, chain, task, books, answer, citeRec, seed, nextLabel = 'Next', onCheck, onCite, onCiteSkip, onNext, onQuit, onSource }) {
  const plan = citePlan(q, books);
  const book = q.kind === 'lookup' && q.cite ? books[q.cite.book] : null;
  const msg = h('p', { class: 'msg', id: `num-msg-${q.id}`, 'aria-live': 'polite' });
  const check = h('button', { class: 'btn primary big', type: 'button', id: 'q-check', disabled: true }, 'Check');
  let read = () => ({});
  let input;
  const ready = (ok) => {
    check.disabled = !ok;
  };
  if (q.type === 'mc' || q.type === 'multi') {
    input = choiceInputs(q, answer, () => {
      const boxes = [...input.querySelectorAll('input')];
      ready(boxes.some((b) => b.checked));
    });
    read = () => {
      const on = [...input.querySelectorAll('input')].filter((b) => b.checked).map((b) => Number(b.value));
      return q.type === 'mc' ? { choice: on[0] } : { chosen: on };
    };
  } else if (q.type === 'num') {
    input = numInput(q, answer, () => submit());
    const field = input.querySelector('input');
    field.addEventListener('input', () => {
      ready(!!field.value.trim());
      msg.textContent = '';
    });
    read = () => ({ text: field.value });
  } else if (q.type === 'order') {
    const o = orderInput(q, seed, answer, (placed) => ready(placed.length === q.steps.length));
    input = o.el;
    read = () => ({ order: o.order() });
  }
  function submit() {
    if (answer) return;
    const r = onCheck(read());
    if (r && (r.invalid === 'nan' || r.invalid === 'unit')) {
      msg.textContent = r.invalid === 'unit' ? `The answer is in ${r.unit}. Type it in ${r.unit}, or just the number.` : 'That doesn’t read as a number. Type digits, like 30 or 1,500.';
      msg.classList.add('bad');
      const f = input.querySelector('input');
      if (f) f.focus();
    }
  }
  check.addEventListener('click', submit);

  const hint = { mc: 'Pick one.', multi: 'Select all that apply.', num: q.unit ? `Type the number (in ${q.unit}).` : 'Type the number.', order: 'Tap the steps in order, first to last. Tap a placed step to take it back.' }[q.type];
  const head = h(
    'div',
    { class: 'progress' },
    h(
      'div',
      { class: 'progress-top' },
      h('div', { class: 'progress-label num', id: 'q-count' }, `Question ${k} of ${n}`, h('span', { class: 'set-kind' }, ` · ${SET_LABEL[kind] || ''}`)),
      h('button', { class: 'btn ghost small', type: 'button', id: 'q-quit', onclick: onQuit }, 'Quit'),
    ),
    h('div', { class: 'q-progress', role: 'progressbar', 'aria-label': 'Set progress', 'aria-valuemin': '0', 'aria-valuemax': String(n), 'aria-valuenow': String(k - (answer ? 0 : 1)) }, h('i', { style: { width: `${((k - (answer ? 0 : 1)) / n) * 100}%` } })),
  );
  const meta = h(
    'div',
    { class: 'q-meta' },
    h('span', { class: 'q-task' }, h('b', { class: 'num' }, q.task), task ? ` ${task.name}` : ''),
    h('span', { class: `tag k-${q.kind}`, id: 'q-kind' }, q.kind === 'lookup' && book ? `${KIND_LABEL.lookup}: ${book.name}` : KIND_LABEL[q.kind] || q.kind),
  );
  const lead = chain && chain.lead ? h('div', { class: 'lead', id: 'q-lead' }, h('span', { class: 'label' }, 'The situation'), h('p', {}, chain.lead)) : null;

  const body = h(
    'div',
    { class: `q-card type-${q.type}` },
    chain ? h('p', { class: 'chain-step', id: 'q-step' }, `Step ${chain.step} of ${chain.of}`) : null,
    h('h2', { class: 'prompt', id: `q-prompt-${q.id}` }, q.q),
    h('p', { class: 'hint', id: `q-hint-${q.id}` }, hint),
    input,
    q.type === 'num' ? msg : null,
    answer ? null : check,
  );

  const after = [];
  if (answer) {
    after.push(resultPanel(q, answer, onSource, Boolean(plan)));
    if (plan) after.push(citePanel({ q, plan, rec: citeRec, mine: answer.cite, onCite, onSkip: onCiteSkip }));
    after.push(h('div', { class: 'actions stack' }, h('button', { class: 'btn primary big', type: 'button', id: 'q-next', onclick: onNext }, nextLabel)));
  }
  return h('main', { class: 'question' }, head, meta, lead, body, ...after);
}

// ---------- the set summary ----------

export function summaryScreen({ summary, questionById, levelInfoAfter, badgeList, dueNow = 0, onHome, onReview, onSource }) {
  const s = summary;
  const misses = s.misses.map((id) => questionById(id)).filter(Boolean);
  const title = { today: 'Today: done', task: `Task ${s.task}: done`, review: 'Review: done', one: 'Done' }[s.kind] || 'Done';
  return h(
    'main',
    { class: 'summary' },
    h('h1', {}, title),
    h('p', { class: 'sum-score num', id: 'sum-score' }, `${s.right} of ${s.total} right`),
    h(
      'div',
      { class: 'sum-stats' },
      h('div', { class: 'stat' }, h('b', { class: 'num', id: 'sum-xp' }, `+${s.xp}`), h('span', {}, 'XP this set')),
      h('div', { class: 'stat' }, h('b', { class: 'num' }, `Level ${levelInfoAfter.level}`), h('span', {}, levelInfoAfter.title), bar(levelInfoAfter.share)),
    ),
    s.bonus ? h('p', { class: 'hint center', id: 'sum-bonus' }, `Includes +${s.bonus} XP for finishing today's set.`) : null,
    s.levelAfter > s.levelBefore ? h('p', { class: 'level-up', id: 'sum-levelup' }, `Level up: ${s.levelBefore} → ${s.levelAfter}, ${levelInfoAfter.title}.`) : null,
    s.badges.length
      ? h('section', { class: 'panel', id: 'sum-badges' }, h('h2', { class: 'section-title' }, `New ${s.badges.length === 1 ? 'badge' : 'badges'}`), h('ul', { class: 'badge-list' }, s.badges.map((id) => badgeList.find((b) => b.id === id)).filter(Boolean).map((b) => h('li', { class: 'badge-tile earned' }, h('b', {}, b.name), h('span', {}, b.rule)))))
      : null,
    misses.length
      ? h(
          'section',
          { class: 'panel', id: 'sum-misses' },
          h('h2', { class: 'section-title' }, `Missed (${misses.length})`),
          h('p', { class: 'hint' }, `They're in Review: ${misses.length === 1 ? 'it comes' : 'they come'} back tomorrow.`),
          h('ul', { class: 'miss-list' }, misses.map((q) => h('li', {}, h('span', { class: 'tiny' }, q.task), h('p', { class: 'miss-q' }, q.q), q.source ? h('a', { href: '#', onclick: (e) => { e.preventDefault(); onSource(q.source); } }, q.source) : null))),
        )
      : h('p', { class: 'hint center' }, 'No misses.'),
    h(
      'div',
      { class: 'actions stack' },
      dueNow > 0 ? h('button', { class: 'btn primary big', type: 'button', id: 'sum-review', onclick: onReview }, `Review · ${dueNow} due`) : null,
      h('button', { class: `btn ${dueNow > 0 ? '' : 'primary '}big`, type: 'button', id: 'sum-home', onclick: onHome }, 'Home'),
    ),
  );
}
