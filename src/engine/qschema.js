// ENERGIZE 3 schema: the job-task outline (content/outline.json), the question bank
// (src/data/questions/*.json) and the lookup tables (src/data/lookups/<book>.json).
// Used by validate.js and the tests; build.js and the app read the same shapes.
// Errors break the build; warnings are content-quality nudges (a task below its target, …).

const isStr = (x) => typeof x === 'string' && x.trim().length > 0;
const isNum = (x) => typeof x === 'number' && Number.isFinite(x);
const isBool = (x) => typeof x === 'boolean';

export const SOURCE_SEP = ' › ';
export const DEPTHS = ['process', 'deep', 'working'];
export const SIZES = ['core', 'small'];
export const EXAM_STATUS = ['ready', 'planned'];

// ---------- books ----------
// Every standard a look-it-up question may cite. `unit` is what Cite-it asks for first
// (a chapter, an NEC article, an FM data sheet); `drill: true` books get lookup drills.
// `ref` is how a question's ref names the book. `chOf(sec)` gives the unit a section sits in,
// or null where the book's numbering doesn't say (an FM data sheet's own sections).
const leadingNumber = (sec) => {
  const m = String(sec).replace(/^(Table|Figure|Annex|A\.)\s*/i, '').match(/^(\d+)/);
  return m ? m[1] : null;
};
const nfpaCh = (sec) => leadingNumber(sec);
const iccCh = (sec) => {
  const n = leadingNumber(sec);
  return n && n.length >= 3 ? String(Math.floor(Number(n) / 100)) : n;
};
const nfpa = (num, name, drill) => ({ name: `NFPA ${num}`, title: name, unit: 'chapter', drill, ref: new RegExp(`^NFPA ${num}\\b`), chOf: nfpaCh });
export const BOOKS = {
  nfpa72: nfpa(72, 'National Fire Alarm and Signaling Code', true),
  nfpa13: nfpa(13, 'Installation of Sprinkler Systems', true),
  nfpa25: nfpa(25, 'Inspection, Testing, and Maintenance of Water-Based Fire Protection Systems', true),
  nfpa20: nfpa(20, 'Installation of Stationary Pumps for Fire Protection', true),
  nfpa2001: nfpa(2001, 'Clean Agent Fire Extinguishing Systems', true),
  nfpa70: { name: 'NFPA 70', title: 'National Electrical Code', unit: 'article', drill: true, ref: /^(NFPA 70|NEC)\b(?!E)/, chOf: (sec) => leadingNumber(sec) },
  nfpa110: nfpa(110, 'Emergency and Standby Power Systems', true),
  nfpa111: nfpa(111, 'Stored Electrical Energy Emergency and Standby Power Systems', true),
  nfpa855: nfpa(855, 'Installation of Stationary Energy Storage Systems', true),
  nfpa75: nfpa(75, 'Fire Protection of Information Technology Equipment', true),
  nfpa76: nfpa(76, 'Fire Protection of Telecommunications Facilities', true),
  nfpa92: nfpa(92, 'Smoke Control Systems', true),
  nfpa80: nfpa(80, 'Fire Doors and Other Opening Protectives', true),
  nfpa101: nfpa(101, 'Life Safety Code', true),
  nfpa14: nfpa(14, 'Installation of Standpipe and Hose Systems', true),
  nfpa24: nfpa(24, 'Installation of Private Fire Service Mains and Their Appurtenances', true),
  ibc: { name: 'IBC', title: 'International Building Code', unit: 'chapter', drill: true, ref: /^IBC\b/, chOf: iccCh },
  ifc: { name: 'IFC', title: 'International Fire Code', unit: 'chapter', drill: true, ref: /^IFC\b/, chOf: iccCh },
  fmds: { name: 'FM Global Data Sheets', title: 'FM Global Property Loss Prevention Data Sheets', unit: 'data sheet', drill: true, ref: /^FM (Global )?(DS|Data Sheet)\b/, chOf: () => null },
  // Cited by questions, not drilled.
  nfpa3: nfpa(3, 'Commissioning of Fire Protection and Life Safety Systems', false),
  nfpa4: nfpa(4, 'Integrated Fire Protection and Life Safety System Testing', false),
  nfpa12: nfpa(12, 'Carbon Dioxide Extinguishing Systems', false),
  nfpa70e: { name: 'NFPA 70E', title: 'Electrical Safety in the Workplace', unit: 'article', drill: false, ref: /^NFPA 70E\b/, chOf: (sec) => leadingNumber(sec) },
  nfpa241: nfpa(241, 'Safeguarding Construction, Alteration, and Demolition Operations', false),
  nfpa291: nfpa(291, 'Fire Flow Testing and Marking of Hydrants', false),
  nfpa750: nfpa(750, 'Water Mist Fire Protection Systems', false),
  nfpa51b: { ...nfpa('51B', 'Fire Prevention During Welding, Cutting, and Other Hot Work', false) },
  imc: { name: 'IMC', title: 'International Mechanical Code', unit: 'chapter', drill: false, ref: /^IMC\b/, chOf: iccCh },
  fmclass: { name: 'FM Approvals', title: 'FM Approvals examination standards, by class number', unit: 'class', drill: true, ref: /^FM Class\b/, chOf: () => null },
  cfr1910: { name: '29 CFR 1910', title: 'OSHA general industry standards', unit: 'part', drill: false, ref: /^29 CFR\b/, chOf: (sec) => (/^1910\./.test(String(sec).replace(/^§\s*/, '')) ? '1910' : null) },
};

// ---------- the outline ----------
// { domains: [ { id, name, weight, depth, tasks: [ { id: '<d>.<n>', name, size?, codeDriven,
//   topics: [...], adds? } ] } ], exams: [ { id, name, status, file?, topics } ] }
export const TASK_ID_RE = /^(\d{1,2})\.(\d{1,2})$/;

export function validateOutline(outline, { topics = null } = {}) {
  const errors = [];
  const warnings = [];
  const tasks = new Map();
  if (!outline || !Array.isArray(outline.domains)) return { errors: ['outline.json must be an object with domains[]'], warnings, tasks };
  const topicIds = topics ? new Set(topics.map((t) => t.id)) : null;
  // A topic feeds at most one task and at most one exam track (a BCxP topic can feed both:
  // its Cx process content is job content too), and every topic feeds at least one.
  const mapped = { task: new Map(), exam: new Map() }; // topic id -> where it is mapped
  const mapTopic = (t, where, kind = 'task') => {
    if (topicIds && !topicIds.has(t)) errors.push(`${where}: topic ${t} is not in content/topics.json`);
    if (mapped[kind].has(t)) errors.push(`${where}: topic ${t} is already mapped to ${mapped[kind].get(t)}`);
    mapped[kind].set(t, where);
  };
  let weight = 0;
  outline.domains.forEach((d, i) => {
    const dw = `domain ${d && d.id != null ? d.id : i + 1}`;
    if (!d || d.id !== i + 1) errors.push(`${dw}: domains are numbered 1, 2, 3… in order`);
    if (!isStr(d && d.name)) errors.push(`${dw}: name is required`);
    if (!isNum(d && d.weight) || d.weight <= 0) errors.push(`${dw}: weight is a positive number (% of the outline)`);
    else weight += d.weight;
    if (!DEPTHS.includes(d && d.depth)) errors.push(`${dw}: depth is one of ${DEPTHS.join(', ')}`);
    if (!Array.isArray(d && d.tasks) || !d.tasks.length) return errors.push(`${dw}: tasks[] is required`);
    d.tasks.forEach((t, k) => {
      const tw = `task ${t && t.id ? t.id : `${d.id}.${k + 1}`}`;
      if (!t || t.id !== `${d.id}.${k + 1}`) errors.push(`${tw}: tasks in domain ${d.id} are numbered ${d.id}.1, ${d.id}.2… in order`);
      if (!isStr(t && t.name)) errors.push(`${tw}: name is required`);
      if (d.depth === 'deep' && !SIZES.includes(t && t.size)) errors.push(`${tw}: a fire and life safety task is core or small (size)`);
      if (d.depth !== 'deep' && t && t.size != null) errors.push(`${tw}: size is only for fire and life safety (deep) tasks`);
      if (!isBool(t && t.codeDriven)) errors.push(`${tw}: codeDriven is true or false`);
      if (!Array.isArray(t && t.topics)) errors.push(`${tw}: topics[] is required (it may be empty for new content)`);
      else {
        if (!t.topics.length && !isStr(t.adds)) errors.push(`${tw}: no topics feed it, so adds must say what new content it needs`);
        for (const x of t.topics) mapTopic(x, tw);
      }
      if (t && t.adds != null && !isStr(t.adds)) errors.push(`${tw}: adds is a description of the new content`);
      if (t && t.id) {
        if (tasks.has(t.id)) errors.push(`${tw}: duplicate task id`);
        tasks.set(t.id, { ...t, domain: d.id, depth: d.depth });
      }
    });
  });
  if (outline.domains.length && Math.abs(weight - 100) > 1e-9) errors.push(`domain weights add up to ${weight}%, not 100%`);
  const exams = Array.isArray(outline.exams) ? outline.exams : [];
  const examIds = new Set();
  exams.forEach((x, i) => {
    const xw = `exam ${x && x.id ? x.id : i + 1}`;
    if (!isStr(x && x.id) || examIds.has(x.id)) errors.push(`${xw}: a unique id is required`);
    examIds.add(x && x.id);
    if (!isStr(x && x.name)) errors.push(`${xw}: name is required`);
    if (!EXAM_STATUS.includes(x && x.status)) errors.push(`${xw}: status is ${EXAM_STATUS.join(' or ')}`);
    if (x && x.status === 'ready' && !isStr(x.file)) errors.push(`${xw}: a ready exam names its file`);
    if (!Array.isArray(x && x.topics)) errors.push(`${xw}: topics[] is required`);
    else for (const t of x.topics) mapTopic(t, xw, 'exam');
  });
  if (topicIds) for (const t of topicIds) if (!mapped.task.has(t) && !mapped.exam.has(t)) errors.push(`topic ${t} feeds no task or exam`);
  return { errors, warnings, tasks };
}

// The bank a task should reach. Fire and life safety core tasks 15, small 8; Cx process
// 12; other disciplines 8. Code-driven tasks: at least a third look-it-up. Every task in
// domains with field decisions (process and deep) should have at least one chain.
export function taskTarget(task) {
  const min = task.depth === 'deep' ? (task.size === 'core' ? 15 : 8) : task.depth === 'process' ? 12 : 8;
  return { min, lookupShare: task.codeDriven ? 1 / 3 : 0, types: 2, chain: task.depth !== 'working' };
}

// ---------- questions ----------
// { id: '<task>-NN', task, kind: 'know' | 'lookup', type: 'mc' | 'multi' | 'num' | 'order',
//   q, opts? (mc 3–8, multi 4–6), a? (mc: index, multi: [indices], num: number),
//   steps? (order: 3–10, in the right order), unit? and tol? (num),
//   ex, ref, cite? { book, ch, sec } (lookup), source, confirmInEdition?,
//   chain? { id: '<task>-cNN', step }, lead? (chain step 1: the situation), from? (v2 card ids) }
export const QUESTION_TYPES = ['mc', 'multi', 'num', 'order'];
export const KINDS = ['know', 'lookup'];
export const Q_ID_RE = /^(\d{1,2}\.\d{1,2})-(\d{2,3})$/;
export const CHAIN_ID_RE = /^(\d{1,2}\.\d{1,2})-c(\d{2})$/;
export const V2_CARD_RE = /^([A-Z]\d{1,2})-(num|ord|mat|scn|sty|def)-(\d{2})(-r\d)?(-f\d)?$/;
const Q_KEYS = ['id', 'task', 'kind', 'type', 'q', 'opts', 'a', 'steps', 'unit', 'tol', 'ex', 'ref', 'cite', 'source', 'confirmInEdition', 'chain', 'lead', 'from'];
const CATCH_ALL = /\b(all|none|both) of the above\b/i;
const SECTION_NUMBER = /\b\d+(\.\d+)+\b/;
// A ref's leading standard name and edition ("NFPA 2001-2025", "IFC-2024", "FM DS 5-32"), so
// what follows can be checked for a section number.
const BOOK_NAME = /^(NFPA \d+[A-Z]?|NEC|IBC|IFC|IMC|FM (Global )?(DS|Data Sheet) [\d-]+|FM Class \d+|29 CFR)(-\d{4})?/;
export const EX_MIN = 60; // an explanation shorter than this rarely says why the tempting answer is wrong

export function sourceHeading(source) {
  return String(source || '').split(SOURCE_SEP)[0].trim();
}

function checkOptions(q, where, errors, warnings, lo, hi) {
  if (!Array.isArray(q.opts) || q.opts.length < lo || q.opts.length > hi || !q.opts.every(isStr)) {
    errors.push(`${where}: opts must be ${lo}–${hi} non-empty strings`);
    return false;
  }
  if (new Set(q.opts.map((o) => o.trim().toLowerCase())).size !== q.opts.length) errors.push(`${where}: options repeat`);
  if (q.opts.some((o) => CATCH_ALL.test(o))) warnings.push(`${where}: "all / none of the above" — write real options`);
  return true;
}

export function validateQuestion(q, { tasks = null, headings = null } = {}) {
  const errors = [];
  const warnings = [];
  const where = q && isStr(q.id) ? q.id : '(no id)';
  if (!q || typeof q !== 'object' || Array.isArray(q)) return { errors: [`${where}: not an object`], warnings };
  for (const k of Object.keys(q)) if (!Q_KEYS.includes(k)) errors.push(`${where}: unknown key "${k}"`);
  const m = isStr(q.id) ? q.id.match(Q_ID_RE) : null;
  if (!m) errors.push(`${where}: id must look like 2.4-07 (task, two or three digits)`);
  else if (m[1] !== q.task) errors.push(`${where}: id says task ${m[1]}, the question says ${q.task}`);
  if (!isStr(q.task)) errors.push(`${where}: task is required`);
  else if (tasks && !tasks.has(q.task)) errors.push(`${where}: task ${q.task} is not in the outline`);
  if (!KINDS.includes(q.kind)) errors.push(`${where}: kind is know or lookup`);
  if (!QUESTION_TYPES.includes(q.type)) errors.push(`${where}: type is one of ${QUESTION_TYPES.join(', ')}`);
  if (!isStr(q.q)) errors.push(`${where}: q (the question) is required`);

  if (q.type === 'mc') {
    if (checkOptions(q, where, errors, warnings, 3, 8) && (!Number.isInteger(q.a) || q.a < 0 || q.a >= q.opts.length)) errors.push(`${where}: a is the index of the right option (0–${q.opts.length - 1})`);
  } else if (q.type === 'multi') {
    if (checkOptions(q, where, errors, warnings, 4, 6)) {
      const ok = Array.isArray(q.a) && q.a.length >= 1 && q.a.every((i) => Number.isInteger(i) && i >= 0 && i < q.opts.length) && new Set(q.a).size === q.a.length;
      if (!ok) errors.push(`${where}: a is a list of the right options' indices, no repeats`);
      else {
        if (q.a.length === q.opts.length) warnings.push(`${where}: every option is right — add at least one that isn't`);
        if ([...q.a].sort((x, y) => x - y).join() !== q.a.join()) errors.push(`${where}: list a in ascending order`);
      }
    }
  } else if (q.type === 'num') {
    if (!isNum(q.a)) errors.push(`${where}: a is the number`);
    if (typeof q.unit !== 'string') errors.push(`${where}: unit is a string ("" for a plain number)`);
    if (!isNum(q.tol) || q.tol < 0) errors.push(`${where}: tol is the allowed difference (0 or more)`);
  } else if (q.type === 'order') {
    if (!Array.isArray(q.steps) || q.steps.length < 3 || q.steps.length > 10 || !q.steps.every(isStr)) errors.push(`${where}: steps must be 3–10 non-empty strings in the right order`);
    else if (new Set(q.steps.map((s) => s.trim().toLowerCase())).size !== q.steps.length) errors.push(`${where}: steps repeat`);
  }
  const allowed = { mc: ['opts', 'a'], multi: ['opts', 'a'], num: ['a', 'unit', 'tol'], order: ['steps'] }[q.type] || [];
  for (const k of ['opts', 'a', 'steps', 'unit', 'tol']) if (q[k] !== undefined && !allowed.includes(k)) errors.push(`${where}: ${k} is not used by a ${q.type} question`);

  if (!isStr(q.ex)) errors.push(`${where}: ex is required (why the answer is right, and why the tempting wrong one is wrong)`);
  else if (q.ex.trim().length < EX_MIN) warnings.push(`${where}: ex is short — say why the tempting wrong answer is wrong`);
  if (!isStr(q.source)) errors.push(`${where}: source is required (a guide heading)`);
  else if (headings && !headings.has(sourceHeading(q.source))) errors.push(`${where}: source heading "${sourceHeading(q.source)}" not found`);
  if (q.confirmInEdition !== undefined && q.confirmInEdition !== true) errors.push(`${where}: confirmInEdition is true or left out`);

  // ref and Cite-it
  if (q.ref !== null && q.ref !== undefined && !isStr(q.ref)) errors.push(`${where}: ref is a string or null`);
  if (q.kind === 'lookup') {
    if (!isStr(q.ref)) errors.push(`${where}: a look-it-up question names its ref`);
    const c = q.cite;
    if (!c || typeof c !== 'object') errors.push(`${where}: a look-it-up question has cite { book, ch, sec }`);
    else {
      const book = BOOKS[c.book];
      for (const k of Object.keys(c)) if (!['book', 'ch', 'sec'].includes(k)) errors.push(`${where}: unknown cite key "${k}"`);
      if (!book) errors.push(`${where}: cite.book "${c.book}" is not a known book`);
      if (c.ch !== null && !isStr(c.ch)) errors.push(`${where}: cite.ch is the ${book ? book.unit : 'chapter'} (a string) or null`);
      if (c.sec !== null && !isStr(c.sec)) errors.push(`${where}: cite.sec is the exact section (a string) or null`);
      if (q.confirmInEdition) {
        if (c.sec !== null) errors.push(`${where}: a confirmInEdition question asks for the chapter only (cite.sec null)`);
        if (isStr(q.ref) && SECTION_NUMBER.test(q.ref.replace(BOOK_NAME, ''))) errors.push(`${where}: a confirmInEdition ref names the standard only, not a section`);
      } else {
        if (!isStr(c.sec)) errors.push(`${where}: cite.sec is required unless the question is confirmInEdition`);
        if (!isStr(c.ch) && book && book.chOf(c.sec || '') !== null) errors.push(`${where}: cite.ch is required`);
      }
      if (book && isStr(c.sec) && isStr(c.ch)) {
        const ch = book.chOf(c.sec);
        if (ch !== null && ch !== c.ch) errors.push(`${where}: ${c.sec} is in ${book.unit} ${ch}, cite.ch says ${c.ch}`);
      }
      if (book && isStr(q.ref) && !book.ref.test(q.ref)) errors.push(`${where}: ref "${q.ref}" does not name ${book.name}`);
      if (isStr(q.ref) && isStr(c.sec) && !q.ref.replace(/§\s*/g, '').includes(c.sec.replace(/§\s*/g, ''))) errors.push(`${where}: ref "${q.ref}" does not include cite.sec ${c.sec}`);
    }
  } else if (q.cite !== undefined) errors.push(`${where}: cite is only for look-it-up questions`);

  // chains
  if (q.chain !== undefined) {
    const c = q.chain;
    const cm = c && isStr(c.id) ? c.id.match(CHAIN_ID_RE) : null;
    if (!cm) errors.push(`${where}: chain.id must look like ${q.task || '2.4'}-c01`);
    else if (cm[1] !== q.task) errors.push(`${where}: chain ${c.id} belongs to task ${cm[1]}, the question is in ${q.task}`);
    if (!c || !Number.isInteger(c.step) || c.step < 1) errors.push(`${where}: chain.step is 1, 2, 3…`);
    if (q.lead !== undefined && (!c || c.step !== 1)) errors.push(`${where}: lead (the situation) goes on step 1 only`);
  } else if (q.lead !== undefined) errors.push(`${where}: lead is only for the first step of a chain`);
  if (q.lead !== undefined && !isStr(q.lead)) errors.push(`${where}: lead is the situation text`);

  if (q.from !== undefined) {
    const list = Array.isArray(q.from) ? q.from : [q.from];
    if (!list.length || !list.every((x) => isStr(x) && V2_CARD_RE.test(x))) errors.push(`${where}: from names the v2 card ids it was converted from`);
  }
  return { errors, warnings };
}

// The whole bank: every question, duplicate ids, chains complete (steps 1…n, 2–4 of them,
// one task), and per-task counts against the task's target. A task with no questions yet
// gets no warning (another step writes it); targets: false skips the targets (the sample).
export function validateQuestions(questions, { outline = null, headings = null, targets = true } = {}) {
  const errors = [];
  const warnings = [];
  if (!Array.isArray(questions)) return { errors: ['the question bank must be a JSON array'], warnings, counts: {} };
  const tasks = outline ? validateOutline(outline).tasks : null;
  const seen = new Set();
  const chains = new Map();
  for (const q of questions) {
    const r = validateQuestion(q, { tasks, headings });
    errors.push(...r.errors);
    warnings.push(...r.warnings);
    if (q && q.id) {
      if (seen.has(q.id)) errors.push(`${q.id}: duplicate id`);
      seen.add(q.id);
    }
    if (q && q.chain && isStr(q.chain.id)) chains.set(q.chain.id, [...(chains.get(q.chain.id) || []), q]);
  }
  for (const [id, steps] of chains) {
    const nums = steps.map((s) => s.chain.step).sort((a, b) => a - b);
    if (nums.length < 2 || nums.length > 4) errors.push(`chain ${id}: ${nums.length} step(s), a chain has 2–4`);
    if (nums.some((n, i) => n !== i + 1)) errors.push(`chain ${id}: steps must run 1, 2, 3… with no gaps or repeats (has ${nums.join(', ')})`);
    const first = steps.find((s) => s.chain.step === 1);
    if (first && !isStr(first.lead)) warnings.push(`chain ${id}: step 1 has no lead (the situation every step refers to)`);
  }
  const counts = {};
  for (const q of questions) if (q && isStr(q.task)) {
    const c = (counts[q.task] ??= { total: 0, lookup: 0, types: {}, chains: new Set() });
    c.total++;
    if (q.kind === 'lookup') c.lookup++;
    c.types[q.type] = (c.types[q.type] || 0) + 1;
    if (q.chain && isStr(q.chain.id)) c.chains.add(q.chain.id);
  }
  if (tasks && targets) for (const [id, t] of tasks) {
    const c = counts[id];
    if (!c) continue;
    const goal = taskTarget(t);
    if (c.total < goal.min) warnings.push(`task ${id}: ${c.total} questions, target ${goal.min}`);
    if (c.lookup < Math.ceil(c.total * goal.lookupShare)) warnings.push(`task ${id}: ${c.lookup} of ${c.total} look-it-up, target at least a third`);
    if (Object.keys(c.types).length < goal.types) warnings.push(`task ${id}: ${Object.keys(c.types).length} question type(s), target ${goal.types}`);
    if (goal.chain && !c.chains.size) warnings.push(`task ${id}: no chain yet`);
  }
  return { errors, warnings, counts };
}

// ---------- lookups ----------
// src/data/lookups/<book>.json: [ { id, book, ch, sec, path: [...], topic, value, find, edition,
//   status: 'confirmed' | 'draft' | 'flag', evidence, tasks: [...] } ]
// Built by scripts/lookups.js. A section entry rests on an evidence row (evidence = the row's
// citation) and has id '<book>-<sec>' ('<book>-<ch>-<sec>' where the book's numbering doesn't
// name the unit, as in an FM data sheet). A chapter entry has sec null and rests on a chapter
// citation the guide prints (evidence = that citation, e.g. "NFPA 13-2025 Ch. 8"); its id is
// '<book>-ch-<ch>' ('-art-' for an NEC article, '-ds-' for an FM data sheet) and it is always a
// flag entry. Drills ask for the exact section on confirmed and draft entries and for the
// chapter only on flag entries. An FM data sheet the guide cites without a date has edition null.
export const LOOKUP_STATUS = ['confirmed', 'draft', 'flag'];
const secSlug = (sec) => String(sec).replace(/§\s*/g, '').trim().replace(/\s+/g, '-');
export const lookupId = (book, sec, ch = null) => (BOOKS[book] && ch != null && BOOKS[book].chOf(String(sec)) === null ? `${book}-${ch}-${secSlug(sec)}` : `${book}-${secSlug(sec)}`);
const UNIT_SLUG = { chapter: 'ch', article: 'art', 'data sheet': 'ds', class: 'class' };
export const chapterLookupId = (book, ch) => `${book}-${UNIT_SLUG[BOOKS[book] ? BOOKS[book].unit : 'chapter'] || 'ch'}-${ch}`;
export const CHAPTER_CITATION_RE = /^((NFPA \d+[A-Z]?|NEC|IFC|IBC)-\d{4} (Ch\.|Art\.) \d+|FM DS \d+-\d+( \([A-Z][a-z]{2,8}\.? \d{4}\))?)$/;
const L_KEYS = ['id', 'book', 'ch', 'sec', 'path', 'topic', 'value', 'find', 'edition', 'status', 'evidence', 'tasks'];

export function validateLookups(entries, { book = null, outline = null, evidence = null } = {}) {
  const errors = [];
  const warnings = [];
  if (!Array.isArray(entries)) return { errors: ['a lookup file must be a JSON array'], warnings };
  const tasks = outline ? validateOutline(outline).tasks : null;
  const seen = new Set();
  entries.forEach((e, i) => {
    const where = e && isStr(e.id) ? e.id : `entry ${i + 1}`;
    if (!e || typeof e !== 'object') return errors.push(`${where}: not an object`);
    for (const k of Object.keys(e)) if (!L_KEYS.includes(k)) errors.push(`${where}: unknown key "${k}"`);
    const b = BOOKS[e.book];
    if (!b) errors.push(`${where}: book "${e.book}" is not a known book`);
    else if (!b.drill) errors.push(`${where}: ${b.name} has no drills (drill: false)`);
    if (book && e.book !== book) errors.push(`${where}: filed under ${book}, says book ${e.book}`);
    const chapterEntry = e.sec === null;
    if (!chapterEntry && !isStr(e.sec)) errors.push(`${where}: sec is the section (or null for a chapter entry)`);
    if (chapterEntry && e.status !== 'flag') errors.push(`${where}: a chapter entry (sec null) is drilled at chapter level only: status flag`);
    if (!isStr(e.ch)) errors.push(`${where}: ch (the ${b ? b.unit : 'chapter'}) is required`);
    if (b && isStr(e.sec) && isStr(e.ch)) {
      const ch = b.chOf(e.sec);
      if (ch !== null && ch !== e.ch) errors.push(`${where}: ${e.sec} is in ${b.unit} ${ch}, ch says ${e.ch}`);
    }
    if (isStr(e.book) && isStr(e.sec) && e.id !== lookupId(e.book, e.sec, e.ch)) errors.push(`${where}: id must be ${lookupId(e.book, e.sec, e.ch)}`);
    if (b && chapterEntry && isStr(e.ch) && e.id !== chapterLookupId(e.book, e.ch)) errors.push(`${where}: id must be ${chapterLookupId(e.book, e.ch)}`);
    if (seen.has(e.id)) errors.push(`${where}: duplicate id`);
    seen.add(e.id);
    if (!Array.isArray(e.path) || !e.path.length || !e.path.every(isStr)) errors.push(`${where}: path is the chapter → section → subsection list`);
    for (const k of ['topic', 'value', 'find']) if (!isStr(e[k])) errors.push(`${where}: ${k} is required`);
    const undated = e.edition === null && e.book === 'fmds' && chapterEntry;
    if (!undated && (!isStr(e.edition) || !/^\d{4}(-\d{2})?$/.test(e.edition))) errors.push(`${where}: edition is a year (2025) or a year and month (2024-07); null only for an FM data sheet cited without a date`);
    if (!LOOKUP_STATUS.includes(e.status)) errors.push(`${where}: status is ${LOOKUP_STATUS.join(', ')}`);
    if (!isStr(e.evidence)) errors.push(`${where}: evidence is the citation of the evidence row it rests on`);
    else if (chapterEntry) {
      if (!CHAPTER_CITATION_RE.test(e.evidence)) errors.push(`${where}: a chapter entry's evidence is the chapter citation as the guide prints it ("NFPA 13-2025 Ch. 8", "FM DS 5-32")`);
    } else if (evidence && !evidence.has(e.evidence)) errors.push(`${where}: no evidence row cites "${e.evidence}"`);
    if (!Array.isArray(e.tasks)) errors.push(`${where}: tasks[] is required`);
    else if (tasks) for (const t of e.tasks) if (!tasks.has(t)) errors.push(`${where}: task ${t} is not in the outline`);
  });
  return { errors, warnings };
}
