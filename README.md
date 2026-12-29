# ENERGIZE

*Know it, or know where to look it up.*

A question trainer for commissioning engineers on data-center projects, built on the job: every question is one you need to know the answer to, or know where to look it up, to do some part of commissioning. Fire and life safety goes deep (NFPA, ICC (IBC, IFC, IMC) and FM Global); the rest of the Cx process is at working level. It is also exam prep: the ASHRAE BCxP now, with the ACG CxA and BCA CCP to follow.

- **The job, by domain.** Ten domains and 50 tasks, from the Cx process and test scripts to fire alarm, sprinklers, pre-action, fire pumps, special hazards, smoke control, energy storage and emergency power, plus the electrical, cooling and controls work around them. Each task has its own question bank and mastery bar.
- **Graded by the app, every time.** Four question types: multiple choice, select-all, a number with its unit, and put-the-steps-in-order. Scenario chains carry one situation through two to four questions. No self-grading.
- **Know it or look it up.** Look-it-up questions name the book to open. After answering, **Cite it**: type the chapter (or NEC article, FM data sheet or FM Approvals class), then the exact section, for bonus XP.
- **Lookup drills.** Per book: *Which chapter?* and *Exact section*, from tables that map each fact to where it lives in the standard.
- **Review.** A miss comes back tomorrow; a right answer comes back after 2, 4, 8, 16 and 32 days. Answering again before a question is due doesn't push it further out.
- **Levels and badges.** XP, levels from Trainee to Principal Cx Engineer, a study streak, and badges that never gate anything.
- **Exams.** The BCxP practice exam: original questions drawn to the ASHRAE blueprint's domains and tasks, against a clock, scored by domain.
- Every fact comes from `content/study-guide.md` (the field guide) or `content/bcxp-guide.md`, and names its standard, edition and section. Items not yet confirmed from a public source carry ⚑ and are listed in [`VERIFY.md`](VERIFY.md).
- One file, no server, no accounts, no network. Installs to a phone's home screen and runs offline.

> **Version 3.0.** 1,628 graded questions across all ten domains, every task at its target, and the full lookup tables (853 entries in 20 books, FM Approvals class standards included). The audit checks every question against the guides and the lookups; the 374 that rest on an unconfirmed (⚑) fact say "confirm in your edition" and are listed in `VERIFY.md`. Next: the ACG CxA track. How it was built: `PROGRESS.md`.

## Get it on your phone

```
https://shootc.github.io/energize/
```

- **iPhone** (Safari): open the link → Share → **Add to Home Screen** → Add. It opens full-screen with its own icon and works with no signal after the first visit.
- **Android** (Chrome): open the link → ⋮ menu → **Install app** (or in the app: Settings → App → *Install on this phone*).

Progress lives in that browser's storage. When a newer build is published, the next time you open the app online the home screen shows *A newer build is ready — Reload*.

**Just the file.** Send yourself `dist/index.html` and open it in a browser. Everything works and progress stays in that browser; there is no home-screen icon or offline install on a plain file. iOS Safari does not open local HTML files well, so on an iPhone use the hosted link.

## A day with it

1. Open the app: your level and streak, then **Today** with how many questions are due.
2. **Today** is about 10 questions (Settings: 10, 20 or 30): due questions first, then new ones weighted toward the heavier domains and the tasks you know least. After each answer: right or wrong, the right answer, why, the code reference, a link into the guide, ⚑ *confirm in your edition* where the fact is not yet confirmed, and Cite it on look-it-up questions.
3. The summary shows what you got right, the XP, any level-up or new badge, and the misses, which are now in Review.
4. Any time: **Review** (everything due), a task from the outline, **Drills**, **Exams**, **Browse** (both guides, searchable), **Progress** (mastery by domain and task, badges).

**Practice exam.** Quick (30 questions) or full (120), apportioned to the blueprint's seven domains and their tasks. Questions you haven't seen come first, then the ones you missed. No feedback until you submit; then a score by domain and task, the weakest domains with a link into the guide, and every missed question with its rationale. The clock allows a minute a question: a practice pace, not ASHRAE's limit, which is still to be confirmed. It stops when you pause or leave the app, and running over is shown but doesn't end the exam. Pause any time and resume later.

## Export and import

Settings → **Export my progress** is a full backup (every question, Cite it, drill, practice exam, XP, badges, settings). Settings → **Import** loads one back, by file or by paste.

If this browser ran an earlier version of ENERGIZE, its record is left exactly as it was and never read in: Settings → **Earlier records** downloads it.

## Updating the content

Facts live in `content/`: the field guide is written one area per file in `content/field-guide/` and joined into `content/study-guide.md`; the BCxP guide is written one part per file in `content/bcxp/` and joined into `content/bcxp-guide.md` (run `node scripts/join-guide.js` after editing either). Questions are one file per domain in `src/data/questions/<NN>.json` and lookups one file per book in `src/data/lookups/<book>.json`; practice-exam questions are `src/data/exam.json`. The version 2 cards (`src/data/cards/<letter>.json`) stay as the source the questions were converted from. After editing:

```bash
npm run guide        # join content/field-guide/*.md → content/study-guide.md
npm run lint:guide   # both guides' structure and citation rules; every printed section has its source in content/evidence/
npm run validate     # schema: the outline, questions and lookups, the v2 card files, the practice exam
npm run lookups      # the lookup tables against the evidence rows and the guides (--write rebuilds them, --stats counts)
npm run audit        # every fact in every question and practice item against the guides and lookups → audit-report.md, VERIFY.md
npm test             # engine, bank, build and audit tests
npm run build        # → dist/
npm run check        # all of the above in order
```

The audit fails the tests until every fact the questions and the practice exam grade is found in the guides (or listed with a reason in `scripts/audit-allow.json`). The rules it enforces are at the top of `scripts/audit.js` and above each of its checks. It doesn't check the ENERGIZE 2 cards: they are kept only as the source of the questions, and `node validate.js` checks their form.

`VERIFY.md` lists every fact still to be confirmed against the published standards, with the questions and practice items that rest on each area's list. It is regenerated by the audit (your ticks are kept); to close an item, fix the guide as its header explains and run `npm run check`.

## Hosting on GitHub Pages

The repository is public and `.github/workflows/pages.yml` builds `dist/` and publishes it on every push to `main` (about a minute; repo → Actions). Open the app once while online afterwards: it shows the Reload note and switches to the new build.

## Developing

Needs Node 20+ and no `npm install` (there are no dependencies).

```bash
npm test                     # grading, Review, mastery, XP and levels, badges, selection, the practice exam, schemas, bank, build, audit
node build.js                # dist/index.html + manifest, service worker and icons
node tools/smoke.js          # headless Edge/Chrome: Today through every question type and a chain, Cite it, Review, drills, a task, the practice exam, Progress, Browse, Settings, offline and install, at 390×844, 430×932 and landscape
```

Dev parameters on the page (never saved): `?date=2026-12-11` for today, `?q=<question id>` to open one question (its whole chain), `?seed=abc` to draw the same practice exam every time. State is in `localStorage` under `energize.state.v3`; Settings → Reset clears it.

Layout: `src/engine/` (rules, pure JS, tested), `src/ui/` (screens), `src/pwa/` (manifest and service worker templates), `src/data/` (questions, lookups, the practice exam, and the v2 cards the questions were converted from), `content/` (the outline and guides: the source of truth), `tools/` (bank loader, markdown renderer, icon, smoke test), `scripts/` (guide join, lint, audit), `tests/`.

## Sources

The guides paraphrase the standards and cite them by edition and section; no standard's text is reproduced. NFPA, ICC, FM Global and ASHRAE publish the standards, codes, data sheets and the BCxP exam content outline; this project is not affiliated with any of them. On a real project the adopted editions, local amendments, the insurer's requirements and the project documents decide what applies.
