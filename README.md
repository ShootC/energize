# ENERGIZE

*Commission the campus. Pass the BCxP.*

A study game for commissioning the fire and life safety systems of a data center, and everything they tie into, to NFPA, ICC (IBC, IFC, IMC) and FM Global requirements, plus practice for the ASHRAE BCxP exam. The campus is dark; every study area is a building, every topic a system that has to pass commissioning before its lights come on. Each day you run a short shift of the cards that are due, rated on the same ladder every time, so the readiness number means something.

- Ten areas: Cx process and integrated testing · fire alarm and communications · sprinklers, underground and standpipes · pre-action and the data hall · fire pumps and water tanks · emergency power and electrical interfaces · smoke control, HVAC and passive protection · gaseous, mist and aspirating detection · energy storage and hazards · the BCxP exam.
- Six card types: cold numbers with code sections, order-the-steps, build-the-matrix, field scenarios on a timer (with follow-up chains and out-loud walkthroughs), talk-it-through, spot-the-defect.
- A BCxP practice exam: original multiple-choice questions drawn to the ASHRAE blueprint's domain and task counts, scored by domain.
- Every fact comes from `content/study-guide.md` (the field guide) or `content/bcxp-guide.md`, and names its standard, edition and section; `scripts/audit.js` checks that every card and practice question still matches. Items a writer could not confirm from a public source carry ⚑ and are listed in [`VERIFY.md`](VERIFY.md) for checking against the standard.
- One file, no server, no accounts, no network. Installs to a phone's home screen and runs offline.

> **Version 2.0.** 664 cards across 96 topics in ten areas, the field guide and the BCxP guide, and 240 practice-exam questions. Every card and question is checked against the guides; the facts still to confirm against the published standards are in [`VERIFY.md`](VERIFY.md). How it was built: `PROGRESS.md`.

## Get it on your phone

```
https://shootc.github.io/energize/
```

- **iPhone** (Safari): open the link → Share → **Add to Home Screen** → Add. It opens full-screen with its own icon and works with no signal after the first visit.
- **Android** (Chrome): open the link → ⋮ menu → **Install app** (or in the app: Settings → App → *Install on this phone*).

Progress lives in that browser's storage. When a newer build is published, the next time you open the app online the campus screen shows *A newer build is ready — Reload*.

**Just the file.** Send yourself `dist/index.html` and open it in a browser. Everything works and progress stays in that browser; there is no home-screen icon or offline install on a plain file. iOS Safari does not open local HTML files well, so on an iPhone use the hosted link.

## A day with it

1. Open the app. The header leads with the readiness for your milestone's focus (field, or BCxP), then overall and how many topics you've tested; the line under the date counts down to the milestone. The map shows which buildings are dark, warming up or energized.
2. Tap **Start shift**: 15 cards by default. In field focus: up to 6 redos (Not Ready and Needs Improvement first), new and due topics, one out-loud walkthrough and 2 BCxP cards. In exam focus: 8 BCxP cards, 6 field cards to keep them warm and a walkthrough. New topics come in area order: Cx process → fire alarm → pre-action → emergency power → smoke control → gaseous and ASD → energy storage → fire pumps → sprinklers.
3. Answer every blank. Spoken cards are graded by what you tick; a chained card's follow-ups come after you grade the main answer, and the card takes its worst layer. After each card: the result, the correction in the guide's words, the memory hook if you missed, and a link to re-read the section.
4. The debrief shows readiness before → after and the topics to re-read. **Keep going** pulls the next five due topics.
5. Any time: **Number Blitz** (60 seconds of numbers from your stronger topics), **Practice exam**, **Browse** (both guides, searchable).

Tap a building for its topics, each with its rating, streak and next review, and a **Drill this** button.

**Ratings.** Locked In 100 · Minor Refresh 75 · Needs Improvement 40 · Not Ready 10 · Not Tested 0, weighted Core ×3, Support ×2, Light ×1. Review intervals: 4, 2, 1 and 1 days. A clean session on a topic (two different cards clean in one day; one on a Light topic) makes it Minor Refresh, and two clean sessions running make it Locked In. A slip is Minor Refresh; a miss with the framework right is Needs Improvement, without it Not Ready.

**Milestones.** Settings → **Milestone**: a name (*Day 1*, *BCxP exam*), a focus (**Field** or **Exam**) and a date. Until you set a date the home screen asks for one and reviews run on a rolling 7-day horizon. Once it's set, the header counts down to it. The day before is the **sweep**: every topic in the focus not Locked In, up to 20 cards, with misses redone before it ends. The day itself is **day-of mode**: six quick cards from your strongest topics (plus one walkthrough warm-up in field focus), then stop, with the Day 1 or exam-day checklist. The day after, the app asks for the next milestone; every rating carries over.

**Follow-ups and interrupt mode.** After the main answer, "They follow up…" slides in with the next question and its timer: *why not* (the alternative the guide rejects), *what if* (it fails again, the contractor says it passed, the AHJ disagrees), *the number* (the criterion and its section), *your call*, *find out* (where the guide says to confirm the edition). With interrupt mode (Settings → Shift, on by default in field focus) the first follow-up cuts in partway through a scenario answer; your clock pauses until you're back.

**Practice exam.** Quick (30 questions) or full (120), apportioned to the blueprint's seven domains and their tasks. Questions you haven't seen come first, then the ones you missed. No feedback until you submit; then a score by domain and task, the weakest domains with a link into the guide, and every missed question with its rationale. Pause any time and resume later. Practice only: topic ratings don't move.

## Export and import

Settings → Export → **state.json** is a full backup (ratings, history, practice exams, XP, settings); **topics.json** is just the topic list with its ratings. Settings → Import takes either, by file or by paste.

If this browser ran the earlier interview-prep version of ENERGIZE, its record is left exactly as it was and never read in: Settings → **Earlier record** downloads it.

## Updating the content

Facts live in `content/`: the field guide is written one area per file in `content/field-guide/` and joined into `content/study-guide.md`; the BCxP guide is written one part per file in `content/bcxp/` and joined into `content/bcxp-guide.md` (run `node scripts/join-guide.js` after editing either). Cards are one file per area in `src/data/cards/<letter>.json` (see the README there); practice-exam questions are `src/data/exam.json`. After editing:

```bash
npm run guide        # join content/field-guide/*.md → content/study-guide.md
npm run lint:guide   # both guides' structure and citation rules; every printed section has its source in content/evidence/
npm run validate     # schema: the card files, the sample deck, the practice exam
npm run audit        # every fact on every card and practice question against the guides → audit-report.md, VERIFY.md
npm test             # engine, bank, build and audit tests
npm run build        # → dist/
npm run check        # all of the above in order
```

The audit fails the tests until every number, section, step and beat is found in the guides (or listed with a reason in `scripts/audit-allow.json`). The card and practice-exam rules it enforces are listed in `src/data/cards/README.md`.

`VERIFY.md` lists every fact still to be confirmed against the published standards, with the cards and practice questions that rest on each area's list. It is regenerated by the audit (your ticks are kept); to close an item, fix the guide as its header explains and run `npm run check`.

## Hosting on GitHub Pages

The repository is public and `.github/workflows/pages.yml` builds `dist/` and publishes it on every push to `main` (about a minute; repo → Actions). Open the app once while online afterwards: it shows the Reload note and switches to the new build.

## Developing

Needs Node 20+ and no `npm install` (there are no dependencies).

```bash
npm test                     # engine rules, milestones, shift profiles, chains, the practice exam, bank, build, audit
node build.js                # dist/index.html + manifest, service worker and icons
node tools/smoke.js          # headless Edge/Chrome: a shift, chains and interrupt mode, every milestone state at 390×844 and 430×932, the practice exam, Browse, Settings, offline, install, the upgrade from v1.1
node validate.js --headings  # the headings a card's source may start with
```

Dev parameters on the page (never saved): `?date=2026-12-11` for today, `?milestone=2026-12-18` (or `none`) and `?focus=field|exam` for the milestone, `?interruptAt=1` to make the first follow-up cut in after a second, `?card=X1-num-01` to open one card, `?deck=sample` for the sample deck, `?seed=abc` to draw the same practice exam every time. State is in `localStorage` under `energize.state.v2`; Settings → Reset clears it.

Layout: `src/engine/` (rules, pure JS, tested), `src/ui/` (screens and cards), `src/pwa/` (manifest and service worker templates), `src/data/` (cards, the sample deck, the practice exam), `content/` (the source of truth), `tools/` (card-bank loader, markdown renderer, icon, smoke test), `scripts/` (guide join, audit), `tests/`.

## Sources

The guides paraphrase the standards and cite them by edition and section; no standard's text is reproduced. NFPA, ICC, FM Global and ASHRAE publish the standards, codes, data sheets and the BCxP exam content outline; this project is not affiliated with any of them. On a real project the adopted editions, local amendments, the insurer's requirements and the project documents decide what applies.
