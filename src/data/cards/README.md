# Card bank (ENERGIZE 2, kept as the source of the questions)

ENERGIZE 3 converted these cards into the questions in `src/data/questions/`; each question's `from` names the cards it came from. The app no longer ships the cards, and the audit no longer checks them (it checks the questions). `node validate.js` still validates them, and `tests/convert.test.js` checks every card is accounted for. The rest of this file describes them as they were in ENERGIZE 2.

One file per area, named by the area letter: `C.json`, `A.json`, `S.json`, `P.json`, `F.json`, `E.json`, `K.json`, `G.json`, `B.json`, `X.json`. Each is a JSON array of cards for that area's topics (topic ids start with the letter). The build joins them in topic order. Check with `node validate.js`.

Every card is checked against the guides by `node scripts/audit.js` (`npm run audit`); an intended exception, such as a hypothetical gauge reading in a scenario, goes in `scripts/audit-allow.json` with a reason. The six-card `src/data/sample.json` is used only with `?deck=sample` (the smoke test pins itself to it) or if this folder is ever empty.

## Rules the validator and the audit enforce

**Per topic, by weight.** Core: 6–10 cards of at least 3 types. Support: 4–6. Light: 2–3.

**Follow-ups.** Every Core scenario card (walkthroughs aside) has 2 follow-ups, one of them a why-not or what-if; a Core scenario marked `confirmInEdition` also has a find-out. Every Core topic has at least 2 scenario cards with follow-ups; every Support topic has a scenario card with 1–2. A find-out follow-up goes only on a `confirmInEdition` card. A walkthrough (`walkthrough: true`) is a scenario card at par 120 with 1–2 follow-ups, and its beats are the guide's steps in the guide's order.

**Facts.** Every number (with its unit), section reference, identifier, word answer, step, beat, defect line and matrix cell is found in the guide, in the section the card's `source` names. A graded fact (a number field, the codeRef, an order step, a number follow-up's beats) found only outside that section is a finding. A number card that gives a codeRef also gives at least 3 `codeRefAliases`, because answers are graded by exact (lower-cased) match.

**Unconfirmed facts.** A card that draws on a line marked ⚑ (or "confirm in your edition") sets `confirmInEdition: true` and names the standard only (`NFPA 72`) or null in codeRef. In the guides, ⚑ goes at the end of a sentence or in a table's citation cell, never inside a value cell, since cards quote cells and lines.

**Prompts.** Open recall: no options, no "which of the following", and a number card's prompt never contains its answer. A matrix has one defensible answer per cell, and a "—" only where the guide says so.

**BCxP cards and the practice exam.** A card may teach the principle a practice item tests, never reuse the item's situation (the same building, counts or story), so drilling the card does not hand over the item's answer. The audit lists card prompts that share most of their words with an item's stem.

**Practice exam (`src/data/exam.json`).** Each item cites a section of the BCxP guide; the numbers, references and identifiers in its stem, key and rationale are in the guide, the key's in its own section. Each blueprint task has twice its exam count. No answer position holds more than 35% of keys, and the key is the longest option in no more than 35% of items. A worked calculation's givens and results go in `scripts/audit-allow.json` with the arithmetic in the reason.
