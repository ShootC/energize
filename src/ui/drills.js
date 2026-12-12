// Lookup drills: pick a book, then a mode ("Which chapter?" or "Exact section"), then a round
// of ten typed answers. The engine picks the round (src/engine/select.js) and grades the typing
// (src/engine/qgrade.js citeMatches); these only draw. A ⚑ entry is never drilled at section
// level and is marked "confirm in your edition" wherever it shows.

import { h, plural } from './dom.js';

const FLAG = '⚑ confirm in your edition';
// A chapter entry (sec null): the guide names only the chapter (article, data sheet).
const flagText = (e, unit = 'chapter') => (e.sec === null ? `⚑ cited by ${unit} only; confirm in your edition` : FLAG);
const MONTH_NAMES = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
// "2025" → "2025 edition"; an FM data sheet: "2025-10" → "October 2025 revision", null → "current revision".
export function editionText(entry) {
  if (entry.edition == null) return 'current revision';
  const m = String(entry.edition).match(/^(\d{4})-(\d{2})$/);
  return m ? `${MONTH_NAMES[Number(m[2]) - 1]} ${m[1]} revision` : `${entry.edition} edition`;
}
// What the section question asks: a book whose numbering doesn't name the unit (an FM data
// sheet) is asked by its unit: "Which section of data sheet 5-28?".
export const sectionAsk = (book, entry) => (book.unit === 'data sheet' ? `Which section of data sheet ${entry.ch}?` : book.unit === 'class' ? `Which section of Class ${entry.ch}?` : `Which section of ${book.name}?`);
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
export const modeLabel = (mode, unit = 'chapter') => (mode === 'sec' ? 'Exact section' : `Which ${unit}?`);

function back(label, onBack, id = 'd-back') {
  return h('button', { class: 'btn back', type: 'button', id, onclick: onBack }, `← ${label}`);
}

// ---------- the book list ----------

// books: [{ id, name, title, unit, entries, sec, flags, cleared, right: { ch, sec } }]
export function drillBooksScreen({ books, onBook, onBack }) {
  return h(
    'main',
    { class: 'drills' },
    back('Home', onBack),
    h('h1', {}, 'Lookup drills'),
    h('p', { class: 'hint' }, 'Find it in the book: name the chapter, or the exact section, for a rule and its value. Typed answers; “Table” and “§” are optional.'),
    books.length
      ? h(
          'ul',
          { class: 'book-list' },
          books.map((b) =>
            h(
              'li',
              {},
              h(
                'button',
                { class: `book-row${b.cleared ? ' cleared' : ''}`, type: 'button', id: `book-${b.id}`, onclick: () => onBook(b.id) },
                h('span', { class: 'book-name' }, b.name, b.cleared ? h('span', { class: 'cleared-tag' }, ' ✓ cleared') : null),
                h('span', { class: 'book-count num' }, plural(b.entries, 'entry', 'entries')),
                h('span', { class: 'book-title' }, b.title),
                b.flags ? h('span', { class: 'book-flags' }, `${b.flags} ⚑ at ${b.unit} level only`) : null,
              ),
            ),
          ),
        )
      : h('p', { class: 'done' }, 'No lookup tables in this build yet.'),
  );
}

// ---------- the mode choice ----------

export function drillModesScreen({ book, stats, onMode, onBack }) {
  const modeBtn = (mode, n, sub) =>
    h('button', { class: `btn big mode-btn${mode === 'ch' ? ' primary' : ''}`, type: 'button', id: `mode-${mode}`, disabled: !n, onclick: () => onMode(mode) }, `${modeLabel(mode, book.unit)} · ${plural(n, 'entry', 'entries')}`, h('small', { class: 'block' }, sub));
  return h(
    'main',
    { class: 'drills' },
    back('Books', onBack),
    h('h1', {}, book.name),
    h('p', { class: 'hint' }, book.title),
    h(
      'div',
      { class: 'actions stack' },
      modeBtn('ch', book.entries, `${cap(book.unit)} only · ${stats.ch.right} of ${book.entries} right · +3 XP each`),
      modeBtn('sec', book.sec, book.sec ? `The exact section · ${stats.sec.right} of ${book.sec} right · +6 XP each${book.flags ? ` · ${book.flags} ⚑ left out` : ''}` : `Nothing at section level yet${book.flags ? `: ${book.flags} ⚑ entr${book.flags === 1 ? 'y is' : 'ies are'} chapter only` : ''}`),
    ),
    book.cleared ? h('p', { class: 'hint center', id: 'book-cleared' }, '✓ Cleared: every entry right in its hardest mode.') : h('p', { class: 'tiny center' }, 'Cleared when every entry is right in its hardest mode: the exact section, or the chapter for a ⚑ entry.'),
  );
}

// ---------- one entry ----------

export function drillQuestionScreen({ book, mode, entry, k, n, answer, onCheck, onNext, onQuit }) {
  const field = h('input', { class: 'field', type: 'text', id: 'd-answer', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', enterkeyhint: 'done', value: answer ? answer.typed : '', disabled: !!answer });
  const check = h('button', { class: 'btn primary big', type: 'button', id: 'd-check' }, 'Check');
  const go = () => {
    if (answer) return;
    if (!field.value.trim()) return field.focus();
    onCheck(field.value);
  };
  check.addEventListener('click', go);
  field.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      go();
    }
  });
  const flag = entry.status === 'flag';
  const ask = mode === 'sec' ? sectionAsk(book, entry) : book.unit === 'data sheet' ? 'Which FM Global data sheet?' : book.unit === 'class' ? 'Which FM Approvals class?' : `Which ${book.unit} of ${book.name}?`;
  const expected = mode === 'sec' ? entry.sec : entry.ch;
  return h(
    'main',
    { class: 'drill-q' },
    h(
      'div',
      { class: 'progress' },
      h('div', { class: 'progress-top' }, h('div', { class: 'progress-label num', id: 'd-count' }, `${k} of ${n} · ${book.name} · ${modeLabel(mode, book.unit)}`), h('button', { class: 'btn ghost small', type: 'button', id: 'd-quit', onclick: onQuit }, 'Quit')),
      h('div', { class: 'q-progress', 'aria-hidden': 'true' }, h('i', { style: { width: `${((k - (answer ? 0 : 1)) / n) * 100}%` } })),
    ),
    h(
      'div',
      { class: 'q-card' },
      flag ? h('p', { class: 'flag-note', id: 'd-flag' }, flagText(entry, book.unit)) : null,
      h('p', { class: 'd-topic' }, entry.topic),
      h('p', { class: 'd-value' }, entry.value),
      h('label', { class: 'prompt d-ask', for: 'd-answer' }, ask),
      field,
      answer ? null : check,
    ),
    answer
      ? h(
          'section',
          { class: `result ${answer.ok ? 'is-right' : 'is-wrong'}`, id: 'd-result' },
          h('div', { class: 'result-head' }, h('h2', { tabindex: '-1', id: 'd-result-head' }, answer.ok ? 'Right' : 'Not quite'), answer.xp ? h('span', { class: 'xp-gain' }, `+${answer.xp} XP`) : null),
          h('p', { class: 'answer-line' }, h('span', { class: 'label' }, 'Answer'), h('b', {}, mode === 'sec' ? expected : `${cap(book.unit)} ${expected}`), answer.ok ? '' : h('span', { class: 'yours' }, ` · yours: ${answer.typed.trim()}`)),
          h('p', { class: 'd-path', id: 'd-path' }, h('span', { class: 'label' }, 'Where'), entry.path.join(' › ')),
          h('p', { class: 'd-find' }, h('span', { class: 'label' }, 'Find it'), entry.find),
          h('p', { class: 'tiny' }, `${book.name}, ${editionText(entry)}${entry.status === 'draft' ? ' · section checked against a draft report' : ''}`, flag ? h('span', { class: 'flag' }, ` · ${flagText(entry, book.unit)}`) : null),
          h('div', { class: 'actions stack' }, h('button', { class: 'btn primary big', type: 'button', id: 'd-next', onclick: onNext }, k === n ? 'Finish' : 'Next')),
        )
      : null,
  );
}

// ---------- the round's summary ----------

export function drillSummaryScreen({ book, mode, right, total, xp, misses, cleared, onAgain, onBooks, onHome }) {
  return h(
    'main',
    { class: 'drills summary' },
    h('h1', {}, `${book.name}: ${modeLabel(mode, book.unit).replace(/\?$/, '')}`),
    h('p', { class: 'sum-score num', id: 'd-score' }, `${right} of ${total} right`),
    h('p', { class: 'center' }, `+${xp} XP`),
    cleared ? h('p', { class: 'level-up' }, `${book.name} cleared: every entry right in its hardest mode.`) : null,
    misses.length
      ? h('section', { class: 'panel' }, h('h2', { class: 'section-title' }, 'Missed'), h('ul', { class: 'miss-list' }, misses.map((e) => h('li', {}, h('p', { class: 'miss-q' }, e.topic), h('p', { class: 'tiny' }, e.path.join(' › '), e.status === 'flag' ? ` · ${flagText(e, book.unit)}` : '')))))
      : null,
    h(
      'div',
      { class: 'actions stack' },
      h('button', { class: 'btn primary big', type: 'button', id: 'd-again', onclick: onAgain }, 'Another round'),
      h('button', { class: 'btn', type: 'button', id: 'd-books', onclick: onBooks }, 'Books'),
      h('button', { class: 'btn', type: 'button', id: 'd-home', onclick: onHome }, 'Home'),
    ),
  );
}

