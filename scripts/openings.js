// The opening sentence of each part of the guides: the first paragraph under the heading, word
// for word. scripts/lint-guide.js holds the guides to these (change both together), and
// tests/markdown.test.js checks each is still in the joined guide. `guide` is which guide the
// heading is in: 'field' (content/study-guide.md) or 'bcxp' (content/bcxp-guide.md).

export const OPENINGS = [
  { guide: 'field', heading: 'Cx process and integrated testing', text: "Commissioning proves, with documented tests, that every fire and life safety system does what the owner's requirements and the codes say it must, alone and together." },
  { guide: 'field', heading: 'Sprinklers, underground and standpipes', text: 'Sprinkler, underground and standpipe acceptance proves the piping is clean and tight under pressure and the water gets where it is needed.' },
  { guide: 'field', heading: 'Pre-action and the data hall', text: 'Pre-action acceptance proves two opposite things: the system holds water back until the right conditions occur, and then delivers it fast enough.' },
  { guide: 'field', heading: 'Fire pumps and water tanks', text: 'The field acceptance test proves the installed pump reproduces its certified shop curve at churn, 100% and 150% of rated flow.' },
  { guide: 'field', heading: 'Emergency power and electrical interfaces', text: 'Emergency power testing proves every life-safety load rides through a utility failure, is back within its required time, and returns to normal without anyone touching it.' },
  { guide: 'field', heading: 'Smoke control, HVAC and passive protection', text: 'Smoke control, HVAC and passive protection testing proves smoke and fire stay where the design says they will, and people can still get out.' },
  { guide: 'field', heading: 'Gaseous, mist and aspirating detection', text: 'Clean agent acceptance proves the system can reach and hold concentration without discharging it.' },
  { guide: 'field', heading: 'Energy storage and hazards', text: 'Battery fire protection commissioning proves a layered defense works in order.' },
  { guide: 'field', heading: 'Data-center electrical, mechanical and controls', text: 'Electrical, mechanical and controls commissioning proves the IT load stays powered and cooled through every failure the design says it can ride through.' },
  { guide: 'field', heading: 'Fire alarm and communications', text: 'Fire alarm commissioning proves every input reaches the control unit and every output it commands actually happens, on normal and on standby power.' },
  { guide: 'bcxp', heading: 'About the exam', text: 'The BCxP exam tests the commissioning process across new construction, closeout, existing buildings and ongoing commissioning.' },
];
