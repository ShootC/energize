## Gaseous, mist and aspirating detection

Clean agent acceptance proves the system can reach and hold concentration without discharging it.

This area covers the special-hazard systems that sit beside sprinklers in a data center: clean agent (halocarbon and inert gas) total flooding in electrical rooms, control rooms and some data halls; carbon dioxide and condensed aerosol in a few unoccupied enclosures; water mist and hybrid systems where they are listed for the hazard; and aspirating smoke detection, which gives the early warning and often the releasing signal. The releasing panel, its circuits and its cross-zone logic belong to Fire alarm and communications; the pre-action system that usually backs up the agent belongs to Pre-action and the data hall; the full interlock test (agent release with HVAC shutdown, dampers, power-down and pre-action) is run under *Integrated testing and the cause-and-effect matrix* in Cx process and integrated testing.

### Clean agent design concentration and safety limits

The design concentration is what puts the fire out; the safety limits are what keep it from hurting the people in the room. At acceptance you check that the as-built room still gives a concentration between the two.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Class A (ordinary combustibles) design concentration | Listed minimum extinguishing concentration x 1.2 safety factor | NFPA 2001-2025 Ch. 7 ⚑ |
| Class B (flammable liquids) design concentration | Cup-burner extinguishing concentration x 1.3 safety factor | NFPA 2001-2025 Ch. 7 ⚑ |
| Class C (energized electrical) design concentration | Class A extinguishing concentration x 1.35 safety factor, as a minimum | NFPA 2001-2025 Ch. 7 ⚑ |
| Manually actuated only systems, Class A | Safety factor rises to 1.3 | NFPA 2001-2025 Ch. 7 ⚑ |
| Halocarbon in a normally occupied space, no exposure limit needed | Design concentration up to the NOAEL | NFPA 2001-2025 §4.3.2.4 ⚑ |
| Halocarbon in a normally occupied space above the NOAEL | Allowed only with exposure limited to the tabulated time, 5 min at most | NFPA 2001-2025 §4.3.2.4 ⚑ |
| Halocarbon above the LOAEL | Normally unoccupied spaces only; without exposure data, people must be able to get out within 30 s | NFPA 2001-2025 §4.3.2.4 ⚑ |
| NOAEL / LOAEL, FK-5-1-12 | 10.0% / above 10.0% | NFPA 2001-2025 Table 4.3.2.4(a) ⚑ |
| NOAEL / LOAEL, HFC-227ea | 9.0% / 10.5% | NFPA 2001-2025 Table 4.3.2.4(a) ⚑ |
| NOAEL / LOAEL, HFC-125 | 7.5% / 10.0% | NFPA 2001-2025 Table 4.3.2.4(a) ⚑ |
| Inert gas, design concentration below 43% (oxygen 12% or more) | Exposure limited to 5 min | NFPA 2001-2025 §4.3.3 ⚑ |
| Inert gas, 43% to 52% (oxygen 10% to 12%) | Exposure limited to 3 min | NFPA 2001-2025 §4.3.3 ⚑ |
| Inert gas, 52% to 62% (oxygen 8% to 10%) | Normally unoccupied spaces only, exposure limited to 30 s | NFPA 2001-2025 §4.3.3 ⚑ |
| Inert gas above 62% (oxygen below 8%) | Unoccupied spaces only | NFPA 2001-2025 §4.3.3 ⚑ |
| Egress time study | Required to show the exposure time limits are met | NFPA 2001-2025 §4.3.4 |
| Pre-discharge alarm and time delay | Required with both halocarbon and inert gas systems | NFPA 2001-2025 §9.7 ⚑ |
| Halocarbon discharge time | 95% of the design quantity within 10 s | NFPA 2001-2025 Ch. 7 ⚑ |
| Inert gas discharge time, Class B | 95% of the design quantity within 60 s | NFPA 2001-2025 Ch. 7 ⚑ |
| Inert gas discharge time, Class A and Class C | 95% of the design quantity within 120 s | NFPA 2001-2025 Ch. 7 ⚑ |
| Hold: concentration | At least 85% of the minimum design concentration, measured at the highest protected content | NFPA 2001-2025 §7.4.1 ⚑ |
| Hold: duration | 10 min, or long enough for trained people to respond | NFPA 2001-2025 §7.4.1 ⚑ |
| Altitude correction applies | When ambient pressure is more than 11% off sea level, about 3,000 ft of elevation | NFPA 2001-2025 §7.3.3.3 ⚑ |
| Altitude correction factor | 0.89 at 3,000 ft; 0.82 at 5,000 ft; 1.11 at 3,000 ft below sea level | NFPA 2001-2025 Table 7.3.3.3 ⚑ |

Status of the discharge times by source: the 10 s, 60 s and 120 s values are confirmed as approval limits in FM Class 5600 (Jan 2023) §1.9; see *Inert gas, aerosol and pressure venting* and *Gaseous systems under FM Global*. As NFPA 2001 requirements they are not yet confirmed against the published edition (NFPA 2001-2025 Ch. 7 ⚑).

**How the numbers work together**

- NOAEL is the highest concentration at which no adverse effect (cardiac sensitization) was seen; LOAEL is the lowest at which one was seen.
- The usable window for an occupied room is between the design concentration (bottom) and the NOAEL (top); FK-5-1-12 has a wide window, HFC-227ea a narrow one. ⚑
- Agent quantity is calculated at the lowest expected room temperature, because cold gas takes up less volume and gives a lower concentration. ⚑
- The concentration actually reached is then checked at the highest expected room temperature against the NOAEL, because warm gas expands and the same mass gives a higher concentration (NFPA 2001-2025 Ch. 7 ⚑).
- A room built smaller than designed (less net volume) pushes the concentration up toward the NOAEL; a room built larger pulls it down below design. Both are found by measuring the room at acceptance.
- At altitude the air is thinner, so less agent is needed: multiply the sea-level quantity by the correction factor (NFPA 2001-2025 §7.3.3.3 ⚑).
- The 10 s halocarbon limit exists to keep thermal decomposition products (hydrogen fluoride) low; a slow discharge on a growing fire makes more acid gas. ⚑
- The time delay may be left out only where a fast-growing fire makes the delay itself the bigger danger (NFPA 2001-2025 §9.7.2 ⚑).
- Where the delay is left out, a supervised lockout valve must lock the system out whenever people are in the space (NFPA 2001-2025 §9.7.3 ⚑).
- Forced-air systems are shut down or closed automatically where running them would stop the concentration being reached and held, or would spread the fire (NFPA 2001-2025 §7.1.7 ⚑).
- Recirculating units that are not isolated before discharge add their duct and unit volume below ceiling height to the hazard volume (NFPA 2001-2025 §7.1.7.1 ⚑).

**What goes wrong**

- Room volume changed after the design: a wall moved, a ceiling dropped, or the raised floor was added to the protected volume; fix by re-running the calculation against measured dimensions.
- Design basis is Class A but the room is full of energized gear; fix by confirming the Class C factor was used.
- Cooling units left running with outside air or with ducts leaving the room; the agent is pumped out. Fix by shutdown and damper closure, or by an extended discharge that is confirmed by test (NFPA 2001-2025 §7.5.2.2 ⚑).
- The concentration check was done only at 70°F while the room can run much warmer on a cooling failure; ask for the maximum-temperature check. ⚑

**Judgment calls**

- Why not simply add agent for margin? More agent raises the concentration toward the NOAEL and raises enclosure pressure; margin belongs in the calculation, not in a field top-up.
- Halocarbon or inert gas: halocarbon needs few cylinders and discharges in 10 s but has a narrow safety window and a regulatory future to watch; inert gas has no decomposition products and holds better, but needs many high-pressure cylinders and a large pressure vent (see *Inert gas, aerosol and pressure venting*). ⚑
- If the AHJ asks for a shorter exposure than the standard allows, the answer is the egress time study, walked and timed in the finished room (NFPA 2001-2025 §4.3.4).

**Edition notes**

- A tentative interim amendment to the 2025 edition (issued 2026) rewrote the egress time study paragraph: concentrations tied to exposure times under 5 min are not allowed in normally occupied spaces unless the study is done and approved (NFPA 2001-2025 §4.3.4).
- NFPA 2001-2022 reorganized the whole standard; design requirements cited by older documents as Chapter 5 and safety as Chapter 1 now sit in Chapters 7 and 4. Cross-check any specification written to the 2018 edition.
- The 2022 and 2025 editions share the numbering of the hold time requirement (NFPA 2001-2025 §7.4.1 ⚑; NFPA 2001-2022 §7.4.1 ⚑).

**Ask on site**

- What are the design concentration, hazard class and safety factor for each room, and what room temperature range and net volume were assumed?
- What is the calculated concentration at maximum temperature, and how does it compare with the NOAEL?
- Has the egress time study been done for the finished room layout?

### Clean agent acceptance testing

Acceptance proves the installed system matches the listed design and that every step of the release sequence works, without letting any agent go. Concentration and hold are proved by calculation and by the enclosure integrity test, not by a discharge.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Pipe pressure test | Pneumatic, closed circuit, 40 psi for 10 min | NFPA 2001-2025 Ch. 10 ⚑ |
| Pressure test pass criterion | Pressure drop no more than 20% of the test pressure at the end of 10 min | NFPA 2001-2025 Ch. 10 ⚑ |
| Flow ("puff") test | Nitrogen or an inert gas blown through the pipe network to show flow is continuous and unobstructed at every nozzle | NFPA 2001-2025 Ch. 10 ⚑ |
| Halocarbon container, refill or replace | Loss of more than 5% of agent weight or more than 10% of pressure, adjusted for temperature | NFPA 2001-2025 Ch. 11 ⚑ |
| Inert gas container, refill or replace | Loss of more than 5% of pressure, adjusted for temperature | NFPA 2001-2025 §11.3.4 ⚑ |
| Container inspection tag | Date, person and organization, agent type, gross and net weight (halocarbon), pressure and temperature | NFPA 2001-2025 §11.3.7 ⚑ |
| Workplace check of refillable containers | Weight and pressure at least every 6 months; maintenance if weight is down more than 5% or pressure more than 10% | 29 CFR §1910.160(b)(7) |
| Annual inspection by a knowledgeable person | Every 12 months | 29 CFR §1910.160(b)(6) |
| Manual release | At least 1 manual station per system | 29 CFR §1910.160(b)(15) |
| Flow calculation accuracy behind the listing | Predicted discharge time within 1 s (halocarbon) or 10 s (inert gas) of measured; nozzle pressure within 10% | FM Class 5600 (Jan 2023) §4.6.2 |
| Typical pre-discharge time delay | 30 s; the design value is whatever the egress study and sequence of operation set | NFPA 2001-2025 §9.7 ⚑ |

**How it's tested**

1. Prerequisites: room construction finished, ceiling tiles and floor tiles in, doors hung with closers and sweeps, penetrations sealed, releasing panel programmed and pre-tested by the contractor.
2. Collect the documents: approved shop drawings, flow calculations from the listed software, sequence of operation, as-built piping isometric, container fill weights and pressures, pressure test and puff test records.
3. Notify the supervising station, the owner and the AHJ; put the releasing output in a safe state by removing every electric actuator from its container valve (or the control head from the pilot cylinder) and fitting the manufacturer's test device or a test lamp to the releasing circuit.
4. Confirm the panel shows a supervisory or trouble signal for each actuator that is off its valve and for the releasing disconnect switch (NFPA 2001-2025 Ch. 9 ⚑).
5. Walk the piping against the as-built isometric: pipe sizes and lengths, tee orientations, nozzle part numbers and orifice codes, nozzle locations and aim, supports able to take discharge thrust.
6. Witness or review the pipe pressure test: 40 psi, 10 min, no more than 20% drop. ⚑
7. Witness the puff test: gas at every nozzle, no caps or debris left in the pipe. ⚑
8. Check each container: correct agent, fill weight and pressure for the room temperature, secure bracket, tag complete, shipping caps and anti-recoil devices accounted for.
9. Measure the room and compare net volume with the calculation; confirm the concentration at minimum and maximum temperature. ⚑
10. Run the sequence of operation without discharge: first detector in alarm gives the first-stage alarm; second detector (or second zone) starts the pre-discharge alarm and the time delay; time the delay with a stopwatch; at the end the releasing circuit energizes the test device.
11. During the sequence, confirm each shutdown and interlock: air handlers and cooling units stop, dampers close, held-open doors release, the discharge alarm and the lights at each door operate, and any equipment power-down happens at the step the design says.
12. Test the abort switch: holding it during the delay stops the countdown; releasing it lets the release proceed; it gives a supervisory indication while held; it does nothing once the release has happened. ⚑
13. Test the manual release: it releases regardless of the abort switch and, where the design says so, without the time delay. ⚑
14. Test the main and reserve selector switch if there is a connected reserve, and the supervised lockout valve if there is one.
15. Run or review the enclosure integrity test (see *Enclosure integrity (door fan) testing*).
16. Restore: with the panel normal and no alarms latched, check for no voltage on the releasing circuit, refit each actuator, clear the supervisory signals, restore the supervising station.
17. Record: completed acceptance test form, measured time delay, device-by-device results, integrity test report, container data, open issues.

**Cause and effect**

| Input | Outputs | Basis |
| --- | --- | --- |
| First detector or first zone | Alarm at the panel and supervising station; first-stage notification in the room; no release | Sequence of operation |
| Second detector or second zone | Pre-discharge alarm; time delay starts; air handling shuts down and dampers close; door holders release | Sequence of operation |
| Time delay expires | Releasing circuit energizes; discharge alarm and lights at each entrance; pre-action valve released if designed that way | Sequence of operation |
| Abort switch held | Countdown stops while held; supervisory signal | NFPA 2001-2025 Ch. 9 ⚑ |
| Manual release station | Release, overriding the abort switch | NFPA 2001-2025 Ch. 9 ⚑ |
| Actuator removed or disconnect switch operated | Supervisory or trouble signal; system cannot release | NFPA 2001-2025 Ch. 9 ⚑ |
| Discharge pressure switch | Confirms agent release to the panel; latches shutdowns | Sequence of operation |

Releasing logic in one line: two independent detection inputs are needed to release, the abort switch only works while held, and the manual release beats the abort; the detail is in *Releasing service: cross-zoning, abort and supervision* in Fire alarm and communications. ⚑

**Why a full discharge test is rarely done**

- NFPA 2001 acceptance is built on the pressure test, the puff test, the functional test and the integrity test; it does not call for a discharge. ⚑
- The agent is expensive, and a discharge takes the room out of service for refill and cleanup.
- Releasing a halocarbon just to test it is an avoidable emission of a regulated gas.
- The listed flow calculation is already validated by discharge tests at the approval laboratory (FM Class 5600 (Jan 2023) §4.6.2).
- A discharge test is still the fallback when the design is outside the listed limits or the AHJ requires it; then concentration is recorded with a meter at several heights for the hold period.

**Walk me through it**

1. I start with paper: approved drawings, the listed flow calculation, the sequence of operation, the pressure test and puff test records, and the container weights.
2. I notify the supervising station and the owner, then make the system safe: every actuator comes off its container valve and goes on a test device, and I confirm the panel reports each one as a supervisory signal. ⚑
3. I walk the pipe against the as-built isometric: sizes, tees, nozzle orifice codes, nozzle locations, supports.
4. I confirm the pipe held 40 psi of air for 10 min with no more than a 20% drop, and that the puff test showed gas at every nozzle. ⚑
5. I check each container: right agent, right weight and pressure for the temperature, bracket tight, tag filled in.
6. I measure the room and check the concentration at both temperature extremes: for a halocarbon it lands between the design value and the NOAEL; for an inert gas it is at least the design value and stays inside the exposure band allowed for the way the room is occupied. ⚑
7. I put the first detector in alarm and get an alarm with no release.
8. I put the second detector in alarm, get the pre-discharge alarm, and time the delay, typically 30 s. ⚑
9. While it counts I watch the air handlers stop, the dampers close and the doors release.
10. I hold the abort and the countdown stops; I let go and it resumes; at zero the test device fires and the discharge lights come on. ⚑
11. I reset, then prove the manual release works even with the abort held. ⚑
12. I review the door fan report: predicted hold of at least 10 min at the height of the highest equipment. ⚑
13. I confirm the releasing circuit is dead, refit the actuators, clear the panel, restore monitoring and sign the acceptance form with the open issues listed.

**What goes wrong**

- Actuator refitted while the releasing circuit is still energized or an alarm is latched: the system discharges. Meter the circuit first, every time.
- Nozzle orifice or location differs from the calculation; the listed calculation no longer applies until it is re-run.
- Time delay programmed differently from the sequence of operation, or the abort wired to reset the timer to full instead of holding it. ⚑
- Shutdowns wired to the first alarm instead of the pre-discharge stage, taking cooling off on a single detector.
- Actuator supervision missing, so a head left off after service gives no signal. ⚑
- Shipping caps left on nozzles or a blank left in a union; found only by the puff test.
- Cylinders handled without outlet anti-recoil devices and caps; the standard requires them, and actuators disabled or removed, before a cylinder is moved (NFPA 2001-2025 §4.4.1 ⚑).

**Judgment calls**

- The contractor says the pressure test passed but has no record: the test is 10 min long; witness it again rather than accept a verbal. ⚑
- The contractor wants to test with actuators installed "because the disconnect switch is off": a single switch is one layer; actuator removal is the positive isolation, and the supervision of it is itself a test item. ⚑
- The owner wants the abort to latch so the room is never discharged by mistake: a latching abort leaves a real fire with no release; the abort is a hold, and the manual release must still work. ⚑
- It fails a second time on timing: stop testing individual symptoms and compare the panel program printout with the sequence of operation line by line.

**FM Global**

- FM Approved clean agent systems are examined as complete systems, with a listed design manual that must include an acceptance test form and enclosure venting guidance (FM Class 5600 (Jan 2023) §5.6.2).
- Expect the insurer's engineer to ask for that form, the integrity test report and the reserve supply arrangement; see *Gaseous systems under FM Global*.

**Ask on site**

- Where is the listed design manual, and is the flow calculation the final as-built run?
- How is each actuator isolated for test, and does the panel supervise its removal?
- Who refills after an accidental discharge, how long does it take, and what protects the room meanwhile?
- Is there a connected reserve?

### Enclosure integrity (door fan) testing

The door fan test predicts how long the room will hold the agent, without discharging it. It measures how leaky the enclosure is and feeds a retention model; a room that leaks at the bottom drains heavy agent-air mixture in a few minutes.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Concentration that must remain | 85% of the minimum design concentration | NFPA 2001-2025 §7.4.1 ⚑ |
| Where it is measured | At the highest height of protected content (the minimum protected height) | NFPA 2001-2025 §7.4.1 ⚑ |
| Minimum retention time | 10 min, or long enough for trained people to respond | NFPA 2001-2025 §7.4.1 ⚑ |
| Test procedure | Enclosure integrity procedure annex | NFPA 2001-2025 Annex D ⚑ |
| What the fan measures | Equivalent leakage area of the enclosure, from fan flow at a measured room pressure | NFPA 2001-2025 Annex D ⚑ |
| Direction of test | Both pressurizing and depressurizing, results averaged | NFPA 2001-2025 Annex D ⚑ |
| Lower leakage assumption if not measured | Half of the total leakage taken as low-level leakage (worst case) | NFPA 2001-2025 Annex D ⚑ |
| Periodic check | Enclosure inspected every 12 months for new penetrations or changes; retest where integrity is in doubt | NFPA 2001-2025 Ch. 11 ⚑ |

**How it's tested**

1. Prerequisites: room finished and in its discharge condition; all doors, sweeps, ceiling tiles and floor tiles in; penetrations firestopped; dampers installed and able to close.
2. Agree the inputs with the designer: agent, design concentration, room net volume, maximum flooded height, minimum protected height, required retention time.
3. Set the air handling the way it will be at discharge: units that shut down are off and their dampers closed; note any recirculating unit that keeps running, because it changes the model from a descending interface to continuous mixing.
4. Fit the calibrated fan in a doorway and seal around the panel; open doors beyond it so the fan sees free air.
5. Measure the static pressure across the enclosure with the fan sealed; a large bias from the building's air systems has to be reduced or corrected for.
6. Pressurize, then depressurize, the room, recording fan flow and room pressure at each point. ⚑
7. Where a better result is needed, separate the lower leaks from the total by neutralizing the space above the ceiling or below the floor with a second fan, or by temporary sealing.
8. Calculate the equivalent leakage area and the predicted retention time at the minimum protected height. ⚑
9. Acceptance: predicted retention time at or above the required time (10 min unless the design says longer). ⚑
10. If it fails, leave the fan running and trace leaks with a smoke pencil; seal; retest.
11. Use the same leakage figures to check the pressure relief vent area and the peak pressure the room will see.
12. Record: equipment calibration, room condition, inputs, measured leakage, predicted retention time, leak locations sealed, the state of every door and damper during the test.

**Where the leaks are**

- Top of walls: partitions stopped at the ceiling grid instead of the deck, and unsealed deck flutes.
- Cable and conduit penetrations, including the inside of conduits and cable trays through walls.
- Under the raised floor: wall-to-slab joints, floor drains without traps, cable cutouts into adjacent rooms.
- Doors: missing sweeps and seals, double doors without an astragal, doors that do not latch.
- Dampers that do not close fully, or ducts passing through with no damper at all.
- Block walls left unpainted (porous) and expansion joints.

**What goes wrong**

- Test run before the room is finished, then a dozen new cable penetrations are cut; the report describes a room that no longer exists.
- Minimum protected height entered lower than the tallest rack or the top of overhead cable tray; the predicted time looks good and means nothing. ⚑
- Dampers taped shut for the test although they do not close on their own in service.
- The room passes the retention test by being made so tight that the discharge pressure has nowhere to go; the vent check was skipped.
- A recirculating cooling unit keeps running but the report used the descending interface model.

**Judgment calls**

- Leaks high or low: low leaks let the heavy mixture drain; high leaks let air in to replace it. Sealing low leaks buys the most time, but both are needed for flow to happen, so sealing either helps.
- When the room will not pass after sealing: options are more sealing, an extended discharge to make up losses, or (for a room with mixing) accepting a continuous-mixing model with more initial agent. Lowering the protected height below the equipment is not an option. ⚑
- The contractor says it passed last month: ask what has been cut into the room since. Any change to the enclosure (new penetration, door hardware, damper, ceiling work) is a reason to retest. ⚑
- The AHJ wants a discharge test instead: the door fan test is the standard's own method and predicts worst-case retention; offer to witness it, and keep the discharge test for cases the model cannot cover. ⚑

**Ask on site**

- What is the tallest protected equipment, and is that the minimum protected height in the report?
- Which air systems run during the hold, and was the test done in that condition?
- Who owns enclosure sealing: the suppression contractor, the general contractor or the firestopping trade?
- Is there a retest trigger written into the site's change process?

**Edition notes**

- The integrity procedure is Annex C in NFPA 2001-2018 and earlier editions; the 2022 reorganization moved it (believed Annex D ⚑).
- Since the 2012 edition the same test supplies the leakage figure for the peak pressure and vent calculation. ⚑

### Carbon dioxide systems and personnel safety

Carbon dioxide puts fires out at concentrations that kill people, so every CO2 acceptance is first a life safety review. In data centers it is rare: expect it only in normally unoccupied spaces such as some generator or turbine enclosures and legacy underfloor or equipment enclosures.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Minimum design concentration, surface fires | 34% | NFPA 12-2025 Ch. 5 ⚑ |
| Typical design concentration, dry electrical hazards (deep-seated) | 50% | NFPA 12-2025 Ch. 5 ⚑ |
| Effect of concentrations above about 17% | Loss of controlled activity, unconsciousness and death within about 1 min | NFPA 12-2025 Annex ⚑ |
| Total flooding discharge, surface fires | Design concentration reached within 1 min | NFPA 12-2025 Ch. 5 ⚑ |
| Total flooding discharge, deep-seated fires | Design concentration within 7 min, with 30% reached within 2 min | NFPA 12-2025 Ch. 5 ⚑ |
| Hold time, deep-seated fires | 20 min | NFPA 12-2025 Ch. 5 ⚑ |
| Pre-discharge alarm required (workplace rule) | CO2 design concentration of 4% or more | 29 CFR §1910.162(b)(5) |
| Design concentration reached (workplace rule, gaseous agents) | Within 30 s of discharge | 29 CFR §1910.162(b)(4) |
| Warning signs | At entrances to and inside areas where the agent reaches hazardous concentrations | 29 CFR §1910.160(b)(5) |
| Pre-discharge employee alarm | Must sound before discharge with time to get out | 29 CFR §1910.160(c)(3) |
| Rescue equipment | Protective equipment for rescuing anyone trapped in the discharge | 29 CFR §1910.160(b)(17) |

**Safety features to find and test**

- New total flooding CO2 systems are not permitted in normally occupied enclosures except for a short list of special cases (NFPA 12-2025 Ch. 4 ⚑).
- Lockout valve: a manually operated, supervised valve in the discharge pipe that physically stops the gas; required where CO2 could reach people, closed and locked before anyone enters (NFPA 12-2025 Ch. 4 ⚑).
- Pneumatic pre-discharge alarm: a siren driven by the CO2 itself, so it sounds even if electrical power and the panel are lost (NFPA 12-2025 Ch. 4 ⚑).
- Pneumatic time delay: a mechanical delay in the discharge line between the alarm sounding and gas reaching the nozzles, sized so people can get out (NFPA 12-2025 Ch. 4 ⚑).
- Odorizer: adds a scent (wintergreen) to the discharged gas so a leak into nearby spaces is noticed (NFPA 12-2025 Ch. 4 ⚑).
- Signs: at every entrance, inside the space, in adjacent low areas where gas can collect, and at each manual release (NFPA 12-2025 Ch. 4 ⚑).
- Low points: CO2 is about 1.5 times as dense as air and flows into pits, trenches, cable vaults and rooms below; these are part of the hazard.

**How it's tested**

1. Close and lock the lockout valve; confirm the supervisory signal at the panel. ⚑
2. Confirm every entrance sign, the inside signs and the signs in adjacent low spaces. ⚑
3. Walk the egress route from the farthest point and time it against the pneumatic delay. ⚑
4. Functionally test detection, the electric alarms, shutdowns and the releasing circuit with the control heads removed.
5. Test the pneumatic alarm and time delay with a test gas supply as the manufacturer directs, timing the delay. ⚑
6. Pressure and puff test the piping as the standard directs.
7. A full discharge test is the standard's expectation at acceptance unless the AHJ waives it (NFPA 12-2025 Ch. 4 ⚑); if it is run, clear and guard the space and every low area around it, and measure concentration.
8. Ventilate, test the air before re-entry, restore, record.

**What goes wrong**

- Lockout valve installed but not supervised, or left closed after service with no signal. ⚑
- Electric-only alarms on a system that needs the pneumatic alarm. ⚑
- Signs only at the main door; none in the cable vault below. ⚑
- Time delay shorter than the timed walk out. ⚑

**Judgment calls**

- The contractor proposes CO2 for a room people work in because it is cheap: the answer is no for normally occupied spaces; use a clean agent. ⚑
- Entering for a 5 min task: the lockout valve is closed and locked every time; the disconnect switch at the panel is not a substitute, because manual pneumatic or mechanical release bypasses it. ⚑

**Edition notes**

- The lockout valve, pneumatic alarm and pneumatic delay rules date from the 2005 edition, which also required existing systems to be upgraded (by August 2006 ⚑); an old system without them is a finding.
- The I-codes send CO2 systems to NFPA 12 (IFC-2024 Ch. 9 ⚑).

**Ask on site**

- Is any CO2 system on this site, including packaged generator or turbine enclosures supplied by the equipment vendor?
- Where is the lockout valve, who holds the lock, and what is the entry procedure?

### Inert gas, aerosol and pressure venting

Inert gas systems put a large volume of gas into a room in 1 to 2 min, and halocarbons swing the room pressure both ways; either can blow out a ceiling or a wall if the enclosure has no relief. Condensed aerosol is a different technology with its own standard.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Inert agents | IG-01 argon; IG-100 nitrogen; IG-55 nitrogen and argon, 50% each; IG-541 nitrogen 52%, argon 40%, carbon dioxide 8% | NFPA 2001-2025 Ch. 1 ⚑ |
| How inert gas extinguishes | Lowers oxygen from 21% to roughly 12% to 14% | NFPA 2001-2025 Annex ⚑ |
| Inert gas discharge time | 95% in 60 s for Class B; 120 s for Class A and Class C | FM Class 5600 (Jan 2023) §1.9 |
| Halocarbon (vaporizing liquid) discharge time | 10 s at most | FM Class 5600 (Jan 2023) §1.9 |
| Inert gas container, refill or replace | Pressure loss over 5%, adjusted for temperature | NFPA 2001-2025 §11.3.4 ⚑ |
| Inert gas pressure calculation for venting | Uses a discharge time 10 s shorter than the design time, at maximum fill and maximum temperature | FM Class 5600 (Jan 2023) §5.6.3 |
| Lockout valves in approved systems | Must have provision for remote supervision of valve position | FM Class 5600 (Jan 2023) §3.2.16.3 |
| Condensed and dispersed aerosol systems | Covered by their own standard | NFPA 2010-2025 |

Status of the discharge times by source: the 10 s, 60 s and 120 s values in this table are confirmed as approval limits in FM Class 5600 (Jan 2023) §1.9. The same values as NFPA 2001 requirements are not yet confirmed against the published edition (NFPA 2001-2025 Ch. 7 ⚑).

**Pressure venting**

- Inert gas adds 35% to 50% of the room volume as extra gas, so the room pressure only goes positive; the vent must pass that displaced air and gas.
- Halocarbons cool the room air as they vaporize, so the pressure first goes negative, then positive as the gas mass arrives; the vent or the natural leakage must work in both directions.
- The designer needs three numbers: the peak pressure predicted for the discharge, the pressure the weakest part of the enclosure can take (set by the structural designer, not assumed), and the free vent area needed.
- Natural leakage measured by the door fan test counts toward vent area; a very tight room needs a dedicated vent.
- Vents open to outdoors or to a large unprotected space, never into another protected room or an exit stair.
- Gravity or counterweighted vents open on pressure alone; motorized vents open on the release signal and need power, supervision and a function test.
- A fire-rated wall needs a rated vent assembly, so the vent does not become an unprotected opening after it recloses.

**How it's tested**

1. Check the vent calculation uses the as-tested leakage, the final agent quantity and the stated enclosure strength.
2. Check the installed vent: free area, direction of opening, clear path, discharge point, fire rating.
3. Operate it: lift a gravity blade by hand; drive a motorized vent from the release signal during the functional test and confirm it opens within the delay and recloses for the hold.
4. For inert gas, check the high-pressure manifold, pressure-reducing device and its orifice plate against the calculation, and the cylinder bank count and pressures.
5. Record vent type, area, test result and the enclosure pressure limit used.

**Condensed aerosol**

- A solid compound in a generator burns on actuation and produces a cloud of fine potassium-salt particles and gas that interrupts the flame chemistry (NFPA 2010-2025).
- Design is by listed application density (mass of compound per unit of room volume), not by a gas concentration. ⚑
- The generator outlet is hot: the listing gives minimum clearances to people and to combustibles, and these are an inspection item. ⚑
- Discharge cuts visibility to near zero and leaves a fine residue; that is why it is uncommon in white space and is found instead in small unoccupied enclosures, cabinets and some battery containers.
- Acceptance follows the same pattern as clean agent: review, functional test with generators disconnected, enclosure check, no discharge. ⚑

**What goes wrong**

- No vent at all on an inert gas room; the usual sign is a design that never stated an enclosure pressure limit.
- Vent sized before the door fan test and never rechecked after the room was sealed tighter.
- Motorized vent left on a normal-power circuit that is shed at the same moment the release happens.
- Vent discharging into a corridor ceiling void shared with the next protected room.

**Judgment calls**

- Sealing to pass the hold time and venting to survive the discharge pull in opposite directions; solve them together with one leakage figure, and prefer a vent that recloses over leaving leaks open.
- If nobody will state the enclosure strength, do not accept a default; an inert gas discharge into an unvented stud wall room is a foreseeable failure.

**Ask on site**

- What peak positive and negative pressures are predicted, and what is the enclosure rated for?
- Where does the vent discharge, and what powers and supervises it?
- Is any aerosol unit installed inside vendor-supplied equipment that the fire alarm contractor does not know about?

### Water mist systems

Water mist fights fire with very small droplets that cool and locally displace oxygen, using far less water than sprinklers. It has no generic design method: every system is installed strictly to a listing for a named hazard, and the acceptance question is whether the room matches that listing.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| What counts as water mist | 99% of the spray volume is in droplets under 1,000 microns at minimum design pressure | FM Class 5560 (Jan 2021) §1.9 |
| Low pressure system | Pipe sees 175 psi or less | NFPA 750-2027 Ch. 3 ⚑ |
| Intermediate pressure system | Above 175 psi and below 500 psi | NFPA 750-2027 Ch. 3 ⚑ |
| High pressure system | 500 psi or more | NFPA 750-2027 Ch. 3 ⚑ |
| Basis of design | Approved only for specific tested applications; installed within the limits of that listing | FM Class 5560 (Jan 2021) §1.2.3 |
| Data hall listing: airflow limits tested | Up to 3.3 ft/s upward through perforated floor tiles; up to 4 ft/s horizontal from cabinets | FM Class 5560 (Jan 2021) §1.2.3.13 |
| Data hall listing: pre-action arrangement | Single interlock only, with water delivery delay of 30 s at most | FM Class 5560 (Jan 2021) §1.2.3.13 |
| Data hall listing: water supply | 60 min to the hydraulically most remote nozzles | FM Class 5560 (Jan 2021) §1.2.3.13 |
| Data hall listing: design area above the floor | 6 nozzles, or 1.5 times the number that opened in the fire tests, whichever is greater | FM Class 5560 (Jan 2021) §1.2.3.13 |
| Data hall listing: cable limit | Cables with a fire propagation index of 26 or less | FM Class 5560 (Jan 2021) §1.2.3.13 |
| Hybrid (water and inert gas) data hall listing | Discharge at least 3 min; 10 min overall protection time; safety factor 1.2 on nitrogen and 1.25 on water | FM Class 5580 (Sep 2023) §1.2.4.3 |
| Hydrostatic test, low pressure systems | As for sprinkler piping: 200 psi for 2 h | NFPA 750-2027 Ch. 13 ⚑ |
| Hydrostatic test, intermediate and high pressure systems | 1.5 times working pressure for 10 min, then working pressure for 110 min | NFPA 750-2027 Ch. 13 ⚑ |

**How it's tested**

1. Get the listing and the design manual; list its limits (ceiling height, nozzle spacing, room volume or area, ventilation, obstruction rules, pre-action type) and check the room against each.
2. Check materials: corrosion-resistant pipe and tube (stainless steel or copper), listed fittings, strainers or filters ahead of the small nozzle orifices.
3. Flush until clean before nozzles go in; debris that a sprinkler would pass will block a mist nozzle.
4. Hydrostatically test at the pressure for the system's class and check for leaks.
5. Test the supply: pump unit start, rated flow and pressure, relief valve setting, or cylinder bank pressures and release for gas-driven systems; check water tank level and water quality.
6. Trip test zone or pre-action valves and confirm water delivery within the listed delay.
7. Flow test at the most remote point and compare pressure with the hydraulic calculation.
8. Test alarms, supervisory signals and interlocks with the fire alarm system.
9. Record results on the manufacturer's acceptance form.

**What goes wrong**

- Listing does not cover the hazard as built: ceiling too high, containment added, airflow above the tested velocity, or double-interlock pre-action where only single interlock was tested.
- Blocked nozzles and clogged strainers from poor flushing or from carbon steel pipe upstream.
- Nozzles obstructed by cable tray or containment panels; mist has little momentum and does not throw past obstructions.
- Packaged equipment or storage in a room listed for cables and electronics only.

**Judgment calls**

- Why not mist everywhere, since it uses less water? Because the listing is narrow: the data hall listing extinguishes cable fires and is the building's primary protection there, but it is not claimed to protect the equipment itself, and it stops applying when the room departs from the tested arrangement.
- When the contractor says a nozzle relocation is minor: with mist, spacing and height limits come from fire tests; any departure goes back to the manufacturer in writing.

**FM Global**

- FM's installation guidance for mist is FM DS 4-2 ⚑, and it expects an FM Approved system used for the occupancy it was approved for; ask the insurer's engineer to confirm the approval listing matches the room.

**Ask on site**

- Which listing or approval covers this application, and what are its limits?
- What pressure class is the system, and what pipe material and water quality does the manual call for?

**Edition notes**

- NFPA 750-2027 is the current edition and most jurisdictions are on NFPA 750-2023 or earlier; chapter numbers for acceptance testing should be checked against the adopted edition.

### Aspirating smoke detection: classes, sensitivity and transport time

An aspirating detector draws room air through a pipe network to a sensitive laser chamber. It can alarm on far less smoke than a spot detector, which matters where high airflow dilutes smoke, but only if the pipe network delivers the sample quickly and the thresholds suit the room.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Where the requirements sit | Air sampling-type detector provisions in the smoke detector section | NFPA 72-2025 §17.7.4.6 ⚑ |
| Pipe network design | Based on and backed by computer-based fluid dynamics calculations | NFPA 72-2025 §17.7.4.6.2.2 ⚑ |
| Maximum transport time, most remote port to detector | 120 s | NFPA 72-2025 Ch. 17 ⚑ |
| Approval requirement for transport time | Responds to smoke at the port with the longest transport time in 120 s or less | FM Class 3230 (Jan 2023) §4.4.2 |
| Each sampling port | Treated as a spot-type detector for spacing and location | NFPA 72-2025 Ch. 17 ⚑ |
| Single-port sensitivity when acting as a spot detector | Alarms between 0.5 %/ft and 4 %/ft obscuration | FM Class 3230 (Jan 2023) §4.4.3 |
| Airflow supervision | A 20% change in airflow gives a trouble signal: a fall is an obstruction, a rise is a break | FM Class 3230 (Jan 2023) §4.4.1 |
| Time allowed to report the airflow change | 200 s | FM Class 3230 (Jan 2023) §4.4.1 |
| Pipe marking | Identified as smoke detector sampling tube, at changes of direction, each side of wall and floor penetrations, and at least every 20 ft | NFPA 72-2025 Ch. 17 ⚑ |
| Very early warning (telecom and data practice): alert / alarm at each port | 0.2 %/ft / 1.0 %/ft | NFPA 76-2024 Ch. 8 ⚑ |
| Very early warning: transport time and port coverage | 60 s; 200 ft² per port | NFPA 76-2024 Ch. 8 ⚑ |
| Early warning: alarm at each port, transport time, port coverage | 1.5 %/ft; 90 s; 400 ft² per port | NFPA 76-2024 Ch. 8 ⚑ |
| Return-air sampling | Each port covers no more than 4 ft² of return grille | NFPA 76-2024 Ch. 8 ⚑ |

**Sensitivity classes**

- Class A, B and C are the European product standard's classes (EN 54-20), widely quoted in manufacturer data: Class A is very high sensitivity, Class B enhanced sensitivity, Class C normal sensitivity (equivalent to spot detectors).
- The class applies to a detector together with a pipe network of a stated number of holes; the same detector can be Class A with few holes and Class C with many.
- North American documents use different terms for the same idea: very early warning, early warning and standard fire detection, defined by sensitivity at the port and by transport time.
- Dilution arithmetic: smoke entering one hole is mixed with clean air from all the others, so the detector must be set roughly at the wanted hole sensitivity divided by the number of holes.
- Worked example: 20 holes and a target of 1.0 %/ft at one hole needs a detector threshold near 0.05 %/ft.

**Alarm thresholds**

- Typical detectors give four levels: alert, action, fire 1 and fire 2.
- A common mapping: alert and action are supervisory or staff-investigation signals; fire 1 is the building alarm; fire 2 is one of the releasing inputs.
- The mapping is a design decision recorded in the sequence of operation, and whichever level is reported as a fire alarm has to meet the port sensitivity and the 120 s limit (the 120 s is confirmed for approved detectors in FM Class 3230 (Jan 2023) §4.4.2; the port sensitivity and the 120 s as code requirements, NFPA 72-2025 Ch. 17 ⚑).

**High-airflow spaces**

- In a data hall the air changes are high: smoke is diluted and carried to the cooling unit returns instead of rising to the ceiling.
- Sample where the air goes: across cooling unit return grilles, at the top of hot aisles or in the return plenum, and inside containment, as well as at the ceiling.
- Hot aisle containment creates separate air zones; each needs sampling, and a port inside the containment must not short-circuit to one outside it.
- The detector's exhaust is returned to the space it samples when the detector sits in a different pressure zone, or the pressure difference changes the flow.
- Thresholds are set after a period of background monitoring in the running room, not from defaults.

**What goes wrong**

- Pipe network built differently from the calculation: extra elbows, longer runs, different hole sizes; transport time and balance are then unknown.
- Holes drilled the wrong size, drilled through burrs, or painted over.
- End cap missing or without its vent hole.
- Capillary tubes kinked or pulled off above the ceiling.
- Thresholds left at factory settings that are either too sensitive for the room (nuisance alarms) or too coarse to meet the design.
- Detector commissioned while construction dust is still in the air; filters load and the baseline is wrong.

**Judgment calls**

- Aspirating or spot detection: aspirating costs more and needs calculation and upkeep, but it is the only practical way to detect early in high airflow and the easy way to test detection above tall racks or under floors without access.
- One aspirating detector as both zones of a cross-zone release: two levels of one detector are not independent; see *Releasing service: cross-zoning, abort and supervision* in Fire alarm and communications.
- When the transport time is 125 s the fix is in the pipe (shorter runs, more detectors, larger pipe or a higher fan speed), not in rounding. ⚑

**Ask on site**

- Which sensitivity target was designed for (very early warning, early warning or standard), and what are the port sensitivity and transport time in the calculation?
- Which threshold drives which signal at the fire alarm panel?
- Was the calculation re-run for the as-built pipe?

**Edition notes**

- The 2022 edition uses the same numbering for the air sampling provisions (NFPA 72-2025 §17.7.4.6 ⚑; NFPA 72-2022 §17.7.4.6 ⚑).
- NFPA 72-2019 and earlier editions number the air sampling provisions differently ⚑; match the section to the adopted edition.

### Aspirating smoke detection acceptance testing

Acceptance proves that smoke at the farthest hole reaches the detector in time, that a blocked or broken pipe is reported, and that each threshold drives the right signal. It also sets the baseline every later test is compared with.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Transport time limit to verify | 120 s from the most remote port (60 s or 90 s where the design is very early or early warning) | NFPA 72-2025 Ch. 17 ⚑ |
| Test method | Smoke or listed aerosol at the most remote sampling port or test port of each pipe; verify alarm response and airflow through the other ports | NFPA 72-2025 Ch. 14 ⚑ |
| Airflow fault threshold in approved detectors | 20% change, reported within 200 s | FM Class 3230 (Jan 2023) §4.4.1 |
| Design calculation | Computer-based, and the as-built network must match it | NFPA 72-2025 §17.7.4.6.2.2 ⚑ |
| Periodic test | Annually, compared with the acceptance baseline | NFPA 72-2025 Ch. 14 ⚑ |

**How it's tested**

1. Prerequisites: room clean, final ceiling and floor tiles in, containment complete, cooling units running in normal mode, doors closed.
2. Collect the as-built pipe isometric and the calculation re-run on it: predicted transport time for each pipe, hole sizes, hole sensitivity, balance and suction pressure.
3. Inspect the network: pipe material and supports, glued joints, hole size, position and orientation, end caps and vent holes, capillaries, labels, exhaust routing, filter.
4. Notify the supervising station; bypass releasing outputs and shutdowns driven by the detector unless they are part of this test.
5. Normalize the detector's airflow with the room in its normal running condition and record the flow for each pipe.
6. Record the programmed thresholds, delays and day or night settings and compare them with the design.
7. Transport time: introduce smoke at the most remote hole (or the end-of-line test point) of each pipe, start the stopwatch, stop it when the detector first responds. ⚑
8. Acceptance: measured time within the code limit and close to the calculated time; a large difference means the pipe is not as calculated even if the limit is met. ⚑
9. Continue the smoke until each threshold is reached in turn and confirm the panel shows the right signal for each level.
10. Low-flow fault: block the pipe (cover holes or the inlet) and confirm a trouble signal at the detector and the panel.
11. High-flow fault: open the pipe (remove an end cap or separate a joint) and confirm a trouble signal; remake the joint.
12. Confirm loss of detector power and loss of communication report as trouble.
13. Restore outputs, clear the panel, restore the supervising station.
14. Record: per pipe, the calculated and measured transport times, baseline airflow, thresholds, firmware and configuration file, test smoke used, date and people.

**Cause and effect**

| Input | Outputs |
| --- | --- |
| Alert or action threshold | Supervisory or pre-alarm at the panel; staff investigate; no evacuation, no release |
| Fire 1 threshold | Fire alarm; notification; supervising station; first releasing zone if designed |
| Fire 2 threshold | Second-stage functions per the sequence of operation |
| Airflow low or high | Trouble signal |
| Detector fault, power loss, filter fault | Trouble signal |

**What goes wrong**

- Measured time far longer than calculated: blocked or undersized holes, glue or swarf in the pipe, a leak near the detector, or pipe longer than drawn.
- Measured time far shorter than calculated: a broken pipe or missing end cap is letting air in close to the detector, so the far holes are barely sampled.
- Baseline taken with the cooling units off; the first unit start changes the flow and throws airflow faults.
- Airflow fault band widened in the program until the faults stop, which hides real blockages.
- Smoke applied at the hole nearest the detector because the far one is above containment.
- Thresholds tested at the detector display only, never traced to the fire alarm panel signal.

**Judgment calls**

- The contractor says the transport time passed and shows only the calculation: the calculation is the prediction; the stopwatch test at the far hole is the acceptance. ⚑
- No fixed test point at the far end of a pipe above a live hall: have one added now (a capped tee at an accessible point with a calculated equivalent), because every annual test will need it.
- If a pipe meets 120 s but misses its calculated time by a wide margin, treat it as a failure to investigate; the difference is the evidence of a defect. ⚑
- The AHJ wants every hole smoke-tested: it is reasonable to demonstrate airflow at every hole and transport time at the worst hole of each pipe; agree the method before the day.

**Ask on site**

- Where is the most remote hole on each pipe, and how is it reached for testing?
- What smoke source is approved for this detector?
- Who holds the configuration file and the baseline record after turnover?

### Gaseous systems under FM Global

FM Global treats gaseous and mist systems as special protection: valuable for limiting damage to equipment, but judged against its own data sheets and expected to use FM Approved equipment. In an FM-insured data center the insurer's field engineer reviews the design and may witness acceptance.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| FM data sheet for clean agent systems | Halocarbon and inert gas systems | FM DS 4-9 ⚑ |
| FM data sheet for water mist | Water mist systems | FM DS 4-2 ⚑ |
| FM data sheet for data centers | Data centers and related facilities; revised 2026 (month not confirmed) | FM DS 5-32 ⚑ |
| FM data sheet for detection | Automatic fire detection | FM DS 5-48 ⚑ |
| Approval standard for clean agent systems | Covers inert gas systems (Class 5611), liquefied gas systems (Class 5612) and the agents (Class 5613) | FM Class 5600 (Jan 2023) §1.2.1 |
| Approved maximum discharge time, halocarbon | 10 s | FM Class 5600 (Jan 2023) §1.9 |
| Approved maximum discharge time, inert gas | 120 s for Class A or Class C; 60 s for Class B | FM Class 5600 (Jan 2023) §1.9 |
| Approved flow calculation accuracy | Discharge time within 1 s (halocarbon) or 10 s (inert gas) of measured | FM Class 5600 (Jan 2023) §4.6.2 |
| Design manual contents | Must include venting requirements and an acceptance test form | FM Class 5600 (Jan 2023) §5.6.2 |

**How FM's view differs**

- Sprinklers stay the primary protection: FM does not accept a gaseous system in place of sprinklers where the building or its contents are combustible; clean agent is added to cut equipment and smoke damage (FM DS 5-32 ⚑).
- Equipment is to be FM Approved as a complete system (agent, containers, valves, nozzles, design software), with FM Approved detection and releasing controls (FM DS 4-9 ⚑).
- An approval covers a system only inside the limits in its design manual; outside them it is not an approved installation (FM Class 5600 (Jan 2023) §5.6.2).
- A connected reserve supply is commonly expected where refill cannot be quick and the hazard keeps running (FM DS 4-9 ⚑).
- Enclosure integrity is to be proved by test at acceptance and after changes, with the hold time met (FM DS 4-9 ⚑).
- Air handling shutdown and, where the design basis says so, equipment power-down are expected on release, since energized equipment can reignite after the agent leaks away (FM DS 5-32 ⚑).
- For water mist and hybrid systems the approval is occupancy-specific, including data hall listings above and below raised floors; see *Water mist systems*.
- FM's CO2 guidance follows NFPA 12 with FM's own comments (FM DS 4-11N ⚑).

**How it's handled on a project**

1. Find out early whether the site is FM-insured and whether FM has issued a plan review letter for the suppression and detection submittals.
2. Check each system against the FM Approval Guide listing, not only against a general listing mark.
3. Compare the design with the data sheet recommendations the insurer raised; get any difference resolved in writing before installation.
4. Invite the FM field engineer to the acceptance test and the integrity test, and send the acceptance form and reports afterward.
5. Report impairments through the insurer's impairment procedure whenever a system is taken out of service; see *Impairments, fire watch and system shutdowns* in Cx process and integrated testing.

**Judgment calls**

- Code-compliant but not to the data sheet: the AHJ enforces the code; the insurer's recommendations are a contract and risk matter for the owner. Raise the gap, do not decide it yourself.
- The contractor offers an equivalent that is listed but not FM Approved: on an FM-insured site that is the owner's and insurer's call, made before purchase.
- Where the data sheet and NFPA 2001 give different values, test to the stricter one the owner has agreed to and record which standard each criterion came from.

**Ask on site**

- Is there an FM plan review letter, and are all its recommendations closed?
- Which data sheet revision did the designer use, given the 2026 revision of the data center data sheet? ⚑
- Does FM want to witness the acceptance and integrity tests?

### To verify: Gaseous, mist and aspirating detection

- [ ] NFPA 2001-2025 section numbers printed in this area (§4.3.2.4 ⚑, Table 4.3.2.4(a) ⚑, §4.3.3 ⚑, §4.4.1 ⚑, §7.1.7 ⚑, §7.1.7.1 ⚑, §7.3.3.3 ⚑, Table 7.3.3.3 ⚑, §7.4.1 ⚑, §7.5.2.2 ⚑, §9.7 ⚑, §9.7.2 ⚑, §9.7.3 ⚑, §11.3.4 ⚑, §11.3.7 ⚑) — NFPA 2001, 2025 edition (checked against the 2025-cycle first and second draft reports, not the published edition; confirm final numbering and wording of each. NFPA 2001-2025 §4.3.4 is not in this list: it is confirmed by TIA 25-1, which is issued against the published 2025 edition)
- [ ] Safety factors 1.2 (Class A), 1.3 (Class B), 1.35 (Class C), and 1.3 for manual-only Class A — NFPA 2001, 2025 edition, Ch. 7 (section not confirmed; look in the design concentration requirements near the start of Ch. 7, believed section 7.2)
- [ ] Inert gas exposure bands: 43%, 52%, 62% with 5 min, 3 min, 30 s — NFPA 2001-2025 §4.3.3 (values not confirmed against the text)
- [ ] NOAEL and LOAEL values for FK-5-1-12, HFC-227ea and HFC-125 — NFPA 2001, 2025 edition, Table 4.3.2.4(a) (draft report table was poorly legible; confirm values)
- [ ] Discharge times as NFPA 2001 requirements: halocarbon 10 s, inert gas 60 s Class B and 120 s Class A and C, to 95% — NFPA 2001, 2025 edition, Ch. 7 (section not confirmed; look in the discharge time paragraphs of the distribution system section, believed section 7.5. The same values are confirmed as approval limits in FM Class 5600 (Jan 2023) §1.9, so only the NFPA 2001 attribution is open)
- [ ] Temperature basis: quantity at minimum temperature, concentration check at maximum temperature — NFPA 2001, 2025 edition, Ch. 7 (section not confirmed; look in the total flooding quantity section, believed section 7.3)
- [ ] Pipe pressure test 40 psi for 10 min with no more than 20% drop, the exemptions from it, the flow test, and that acceptance does not call for a discharge — NFPA 2001, 2025 edition, Ch. 10 (chapter and section not confirmed; look in the approval of installations chapter, under the review of mechanical components; values match a public government guide specification)
- [ ] Halocarbon container limits of 5% weight and 10% pressure — NFPA 2001, 2025 edition, Ch. 11 (section not confirmed; look beside NFPA 2001-2025 §11.3.4 ⚑, which carries the inert gas limit)
- [ ] Actuator removal supervision, releasing disconnect switch, abort switch type (a hold while pressed, not a reset or a latch) and location, manual release overriding abort — NFPA 2001, 2025 edition, Ch. 9 (sections not confirmed; look in the detection, actuation, alarm and control chapter under operating devices and control equipment)
- [ ] Whether NFPA 2001 states a maximum or typical pre-discharge delay (30 s is practice) — NFPA 2001-2025 §9.7 ⚑ (value not confirmed)
- [ ] Enclosure integrity procedure annex letter, the bidirectional test, the default lower leakage fraction of half, and whether the same leakage figure has fed the peak pressure and vent calculation since the 2012 edition — NFPA 2001, 2025 edition, Annex D (annex letter and details not confirmed; the main-body pointer to the annex is in the enclosure paragraphs of Ch. 10; compare the 2012 edition for the vent calculation point)
- [ ] 12-month enclosure inspection and retest trigger (any change to the enclosure) — NFPA 2001, 2025 edition, Ch. 11 (section not confirmed; look in the enclosure inspection paragraphs of the inspection, testing and maintenance chapter)
- [ ] Inert agent compositions and the residual oxygen range — NFPA 2001, 2025 edition, Ch. 1 and annex (section not confirmed)
- [ ] CO2 design concentrations 34% and 50%, discharge times 1 min and 7 min (30% in 2 min), 20 min hold — NFPA 12, 2025 edition, Ch. 5 (sections not confirmed)
- [ ] CO2 health effect statement at about 17% — NFPA 12, 2025 edition, annex (value not confirmed)
- [ ] CO2 occupied-space prohibition, lockout valve, pneumatic pre-discharge alarm, pneumatic time delay and its minimum length, odorizer, sign locations, full discharge test at acceptance — NFPA 12, 2025 edition, Ch. 4 (sections not confirmed)
- [ ] Retrofit deadline of August 2006 for existing CO2 systems — NFPA 12, 2005 edition (date not confirmed)
- [ ] I-code pointers for CO2, clean agent, water mist and aerosol systems — IFC, 2024 edition, Section 904 (subsection numbers not confirmed; publisher's site refused automated access)
- [ ] Water mist pressure classes 175 psi and 500 psi — NFPA 750, 2027 edition, Ch. 3 (section not confirmed)
- [ ] Water mist hydrostatic tests (200 psi for 2 h; 1.5 times working pressure for 10 min then 110 min) — NFPA 750, 2027 edition, acceptance chapter (chapter number and values not confirmed)
- [ ] Aerosol design basis (listed application density), clearances from the generator outlet, and acceptance without discharge — NFPA 2010, 2025 edition (no sections confirmed; look in the design, safety and acceptance chapters)
- [ ] ASD 120 s transport time as a code limit, port treated as spot detector, pipe marking every 20 ft, airflow trouble signal — NFPA 72-2025 §17.7.4.6 ⚑ subsections (subsection numbers not confirmed. The 120 s is confirmed only as an approval requirement, FM Class 3230 (Jan 2023) §4.4.2)
- [ ] NFPA 72-2025 §17.7.4.6 ⚑ and §17.7.4.6.2.2 ⚑ numbering in the published edition — NFPA 72, 2025 edition, Ch. 17 (checked against the 2025-cycle first draft report, which shows the 2022 numbering carried forward; confirm nothing moved)
- [ ] Where the air sampling provisions sit in the 2019 edition — NFPA 72, 2019 edition, Ch. 17 (edition difference; section number not confirmed)
- [ ] ASD acceptance and annual test method (smoke at the most remote port of each pipe) and frequency — NFPA 72, 2025 edition, Ch. 14 test methods and frequency tables (table item not confirmed; look at the air sampling item under smoke detectors in the testing table, believed Table 14.4.3.2)
- [ ] Very early warning and early warning values (0.2, 1.0, 1.5 %/ft; 60 s, 90 s; 200 ft², 400 ft²; 4 ft² of return grille) — NFPA 76, 2024 edition, Ch. 8 (sections and values not confirmed)
- [ ] EN 54-20 class descriptions — EN 54-20 (not a baseline standard; confirm wording if questions use it)
- [ ] FM DS 4-9: approved-system requirement, reserve supply, integrity test and hold time — FM DS 4-9, current revision (revision date and sections not confirmed; look in the loss prevention recommendations, section 2 of the data sheet)
- [ ] FM DS 5-32: sprinklers as primary protection, clean agent as supplement, shutdown and power-down on release; 2026 revision month — FM DS 5-32 (revision date and sections not confirmed; look in the loss prevention recommendations, section 2 of the data sheet, and its revision history)
- [ ] FM DS 4-2, FM DS 5-48 and FM DS 4-11N titles and scope — FM data sheets (not confirmed)
- [ ] Section numbers checked only against NFPA's first-draft report for the edition (marked ⚑ beside the number): NFPA 2001-2025 §4.3.2.4 and its table, §7.1.7, §7.1.7.1, §7.3.3.3 and its table, §7.4.1, §7.5.2.2, §9.7, §11.3.7; NFPA 72-2025 §17.7.4.6, §17.7.4.6.2.2 — confirm each in the published edition; numbering and wording can change between the first draft and publication (first-draft report)
