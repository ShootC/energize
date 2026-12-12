## Pre-action and the data hall

Pre-action acceptance proves two opposite things: the system holds water back until the right conditions occur, and then delivers it fast enough.

This area covers the sprinkler system most data halls and critical electrical rooms actually get: a pre-action system, where a detection system and a releasing panel stand between the water supply and normally dry pipe. It also covers the room the system protects: containment, cable trays, raised floors and the IT equipment room rules in NFPA 75 and NFPA 76, and the FM Global data sheet that an FM-insured owner will hold the design to. The piping is still a sprinkler system (see *Sprinklers, underground and standpipes* for hydraulics, spacing and wet-system acceptance), the release logic is a fire alarm function (see *Releasing service: cross-zoning, abort and supervision* in Fire alarm and communications), and gaseous systems and aspirating detection have their own area.

### Pre-action system types and when each is used

A pre-action system uses closed sprinklers on piping that holds air or nitrogen instead of water, with a separate detection system in the same area. The type is defined by what has to happen before the pre-action valve opens, and the commissioning engineer has to know which type is on the drawings before writing a single test step.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Recognized types | 3: single interlock, non-interlock, double interlock; plans must state which | NFPA 13-2025 §8.3.2.1 |
| Single interlock: valve opens on | detection only | NFPA 13-2025 §8.3.2.1 |
| Non-interlock: valve opens on | detection OR a sprinkler operating (loss of air) | NFPA 13-2025 §8.3.2.1 |
| Double interlock: valve opens on | detection AND a sprinkler operating (loss of air) | NFPA 13-2025 §8.3.2.1 |
| Largest system on one pre-action valve | 1000 sprinklers (single and non-interlock; double interlock is sized by volume and delivery time) | NFPA 13-2025 §8.3.2.2 for the limit; that it covers single and non-interlock only is NFPA 13-2025 Ch. 8 ⚑ |
| Piping and detection must be automatically supervised when the system has more than | 20 sprinklers | NFPA 13-2019 §8.3.2.4.1; NFPA 13-2025 Ch. 8 ⚑ |
| Detection (release) coverage | every area the pre-action system protects | NFPA 13-2019 §8.3.1.6.2; NFPA 13-2025 Ch. 8 ⚑ |
| Heat-actuated release devices | rated to operate at a lower temperature than the sprinklers | NFPA 13-2019 §8.3.1.6.3; NFPA 13-2025 Ch. 8 ⚑ |
| Releasing control unit | listed for releasing service, with listed compatible releasing devices | NFPA 72-2019 §23.11.1, §23.11.2; NFPA 72-2025 Ch. 23 ⚑ |
| Removing the electric actuator (solenoid) from the valve | must show as an impairment, audibly and visibly, at the releasing panel (new in the 2019 edition, effective 1 January 2021) | NFPA 13-2019 Ch. 8 ⚑ |
| Pendent sprinklers on steel pre-action pipe | on return bends or listed dry pendents, so water is not trapped in drops | NFPA 13-2025 Ch. 8 ⚑ |

**How each type releases**

- **Single interlock**: detection operates, the releasing panel energizes the solenoid, the valve opens and the pipe fills. Water leaves only through sprinklers that have fused. By the time a sprinkler opens, the system behaves like a wet system.
- **Non-interlock**: either detection or the loss of supervisory air from an open sprinkler opens the valve. It still delivers water if the detection system has failed. A broken sprinkler or a knocked-off fitting floods the pipe and discharges.
- **Double interlock**: both events are needed. Detection alone leaves the pipe dry. A broken sprinkler alone gives a low-air supervisory signal and no water. The valve trim is either electric/pneumatic (a solenoid plus a pneumatic actuator in series) or electric/electric (the panel sees a detector and a low-air pressure switch and then energizes one solenoid).
- **Deluge**, for contrast: open sprinklers or nozzles, no supervisory air, and every outlet discharges when detection opens the valve. It is used on transformers and similar hazards, not in white space.

**When each is used**

- Single interlock is the usual choice for data halls, electrical rooms and other water-sensitive spaces: it guards against accidental discharge from mechanical damage without delaying water in a real fire.
- Non-interlock suits spaces where the owner wants early fill but will not accept a detection failure leaving the room unprotected.
- Double interlock was developed for freezers, where water entering the pipe at all is the loss (ice plugs). It turns up in white space because owners fear water; see *Double-interlock trade-offs and design penalties*.

**Cause and effect**

| Input | Single interlock | Non-interlock | Double interlock |
| --- | --- | --- | --- |
| Detection only (release condition met) | Valve opens, pipe fills, waterflow alarm | Valve opens, pipe fills, waterflow alarm | Alarm only; valve stays shut |
| Sprinkler opens or pipe breaks, no detection | Low-air supervisory only | Valve opens; water discharges from the opening | Low-air supervisory only |
| Detection and sprinkler open | Discharge from the open sprinkler | Discharge from the open sprinkler | Valve opens; discharge after the delivery delay |
| Emergency manual release at the valve | Valve opens | Valve opens | Valve opens (hydraulic release bypasses both interlocks on most trim; confirm against the listing) |
| Loss of the releasing panel (primary and standby power) | No automatic release | Still releases on loss of air | No automatic release |

**What goes wrong**

- The drawings say "pre-action" without the type, and the valve trim delivered does not match the sequence of operations. Fix: get the type, the trim model and the releasing matrix on one submittal before the test script is written.
- Electric/electric double-interlock logic programmed as single interlock (the low-air switch is wired as supervisory only). It shows up when the detection-only test trips the valve. Fix: reprogram and repeat every leg.
- Pendent sprinklers threaded straight into branch lines, trapping water after the first trip. Fix: return bends or dry pendents, and drain every drop that was flooded. ⚑
- The solenoid's coil voltage or model is not the one the releasing panel is listed with. Fix: check the panel's compatibility list, not just that the valve opens. ⚑

**Ask on site**

- Which type is each system, and is the double-interlock trim electric/electric or electric/pneumatic?
- What is the detection input: spot detectors, aspirating detection, or both, and is it cross-zoned?
- Where is the emergency manual release, and who is allowed to touch it?

### Supervisory air or nitrogen: pressure, leakage and restoration

The gas in the pipe does two jobs: it supervises the piping's integrity (a leak or an open sprinkler shows as low pressure), and on non-interlock and double-interlock systems it is one of the release conditions. A system that will not hold air generates nuisance supervisory signals, runs its compressor to death and, on a double interlock, sits one event away from tripping.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Minimum supervisory pressure (air or nitrogen) | 7 psi; the 2016 text applied it to non-interlock and double-interlock systems | NFPA 13-2019 §8.3.2.4.3; NFPA 13-2025 Ch. 8 ⚑ |
| Acceptance air test (dry and double-interlock pre-action) | 40 psi for 24 h; fix leaks if the loss exceeds 1.5 psi | NFPA 13-2025 Ch. 29 ⚑ |
| Pressure supervisory signals | 2 separate signals: off-normal (pressure has risen or fallen) and restoration to normal | NFPA 72-2019 §17.17.2.1; NFPA 72-2025 Ch. 17 ⚑ |
| Off-normal threshold for air pressure supervision | 10 psi above or below normal | NFPA 72-2025 Ch. 17 ⚑ |
| Periodic air leakage test | every 3 years: 40 psi for 2 h with no more than 3 psi loss, or air supply shut off for 4 h at normal pressure with no low-air signal | NFPA 25-2026 Ch. 13 ⚑ |
| Low-air alarm test | quarterly in the NFPA 25 summary table for pre-action valves (annual for dry-pipe valves) | NFPA 25-2026 Ch. 13 ⚑ |
| Air supply capacity (dry-pipe rule, commonly specified for pre-action) | restore normal pressure within 30 min | NFPA 13-2025 Ch. 8 ⚑ |
| Friction-loss coefficient for steel pipe in dry and pre-action systems | C = 100 | NFPA 13-2025 Ch. 28 ⚑ |
| C value allowed with listed nitrogen, vapor corrosion inhibitor or vacuum corrosion mitigation | C = 120 | NFPA 13-2025 §28.3.4.8.1 |
| Vacuum (negative-pressure) dry and pre-action systems | recognized in their own section; equipment and sprinklers must be listed for vacuum service | NFPA 13-2025 §8.11 |
| Vapor corrosion inhibitor systems | listed assembly, permanently installed, with a means of checking vapor concentration | NFPA 13-2025 §8.2.11 |

**How it's tested**

1. Confirm the hydrostatic test is complete and the piping has been drained, including every auxiliary drain and low point.
2. Pressurize to 40 psi, isolate the air supply, record pressure and ambient temperature, and tag the gauge. ⚑
3. Read again at 24 h. A loss above 1.5 psi fails: soap-test the fittings, repair and repeat the full 24 h. ⚑
4. Set the system to its normal supervisory pressure through the air maintenance device (regulator and restricted orifice), not through the bypass.
5. Bleed air slowly at the inspector's test or a trim valve and record the pressure at which the low-air supervisory signal arrives, and that it arrives as supervisory, not alarm or trouble.
6. Where a high-air signal is provided, raise the pressure and record that setpoint too.
7. Restore normal pressure and confirm the restoration signal clears at the panel and at the supervising station.
8. Time the compressor or nitrogen generator from the low-air setpoint back to normal, and record run time and cut-in and cut-out pressures.
9. For nitrogen, record purity at the far-end vent or analyzer once the purge cycle is complete (commonly 98%; use the listing's figure).

**What goes wrong**

- The 24 h test is run with the compressor still connected, which proves nothing. Fix: witness the isolation, or lock it.
- The low-air switch is set below the pressure at which a pneumatic actuator releases, so the first sign of a leak on a double interlock is a half-tripped valve. Fix: set the supervisory signal well above the trip point per the valve data sheet.
- A compressor sized to fill in 30 min is left on the fast-fill bypass, so it can feed an open sprinkler and mask the pressure drop. Fix: bypass closed and tagged after filling. ⚑
- Short-cycling compressor: a leak, a failed check valve in the air line or a waterlogged trim. Count starts per hour before calling it normal.
- Nitrogen generator commissioned but the vents left closed, so oxygen is never purged and purity never reaches the design value.
- Temperature swings in an unconditioned shell read as leakage or as a pass. Record temperature with pressure.

**Judgment calls**

- Air or nitrogen: compressed air brings oxygen and moisture to steel that will always hold some trapped water after the first trip test. Nitrogen slows corrosion and, where the mitigation system is listed, lets the designer calculate with C = 120 instead of 100. The trade is a generator to maintain: if the corrosion mitigation is not kept in service, the system has to be recalculated at the lower C value (NFPA 25-2026 Ch. 4 ⚑).
- The contractor says the 1.5 psi loss is "just temperature". Accept that only with a logged temperature drop that accounts for it; otherwise repeat the test over a stable period. ⚑
- On a single interlock the air is supervision only, and some owners run it at the low end to limit compressor wear. On a double interlock the pressure also sets how quickly the low-air leg responds, so follow the valve manufacturer's table.

**Edition notes**

- NFPA 13-2025 reorganized the dry-pipe section; the pre-action air rules sit in the pre-action section but point into the dry-pipe rules, so re-check every cross-reference when the project is on the 2022 or 2019 edition.
- NFPA 13-2022 allowed C = 120 for nitrogen only; NFPA 13-2025 extends it to vapor corrosion inhibitor and vacuum systems.

**Ask on site**

- What are the normal, low-air and (if any) high-air setpoints, and where are they documented?
- Is the gas air or nitrogen, and does the hydraulic calculation depend on it?
- Is there a shared compressor or generator, and does each system have its own maintenance device and check valve?

### Trip test and water delivery time

The trip test is the acceptance test for the whole chain: detector, panel, release circuit, solenoid, valve, waterflow alarm and, on a double interlock, the time it takes water to reach the far end. It is done before IT equipment arrives, because it puts water in the pipe over the data hall.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Hydrostatic test before any trip test | 200 psi for 2 h (50 psi above working pressure where that is over 150 psi) | NFPA 13-2025 Ch. 29 ⚑ |
| Double-interlock system larger than 500 gal | must be shown to deliver water within 60 s | NFPA 13-2025 §8.3.2.3.1.2 |
| Alternative for double interlock: delivery time by hazard | from the dry-pipe delivery table, to the trip test connection or test manifold | NFPA 13-2025 §8.3.2.3.1.4; NFPA 13-2025 Table 8.2.4.3.2 |
| Delivery table values (time; remote sprinklers open) | light 60 s, 1; ordinary 50 s, 2; extra 45 s, 4; high-piled storage 40 s, 4 (values ⚑) | NFPA 13-2025 Table 8.2.4.3.2 |
| How the delivery test starts | at normal air pressure, detection activated and the test connection opened at the same moment | NFPA 13-2025 §8.3.2.3.1.4 |
| Single and non-interlock | no delivery time limit in NFPA 13; the limit is 1000 sprinklers per valve | NFPA 13-2025 §8.3.2.2 for the limit; that single and non-interlock have no delivery time is NFPA 13-2025 Ch. 8 ⚑ |
| Double-interlock piping | not gridded | NFPA 13-2025 §8.3.2.7.1 |
| Pre-action piping protecting storage (other than miscellaneous storage) | not gridded | NFPA 13-2025 §8.3.2.7.2 |
| Periodic trip test | annually; full-flow trip with the control valve fully open every 3 years | NFPA 25-2026 Ch. 13 ⚑ |
| Delivery time has grown by 25% over the acceptance result | triggers an obstruction investigation | NFPA 25-2026 Ch. 14 ⚑ |
| Original double-interlock trip test result | kept on the system's information sign | NFPA 25-2026 Ch. 4 ⚑ |

**How it's tested**

1. Prerequisites: hydrostatic and air tests signed off, detection and releasing panel pre-tested point by point with the solenoid disconnected, water supply and drain capacity confirmed, and every low point located.
2. Notify the supervising station, the building operator and the AHJ or insurer witness; put the fire alarm outputs that should not operate (power-down, HVAC shutdown) in the state the script calls for, and record each bypass.
3. Record static water pressure, supervisory air pressure and priming water level; confirm the control valve is open and the solenoid is reconnected and supervised.
4. Prove the hold-back legs first. Double interlock: operate detection alone and confirm alarm but no valve trip; reset; then drop air alone and confirm supervisory but no trip. Single interlock: drop air alone and confirm supervisory only.
5. Trip. Single interlock: put the detection into its release condition (both zones if cross-zoned). Double interlock: start the release condition and fully open the inspector's test connection at the same moment, and start the stopwatch.
6. Record the time the valve trips, the air pressure at trip, and the time full water flow (not air and spray) reaches the inspector's test connection.
7. Confirm the waterflow pressure switch gives an alarm at the panel, the water motor gong or electric bell sounds, and the supervising station receives it.
8. Compare with the criterion: 60 s, or the table time used in the design, for a double interlock.
9. Operate the emergency manual release and the manual release station as separate trips (or separate verified steps) so each release path is proven.
10. Close the control valve, open the main drain and every auxiliary drain, and reset the valve per the manufacturer's procedure, restoring priming water and the solenoid.
11. Re-establish supervisory air, reopen the control valve slowly, confirm no leakage past the seat at the alarm line drain, and run a main drain test.
12. Restore every bypass, clear the panel, confirm the supervising station is back in service and complete the contractor's material and test certificate with the trip and delivery times.

**Walk me through it**

1. I start with the paperwork: hydrostatic at 200 psi for 2 h is signed, the 24 h air test passed, and the detection and releasing panel have been pre-tested with the solenoid disconnected. ⚑
2. I confirm which type it is, because that decides the steps; say it is a double interlock over a data hall, before IT equipment is in.
3. I notify the supervising station and the witnesses, and I set the downstream functions (power-down, HVAC, dampers) as the script requires and log each bypass.
4. I record static water pressure, supervisory air pressure and the low-air setpoint.
5. First I prove it holds back: I put the detection into alarm on its own. I expect alarm and notification, and no water in the pipe.
6. I reset, then bleed air on its own. I expect a low-air supervisory signal and still no trip.
7. Now the real trip: the detection goes into its release condition and the inspector's test connection is opened fully at the same moment, with the stopwatch running.
8. I note when the valve trips and when solid water reaches the test connection. Over 500 gal, that has to be within 60 s, or within the table time the designer used.
9. At the riser I confirm the waterflow alarm at the panel, the local bell and the signal at the supervising station.
10. I prove the manual release station and the emergency release at the valve.
11. Then restoration: control valve shut, main drain and every auxiliary drain open until dry, valve reset, priming water and air restored, control valve reopened, main drain test done.
12. Last, I take off every bypass, check the panel is normal, call the supervising station back, and record trip time, delivery time and pressures on the test certificate, because the 3-year full-flow test will be compared with today's numbers. ⚑

**What goes wrong**

- The time is taken from valve trip instead of from opening the test connection, or stopped at first spray. Both flatter the result.
- The inspector's test connection is not at the hydraulically most remote point, or its orifice is larger than the smallest sprinkler. The time measured is not the system's time.
- Low water supply pressure on the day (pump off, temporary supply) stretches the delivery time; record the supply condition and retest on the permanent supply.
- The valve trips but will not latch open or will not reset: debris on the seat or the wrong reset sequence.
- Water left in drops and low points after the test. In a data hall that is the future leak and the future corrosion site: walk every auxiliary drain.
- The detection was "tested" by forcing the output at the panel. The script has to operate real detectors or sampling points.

**Judgment calls**

- It fails at 68 s. Do not accept a retest at higher air-compressor bleed or with a bigger test orifice. Real fixes are lower supervisory pressure within the valve's range, a faster-acting release, subdividing the system or re-routing mains. Each goes back to the designer.
- The contractor says it passed last week unwitnessed. The trip time is a recorded acceptance value with pressures; without the record and the witness it did not happen. Re-trip.
- After turnover, full-flow tests over live IT equipment are a real risk. NFPA 13 permits a supervised indicating valve on the system side of the pre-action valve so the valve can be tripped without flooding the hall (NFPA 13-2025 Ch. 8 ⚑); ask for it during design, because adding one later is an impairment.
- The AHJ wants a delivery test on a single interlock. There is no NFPA 13 time to meet, but agree a recorded baseline anyway; it costs nothing while the pipe is being flooded. ⚑

**Edition notes**

- NFPA 13-2025 moved the dry-pipe water delivery rules into one section and renumbered the delivery table (NFPA 13-2025 Table 8.2.4.3.2); NFPA 13-2022 and NFPA 13-2019 carry it in the older dry-pipe section (NFPA 13-2022 Ch. 8 ⚑).
- NFPA 13-2025 states the ban on gridded dry-pipe systems as its own section (NFPA 13-2025 §8.2.1).

**Ask on site**

- Where is the inspector's test connection for each system, and where does it drain?
- What is the system volume in gallons, and which delivery method did the designer use?
- Is there a system-side isolation valve for future trip tests?

### Double-interlock trade-offs and design penalties

A double interlock buys protection against one thing, water entering the pipe when there is no fire, and pays for it in design area, pipe layout, delivery time and reliability. The commissioning engineer is usually not the one who chose it, but is the one who has to prove the penalties were designed in.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Design area increase (dry-pipe and double-interlock pre-action) | 30%, with no change in density | NFPA 13-2025 §19.2.3.2.6 |
| Example | 1500 ft² becomes 1950 ft²; 2000 ft² becomes 2600 ft² | NFPA 13-2025 §19.2.3.2.6 |
| Quick-response design area reduction | wet-pipe systems only, so no pre-action system gets it | NFPA 13-2025 Ch. 19 ⚑ |
| Water delivery above 500 gal | 60 s, or the dry-pipe table time | NFPA 13-2025 §8.3.2.3.1.2, §8.3.2.3.1.4 |
| Piping layout | no grids | NFPA 13-2025 §8.3.2.7.1 |
| Friction-loss coefficient | C = 100 unless listed corrosion mitigation allows 120 | NFPA 13-2025 §28.3.4.8.1 for the 120 allowance; the base value of 100 is NFPA 13-2025 Ch. 28 ⚑ |
| Single interlock, for comparison | no 30% increase and no delivery time in NFPA 13 for non-storage occupancies | NFPA 13-2025 Ch. 19 ⚑ |

**What the penalties do to the design**

- A 30% larger design area at the same density means about 30% more sprinkler flow, bigger mains and sometimes a bigger fire pump.
- No grids means tree or looped layouts with larger pipe, which is harder to route above containment and cable trays.
- The 500 gal threshold and the 60 s limit push designers to split a hall into several small systems, each with its own valve, trim, releasing zone and air supply. More systems means more things to test and maintain.
- Dry-type corrosion applies in full: trapped water plus oxygen in pipe that is expected to stay in place for decades.

**Judgment calls**

- Why designers choose it anyway: the owner's fear is water on energized servers from a forklift, a ladder or a failed fitting, or from a false detection alarm. A double interlock needs two independent events, so neither alone puts water in the pipe.
- Why not: the same hold-back protection against a broken sprinkler exists on a single interlock (no detection, no water). What the double interlock adds is protection against a false detection filling the pipe, and filled pipe with closed sprinklers discharges nothing.
- The delay is real: after the sprinkler opens, air has to bleed down, the valve has to trip and water has to travel. The fire grows for that whole time, which is why the design area goes up.
- Reliability: a single or double interlock that loses its detection or releasing panel does not release automatically. A double interlock also fails if the low-air leg fails. Each added condition is another way to get no water.
- Why insurers and some AHJs push back: sprinkler committee commentary describes double interlock as a freezer solution, and at least one large-city fire department guideline refuses it for computer and communication equipment rooms because of the delay, accepting only single interlock or non-interlock there. Ask early; do not discover this at plan review. ⚑
- If the owner insists: confirm the 30% area and C value in the calculations, the system volume and delivery method on the plans, the non-gridded layout, and a witnessed delivery test. Then record the owner's decision against the insurer's position in the issues log.
- If it is being changed to single interlock late: the valve trim, the releasing matrix, the calculations and the test scripts all change. It is not a programming-only change.

**What goes wrong**

- Calculations run at the wet-system design area. Look for the 30% on the hydraulic summary sheet.
- A gridded layout carried over from the wet-system design of the neighboring hall.
- System volume not stated on the plans, so nobody can tell whether the 60 s rule applies.
- Electric/electric logic that treats a low-air switch trouble (open circuit) as the low-air condition, quietly turning the system into a single interlock.

**FM Global**

- FM Global's data center guidance has historically accepted wet or pre-action sprinklers and steered pre-action designs to non-interlock or single interlock rather than double interlock (FM DS 5-32 ⚑). Confirm the current wording before telling an owner the insurer will reject it.
- FM Approvals' water mist standard, where it covers data processing rooms, limits pre-action arrangements to single interlock with a water delivery delay of no more than 30 s (FM Class 5560 (Jan 2021) §1.2.3.13).

**Edition notes**

- The 30% rule has moved: it is in the density/area adjustments (NFPA 13-2025 §19.2.3.2.6; NFPA 13-2022 §19.2.3.2; NFPA 13-2019 §19.3.3.2).

**Ask on site**

- Who decided on double interlock, and has the insurer accepted it in writing?
- What is each system's volume, and is delivery proven by test or by a listed calculation program?
- Electric/electric or electric/pneumatic, and what happens on a low-air switch wiring fault?

### Data center protection under FM Global

Many data centers are insured by FM Global or built to its data sheets by owner standard, and its data center data sheet, FM DS 5-32, goes beyond NFPA 13 and NFPA 75 in several places. Its section numbers and its latest wording could not be checked publicly, so every statement here is a position to confirm against the owner's current copy. A 2026 revision exists; the month is not confirmed (FM DS 5-32 ⚑).

**FM Global**

- Sprinklers are the base protection. FM treats automatic sprinklers (or an FM Approved water mist system) as the protection for the building and the hall; a gaseous system is an addition to limit equipment damage, not a replacement (FM DS 5-32 ⚑).
- System type: wet or pre-action is acceptable; where pre-action is used FM has preferred non-interlock or single interlock (FM DS 5-32 ⚑).
- Detection: very early warning smoke detection (in practice aspirating detection) in the data hall, in the return air path and below raised floors with cables (FM DS 5-32 ⚑).
- Power-down: a means, and for some arrangements an automatic interlock, to de-energize IT equipment and shut down air movement when suppression operates (FM DS 5-32 ⚑).
- Cables and raised floors: plenum-type or FM-rated low-fire-propagation cable, or else protection of the underfloor space and of cable tray stacks (FM DS 5-32 ⚑).
- Containment: noncombustible or FM Approved materials, arranged so they do not obstruct sprinklers, or with sprinklers below (FM DS 5-32 ⚑).
- Equipment: FM Approved valves, releasing panels, detectors and sprinklers, used within their approval listings (see *FM Global: approvals, data sheets, plan review and witness tests* in Cx process and integrated testing).
- Batteries: recent revisions are reported to address lithium-ion backup units in the hall (FM DS 5-32 ⚑); see *Lithium-ion protection under FM Global* in Energy storage and hazards.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Water mist for data processing rooms: pre-action arrangement | single interlock only | FM Class 5560 (Jan 2021) §1.2.3.13 |
| Water mist for data processing rooms: maximum water delivery delay | 30 s | FM Class 5560 (Jan 2021) §1.2.3.13 |
| Water mist for data processing rooms: water supply duration | 60 min, above or below the raised floor | FM Class 5560 (Jan 2021) §1.2.3.13 |
| Water mist data hall fire tests: airflow covered | up to 3.3 ft/s up through floor openings and 4 ft/s horizontally from cabinets | FM Class 5560 (Jan 2021) §1.2.3.13 |
| FM DS 5-32 sprinkler density, design area and sprinkler type for data halls | not confirmed; take from the owner's current copy | FM DS 5-32 ⚑ |

**How FM's involvement changes the commissioning work**

1. Get the insurer's plan review letter and its open recommendations before writing scripts; each recommendation is an acceptance criterion.
2. Check the equipment submittals for FM Approval, not just a listing: pre-action valve and trim, releasing panel and its compatibility with the solenoid, detectors, sprinklers.
3. Invite the FM field engineer to the trip test, the air test results and the integrated test; they may want their own witness.
4. Use the insurer's impairment procedure (permit and notification) for every shutdown, alongside the site's own; see *Impairments, fire watch and system shutdowns* in Cx process and integrated testing.
5. Close each insurer recommendation in the issues log with evidence, and include the closure in the turnover package.

**Judgment calls**

- NFPA 75 lets a risk assessment shape the protection; FM does not adopt that flexibility. When the two differ, the owner decides, but a recommendation left open affects the insurance, so get the decision in writing.
- Clean agent only, no sprinklers, is still proposed for small rooms. Under FM's position, and under NFPA 75 in a sprinklered building, the sprinklers stay (NFPA 75-2024 §9.1.1 ⚑).
- When the designer cites an older FM DS 5-32 revision, ask which revision the insurer reviewed against. Interim revisions change details without changing the headline rules.
- An AHJ can accept what FM will not, and the reverse. The test script has to satisfy both: write the stricter criterion and note the source.

**Ask on site**

- Is the site FM-insured, or built to FM data sheets by owner standard, and which revision of FM DS 5-32 applies?
- Is there a plan review letter, and are any recommendations still open?
- Does the insurer want to witness the trip test and the integrated test?

### Hot and cold aisle containment, obstructions and cable trays

Containment improves cooling by putting walls and a roof between the sprinklers, the detectors and the fire. Every containment system, cable tray stack and busway over the racks is a potential obstruction, and containment is often installed or changed after the sprinkler system was accepted.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Containment or hot-air collars that obstruct sprinklers | sprinkler system must be modified to comply with NFPA 13 | NFPA 75-2024 §6.7.8 ⚑ |
| Exception: removable (drop-away) obstructions | allowed if 5 conditions are all met | NFPA 75-2024 §6.7.8.1 ⚑ |
| Condition 1 | automatic smoke detection removes the obstruction before the suppression system operates | NFPA 75-2024 §6.7.8.1 ⚑ |
| Condition 2 | removal does not compromise means of egress | NFPA 75-2024 §6.7.8.1 ⚑ |
| Condition 3 | the level of protection is not reduced from what existed before containment | NFPA 75-2024 §6.7.8.1 ⚑ |
| Condition 4 | the releasing devices are listed for the application | NFPA 75-2024 §6.7.8.1 ⚑ |
| Condition 5 | every removable obstruction in the suppression zone is removed, not just the one nearest the detector | NFPA 75-2024 §6.7.8.1 ⚑ |
| Detection with containment | in the exhaust or return air stream, in addition to ceiling level and below a raised floor with cables | NFPA 75-2024 §9.2.2 ⚑ |
| Detector or sampling port coverage at return air openings | no more than 4 ft² each | NFPA 75-2024 §9.2.2.1 ⚑ |
| Hot aisle temperatures | about 100°F is possible in normal operation; 150°F has been seen after cooling failure | NFPA 75-2024 Annex A (A.6.7.6) ⚑ |
| Containment kinds recognized | factory-packaged or aftermarket (per manufacturer's instructions), and field-constructed | NFPA 75-2024 §6.7.1 ⚑ |
| Fixed obstructions wider than 4 ft (tray stacks, ducts, containment roofs) | sprinklers required beneath | NFPA 13-2025 §9.5.5.3.2.1 |
| Changes to the room (partitions, air handling, layout) | effect on detection and suppression must be evaluated and corrected | NFPA 75-2024 §9.8.1 ⚑ |

**What goes wrong**

- Solid containment roof with no sprinklers below it and none of the drop-away conditions met. Fix: sprinklers in the aisle, or a listed release arrangement tied to detection. ⚑
- Drop-away panels held by fusible links rated at or above the sprinkler temperature, so the sprinkler operates onto a closed roof. Thermal release alone does not meet the smoke-detection condition. ⚑
- Panels that drop into the aisle and block the exit path or the door swing.
- Only the panels over the alarming detector release. The condition is the whole suppression zone. ⚑
- Ordinary-temperature sprinklers and detectors listed to 100°F in a hot aisle that runs hotter: nuisance operation or drift. Check ratings against the design hot-aisle temperature and the cooling-failure case. ⚑
- Cable tray stacks, busway and fiber raceway added after sprinkler acceptance, wider than 4 ft in total with nothing below.
- Sprinkler deflectors too close to trays or light fixtures, or tray and containment hangers attached to sprinkler pipe.
- Detection designed for the open room: with containment, smoke goes to the return path, and ceiling detectors outside it respond late.

**Judgment calls**

- Sprinklers in the aisle or drop-away panels: sprinklers under the roof are passive and need no release logic; panels save pipe but add a releasing function that must be listed, supervised, tested and maintained for the life of the room.
- Who tests the panel release: it belongs in the fire alarm cause-and-effect matrix and in the integrated test, with a real drop of at least a sample of panels in each zone and a check of the egress path afterward.
- The containment vendor says the panels are "sprinkler compliant". Ask for the listing or approval and the installation limits (maximum panel size, minimum clearance, release temperature or signal), and compare them with what is installed.
- Curtains and blanking added by operations later are obstructions too; the turnover package should state the rule so the room is not quietly changed.

**FM Global**

- FM's data center guidance addresses containment materials and sprinkler obstruction directly and expects FM Approved components where a panel release is relied on (FM DS 5-32 ⚑).

**Ask on site**

- Is the containment in the sprinkler contractor's coordinated drawings, or is it a later owner-furnished package?
- If panels drop, what releases them, and is that device listed for it?
- What are the design hot-aisle temperature and the cooling-failure temperature, and what are the sprinkler and detector ratings there?

See *Sprinkler selection, spacing and obstructions* in Sprinklers, underground and standpipes for the general obstruction rules.

### IT equipment rooms and raised floors

NFPA 75 sets the fire protection rules for IT equipment rooms and areas, and NFPA 76 does the same for telecommunications facilities; a data center campus can have both. They decide whether the room needs rated construction, what goes under the floor, and where detection must be.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| IT equipment room separation rating | matched to the exposure, and not less than 1 h | NFPA 75-2024 §6.1.3.2 ⚑ |
| Doors in rated IT room construction | 1.5 h doors in 2 h construction; 0.75 h doors in 1 h construction | NFPA 75-2024 §6.1.3.4 ⚑ |
| Raised floor decking | noncombustible, fire-retardant-treated wood (flame spread 25 or less), or a core fully encased in metal with a flame spread of 25 or less | NFPA 75-2024 §6.5.2 ⚑ |
| IT room in a sprinklered building | must be sprinklered | NFPA 75-2024 §9.1.1 ⚑ |
| IT room in a nonsprinklered building | needs an automatic suppression system; may be evaluated by the risk assessment | NFPA 75-2024 §9.1.1.1, §9.1.1.2 ⚑ |
| Sprinkler installation standard | NFPA 13 | NFPA 75-2024 §9.1.2 ⚑ |
| Sprinkler systems for IT areas | valved separately from other systems; valve outside the room, accessible and labeled | NFPA 75-2024 §9.1.3, §9.1.3.1 ⚑ |
| Below a raised floor or above a suspended ceiling | suppression required when the space holds combustibles beyond those permitted (plenum cable, cords up to 15 ft, cable in metal raceway and similar) | NFPA 75-2024 §9.1.1.3 ⚑ |
| Gaseous system under the raised floor only | must be carbon dioxide or an inert gas | NFPA 75-2024 §9.1.1.5 ⚑ |
| Detection type | listed smoke detection, installed per NFPA 72 | NFPA 75-2024 §9.2.1.1 ⚑ |
| Detection locations | ceiling level throughout; below a raised floor that contains cables; exhaust or return air stream with containment | NFPA 75-2024 §9.2.2 ⚑ |
| Aspirating detection transport time | NFPA 72 allows 120 s; NFPA 75's annex suggests under 90 s in IT areas | NFPA 75-2024 Annex A (A.9.2.1) ⚑ |
| Signal cable in an unprotected underfloor air space, exposed to airflow | plenum-listed only | NFPA 75-2024 §11.3.7.2 ⚑ |
| Signal cable in a protected underfloor air space | plenum, riser or general-purpose listed cable permitted | NFPA 75-2024 §11.3.7.1 ⚑ |
| Power cords under a raised floor | up to 15 ft | NFPA 75-2024 §11.3.8 ⚑ |
| Power for the disconnecting means, and for interlocks and shutdown devices | supervised by the fire alarm control panel | NFPA 75-2024 Ch. 9 ⚑ |

**What to check**

1. Whether NFPA 75 applies at all: it applies where the code, the owner's requirements or the electrical design invoke it. Get this from the basis of design, not from the room name.
2. Rated walls continuous from slab to slab, including below the raised floor and above the ceiling, with rated doors and protected openings (see *Fire-resistance ratings in data center construction* and *Firestopping and penetrations* in Smoke control, HVAC and passive protection).
3. Underfloor: cable types against the suppression decision, abandoned cable removed, tile lifters available, and detection where there are cables. ⚑
4. Underfloor detection tested with airflow running: smoke introduced at the far end must reach a detector or sampling port.
5. The sprinkler control valve location: outside the room, labeled with what it controls, and supervised. ⚑
6. The power disconnect: NFPA 75 requires an approved means to disconnect power to the electronic equipment and to the dedicated HVAC, and closing of the fire and smoke dampers on HVAC disconnect (NFPA 75-2024 §11.4.5.1, §11.4.5.2, §11.4.5.3 ⚑); for the EPO itself see *EPO and IT equipment power-down* in Emergency power and electrical interfaces.

**What goes wrong**

- General-purpose cable laid loose under an unprotected floor after turnover. ⚑
- Underfloor detectors mounted where tiles or cable bundles shield them from airflow, or oriented contrary to their listing.
- Clean agent protecting the room but not the underfloor plenum that shares its air: where a clean agent protects the space above the floor, the space below has to discharge at the same time (NFPA 75-2024 Ch. 9 ⚑).
- The IT room's sprinkler zone fed from the floor's general system with no separate valve. ⚑
- Openings below the raised floor left unsealed because nobody inspected under the tiles.

**Judgment calls**

- Slab-on-grade halls with overhead cabling have no underfloor hazard, which removes several rules at once. Do not import raised-floor requirements into a hall that has none.
- NFPA 76 sorts telecommunications spaces by hazard area and leans on very early warning and early warning detection; its sensitivity, port-spacing and transport-time figures were not confirmed here (NFPA 76-2024 Ch. 8 ⚑). See *Aspirating smoke detection: classes, sensitivity and transport time* in Gaseous, mist and aspirating detection.
- The risk assessment in NFPA 75 can justify alternatives; a commissioning engineer should ask to see it and test what it assumed (detection response, power-down, staffing).

**Edition notes**

- NFPA 75-2024 moved lithium-ion battery rules out to NFPA 855; an older project on NFPA 75-2020 may still cite battery requirements from NFPA 75.

**Ask on site**

- Is the hall an NFPA 75 room by code or by owner standard, and is there a documented risk assessment?
- Is there a raised floor, what is under it, and is it protected?
- Where is the disconnecting means, and what does it shut down?

### Preventing false trips and accidental water delivery

In a running data hall the loss people fear is water without a fire. A pre-action system is the main defense, and most accidental water events come from the way the system is tested, drained and worked around, not from the valve.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Release circuit disconnect switch | permitted for testing; operating it must give a supervisory signal at the releasing panel | NFPA 72-2019 §23.11.5, §23.11.5.1; NFPA 72-2025 Ch. 23 ⚑ |
| Removing the solenoid from the valve | must show as an impairment at the releasing panel | NFPA 13-2019 Ch. 8 ⚑ |
| Supervision of piping and detection | required above 20 sprinklers | NFPA 13-2019 §8.3.2.4.1; NFPA 13-2025 Ch. 8 ⚑ |
| Pitch of pre-action branch lines (not refrigerated) | 0.5 in. per 10 ft | NFPA 13-2025 Ch. 16 ⚑ |
| Pitch of pre-action mains (not refrigerated) | 0.25 in. per 10 ft | NFPA 13-2025 Ch. 16 ⚑ |
| Auxiliary drain where trapped water exceeds 5 gal | valved drain; smaller trapped sections may use a plug or nipple and cap | NFPA 13-2025 Ch. 16 ⚑ |
| Auxiliary and low-point drain locations | shown on the system's information sign | NFPA 25-2026 Ch. 4 ⚑ |

**Cause and effect**

| Event | What should happen | What must not happen |
| --- | --- | --- |
| One detector in alarm (cross-zoned release) | Alarm, notification, investigation | Valve release |
| Detector trouble or wiring fault | Trouble signal | Alarm or release |
| Low supervisory air | Supervisory signal, compressor or generator runs | Release on single or double interlock |
| Release disconnect switch operated | Supervisory signal | A normal panel |
| Solenoid removed or unplugged | Impairment indication | A normal panel |
| Control valve closed | Valve supervisory signal | A normal panel |
| Building fire alarm from another zone | Per the matrix (notification, HVAC) | Pre-action release |

**Practices that prevent water where it is not wanted**

1. Design: single interlock for mechanical-damage protection, cross-zoned or otherwise confirmed detection for release (see *Releasing service: cross-zoning, abort and supervision* in Fire alarm and communications), return bends or dry pendents, and drains at every trapped section.
2. Detector choice: match the detector to the airflow and temperature; avoid types the room's conditions will fool (dust during fit-out, condensation near humidifiers, high hot-aisle temperature).
3. Construction: keep detection covered or disabled under a managed impairment while dust-making work continues, and clean or replace detectors before the releasing function goes live.
4. Testing: before any detector testing, operate the release disconnect and confirm the supervisory signal. That is the default, with the control valve left open so the manual release still works. Close the control valve as a second barrier only where the script calls for it, as a logged impairment. Every barrier used is logged and restored. ⚑
5. After any trip: drain every auxiliary drain and low point, then again a day or two later, because water migrates to the low points.
6. Condensate: compressed air carries moisture into the pipe; drain the compressor tank and the system's low points on a schedule, or use nitrogen or dried air.
7. Operations: no storage, ladders or cable work against sprinklers without a guard or a plan; sprinkler guards where lifts work under the pipe.
8. Restoration: the last step of every script is a walk-down showing the control valve open, the disconnect switch normal, the solenoid connected, the air normal and the panel clear.

**What goes wrong**

- A technician tests detectors with the release live and the valve open: the pipe floods. With intact sprinklers nothing discharges, but the hall now has a wet system until it is drained.
- The control valve is closed for testing and left closed. This is the worse failure: the system looks normal locally if the tamper switch is bypassed. Never bypass valve supervision for a test.
- The solenoid is unplugged "to be safe" and left unplugged. The impairment indication exists for exactly this; if the panel shows normal, the supervision is defective. ⚑
- Water trapped in a drop freezes near an exterior door or loading dock, or sits and pits the pipe until a pinhole leak appears over a rack.
- A single aspirating detector alarm threshold wired as the sole release condition, on a detector sensitive enough to see construction dust.
- An abort or delay added to a sprinkler pre-action release because the gaseous system has one. Delaying water is not the same decision; take it back to the designer and the AHJ.

**Judgment calls**

- Disable the release or close the valve? The disconnect switch stops an electrical release but not the manual release; a closed valve stops everything, including fire protection. For detector work the default is the disconnect switch with the valve open, which keeps manual release available; the closed valve is the second barrier, used only where the script calls for it. Either way it is an impairment with an owner and a restore time; see *Impairments, fire watch and system shutdowns* in Cx process and integrated testing.
- An owner asks for water detection rope under the pre-action mains. It is reasonable as an operational alarm, but it is not part of the fire system and must not be wired to stop the release.
- After a false trip, find the cause before resetting: which detectors, which zone, what was happening in the room. Resetting and moving on guarantees a second event.

**Ask on site**

- What is the release condition: one detector, two zones, detector plus aspirating alarm level?
- Who may operate the disconnect switch and the control valve, and how is that logged?
- Where is the drain map, and who drains the low points after a trip?

### To verify: Pre-action and the data hall

- [ ] Supervision of piping and detection above 20 sprinklers — NFPA 13-2025 Ch. 8 (section confirmed only for the 2019 edition, as 8.3.2.4.1)
- [ ] Release coverage of all protected areas, and heat-actuated release rated below the sprinklers — NFPA 13-2025 Ch. 8 (sections confirmed only for the 2019 edition, 8.3.1.6.2 and 8.3.1.6.3)
- [ ] Minimum supervisory pressure of 7 psi, and whether it applies to all pre-action types or only non-interlock and double interlock — NFPA 13-2025 Ch. 8 (section confirmed only for the 2019 edition, 8.3.2.4.3; applicability wording not confirmed)
- [ ] Electric actuator removal indicated at the releasing panel — NFPA 13-2019 and NFPA 13-2025 Ch. 8 (section not confirmed)
- [ ] Sprinkler orientation on pre-action piping: return bends, dry pendents and the exceptions — NFPA 13-2025 Ch. 8 (section not confirmed)
- [ ] System-side indicating control valve permitted above the pre-action valve for trip testing — NFPA 13-2025 Ch. 8 (section not confirmed; a public input cites 8.3.1.7.4 without an edition)
- [ ] Air supply sized to restore pressure in 30 min, and whether it applies to pre-action systems — NFPA 13-2025 Ch. 8 (section and applicability not confirmed)
- [ ] The 1000-sprinkler limit applies to single and non-interlock systems only, and those types have no water delivery time limit — NFPA 13-2025 Ch. 8 (the limit and its section 8.3.2.2 are confirmed; the public source does not state which types it covers)
- [ ] Water delivery table values (60 s, 50 s, 45 s, 40 s and the number of remote sprinklers) — NFPA 13-2025 Table 8.2.4.3.2 (table number confirmed, values not confirmed for 2025)
- [ ] Location of the delivery rules and the delivery table in the older editions — NFPA 13-2022 Ch. 8 and NFPA 13-2019 Ch. 8 (edition difference)
- [ ] Hydrostatic test 200 psi for 2 h, and 50 psi above working pressure where that is over 150 psi; air test 40 psi for 24 h with 1.5 psi maximum loss; operational test of pre-action valves — NFPA 13-2025 Ch. 29 (sections not confirmed)
- [ ] C = 100 for steel pipe in dry and pre-action systems — NFPA 13-2025 Ch. 28 (table not confirmed; only the 120 allowance is confirmed, in 28.3.4.8.1)
- [ ] Sprinkler committee commentary describing double interlock as a freezer solution, and the large-city fire department guideline that accepts only single interlock or non-interlock for computer and communication rooms (seen only in a secondary presentation and an AHJ web page; wording and current status not confirmed)
- [ ] Quick-response design area reduction limited to wet-pipe systems; no 30% increase for single interlock in non-storage occupancies — NFPA 13-2025 Ch. 19 (sections not confirmed)
- [ ] Pitch of pre-action piping (0.5 in. and 0.25 in. per 10 ft) and auxiliary drain rules (5 gal threshold) — NFPA 13-2025 Ch. 16 (sections and values not confirmed)
- [ ] Pressure supervisory signals: two signals, and the 10 psi off-normal threshold — NFPA 72-2025 Ch. 17 (2019 edition 17.17.2.1 confirmed for the two signals; threshold and 2025 numbering not confirmed)
- [ ] Releasing service: listing, release disconnect switch and its supervisory signal — NFPA 72-2025 Ch. 23 (sections confirmed only for the 2019 edition, 23.11.1, 23.11.2, 23.11.5, 23.11.5.1)
- [ ] Pre-action valve trip test annually and full-flow every 3 years; air leakage test every 3 years (40 psi, 2 h, 3 psi, or 4 h without a low-air signal); low-air alarm test frequency — NFPA 25-2026 Ch. 13 (sections and the low-air frequency not confirmed; draft table only)
- [ ] 25% increase in delivery time triggers an obstruction investigation — NFPA 25-2026 Ch. 14 (section not confirmed; first draft text only)
- [ ] Information sign contents (original double-interlock trip result, drain locations) and upkeep of corrosion mitigation where C = 120 is used — NFPA 25-2026 Ch. 4 (sections not confirmed; first draft text only)
- [ ] Clean agent above the floor requires simultaneous protection below; supervision of power to disconnecting means and interlocks by the fire alarm panel — NFPA 75-2024 Ch. 9 (section numbers not confirmed)
- [ ] NFPA 75-2024 section numbers taken from a public input report for the next edition — NFPA 75-2024 Ch. 6, Ch. 9 and Ch. 11 (confirm each printed section against the published 2024 edition)
- [ ] Hazard areas and the very early warning and early warning detection criteria — NFPA 76-2024 Ch. 8 (sections and values not confirmed)
- [ ] FM DS 5-32: revision month and year in force; position on sprinklers versus gaseous systems; accepted pre-action types; detection; power-down; cables and raised floors; containment; sprinkler design criteria for data halls; lithium-ion backup units — FM DS 5-32 (no section or wording confirmed; fm.com requires a login)
- [ ] Confirm the water mist data-hall limits against the current edition of the approval standard — FM Class 5560 (Jan 2021) §1.2.3.13 (a later edition may exist)
