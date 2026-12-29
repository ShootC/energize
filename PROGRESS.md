# ENERGIZE — PROGRESS

Hand-off file for ENERGIZE (field fire and life safety commissioning + the BCxP exam). Every session starts by reading this. Keep it current. The repository is public: **no company, client, site or personal information goes in any file**, only generic industry content.

## ENERGIZE 3: the Cx engineer trainer

ENERGIZE 3.0 is live (Dec 12, 2026). ENERGIZE 3 rebuilt version 2 as a question trainer for the data-center fire and life safety commissioning job. A job-task outline sits at the center, and every question is graded by the app: **know it** (in your head on site) or **look it up** (find it in the standard, then Cite-it: the chapter, then the exact section). There are lookup drills per book, spaced Review of misses, XP, levels and badges, and exam tracks: BCxP, then ACG CxA and BCA CCP. Steps 1–5 were built on the `v3` branch; step 6 merged it into `main` and shipped it. Steps 7 and 8 add the CxA and CCP tracks.

| Step | What | Status |
| --- | --- | --- |
| 1 | Outline and schema: `content/outline.json`, the question and lookup schemas, the validator, tests | **Done** (Dec 11, 2026) |
| 2 | Engine and screens: four question types and chains, Cite-it, lookup drills, Review, XP / levels / badges, the outline home, Today, a general exam engine (BCxP first); campus, talk-it-through and self-grading removed | **Done** (Dec 11, 2026) |
| 3 | Lookup tables (`src/data/lookups/<book>.json`) built from the evidence rows | **Done** (Dec 11, 2026) |
| 4 | Convert the 664 cards into questions, one writer per domain, then a review pass | **Done** (Dec 12, 2026) |
| 5 | Fill the gaps: new guide content (design and submittal review, LOTO and NFPA 70E, all of domain 10), then questions up to every task's target | **Done** (Dec 12, 2026) |
| 6 | Audit, `VERIFY.md`, QA on both phone sizes, ship (normal push to main, same URL) | **Done** (Dec 12, 2026) |
| 7 | ACG CxA track, from ACG's published candidate handbook | Next |
| 8 | BCA CCP track, once the official outline is in hand | |

Checks at the end of v3 step 6: `npm run check` (138 tests, all pass; validate clean, 1,628 questions, no coverage warnings; lookups 853 entries in 20 books, 0 errors; audit 0 findings on the question bank, 48 items allowlisted, 162 review notes; build: 15 modules, 3,015 KB) · `node tools/smoke.js` 113/113 (every question graded Right with its key; Cite-it on all 621 look-it-up questions; new: the confirm-in-edition note shows on exactly the questions that rest on a ⚑ fact).

Checks at the end of v3 step 5: `npm run check` (138 tests, all pass; lint clean on all 10 areas; validate clean, 1,628 questions, no coverage warnings on any of the 50 tasks; lookups 853 entries in 20 books, 0 errors, 0 blank fields; audit 0 findings; build: 15 modules, 3,014 KB) · `node tools/smoke.js` 112/112 (every question in the bank graded Right with its key; Cite-it on all 621 look-it-up questions; the new FM Approvals drill round).

Checks at the end of v3 step 4: `npm run check` (138 tests, all pass; validate clean, 1,507 questions with 7 coverage warnings for step 5; lookups 807 entries, 0 errors; audit 0 findings; build: 15 modules, 2,830 KB, full question bank, real lookups) · `node tools/smoke.js` 111/111 (every question in the bank answered with its key and graded Right; Cite-it on all 570 look-it-up questions).

Checks at the end of v3 step 3: `npm run check` (137 tests, all pass; validate clean; lookups 807 entries, 0 errors, 0 blank fields; audit 0 findings; build: 15 modules, 1,669 KB, sample questions, real lookups) · `node tools/smoke.js` 106/106 (the upgrade-from-v1.1 check skips without its tag).

### Review fixes (Dec 28)

- **The day follows the clock.** `app.today` was read once at launch, so an app left open saved later days' answers, streak and reviews under the first day. It is now read each time, and the home screen redraws when the app comes back on a new day.
- **Today follows the domain weights.** Each task used to carry its domain's whole weight, so domains with many tasks were drawn too often (domains 1 and 2 about 25% each instead of 15%). The weight is now shared among the domain's tasks.
- **Reviews climb only when due.** A right answer before the due date keeps the box and the date.
- **Units are checked.** "90 minutes" for a 90-second answer asks again; other spellings of the right unit are accepted (`UNIT_WORDS` in `qgrade.js`: add a new unit's spellings there).
- **The practice exam has a clock**, a minute a question (`EXAM_PACE` in `exam.js`). It is a practice pace: ASHRAE's limit is still ⚑. Running over is shown and never ends the exam.
- **Exam results carry a `track`** (`bcxp`); older ones without one count as BCxP. Use `trackHistory` for every read of `examHistory` when the CxA track is added.
- **Levels come from XP alone.** The step 1 notes said domain weights counted toward the level; the wording now matches the app.
- **Removed:** the v2 card graders (`grader.js` and its tests; what the card schema and the audit still need moved into `schema.js` and `scripts/audit.js`) and a few unused helpers. An import now also updates the switches on the Settings screen.

### v3 step 6 · The audit, VERIFY.md and the ship (Dec 12)

**The audit checks the questions now.** `scripts/audit.js` was rebuilt around the question bank. The v2 cards are no longer audited; they stay only as the source of the questions' `from` ids. For every question:
- What it grades (the right option or options, the number with its unit, the order steps) must be in the guide section its `source` names. In a "one line is wrong" question the key is the planted error, so the other options, the true lines, are checked instead.
- The situation and the explanation must be in the guides somewhere. The explanation may repeat a number the options or the situation state.
- A number question may not state its own answer.
- An order question's steps must follow the guide's sequence. Where a section gives the steps twice (*How it's tested* and *Walk me through it*), either one counts.
- A graded number found only on ⚑ lines needs `confirmInEdition`, unless the question is look-it-up and rests on a confirmed lookup entry.
- A look-it-up question needs a lookup entry for its section, its `ref` must be that entry's citation, and nothing shown before Cite-it may give the section, class or data sheet away.
- Across the bank: answer positions and the only-longest share (each at most 35%), duplicates, and every task's targets. `audit-report.md` now ends with a coverage table per task.

The practice-exam checks are unchanged. A test run with a planted wrong number answer and a section shown before Cite-it caught both.

**What it found.**
- 5.1-02, 5.4-07 and 5.4-12 graded facts that sit only on ⚑ lines: `confirmInEdition` set.
- 1.3-19 put "mark the seasonal tests" before the draft review; the guide reviews the draft first. Reordered.
- 9.4-25's key now uses the guide's words, "a single detector".
- Allowlisted with reasons (`scripts/audit-allow.json`, 21 entries covering 48 items, 9 of them practice-exam entries carried from v2):
  - worked calculations: 2.3-03, 3.1-09, 3.1-35 and 10.3-02;
  - a hypothetical gauge reading: 4.2-13;
  - fractions and "per" units the parser reads differently from the guide: 3.2-01, 7.3-06, 7.3-07 and 7.3-12;
  - NFPA 3 named beside NFPA 4: 9.3-21;
  - two order steps the guide words across two lines: 1.4-31 and 10.1-05.
- The v2 card entry was removed from the allowlist.

**App change.** A question resting on a ⚑ fact now says "⚑ Confirm this in your edition of the standard." under its explanation. That covers 130 know-it questions; the other 244 already say it in their chapter-only Cite-it. The v2 cards said this, and the v3 screen had dropped it.

**Guides.** Five lines in the guides still spoke of cards; they now speak of questions.

**`VERIFY.md`** was regenerated:
- 289 To verify items;
- the 374 `confirmInEdition` questions, grouped by task;
- 2 practice items on ⚑ facts;
- 240 citations checked only against a draft report.

**QA** was run at 390×844 and 430×932 from a cleared browser. It covered:
- a Today set through to its summary (misses and badges);
- an order question with a miss, and a look-it-up question;
- the new confirm note (5.4-07), and the changed 1.3-19 and 9.4-25;
- Drills, Exams (a quick BCxP exam started), Browse (the new intro), Progress and Settings.

Nothing scrolled sideways.

**Ship.** `v3` was merged into `main` (a fast-forward), tagged `v3.0` and pushed, and the live site was checked online and offline.

**Left open.**
- `VERIFY.md` is the list to work through with the standards in hand. The NFPA 70E 2027 numbers come from the second-draft ballot.
- 10.3-14 stays know-it with confirm-in-edition until an NFPA 72 entry holds the rule.
- NFPA 4 and NFPA 750 have no section-level entries yet.
- `node scripts/audit.js --review` lists 162 fuzzy notes to read by eye; none blocks.

**Next (step 7):** the ACG CxA track, from ACG's published candidate handbook.

### v3 step 5 · Filling the gaps (Dec 12)

**What there is now.** 1,628 questions (121 new, 15 changed), and every task meets its targets: the validator reports no coverage warnings.

| Domain | Questions | Look-it-up | Chains |
| --- | --- | --- | --- |
| 1 Cx process and project delivery | 389 (+32) | 51 (+6) | 68 (+3) |
| 2 Fire alarm and emergency communications | 209 (+4) | 105 (+3) | 33 |
| 5 Fire pumps | 133 (+5) | 53 (+5) | 23 |
| 6 Special hazards | 151 (+14) | 73 (+27) | 23 |
| 9 Emergency power and integrated systems testing | 169 (+10) | 79 (+10) | 26 |
| 10 Other disciplines at working level | 56 (new) | 0 | 4 |

Domains 3, 4, 7 and 8 are unchanged. By type: 1,064 mc, 157 multi, 317 num, 90 order; 1,007 know and 621 look-it-up; 264 chains; 371 confirm-in-edition. In the mc questions the right answer is the only longest option 16% of the time and the only shortest 15% (step 4: 17% and 15%); the four-option positions are 243 / 248 / 246 / 240.

**New guide content.**
- **Cx process and integrated testing** gains two topics: *Design review and submittal review* (C11, task 1.2) and *Lockout/tagout and NFPA 70E electrical safety* (C12, task 1.7). Their section citations rest on public sources: the fire code's Chapter 1 construction-document provisions (a state rulemaking draft that reproduces the 2024 model text), a trade article on the 2025 NFPA 72, OSHA's own regulation pages for 29 CFR 1910.147, 1910.333 and 1926.417, and the NFPA 70E second-draft ballot for the 2027 edition. Numbers seen only in the first draft carry ⚑.
- **New area: Data-center electrical, mechanical and controls** (`content/field-guide/10-dc-systems.md`, topics D1–D4, tasks 10.1–10.4): power distribution and UPS, redundancy and load banks; cooling and the ASHRAE thermal envelope; BMS and EPMS, BACnet priorities and 4–20 mA scaling; Cx levels, the heat-load test and the IST, with the FLS entry criteria. Working level: it prints no code sections, and typical design values are worded as typical.
- `content/outline.json` maps 1.2 to X5 and C11, 1.7 to C8, C9 and C12, and 10.1–10.4 to D1–D4; no task is left with `adds`.

**FM Approvals is a lookup book.** `src/data/lookups/fmclass.json`: 34 confirmed entries from eleven class standards (1020, 1042, 1046, 1311, 1330, 1333, 3010, 3230, 5560, 5580, 5600), each checked against the standard's own section headings. Cite-it asks "Which FM Approvals class?" and then "And the exact section in Class NNNN?"; it accepts "5600", "Class 5600" and "FM Approvals Class 5600". There is a drill for the book, and smoke runs a round of it. Twelve new entries came from the new 1.2 section (fire code construction documents, NFPA 72 documentation and voltage drop); the tables now hold 853 entries in 20 books.

**Look-it-up gaps closed.** Fourteen questions were converted to look-it-up: twelve to FM Approvals sections and two to ⚑ chapter-only cites. 6.5-09 was fixed in the same batch (it had a second defensible answer). 33 new questions, 31 of them look-it-up, brought 2.1, 5.4, 6.2, 6.3, 6.4, 6.5 and 9.3 to a third or more.

**How it was made.** Three batches, each with a writer and then a separate reviewer, and the same checker until 0 problems: s5-l (conversions and look-it-up for seven tasks), s5-c (1.2 and 1.7) and s5-d10 (domain 10). Points the reviewers settled:
- the OSHA and NFPA 70E lockout lists order "apply locks" and "relieve stored energy" differently, so no question grades the order of those two steps;
- the Cx engineer witnesses and follows the site program and the MOP; no question has them switch gear or treats the content as qualification;
- domain 10 distractors that had been lengthened by script were rewritten as real mistakes;
- the heat-load order question was cut to five steps that each have one place.

**App changes.**
- Cite-it and the drills know the `class` unit; "Class" is capitalized in the section prompt and the citation ("FM Approvals, Class 3230, §4.4.2").
- `scripts/lint-guide.js` and `scripts/lookups.js` read area files 01–10; `lookups.js` parses FM Class citations and checks that a topic or value doesn't give the class away.
- Tests: the outline mappings, the drilled book count (20), the Cite-it normalizing of class numbers, and the opening-sentence count (11).

**QA** at 390×844 and 430×932: a domain 10 chain step; FM Approvals Cite-it, right and with a wrong section; the FM Approvals section drill with a miss; an NFPA 70E question with a miss; the home outline with domain 10. No sideways scroll.

**Left for step 6.**
- NFPA 70E: the 2027 numbers come from the second-draft ballot. Confirm them, and that 2027 is the edition in force, against the published text (in `VERIFY.md`).
- 10.3-14 (fire alarm equipment shared with other systems) is know-it with confirm-in-edition until an NFPA 72 entry holds the rule.
- NFPA 4 and NFPA 750 still have no section-level entries; the tasks that use them meet their targets without.

**Next (step 6):** the audit rework, `VERIFY.md`, full QA on both phone sizes, and ship.

### v3 step 4 · The question bank (Dec 12)

**What there is.** 1,507 graded questions in `src/data/questions/01.json`–`09.json`, converted from the 664 v2 cards. The ten sample questions are part of the bank; they come first in their tasks. Domain 10 has none yet (step 5).

| Domain | Questions | Look-it-up | Chains |
| --- | --- | --- | --- |
| 1 Cx process and project delivery | 357 | 45 | 65 |
| 2 Fire alarm and emergency communications | 205 | 102 | 33 |
| 3 Sprinklers, standpipes and water supply | 151 | 77 | 18 |
| 4 Pre-action and the data hall | 125 | 52 | 24 |
| 5 Fire pumps | 128 | 48 | 23 |
| 6 Special hazards | 137 | 46 | 23 |
| 7 Smoke control, HVAC shutdown and passive protection | 121 | 71 | 24 |
| 8 Energy storage and other hazards | 124 | 60 | 21 |
| 9 Emergency power and integrated systems testing | 159 | 69 | 26 |

By type: 972 mc, 143 multi, 307 num, 85 order; 937 know and 570 look-it-up; 257 chains; 351 confirm-in-edition. In the mc questions the right answer is the longest option 17% of the time and the shortest 15%, and the four-option positions are 220 / 226 / 222 / 217. The bank is larger than the plan's 1,100–1,300 because scenario cards with follow-ups became chains of two to four questions.

**How it was made.** Twelve batches (domain 1 in three: the field cards, BCxP topics X1–X6 and X7–X13; domain 2 in two; one per domain after that). Each batch had a writer agent working from its cards, the guide sections they cite and the lookup entries for their books, and then a separate reviewer agent. A shared brief set the rules, and a checker ran on every batch until it reported 0 problems:
- every card and every follow-up is in some question's `from`, or listed as dropped with a reason;
- every number in a question, its answer, its steps or its explanation appears in the guide or the cards, and a number question never states its own answer;
- a look-it-up question with a section rests on a confirmed or draft lookup entry, and its `ref` is that entry's evidence; a flag entry means confirm-in-edition, chapter only;
- nothing in the question, options, steps or explanation gives away the chapter or section Cite-it asks for (the explanation shows before Cite-it);
- in four-option mc, no answer position over 35%, and the right answer is neither the longest nor the shortest option in more than 35% of questions.

The reviewers read every question as a student would. Across the batches they found and fixed:
- **Wrong keys:** about five, e.g. a marked answer its own explanation contradicted, and a right answer missing from the options.
- **Order questions with steps that could honestly swap:** about 50, merged or trimmed until every position is forced. Order steps no longer carry position words ("first layer", "only then").
- **Distractors:** partly-right ones, silly ones, and wrong options padded with filler to beat the length rule.
- **Explanations:** claims the guide doesn't make, and sibling questions whose explanation or stem gave away the next answer.
- **Cites:** a cite on an entry that doesn't hold the fact (now a know question), and ⚑ facts missing confirm-in-edition.
- **Duplicates:** near-duplicates cut, and five questions that repeated sample questions. Where a card was converted only as a sample question, the sample question carries it in `from`.

My own pass after the reviews: the fire pump troubleshooting order and the underground flush-and-hydro order no longer grade an order the guide marks unconfirmed; one payback statistic became a multiple choice that both published figures answer; a duplicate-stem scan and an all-of-the-above scan found nothing.

**Outline changes.** New task **1.8 Existing building and ongoing commissioning** (topics X9–X12), so the outline has 50 tasks. The BCxP topics X1–X13 now feed a domain 1 task as well as the BCxP exam track. The rule is now: every topic feeds exactly one task, at most one exam track, and at least one of the two. The 240 practice-exam questions are unchanged and stay the BCxP track, drawn by blueprint domain and task.

**App changes.**
- **Cite-it reference:** the result panel no longer shows the reference above Cite-it on a look-it-up question. It gave the chapter and section away (a step 2 bug). The citation shows after Cite-it.
- **Number answers:** fractions are accepted ("1/8 in.", "1 1/2", "3/4"). The question's own unit is stripped first, so units with digits work ("2,500 ft²", "12 to 1"). Inch answers in sixteenths are shown as fractions ("1/8 in.").
- **Smoke test:** its fixed checks now run on a sample-bank copy built into a temp folder, so they don't move when the bank changes. A new section drives `dist/index.html` itself: the full bank loads, every question is answered with its key and graded Right, Cite-it is run on every look-it-up question, inch answers are typed as fractions, and nothing shows null, undefined or NaN.
- **New test:** `tests/convert.test.js` holds step 4's done rule. Every v2 card and follow-up is in some question's `from`, or in the table below.

**The v2 cards** stay in `src/data/cards/` as the source the `from` ids point to; `schema.js`, `grader.js` and the audit still check them until the step 6 audit rework.

#### Dropped v2 cards

| Card | Why |
| --- | --- |
| `X1-num-01` | Exam logistics only: how many scored questions the blueprint has and how many each domain carries. It teaches no commissioning. |
| `X13-scn-02-f1` | The guide has no section on green-building rating-system credits, so the claim cannot rest on it; the code-versus-contract order of authority it leads to is tested in the main step. |
| `X9-scn-02-f2` | A team-roles list with an arguable in-or-out option; the owner, facility staff and CxP roles are tested in the scope and plan questions. |
| `X9-scn-03-f1` | Near-duplicate of the questions on who owns and approves the current facility requirements. |
| `X9-scn-04-f2` | A minor point (the detailed monitoring and test plans come later) that the monitoring-plan questions cover. |
| `X11-scn-03-f1` | Near-duplicate: the training question already has the option that sends a report in place of training, and says why it fails. |

**Left for step 5** (the validator's warnings):
- **Domain 10 (10.1–10.4):** no questions. Their guide content comes first.
- **Task 2.1:** 14 questions, against a target of 15.
- **Look-it-up share below a third:** 5.4 (12 of 37), 6.2 (10 of 36), 6.3 (2 of 10), 6.4 (4 of 32), 6.5 (3 of 10), 9.3 (8 of 40). Their facts sit in books with no section-level lookup entries: NFPA 12, NFPA 750, NFPA 4, FM Class standards, NFPA 2001 Annex D, and flag-only chapters of NFPA 25 and 2001. New evidence rows, then lookups, then questions.
- **Task 1.2:** has questions, and still needs its design and submittal review guide content (`adds`).

**QA** at 390×844 and 430×932: Today on the real bank; a ⚑ chapter-only Cite-it; a full chapter-and-section Cite-it ("60 seconds" accepted); a two-step chain with its situation; fractions typed and shown; a wrong number answer; the rebuilt pump troubleshooting order; a multi in task 1.8; the home outline with 1.8 and no sample notice. No sideways scroll.

**Next (step 5):** fill the gaps above. Guide content and evidence first, then lookups, then questions, each batch checked and reviewed the same way.

### v3 step 3 · Lookup tables (Dec 11)

**What there is.** 807 entries in 19 books, one file per book in `src/data/lookups/`, covering 44 of the 49 tasks:

| Book | Entries | Book | Entries | Book | Entries |
| --- | --- | --- | --- | --- | --- |
| IFC | 228 | NFPA 70 (NEC) | 44 | NFPA 14 | 8 |
| IBC | 111 | NFPA 75 | 37 | NFPA 855 | 4 |
| NFPA 110 | 106 | FM data sheets (17) | 28 | NFPA 24, 92, 80 | 3, 3, 3 |
| NFPA 72 | 69 | NFPA 2001 | 21 | NFPA 101 | 2 |
| NFPA 13 | 66 | NFPA 20, 111 | 16, 16 | NFPA 76 | 1 |
| NFPA 25 | 46 | | | | |

By status: 467 confirmed and 156 draft section entries (drilled at section level), 92 flag section entries and 92 chapter entries (chapter level only).

**How they are made** (`scripts/lookups.js`; `npm run lookups`, `--write`, `--stats`). The script owns every derived field and the writers own three:
- **Derived:** id, book, ch, sec, path, edition, status, evidence, tasks.
  - A **section entry** is made for each evidence row (`content/evidence/*.md`) whose citation the guides print.
  - A **chapter entry** (`sec` null; id `<book>-ch-<n>`, `-art-` for NEC, `-ds-` for FM) is made for each chapter, article or data sheet the guides cite with no section. It is always flag, and its evidence is the citation as printed (e.g. "NFPA 13-2025 Ch. 8", "FM DS 5-32").
  - Where the guide prints the same section from two editions, the newer wins; older ones are listed as skipped.
  - FM sections carry their data sheet in the id (`fmds-5-28-2.3.2.1`) and their revision as the edition (`2025-10`); an undated data sheet has edition null ("current revision").
  - **Status:** flag when the guide prints ⚑ beside it or only a first draft was checked; draft when the source column is a second draft, public input or other working text; confirmed otherwise.
  - **Paths** run chapter (with its title where checked) › first-level section › section. Titles are in `content/lookups/chapters.json`: 68 titles, each checked against a public table of contents for that exact edition (the ICC table-of-contents PDFs for IFC and IBC; retailer and reference pages reproducing NFPA's contents for NFPA 13, 14, 25, 72 and 75; a 2026 NEC guide for the articles). A chapter with no checked title shows its number only: NFPA 20, 110, 111, 2001, 855, 101, 76, 92, 80, 24, NEC 645 and all FM data sheets.
- **Written:** topic (what to look for, never the number), value (the rule or number), find (how to find it in the book, starting with the chapter, article or data sheet).
- **The check** (in `npm run check`): derived fields match the facts; no topic or value gives away the section, chapter, article or data sheet; every number in topic and value appears in the evidence row or the guide lines; length limits; no repeated topic in a book.
- `--write` keeps written fields, adds blank entries for new facts and drops entries whose fact is gone, so the tables follow the guides and evidence as they change.

**Left out on purpose** (`NOT_DRILLED` in the script): the evidence rows that record where a rule sat in an older edition (NFPA 24-2019 §10.10.2.2; NFPA 13-2022 §19.2.3.2 and 2019 §19.3.3.2; IFC-2021 Table 1207.1.1 and §1207.1.4). The NFPA 13-2016 dry-system rows stay in, because they are real numbers in editions still adopted.

**Who wrote them.** Eight writer agents, one per batch, from the evidence row and the guide lines only, each self-checked to 0 problems, then my review. I rewrote two NFPA 110 entries that hold the older numbering (7.13.4.3, 8.4.2.3) to say so, and three chapter entries (NFPA 13 Ch. 6 is underground piping and Ch. 13 is CMSA only, per their checked titles; NFPA 92 Ch. 8). Thin entries the writers noted, worth a look when the guide grows: NFPA 72 Ch. 11 and NEC 700.32(B)/(C) share guide lines; several IBC 909.18.x; IFC 105.6.x share one row; NFPA 110 sibling sections; NFPA 20 14.1.2/14.1.3; IFC 901.7.4/901.7.6; the NFPA 855 chapters and NEC 645 rest on edition notes.

**App changes.** The FM section question names the data sheet ("Which section of data sheet 5-28?") and the chapter question is "Which FM Global data sheet?". The edition line reads "2025 edition", "October 2025 revision" or "current revision". A chapter entry is marked "⚑ cited by chapter (article, data sheet) only; confirm in your edition". The home notice now names only the questions as sample. The smoke test drives the real tables: a chapter-only book (NFPA 92) to cleared, a full NFPA 72 exact-section round, and an FM data-sheet round.

**QA:** the drill books, an IFC section miss, an FM data-sheet round (typed "ds 1-0", "Data sheet 1-23" and "2-0" all right) and an NEC article round to its summary, at 390×844 and 430×932, no sideways scroll.

**Next (step 4):** convert the 664 v2 cards into questions, one writer per domain, then a review pass.

### v3 step 2 · Engine and screens (Dec 11)

**What the app is now.** The home screen shows your level, title, XP bar and streak, then **Today** (due count), a row for Review, Drills, Exams, Browse and Progress, and the outline: each domain with its weight and mastery bar, opening to its tasks (tap one to practise it; a task with no questions yet shows *coming*). While the bank is the sample, a notice says so.

**Engine** (pure, tested):
- `qgrade.js`: grading for mc (exact index), multi (exact set; says which picks were wrong and which were missed), num (parses commas, spaces, a unit and a sign; unreadable text or a different unit asks again rather than counting as a miss), order (exact order; says how many are in place). Cite-it normalization: case, §, and the words section / chapter / article / data sheet / FM / part dropped; "Table" optional where the section has it.
- `progress.js`: a record per question `{attempts, right, wrong, box, last, due, ok}`. Boxes 0–5, intervals 1, 2, 4, 8, 16, 32 days; a first answer right starts at box 3, a miss drops to 0, and a right answer climbs a box only when the question is due (since Dec 28; before, repeats on the same day climbed too). Mastery = questions right on their latest attempt. Streak from study days. XP: right 10 (5 if answered before), wrong 2, Cite-it chapter 5 and section 10, drill 3 / 6, BCxP 2 per correct item, a finished Today set 20 (once a day). Level n needs 50·n·(n−1) XP; titles Trainee (1), Cx Technician (5), Cx Engineer (10), Senior (20), Lead (30), Principal Cx Engineer (40).
- `select.js`: Today (due first up to half the set, then unseen by a seeded weighted draw of tasks, weight = the domain's weight shared among its tasks × (1 − task mastery), then the lowest boxes; chains never split), task practice, Review (20 a round), drills (`ch:<id>` and `sec:<id>` records; flag entries only in chapter mode).
- `badges.js`: 14 badges. **Their ids are stored in saves: never rename one.**
- `rng.js`: the seeded shuffle and weighted pick (the practice exam uses it too).

**State.** `energize.state.v3`; the shape is documented at the top of `src/engine/state.js`. The v2 and v1 saves are never read, changed or deleted, and Settings → Earlier records downloads each. An unreadable v3 save is set aside under `energize.state.v3.unreadable-<date>` and offered there too. Import accepts only a v3 save.

**Build.** `data = { outline, questions, lookups, exam, books, sample, docs, build }`. Questions come from `src/data/questions/*.json` and lookups from `src/data/lookups/*.json`; while either folder is empty the build uses the sample file and says so. The v2 cards and topics are no longer bundled; `schema.js`, `grader.js` and the audit still check them until step 4. The opening sentences the guide lint checks moved from `campus.js` to `scripts/openings.js`.

**Removed:** the campus map, buildings and readiness, milestones and the sweep, the six v2 card screens, talk-it-through, walkthroughs, interrupt mode, Number Blitz, self-graded ticks and the rating ladder (`campus.js`, `milestone.js`, `rating.js`, `scheduler.js`, `cards.js`, `map.js`, `audio.js` and their tests). The chime moved into `dom.js`.

**Decisions made in the build:**
- A skipped Cite-it is not recorded, so it is offered again next time; a wrong chapter ends it for that question; a paid Cite-it is not offered again, but the citation always shows.
- Multiple-choice options are not shuffled (writers place the distractors); order steps are shown in a seeded shuffle that is never the right order.
- The exam badge needs a full 120-question exam at 70% or more.
- "Read it in the guide" finds the heading by text, because a source's second part is a bold label, not a heading.
- The BCxP exam-day checklist was dropped with the milestones.

**QA** (my review after the build): fixed a literal "null" that showed under Cite-it citations without the confirm note; the smoke test now fails any pictured screen that shows null, undefined or NaN. The order question now draws only the next empty slot, so all the steps stay in view on a phone. The drill mode button's subtitle was unreadable on amber; fixed. Checked by hand at 390×844, 430×932 and landscape: home, a Today set through every type, Cite-it, the summary, drills, Settings, and a real upgrade from the v2 build with v2 progress in storage (the v2 save kept intact and offered for download). README rewritten for v3.

**Next (step 3):** build `src/data/lookups/<book>.json` from the evidence rows. Each entry is `{ id, book, ch, sec, path, topic, value, find, edition, status, evidence, tasks }` (the schema at `validateLookups` in `src/engine/qschema.js`), with status confirmed, draft or flag, checked against the evidence citations.

### v3 step 1 · Outline and schema (Dec 11)

**The outline** (`content/outline.json`). It has 10 domains and 49 tasks. Each domain has a weight (its share of the new questions in Today; levels come from XP alone) and a depth:
- process: domain 1, the Cx process and project delivery;
- deep: domains 2–9, fire and life safety;
- working: domain 10, other disciplines.

Each task carries:
- its size: core or small, for deep tasks only;
- whether it is code-driven: at least a third of its questions look-it-up;
- the guide topics whose content feeds it;
- for new material, `adds`: the guide content it still needs.

Every topic in `content/topics.json` feeds exactly one task or the BCxP exam track, and the validator enforces it. Five tasks need new guide content before questions: 1.2 (design and submittal review) and 10.1–10.4. Task 1.7 also adds LOTO and NFPA 70E to C8 and C9. Targets (`taskTarget`):
- fire and life safety core tasks: 15 questions; small tasks: 8;
- Cx process tasks: 12; other-discipline tasks: 8;
- at least two question types per task;
- a chain in every task outside domain 10.

**Questions** (`src/engine/qschema.js`; the bank goes in `src/data/questions/<NN>.json`, one file per domain). The id is `<task>-NN`. Each question has a `kind` (know or lookup) and a `type`:
- `mc`: 3–8 options;
- `multi`: 4–6 options, answer indices ascending;
- `num`: `unit` and `tol`;
- `order`: `steps` in the right order.

Every question needs:
- `ex`: why the answer is right and why the tempting wrong one is wrong;
- `source`: a guide heading.

Look-it-up questions also need:
- `ref`: it names the book and includes the section;
- `cite { book, ch, sec }`: the section must sit in the chapter. NEC uses articles. IBC and IFC chapters come from the section number. FM data sheets are left to the writer.

A question on a ⚑ fact is `confirmInEdition`: `cite.sec` is null, and `ref` names the standard only. A chain is 2–4 linked questions (`chain { id: '<task>-cNN', step }`), with the situation in `lead` on step 1. `from` names the v2 card ids a question was converted from. The registry (`BOOKS`) lists 30 books; 19 of them have drills.

**Lookups** (`src/data/lookups/<book>.json`). Each entry has:
- id `<book>-<sec>`, ch, sec, and a path from chapter to section;
- topic, value and a find-it hint;
- edition and status: confirmed, draft or flag;
- `evidence`: the citation of the evidence row it rests on, which must exist;
- tasks.

Drills ask for the exact section on confirmed and draft entries, and for the chapter only on flag entries. Draft-report sections are drilled like the cards print them, and they stay listed in `VERIFY.md`.

**Sample** (`src/data/sample-questions.json`, `src/data/sample-lookups.json`). It has ten questions converted from real v2 cards: all four types, a three-step chain from the "L4 passed last week" scenario, and two confirm-in-edition questions (the fire pump acceptance summary and the clean agent Class C factor). There are also three lookup entries: one confirmed, one draft and one flag. Step 2 builds the screens on it.

**Original work:** the mechanics follow the open-book code-trainer pattern (task outline, Cite-it, lookup drills, Review, levels); every line of code, question and lookup here is written for ENERGIZE.

## ENERGIZE 2

The history below names modules that v3 step 2 removed: `campus.js`, `milestone.js`, `rating.js`, `scheduler.js` (engine) and `cards.js`, `map.js`, `audio.js` (screens). The opening sentences the guide lint checks moved to `scripts/openings.js`.

### Where it stood at ship

| Step | What | Status |
| --- | --- | --- |
| 1 | Retarget the app: areas, buildings, readiness slices, milestones, card files per area, two-guide Browse, practice exam, validator / audit / tests / smoke | **Done** (Dec 11, 2026) |
| 2 | Field guide: `content/field-guide/01…09-*.md`, one writer per area, with evidence files and To verify lists | **Done** (Dec 11, 2026) |
| 3 | BCxP guide (`content/bcxp/*.md`, joined into `content/bcxp-guide.md`) and 240 practice-exam questions (`src/data/exam.json`) | **Done** (Dec 11, 2026) |
| 4 | Cards: `src/data/cards/<letter>.json`, one writer per area, reviewed, plus a guide pass that carries every ⚑ through | **Done** (Dec 11, 2026) |
| 5 | Audit rework, every card and exam question against the guides; `VERIFY.md` | **Done** (Dec 11, 2026) |
| 6 | Ship: QA on both phone sizes, fresh repository history under the same URL, deploy | **Done** (Dec 11, 2026) |

Checks at the end of step 6: `npm run check` (130 tests, all pass; both guides current; lint clean; validate clean, 664 cards and 240 questions; audit 0 findings, 33 allowlisted; build 2,230 KB) · `node tools/smoke.js` 97/97 on the fresh clone (the four v1.1-upgrade checks skip without the `v1.1-round2` tag; 101/101 before the reset) · the live site checked in headless Chrome, online and offline.

Checks at the end of step 5: `npm run check` (130 tests, all pass; both guides current; lint clean; validate clean, 664 cards and 240 questions; audit 0 findings, 33 allowlisted; build 2,230 KB) · `node tools/smoke.js` 101/101.

Checks at the end of step 4: `npm run check` (129 tests, all pass, the all-areas card test included; both guides current; lint clean on all 9 areas and all 10 BCxP parts; validate clean, 664 cards and 240 questions; audit 0 findings, 1 allowlisted; build 2,228 KB) · `node tools/smoke.js` 101/101 (the new card-bank shift: 15 planned + 15 added cards, all Clean).

Checks at the end of step 3: `npm run check` (129 tests: 128 pass, 1 to-do; both guides current; lint clean on all 9 areas and all 10 BCxP parts; validate clean, 240 questions; audit 0 findings; build 1,385 KB) · `node tools/smoke.js` 99/99.

Checks at the end of step 2: everything as below, plus `node scripts/lint-guide.js` clean on all nine areas.

Checks at the end of step 1: `npm test` 128 tests (127 pass, 1 to-do: "all ten areas have a card file", which step 4 closes) · `node validate.js` clean · `node scripts/audit.js` 0 findings (no cards yet) · `node tools/smoke.js` 99/99 in headless Edge.

### Step 1 · Retarget the app (Dec 11)

**Removed.** The interview area and every story card, the mock interviews and rounds, the story scripts, the interview playbook and day-of material, the 14-day plan, the round specs and prompts, the original kit, and the old question bank. The old content is archived outside the repository.

**Areas and topics.** `content/topics.json`: 96 topics, all Not Tested, every one eligible from day one.

| Letter | Area (exact string) | Building (map id) | Topics | Core / Support / Light |
| --- | --- | --- | --- | --- |
| C | Cx process & integrated testing | Commissioning trailer (`hq`) | 10 | 8 / 2 / 0 |
| A | Fire alarm & communications | Fire alarm and communications room (`field`) | 12 | 10 / 2 / 0 |
| S | Sprinklers, underground & standpipes | Yard, underground main and riser room (`yard`) | 9 | 5 / 4 / 0 |
| P | Pre-action & the data hall | Data Hall 1 (`hall1`) | 8 | 5 / 3 / 0 |
| F | Fire pumps & water tanks | Pump house (`pump`) | 9 | 5 / 3 / 1 |
| E | Emergency power & electrical interfaces | Generator block (`gen`) | 9 | 6 / 2 / 1 |
| K | Smoke control, HVAC & passive protection | Office block and stair tower (`office`) | 9 | 4 / 4 / 1 |
| G | Gaseous, mist & aspirating detection | Electrical rooms and Data Hall 2 (`hall2`) | 9 | 5 / 4 / 0 |
| B | Energy storage & hazards | Energy yard (`energy`) | 8 | 3 / 5 / 0 |
| X | BCxP exam | Exam room (`conf`) | 13 | 8 / 5 / 0 |

Each building's quote is the opening sentence of its area in the guide (the BCxP exam room: the opening sentence of "About the exam"); `tests/markdown.test.js` checks it is verbatim. **A writer who rewrites an area's opening sentence updates `scripts/openings.js` to match.**

**Engine.**
- `rating.js`: readiness has a `field` slice (every area but the BCxP exam) and an `exam` slice (`EXAM_AREA = 'BCxP exam'`), each with its target (85%, no Core topic below Minor Refresh).
- `milestone.js` (was `round.js`): the next milestone `{ label, focus: 'field' | 'exam', date }`, default *Day 1*, field focus, no date. No date → rolling today + 7 review cap; date − 1 → the sweep (also the cap); date → day-of; after → set the next milestone. Interrupt mode defaults on in field focus, off in exam focus.
- `scheduler.js`: field priority C, A, P, E, K, G, B, F, S. Shift profiles (15 cards): field focus = 12 field (redo cap 6) + 1 walkthrough + 2 BCxP; exam focus = 8 BCxP + 6 field (redo cap 3) + 1 walkthrough. BCxP slots take the exam queue in the normal order (rating → weight → plan day) and the same card order as field slots. Sweep: every topic in the focus not Locked In, up to 20. Day-of: field = six quick cards from Locked In / Minor Refresh field topics + a 90 s walkthrough warm-up; exam = six quick BCxP cards, then stop; with nothing to play, straight to the stop screen and its checklist. Keep going takes the focus's queue first.
- `exam.js` (new): the practice exam. Quick 30 / full 120, apportioned to domains and then tasks by largest remainder (30 → 4 6 7 2 2 7 2); never-seen items first, then missed, then the rest; seeded shuffles (a seed always draws the same exam); options shuffled per item; scored by domain and task.
- `state.js`: version 2 under `energize.state.v2`, with `examHistory` (last 50 results; never touches ratings). The interview-prep app's save (`energize.state.v1`) is never read in or changed; Settings → Earlier record downloads it. An import whose topic list differs from this one is refused.
- `schema.js`: `validateExam` (ids `BX-<domain><task>-NN`, 4 options, answer index, rationale, a BCxP-guide source; the blueprint must add up). `interviewerPhrasing` → `fieldPhrasing`; `ladder` removed.

**Data and tools.** Cards live one file per area in `src/data/cards/<letter>.json`, joined in topic order by `tools/bank.js` (empty for now; the app falls back to `src/data/sample.json`, 6 BCxP cards built only on blueprint facts). `src/data/exam.json` holds the blueprint and the practice items (8 seed items until step 3 replaced them). The field guide is written per area in `content/field-guide/` and joined by `scripts/join-guide.js` into `content/study-guide.md` (never edit the joined file; the build refuses a stale one).

**UI.** Milestone banner and form; header slices *field* / *BCxP*; home nav Number Blitz · Practice exam · Browse; the practice exam screens (start with past results, one question at a time with flag and pause, review grid, result by domain with weakest domains and every miss with its rationale; the domain and task are shown only after submitting); Browse with *Field guide* and *BCxP* tabs and one search; card type names *Field scenario* and *Talk it through*, follow-up kind *Your call*, `dontSay` shown as *Common mistake*; the final screens *Go commission it.* (Day 1 checklist) and *Go pass it.* (exam-day checklist).

**Audit.** Minimal step-1 changes only: it reads the card files and both guides, and writes `audit-report.md`; the follow-up-chain report is written only with `--r2`. The full rework (wording, coverage, auditing `sample.json` and `exam.json`, removing the interview-era checks) is step 5.

**Tests.** The hand-computed scheduler and readiness tests run on `tests/fixtures/topics-fixture.json` (65 scrubbed topics with ratings, mapped to the new areas), and the grader tests on `tests/fixtures/cards-fixture.json` (one card per type), so they don't move when content changes. New: `tests/exam.test.js`. `tests/bank.test.js` checks each area as soon as its card file exists.

### Step 2 · Field guide (Dec 11)

Nine writers, one per area, in parallel, from one shared brief (structure, citation and evidence rules, baseline editions, every area's topics). About 82,000 words: every topic has Key facts with citations; most have a test sequence, what goes wrong, judgment calls, FM Global points, questions to ask on site and edition notes. Each area has one two-minute **Walk me through it** (C4 integrated test, A6 fire alarm acceptance, S3 wet-pipe acceptance, P3 pre-action trip test, F1 fire pump acceptance, E4 utility-failure test, K1 smoke control acceptance, G2 clean agent acceptance, B3 BESS safety systems).

| Area | Words | Printed section citations | ⚑ | To verify items |
| --- | --- | --- | --- | --- |
| 01 Cx process | 10,120 | 84 | 47 | 26 |
| 02 Fire alarm | 11,272 | 111 | 99 | 34 |
| 03 Sprinklers | 12,279 | 114 | 175 | 51 |
| 04 Pre-action | 6,941 | 48 | 46 | 25 |
| 05 Fire pumps | 7,841 | 40 | 95 | 22 |
| 06 Emergency power | 9,379 | 173 | 59 | 21 |
| 07 Smoke control | 6,948 | 124 | 30 | 23 |
| 08 Gaseous and ASD | 8,419 | 41 | 94 | 32 |
| 09 Energy storage | 8,499 | 116 | 27 | 17 |

**Where the section numbers came from.** NFPA's public committee reports on docinfofiles.nfpa.org (second-draft reports count as checked; 92 citations checked only against first drafts were marked ⚑ in review), the 2024 I-codes on the ICC reader and a public code viewer, FM Approvals examination standards, eCFR / osha.gov, and trade or AHJ documents that quote a section with its edition. FM data sheet sections are almost all ⚑ (fm.com blocks automated access); FM DS 5-28 is the exception (a publicly posted copy). Mid-review, the ICC reader began showing a bot challenge, and automated access to up.codes was not permitted, so no further I-code checking was possible from here.

**Review.** Every area passes `scripts/lint-guide.js`; no company, site, person or product names. An independent spot-check of 63 randomly drawn printed citations: all 47 that could be reached showed the cited number for the cited edition (the other 16 were the ICC reader and one FM Approvals page); 5 lines had dropped a condition or overstated the source, and were fixed (construction standpipe trigger, NFPA 25 qualification wording, NFPA 291 pitot advice, jockey relief valve triggers, FM diesel overspeed exception). Expect the same kind of slip elsewhere at roughly that rate: the step 5 audit and the owner's To verify pass are where they get caught.

**Known gaps.** IFC §907 beyond 907.2 and IBC §911 (fire alarm), NFPA 1225 Ch. 18 (ERRCS) values, NFPA 24 and most NFPA 14 numbers, FM DS 5-32 and 5-33 specifics: all chapter-level ⚑. Areas run longer than the brief's targets (mostly Key facts tables); left as is.

### Step 3 · BCxP guide and practice exam (Dec 11)

The BCxP guide is now written in parts, `content/bcxp/00-about.md` … `09-standards.md` and `99-sources.md`, joined by `scripts/join-guide.js` into `content/bcxp-guide.md` (the build refuses a stale one, as for the field guide). Three writers in parallel from one brief; each then wrote twice the blueprint's question count for every task in its domains, from its own guide text.

| Part | Words | ⚑ | To verify items |
| --- | --- | --- | --- |
| 00 About the exam | (kept; how-to-use paragraph added) | 1 | 1 |
| 01 The commissioning process at a glance | 1,963 | 3 | 4 |
| 02 Domain 1 — Managing Commissioning Projects | 3,785 | 2 | 2 |
| 03 Domain 2 — Preparing Commissioning Documentation | 5,448 | 2 | 2 |
| 04 Domain 3 — Conducting Commissioning Activities | 5,038 | 2 | 2 |
| 05 Domain 4 — Support Closeout Activities | 2,525 | 2 | 2 |
| 06 Domain 5 — Post-Occupancy Operation Phase Activities | 2,585 | 1 | 2 |
| 07 Domain 6 — Conducting Existing Building Commissioning | 5,217 | 1 | 1 |
| 08 Domain 7 — Conducting Ongoing Commissioning | 2,001 | 1 | 1 |
| 09 Commissioning standards and guidelines | 1,218 | 9 | 6 |

Each domain has one `###` per blueprint task (`### 3F. Witness commissioning test procedures`), with **What it is**, **Who and when**, **Inputs and outputs**, **How it's done**, **Key facts**, **Watch for** and an **Example**. **Questions:** 240 (D1 36 · D2 48 · D3 56 · D4 14 · D5 14 · D6 56 · D7 16), exactly twice the blueprint count per task, so a full 120-question exam draws with nothing short; the source of each is its task heading.

**Sources.** ASHRAE's standards are paywalled and ashrae.org refuses automated access, so the guide states the process as general practice from public owner guides (the federal commissioning guide of 2020, a federal agency's commissioning process manual, a state energy code compliance manual, the WBDG pages, DOE/FEMP O&M and M&V guides, the California Commissioning Collaborative's handbook, national-laboratory cost and monitoring-based commissioning reports). Only one section number is printed (`IECC-2024 §C408`, title only). Editions in the standards part were confirmed from publisher and ANSI store listings: Standard 202-2024, Guideline 0-2019, Guideline 0.2-2015, Guideline 1.1-2025 (supersedes 2007), Guideline 1.2-2019, Standard 230-2022, ASTM E2813-26, E2947-25, E2797-22.

**Review.** Three independent reviewers checked every question against its guide section (key, one best answer, support in the guide, rationale, cueing, clarity) and searched 24 distinctive stems on the web: no close match to any published question. One wrong key was fixed (a postponed chiller test called deferred where the guide calls it seasonal; rewritten around a missing prerequisite); one question gained the condition its key relied on; about 35 were edited for cueing or clarity. Guide fixes: the systems manual compiler (the three parts disagreed; now one wording, ⚑), seasonal vs deferred tests, task 1G's reading (⚑), the EBCx step count, the mixed-air temperature check, issue ranking by impact against cost, the existing-building payback (1.7 years in the paper, 2.2 in a DOE summary), and unsupported rating-system statements (⚑). Repeated points left as they are: three Domain 6 items on recording the as-found condition, three on the owner deciding.

**Tooling.** `scripts/join-guide.js` joins both guides; `scripts/lint-guide.js` now lints the BCxP parts too (title, the exam room's quote, task headings from the blueprint, To verify, citations and evidence in `content/evidence/bcxp-NN-*.md`). `tests/exam.test.js` checks the shipped bank holds twice the blueprint per task; the smoke test runs a Quick exam of 30.

### Step 4 · Cards (Dec 11)

**664 cards** in ten area files, every one of the 96 topics inside its range (Core 6–10 with ≥ 3 types, Support 4–6, Light 2–3), one walkthrough per area, 445 follow-ups. 206 cards are `confirmInEdition` (they rest on a ⚑ fact; their codeRef is the standard's name only, and Core scenarios among them carry a find-out follow-up).

| Area | Cards | confirmInEdition | number / order / matrix / scenario / defect / story |
| --- | --- | --- | --- |
| C Cx process | 72 | 4 | 11 / 13 / 7 / 30 / 11 / 0 |
| A Fire alarm | 85 | 38 | 30 / 12 / 6 / 25 / 12 / 0 |
| S Sprinklers | 66 | 46 | 25 / 6 / 13 / 16 / 6 / 0 |
| P Pre-action | 56 | 24 | 16 / 4 / 5 / 22 / 8 / 1 |
| F Fire pumps | 60 | 32 | 19 / 5 / 7 / 21 / 8 / 0 |
| E Emergency power | 64 | 15 | 16 / 5 / 8 / 26 / 9 / 0 |
| K Smoke control, passive | 55 | 3 | 19 / 8 / 8 / 14 / 6 / 0 |
| G Gaseous, ASD | 63 | 41 | 20 / 6 / 7 / 24 / 6 / 0 |
| B Energy storage | 52 | 2 | 15 / 3 / 6 / 21 / 7 / 0 |
| X BCxP exam | 91 | 1 | 10 / 15 / 13 / 39 / 14 / 0 |

**How.** One writer per area from one brief, each checking its file against the schema, the grader (every card answered right grades Clean), the walkthrough and story rules, and `scripts/audit.js --cards <file>` (a new option: audit one file). Then an independent reviewer per area or pair of areas checked meaning, prompts, beats, defect lines, matrices, flags and usefulness, and listed gaps; writers applied every fix and most considerations, cut weak cards and added gap cards. The worst finds: two diesel cards that contradicted each other on a slow pump; matrices with two right answers in a row (about a dozen, rebuilt); "—" cells inferred from the guide's silence; two-section prompts graded on one section; about 40 cards teaching ⚑ facts as settled; BCxP scenario cards that reused a practice-exam item's situation (rule now: a card may teach an exam item's principle, never its situation).

**Guide pass.** The reviews showed the guides flagged a fact ⚑ in Key facts but repeated it unflagged in How it's tested, the walkthrough, Cause and effect or Judgment calls, so the audit could not see the hedge. Five fixers carried every ⚑ through all nine areas and the BCxP guide (about 330 lines gained ⚑) and settled the contradictions reviewers found (door release live or bypassed in acceptance; release disconnect vs control valve for detector testing; the underground flush/hydrostatic order; lithium-ion exhaust, now design-dependent; the smoke-control duct detector; the CxP term; the EBCx step names; the payback figures). Twelve facts were confirmed and lost their ⚑ (eleven NFPA 13-2025 sections from a city plan-check correction sheet; the NFPA 110 generator-room rating from the second draft already cited in 06; NFPA 2001-2025 §4.3.4 from its TIA; FM Class 5600 §5.6.2/§5.6.3). Four cause-and-effect tables gained a citation column so their rows can carry ⚑. The audit was re-run on every area after the pass and each writer brought its cards in line.

**Tooling.** `scripts/audit.js`: a ⚑ line (a table row: the whole row) now counts as hedged; the Core scenario follow-up checks run (a dead branch had skipped them); `--cards <file>`. `scripts/audit-allow.json` holds one entry (a hypothetical gauge reading in a pre-action scenario). `tools/smoke.js` now also runs the card bank itself: it loads whole without `?deck=sample`, and a first shift plays through with every card answered right grading Clean (a clean first answer adds a second card on that topic, so the shift grows).

**Left for step 5:** see the audit rework items (v1 leftovers in `scripts/audit.js`; tables without a citation column; settling the rows behind "no hedge found" notes; second-draft-only citations and exam items resting on ⚑ facts for `VERIFY.md`).

### Step 5 · Audit and VERIFY.md (Dec 11)

**The audit, reworked.** `scripts/audit.js` lost the interview-prep machinery (mock decks, the story-script and debrief tracing, the round-2 report, three count nouns from the old campus) and now checks the practice exam as well as the cards. Coverage per topic and per exam task is part of the main report. The card and exam rules it enforces are now written down in `src/data/cards/README.md`.

**The practice exam.** Every item's source resolves in the BCxP guide, and the numbers, references and identifiers in its stem, key and rationale are found in the guide, the key's in its own section. Nine items carry their own givens (three worked calculations, five scenario details, one wording); each is allowlisted with the arithmetic or the reason, and the three calculations were rechecked. The audit also looks for test-wise cues. Answer positions were already even (25% each), but **the key was the longest option in 143 of 240 items (60%)**, so always picking the longest answer would have scored about 60%. Three writers edited 84 items, mostly by lengthening one distractor with a detail the guide rules out, and in eight by trimming the key; the key is now the longest in 59 items (25%, chance). Each writer checked every key in its domains against the guide and found none questionable. The audit now fails if the key is the longest in more than 35% of items, or if one position holds more than 35% of keys.

**Hedges.** The audit's "confirmInEdition but no hedge" note now fires only when none of a card's lines carries a hedge; all eight earlier notes were cards whose ⚑ row shares a value with a confirmed row nearby. One card was wrongly flagged: A4-num-03 (ohmic test, 30% / 40%) rests on NFPA 72-2025 Table 14.4.3.2, which is confirmed, so it now cites the table. The cause-and-effect tables without a citation column either rest on confirmed facts or open with a ⚑ sentence naming the unconfirmed sections; no column was added. In the BCxP guide the rating-system bullet on enhanced commissioning (review at about 10 months) now carries ⚑ like its neighbours, and a sampling bullet was split so its ⚑ covers only the unconfirmed sentence.

**Exam overlap.** Three BCxP cards share many words with a practice item. Two are the same method with different numbers (EUI, simple payback), which the rule allows. X11-def-01 reused BX-6J-01's situation (a final report with implemented, deferred and declined findings) and its answer; its planted line is now a different rule from the same section (hand over the updated CFR, not the first one).

**VERIFY.md** (written by the audit beside its report): 279 To verify items from the guides, by area, each a checkbox (ticks survive a rewrite); under each area the cards marked confirmInEdition (205), by topic, and the practice items whose key rests on a ⚑ line (2: BX-2J-01 and BX-5D-01, the ten-month warranty review); then 212 printed citations checked only against an NFPA draft report (NFPA 110 and 111 in emergency power, NFPA 72, 20, 25 and 2001 elsewhere). Its header says how to close an item. A test keeps it in step with the guides.

### Step 6 · Ship (Dec 11)

**QA on both phone sizes.** The smoke screenshots at 390 × 844, 430 × 932 and landscape 844 × 390, and the real bank in a phone-sized browser (home, a field scenario, the practice exam, matrices, both guides in Browse). Two fixes. Guide tables broke words anywhere, so narrow columns split words ("Weig / ht"); their cells now break at hyphenation points, and the five widest cause-and-effect tables scroll sideways inside their own box (the page itself never scrolls sideways). The matrix hint "a '—' is a test step too" now shows on field cause-and-effect matrices only, not on the BCxP matrices.

**Fresh history.** Every tracked file was scrubbed again (no company, client, site or personal information; no local paths). The repository was then recreated under the same name with one commit, tagged `v2.0`; the earlier history, its tags and its Actions runs are not in it, and the old repository description is gone with it. Pages deploys from `.github/workflows/pages.yml` as before, at the same URL.

**The v1.1 upgrade check.** `tools/smoke.js` checks an installed v1.1 app upgrading in place only where the `v1.1-round2` tag exists. This history has no such tag, so the check is skipped here; it passed on this build before the reset.

**Live.** https://shootc.github.io/energize/ serves the v2.0 build, identical to a local build apart from the build time and id. In headless Chrome on a fresh profile the service worker installs and takes control, and the app opens with the network off; no console errors. The deploy step warns that `actions/deploy-pages@v4` targets Node.js 20, which GitHub now runs on Node.js 24; it deploys fine.

## Rules for the content steps

### Field guide — `content/field-guide/NN-<area>.md` (written in step 2; these rules hold for every edit)

`node scripts/lint-guide.js` checks all of this (it runs in `npm run check`):

- The file starts `## <Area name>` and the opening sentence, word for word the building quote in `scripts/openings.js`. The `###` headings are exactly the area's topic names from `content/topics.json`, in order, then `### To verify: <Area name>`. Finer structure uses bold labels (**Key facts**, **How it's tested**, **Cause and effect**, **What goes wrong**, **Judgment calls**, **FM Global**, **Ask on site**, **Edition notes**, **Walk me through it**) or a `####` heading. Every heading is unique across both guides, because card sources resolve by heading text.
- **Citations** name standard, edition and section, written in full before every section number: `NFPA 72-2025 §14.4.3`, `IFC-2024 §901.5`, `NEC-2026 §700.12`, `NFPA 25-2026 Table 8.1.1.2`, `FM DS 5-28 (Oct 2025) §2.2.4`, `FM Class 1311 (Aug 2023) §4.2.1`, `29 CFR §1910.252(a)(2)`.
- **A section number is printed only once checked** against a public source showing it for that edition, and every printed citation has a row in `content/evidence/NN-<area>.md` (citation, what it supports, source URL, the edition the source shows). A source for an older edition means citing that older edition. A citation checked only against an NFPA *first-draft* report carries ⚑ right after it; second-draft reports (the committee's final text) count as checked, and the evidence file says so.
- Otherwise the citation names the standard, edition and chapter with ⚑ (cards built on it set `confirmInEdition: true`), and the area's **To verify** list says what to check.
- **Editions.** The baseline editions are in the table below; an **Edition notes** line says where a commonly adopted older edition differs.
- **Paraphrase only.** Never copy a standard's text; no quotation over a few words.

**Baseline editions (Dec 2026).** NFPA 3, 4, 90A, 241, 750: 2027 · NFPA 13, 20, 24, 72, 80, 105, 110, 111, 291, 2001, 2010, 12: 2025 · NFPA 25, 855, NEC: 2026 · NFPA 14, 30, 37, 51B, 69, 75, 76, 92, 101: 2024 · NFPA 22, 68: 2023 · NFPA 1225: 2022 · IBC / IFC / IMC: 2024 (the 2027 I-codes are finished but their publication was not confirmed) · UL 9540: 2023 · UL 9540A: 2026 (6th ed.) · ASME A17.1: 2025 · ASHRAE 15: 2024 · FM data sheets: revision dates mostly unconfirmed.

### BCxP guide — `content/bcxp/NN-*.md` (written in step 3)

- `node scripts/lint-guide.js bcxp` checks it. `00-about.md` keeps `# ENERGIZE BCxP guide`, `## About the exam` opening with the exam room's quote and `### Exam day checklist`; each domain file is `## Domain N — <name>` with its weight line and task list, then one `### NX. <task>` per blueprint task (the task text up to ", e.g."), in order; every part ends `### To verify: …`. Citations and evidence follow the field-guide rules, in `content/evidence/bcxp-NN-*.md`. Exam length, time limit and the reading list stay ⚑ until checked against ASHRAE.
- Practice items in `src/data/exam.json`: `{ id: 'BX-3F-01', domain: 3, task: 'F', stem, options: [4], answer: 0–3, rationale, source }`. Original questions only (never copied from real or vendor exams); four real options (no "all of the above"); the source is a BCxP-guide heading. Exactly two per scored question per task (240; `tests/exam.test.js` checks it). Every fact a question needs is in its task's section.

### Cards (step 4) — `src/data/cards/<letter>.json`

- Schema: `src/engine/schema.js` (`node validate.js` checks it; `node validate.js --headings` lists valid sources). Ids `<topic>-<num|ord|mat|scn|sty|def>-NN`; every card has a hook, a guide source and a par.
- Per topic: Core 6–10 cards with ≥ 3 types, Support 4–6, Light 2–3. Field scenarios carry follow-up chains (`why-not`, `what-if`, `number`, `own-it` shown as *Your call*, `find-out` on `confirmInEdition` cards only); about one walkthrough per area (`walkthrough: true`, par 120).
- Every number, section, step and beat must be found in the guide (`npm run audit`; in ENERGIZE 3 it checks the questions, not the cards); a deliberate exception goes in `scripts/audit-allow.json` with a reason.
- A card on a ⚑ fact sets `confirmInEdition: true` and names the standard only (or null) in codeRef. A matrix has one defensible answer per cell, and a "—" only where the guide says so. A number card grades the section its prompt asks about. A BCxP card may teach a practice-exam item's principle but never reuse its situation.
- In the guides, ⚑ goes at the end of a sentence or in a table's citation cell, never inside a value cell (cards quote cells and lines).

## How to check

```bash
npm run check          # tests, guide join current, validate, audit, build
node tools/smoke.js    # headless Edge/Chrome, ~3 minutes
```

## Decisions

ENERGIZE 3 (Dec 11, 2026, after v2 shipped):
- **Question style:** graded questions, not talk-it-out. Interview-style speaking and self-graded ticks don't prepare you for an exam or the job.
- **Hosting:** public and generic, same URL.
- **Scope:** fire and life safety in depth, plus the Cx process, plus electrical, cooling and controls at working level.
- **Exams:** BCxP, then ACG CxA, then BCA CCP, each from its published outline.
- **v2 content:** both guides stay as the reference, the cards convert into questions, and the 240 BCxP questions carry over.
- **Mechanics:** the open-book code-trainer pattern (outline, Cite-it, lookup drills, Review, levels), with all code and content written fresh.
- **Progress:** starts fresh (v3 tracks questions, not topics); the v2 record stays downloadable.

ENERGIZE 2:

1. Facts: written now and reviewed by the owner; every fact carries its standard, section and edition; unverifiable items get ⚑ and go into `VERIFY.md`.
2. Editions: current, with older editions noted where they differ.
3. History: a clean start under the same URL (fresh repository history in step 6, confirmed with the owner again before anything was deleted; done Dec 11, 2026).
4. Scope: fire and life safety systems plus their interfaces (generators and ATS, EPO, BMS / EPMS, HVAC shutdown and dampers, BESS, refrigerant detection, elevators, ERRCS).
5. The practice exam is the only place multiple choice is allowed, because the real exam is multiple choice.
6. The earlier interview-prep save is kept untouched in the browser and offered for download, never migrated.
