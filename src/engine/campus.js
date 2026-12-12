// Areas → buildings on the campus map, and the energize rule.

import { LOCKED_IN, POINTS, MINOR_REFRESH, weightOf, weightedReadiness } from './rating.js';

// `quote` is the "what this building proves" line shown when it energizes — the opening line
// of its area in content/study-guide.md or content/bcxp-guide.md (heading in `quoteSource`).
export const BUILDINGS = [
  {
    id: 'hq',
    area: 'Cx process & integrated testing',
    name: 'Commissioning trailer',
    quote: 'Commissioning proves, with documented tests, that every fire and life safety system does what the owner\'s requirements and the codes say it must, alone and together.',
    quoteSource: 'Cx process and integrated testing',
  },
  {
    id: 'yard',
    area: 'Sprinklers, underground & standpipes',
    name: 'Yard, underground main and riser room',
    quote: 'Sprinkler, underground and standpipe acceptance proves the piping is clean and tight under pressure and the water gets where it is needed.',
    quoteSource: 'Sprinklers, underground and standpipes',
  },
  {
    id: 'hall1',
    area: 'Pre-action & the data hall',
    name: 'Data Hall 1',
    quote: 'Pre-action acceptance proves two opposite things: the system holds water back until the right conditions occur, and then delivers it fast enough.',
    quoteSource: 'Pre-action and the data hall',
  },
  {
    id: 'pump',
    area: 'Fire pumps & water tanks',
    name: 'Pump house',
    quote: 'The field acceptance test proves the installed pump reproduces its certified shop curve at churn, 100% and 150% of rated flow.',
    quoteSource: 'Fire pumps and water tanks',
  },
  {
    id: 'gen',
    area: 'Emergency power & electrical interfaces',
    name: 'Generator block',
    quote: 'Emergency power testing proves every life-safety load rides through a utility failure, is back within its required time, and returns to normal without anyone touching it.',
    quoteSource: 'Emergency power and electrical interfaces',
  },
  {
    id: 'office',
    area: 'Smoke control, HVAC & passive protection',
    name: 'Office block and stair tower',
    quote: 'Smoke control, HVAC and passive protection testing proves smoke and fire stay where the design says they will, and people can still get out.',
    quoteSource: 'Smoke control, HVAC and passive protection',
  },
  {
    id: 'hall2',
    area: 'Gaseous, mist & aspirating detection',
    name: 'Electrical rooms and Data Hall 2',
    quote: 'Clean agent acceptance proves the system can reach and hold concentration without discharging it.',
    quoteSource: 'Gaseous, mist and aspirating detection',
  },
  {
    id: 'energy',
    area: 'Energy storage & hazards',
    name: 'Energy yard',
    quote: 'Battery fire protection commissioning proves a layered defense works in order.',
    quoteSource: 'Energy storage and hazards',
  },
  {
    id: 'field',
    area: 'Fire alarm & communications',
    name: 'Fire alarm and communications room',
    quote: 'Fire alarm commissioning proves every input reaches the control unit and every output it commands actually happens, on normal and on standby power.',
    quoteSource: 'Fire alarm and communications',
  },
  {
    id: 'conf',
    area: 'BCxP exam',
    name: 'Exam room',
    quote: 'The BCxP exam tests the commissioning process across new construction, closeout, existing buildings and ongoing commissioning.',
    quoteSource: 'About the exam',
  },
];

export const ENERGIZE_LOCKED_SHARE = 0.6;

export function buildingForArea(area) {
  return BUILDINGS.find((b) => b.area === area) || null;
}

export function topicsInBuilding(topics, building) {
  return topics.filter((t) => t.area === building.area);
}

// A building energizes when every topic in it is ≥ Minor Refresh and ≥ 60% of
// its weighted points are at Locked In (Σ weight of Locked In topics ÷ Σ weight).
export function buildingStatus(topics, building) {
  const own = topicsInBuilding(topics, building);
  const totalWeight = own.reduce((s, t) => s + weightOf(t), 0);
  const lockedWeight = own.filter((t) => t.rating === LOCKED_IN).reduce((s, t) => s + weightOf(t), 0);
  const allAtLeastMinor = own.every((t) => POINTS[t.rating] >= POINTS[MINOR_REFRESH]);
  const lockedShare = totalWeight ? lockedWeight / totalWeight : 0;
  return {
    id: building.id,
    name: building.name,
    area: building.area,
    topics: own.length,
    readiness: weightedReadiness(own).value,
    lockedShare,
    allAtLeastMinor,
    energized: own.length > 0 && allAtLeastMinor && lockedShare >= ENERGIZE_LOCKED_SHARE,
  };
}

export function campusStatus(topics) {
  return BUILDINGS.map((b) => buildingStatus(topics, b));
}
