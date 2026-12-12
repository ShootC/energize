# Evidence for the guides' section citations

One file per area of the field guide, with the same name as its file in `content/field-guide/`, and one per part of the BCxP guide, named `bcxp-` plus its file name in `content/bcxp/` (these also list the document-level sources each part was written from). Every section or table citation printed in the guide (`NFPA 72-2025 §14.4.3`, `IFC-2024 §901.5`, `NFPA 25-2026 Table 8.1.1.2`) is listed here with the public source it was checked against. A requirement whose section could not be checked is cited by chapter in the guide, marked ⚑, and listed under that area's *To verify* heading instead.

`node scripts/lint-guide.js` checks that every printed citation is listed here.

| Column | What goes in it |
| --- | --- |
| Citation | Exactly as printed in the guide, e.g. `NFPA 72-2025 §14.4.3` |
| What it supports | The fact, in a few words |
| Public source | The URL of the page that shows the section number with that requirement for that edition |
| Edition the source shows | The edition the source itself is for |
