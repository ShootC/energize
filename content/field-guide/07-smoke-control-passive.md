## Smoke control, HVAC and passive protection

Smoke control, HVAC and passive protection testing proves smoke and fire stay where the design says they will, and people can still get out.

This area covers the parts of a data center that hold a fire in place rather than put it out: engineered smoke control and stair pressurization, the firefighter's smoke control panel, duct smoke detectors and air-handler shutdown, dampers, fire doors, firestopping, emergency lighting and exit signs, and the rated walls that separate IT, battery, generator and pump rooms. Most of it is tested through other systems: the fire alarm starts the fans and releases the doors, the building automation system moves the dampers, and standby power has to carry all of it. Expect these items to sit in the integrated test (see *Integrated testing and the cause-and-effect matrix* in Cx process and integrated testing) and to be the last ones ready, because they depend on ceilings, doors and air balance being finished.

### Smoke control systems and acceptance testing

An engineered smoke control system keeps smoke out of the escape routes long enough for people to leave. A single-story data hall usually has none; you meet it where the building is a high-rise or underground, has an atrium, or the designer used pressurized stairs. Do not confuse it with the post-discharge purge fans of a clean agent room, which are not life-safety smoke control (see *Clean agent acceptance testing* in Gaseous, mist and aspirating detection).

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Purpose of code smoke control | A tenable environment for evacuation or relocation; not property protection or firefighting aid | IBC-2024 §909.1 |
| Dedicated system | Fans and dampers used only for smoke control (for example stair pressurization fans) | NFPA 92-2024 Ch. 3 ⚑ |
| Non-dedicated system | Shares normal HVAC equipment that changes mode on a fire signal | NFPA 92-2024 Ch. 3 ⚑ |
| Minimum pressure difference across a smoke barrier, sprinklered building | 0.05 in. w.g. | IBC-2024 §909.6.1 |
| Minimum pressure difference, building not sprinklered throughout | 2 times the maximum calculated pressure difference from the design fire | IBC-2024 §909.6.1 |
| Maximum pressure difference | Set by the door-opening force limits | IBC-2024 §909.6.2 |
| Airflow method, maximum air velocity toward the fire | 200 ft/min | IBC-2024 §909.7.1 |
| Exhaust method, lowest smoke layer height | 6 ft above any walking surface in the egress path | IBC-2024 §909.8.1 |
| Minimum duration of operation | 20 min or 1.5 times the calculated egress time, whichever is greater | IBC-2024 §909.4.6 |
| Smoke dampers in smoke barriers of a smoke control system | Leakage Class II or better, rated 250°F minimum | IBC-2024 §909.5.3.2 |
| Smoke control duct leak test | 1.5 times maximum design pressure; leakage not over 5% of design flow | IBC-2024 §909.10.2 |
| Belt-driven smoke control fans | 1.5 times the belts needed for duty, minimum 2 belts | IBC-2024 §909.10.5 |
| Fan motors | Not loaded past nameplate horsepower; service factor 1.15 minimum | IBC-2024 §909.10.5 |
| Power | Standby power required | IBC-2024 §909.11 |
| Controls with volatile memory | Uninterruptible supply able to ride through a 15 min outage | IBC-2024 §909.11.2 |
| Control unit | Listed to UL 864 as smoke control equipment | IBC-2024 §909.12 |
| Verification | Positive confirmation of actuation, plus a preprogrammed weekly self-test that reports faults | IBC-2024 §909.12.1 |
| Wiring | All of it, any voltage, in continuous raceway | IBC-2024 §909.12.2 |
| Automatic start | From a zoned sprinkler waterflow signal, plus any smoke detectors the analysis calls for | IBC-2024 §909.12.4 |
| Response time | Fans, dampers and doors in position and status shown at the panel within 90 s of the alarm | IBC-2024 §909.17 |
| Who tests | A special inspector, with fire protection and mechanical engineering expertise and air-balance certification | IBC-2024 §909.18.8, §1705.19, §1705.19.2 |

Class II or better means Class I or Class II; Class I is the tighter of the two. The damper section sets that limit for every smoke damper (IBC-2024 §717.3.2.2), and the smoke control section repeats it for dampers in the smoke barriers of a smoke control system (IBC-2024 §909.5.3.2). For a smoke control smoke damper both sections apply and they ask for the same thing; cite the smoke control section for the system and the damper section for the damper (see *Fire, smoke and combination dampers*).

**How it's tested**

1. Get the approved rational analysis, the sequence of operation and the zone-by-zone matrix; every test is against those documents (IBC-2024 §909.4).
2. During duct installation, before concealment, the special inspector witnesses duct leakage tests and records device locations (IBC-2024 §909.18.8.1).
3. Confirm prerequisites: ceilings, doors, door hardware and firestopping complete; air balance finished; fire alarm accepted or far enough along to drive the sequence; standby power available.
4. Test each detector that feeds the system in place, under minimum and maximum airflow where airflow affects it (IBC-2024 §909.18.1).
5. Traverse smoke control ducts and read inlets and outlets to get real air quantities (IBC-2024 §909.18.2, §909.18.4).
6. Stroke every damper in place (IBC-2024 §909.18.3).
7. Check each fan for rotation and record voltage, amperage, rpm and belt tension (IBC-2024 §909.18.5).
8. Put each zone into smoke control mode by actuating one initiating device, then prove each other device in the zone calls the same sequence, without restarting fan motors each time (IBC-2024 §909.18.7).
9. In every smoke control condition, measure the pressure difference across each smoke barrier with a calibrated manometer (IBC-2024 §909.18.6).
10. Measure door-opening forces on egress doors while the system runs (IBC-2024 §909.6.2).
11. Time the sequence: alarm to final status at the panel, 90 s limit (IBC-2024 §909.17).
12. Override from the firefighter's smoke control panel, then repeat the sequence on standby power (IBC-2024 §909.18.7).
13. Tag each device with its identifier and test date (IBC-2024 §909.18.9).
14. The agency writes the report with design and measured values for every device; the design professional reviews, signs and seals it; a copy goes to the fire code official and a copy stays at the building (IBC-2024 §909.18.8.3, §909.18.8.3.1).

**Cause and effect**

| Input | Outputs |
| --- | --- |
| Sprinkler waterflow in a smoke zone | That zone's sequence starts: exhaust or pressurization fans on, zone dampers to smoke position, status at the panel within 90 s |
| Smoke detector assigned to a zone by the analysis | Same sequence as waterflow for that zone |
| Manual pull station | No zoned smoke control sequence, because it does not tell the system where the fire is (NFPA 92-2024 Ch. 6 ⚑) |
| Firefighter's panel switch out of AUTO | Overrides the automatic sequence and any other control point |
| Loss of normal power | System restarts on standby power and returns to the commanded state |
| Duct detector at a smoke control fan | Does what the approved sequence says; the firefighter's panel can override it |

**Walk me through it**

1. I start with the approved rational analysis and sequence, because the pass marks come from the design, not from me.
2. I confirm the building is ready: doors hung and latching, ceilings in, penetrations sealed, air balance done, fire alarm programmed, standby power available.
3. Component tests first: every damper stroked, every fan checked for rotation with volts, amps and rpm recorded, ducts traversed for airflow.
4. I notify the supervising station and occupants, then trip one device in the first zone.
5. I watch the sequence: correct fans start, correct dampers move, nothing else in the building fights it.
6. I time it; everything is in position and showing at the firefighter's panel within 90 seconds.
7. With the system running I measure pressure across each barrier: at least 0.05 inch of water in a sprinklered building, or the design value if higher.
8. I check door forces on the egress doors: no more than 30 pounds to set the door moving (IBC-2024 §1010.1.3; see *Stair pressurization and door-opening force*).
9. I trip the other devices in the zone to prove they call the same sequence.
10. I take manual control at the firefighter's panel and prove it overrides everything.
11. I drop normal power and repeat on standby power.
12. I repeat for every zone, restore to normal, and get the report signed and sealed by the design professional and filed with the fire official.

**What goes wrong**

- Pressure too low: leaky barrier (unsealed penetrations, missing door sweeps, open top of wall). Fix the leakage; do not let the balancer simply raise fan speed until door forces fail.
- Pressure fine with doors shut, lost when one door opens: the design case was not tested. Check which door positions the analysis assumed.
- Fan starts before its damper opens and trips on static pressure or damages duct: sequence timing wrong (IBC-2024 §909.17 requires components to start in an order that prevents damage).
- Status lights driven by the command instead of an end switch or flow proof: it is not positive confirmation (IBC-2024 §909.12.1).
- Building automation network used as the control path without a smoke control listing: not acceptable equipment (IBC-2024 §909.12).
- Test passes on normal power and fails on generator because variable-speed drives restart in the wrong state.

**Judgment calls**

- Artificial smoke shows where air moves but does not prove the system performs; NFPA 92 treats measured pressure, flow and force as the acceptance evidence (NFPA 92-2024 Annex A ⚑). If the AHJ wants a smoke demonstration, do it in addition to the measurements, not instead of them.
- If the contractor says the balancer already measured it: the code wants an independent special inspector and a sealed report, so a balance report alone does not close the item (IBC-2024 §909.18.8, §909.18.8.3).
- Weather matters. Stack effect and wind change the readings; record outdoor temperature and wind, and question results taken on a mild still day for a tall building (IBC-2024 §909.4.3).
- No certificate of occupancy until the system is accepted, the fire department has been trained on it and a maintenance program is approved (IBC-2024 §909.19).

**Ask on site**

- Is there any code-required smoke control in this building, and where is the approved rational analysis?
- Who is the special inspector for smoke control, and are they separate from the installing and balancing contractors?
- Which control equipment is listed for smoke control, and does any command pass through the building automation system?

### Stair pressurization and door-opening force

A pressurized stair keeps smoke out by holding the shaft above the pressure of the floors. The test is a balance between two limits: enough pressure to stop smoke, and little enough that a person can still open the door.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| When stairs must be smokeproof enclosures | Where the high-rise, underground building or similar provisions call for them; they are then built to the smokeproof enclosure rules | IBC-2024 §1023.12 |
| Pressurized stair without vestibule (sprinklered building), minimum | 0.10 in. w.g. stair to building, all stair doors closed | IBC-2024 §909.20.4 |
| Pressurized stair without vestibule, maximum | 0.35 in. w.g. | IBC-2024 §909.20.4 |
| Pressurized stair with pressurized vestibule | Stair 0.05 in. w.g. above vestibule; vestibule 0.05 in. w.g. above the fire floor | IBC-2024 §909.20.5.2 |
| Relief vent at top of a stair with pressurized vestibule | 2,500 cfm minimum at design pressure | IBC-2024 §909.20.5.3 |
| Force to set a fire-rated door in motion | 30 lbf maximum | IBC-2024 §1010.1.3 |
| Force to swing it fully open | 15 lbf maximum | IBC-2024 §1010.1.3 |
| Force to unlatch, push or pull hardware | 15 lbf maximum | IBC-2024 §1010.1.3 |
| Force to unlatch, rotating hardware | 28 in.-lbf maximum | IBC-2024 §1010.1.3 |
| Where force is measured | At the latch side of the door | IBC-2024 §1010.1.3.1 |
| Where the limits and the equation sit | The 30 lbf and 15 lbf limits are in the egress door section; the smoke control section sets the maximum pressure difference from those limits and holds the door-force equation | IBC-2024 §1010.1.3, §909.6.2 |
| Elevator hoistway pressurization | 0.10 in. w.g. minimum, 0.25 in. w.g. maximum to the adjacent space | IBC-2024 §909.21.1 |
| Fan start | Smoke detectors at each floor near the stair entrance; also on door-closer release or power failure | IBC-2024 §909.20.6 |
| Fan intake protection | A smoke detector at the fan shuts it down if it draws smoke | IBC-2024 §909.20.5.4 |
| Equipment and duct enclosure | Independent of other systems; outside, in the stair, or in 2 h construction | IBC-2024 §909.20.6.1 |
| Power | Standby power for fans and their detection | IBC-2024 §909.20.6.2 |

**How it's tested**

1. Confirm every stair door is hung, latches and has its final closer setting and seals; confirm the relief damper or barometric vent is free.
2. Start the system from a fire alarm input, not from the motor starter.
3. With all stair doors closed, read the pressure difference across the door at every level (bottom, middle and top at least) and record outdoor temperature and wind.
4. Compare with 0.10 to 0.35 in. w.g., or the design range if tighter (IBC-2024 §909.20.4).
5. With the system running, measure the force to unlatch, to set in motion and to fully open each stair door with a force gauge at the latch side (IBC-2024 §1010.1.3, §1010.1.3.1).
6. Open the number of doors the design assumes (commonly the exit discharge door plus one or more floor doors) and confirm the remaining floors still hold the minimum.
7. Put smoke at the fan intake detector and confirm the fan stops.
8. Repeat on standby power, then test in the presence of the building official (IBC-2024 §909.20.6.3).

**What goes wrong**

- Top of the stair over-pressurized and bottom under-pressurized on a cold day: stack effect; needs multiple injection points or a modulating relief, not a single fan-speed change.
- Door force fails at 35 to 40 lbf while pressure is in range: the closer is set too strong, or the door is oversized. The door equation in the code shows closer force adds directly to pressure force (IBC-2024 §909.6.2).
- Pressure collapses when the exit discharge door opens: relief or fan control too slow.
- Stair doors that do not latch under pressure, so they blow open and the stair loses its rating.

**Judgment calls**

- When pressure and door force cannot both pass, fix leakage and closers first, then fan capacity; never accept a door over 30 lbf to gain pressure, because a door people cannot open defeats the stair.
- NFPA 101 uses the same 30 lbf and 15 lbf door limits, so an AHJ enforcing either code is checking the same numbers (NFPA 101-2024 Ch. 7 ⚑).
- A test on one mild day does not show the winter case; ask the designer how the extreme was analyzed and note the limitation in the report.

**Ask on site**

- Which doors does the design assume are open during the pressure test?
- Who owns closer adjustment after the test, and is the final setting recorded?

### Firefighter's smoke control panel and periodic testing

The firefighter's smoke control panel is the fire department's manual control of every smoke control fan and damper. After turnover, the fire code sets how often the whole system is exercised.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Location | In the fire command center for high-rise buildings; otherwise an approved spot next to the fire alarm control panel | IBC-2024 §909.16 |
| Graphic | Shows fans, airflow direction and how components relate | IBC-2024 §909.16.1 |
| Indicator, normal status | White | IBC-2024 §909.16.1 |
| Indicator, off or closed | Red | IBC-2024 §909.16.1 |
| Indicator, on or open | Green | IBC-2024 §909.16.1 |
| Indicator, fault | Yellow or amber | IBC-2024 §909.16.1 |
| Fan switches | ON-AUTO-OFF for each fan that other sources can also control | IBC-2024 §909.16.2 |
| Damper switches | OPEN-AUTO-CLOSE for each such damper | IBC-2024 §909.16.2 |
| Priority | Panel commands outrank every other control point, automatic or manual | IBC-2024 §909.16.3 |
| What the panel must be able to override | Freezestats, duct smoke detectors, high-temperature cutouts and similar protective trips | IBC-2024 §909.16.3 |
| What it does not override | Electrical power disconnects required by the electrical code | IBC-2024 §909.16.3 |
| AUTO position | The normal position; real device status still shows | IBC-2024 §909.16.3 |
| Control diagrams | Current copies on file with the fire official, the fire department and at the fire command center | IBC-2024 §909.15 |
| Maintenance program | Written schedule started right after acceptance | IFC-2024 §909.22.1 |
| Dedicated systems, operational test | Every sequence, semiannually, including on standby power | IFC-2024 §909.22.4 |
| Non-dedicated systems, operational test | Every sequence, annually, including on standby power | IFC-2024 §909.22.5 |
| Components bypassed from the weekly self-test | Tested semiannually, on standby power | IFC-2024 §909.22.6 |
| What periodic testing covers | Initiating devices, fans, dampers, controls, doors and windows | IFC-2024 §909.22.3 |
| Records | Date, who did the work, any unsatisfactory condition and the correction | IFC-2024 §909.22.2 |

**How it's tested**

1. Compare the panel graphic with the as-built system: every fan and damper present, labeled as in the field, airflow arrows correct.
2. With everything in AUTO and normal, confirm the indicators show normal status.
3. Operate each switch to each position and confirm the device moves and the indicator follows the device's proven status (end switch, current sensor or flow), not the command.
4. Put a zone in automatic smoke control mode, then command one device the other way from the panel; the panel wins.
5. Create a protective trip (for example a duct detector or freezestat on a smoke control fan) and prove the panel can run the fan through it (IBC-2024 §909.16.3).
6. Return every switch to AUTO and confirm the system returns to the automatic state.
7. Fail a device (pull an actuator plug) and confirm the fault indication.
8. Walk the fire department through the panel; their instruction is a condition of acceptance (IBC-2024 §909.19).

**What goes wrong**

- Lamp colors reversed or all one color, because the panel was built to the controls vendor's habit rather than the code.
- A switch left out of AUTO after testing: the automatic sequence is now disabled for that device. Make "all switches in AUTO" a line in the return-to-normal checklist.
- Weekly self-test disabled because it disturbed cooling; that is only allowed with approval and puts those components on the semiannual list (IBC-2024 §909.12.1; IFC-2024 §909.22.6).
- Non-dedicated air handlers re-programmed by the controls contractor after acceptance, silently breaking the smoke mode.

**Judgment calls**

- Dedicated equipment gets the more frequent test because nothing in daily use reveals a failed dedicated fan; shared HVAC equipment shows its faults in normal service.
- NFPA 92 sets the same semiannual and annual pattern, so the periodic schedule holds whichever document the AHJ cites (NFPA 92-2024 Ch. 8 ⚑).
- In a data center, running a non-dedicated sequence interrupts cooling. Plan it with operations, but do not reduce the test to a point-to-point check; the requirement is each sequence, on standby power.

**Edition notes**

- The 2021 fire code uses the same numbers for periodic testing (IFC-2021 §909.22.4, §909.22.5). Earlier editions numbered this section differently ⚑.

### Duct smoke detectors and HVAC shutdown

Duct smoke detectors stop air handlers from spreading smoke through the building. They are not fire detection for the space, and in a data center a shutdown they cause is a cooling event, so placement, signal type and sequence all matter.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Listing | Duct detectors to UL 268A; listed for the duct's air velocity, temperature and humidity | IMC-2024 §606.1; IFC-2024 §907.3.1 |
| Mechanical code trigger, return air | Systems with design capacity over 2,000 cfm | IMC-2024 §606.2.1 |
| Mechanical code location | Return duct or plenum, upstream of filters, exhaust connections and outdoor air connections | IMC-2024 §606.2.1 |
| Exception: area detection | Not needed in the return where every space the system serves has area smoke detection on the fire alarm system | IMC-2024 §606.2.1 |
| Exception: air stays in the room | Not needed where the system cannot spread smoke beyond the room it serves | IMC-2024 §606.2 |
| Shared plenums | Several units on a common supply or return totaling over 2,000 cfm are treated as one system | IMC-2024 §606.2.2 |
| Return risers | Over 15,000 cfm and serving 2 or more stories: a detector at each story | IMC-2024 §606.2.3 |
| Installation | Per NFPA 72, sampling the whole airstream, with access for inspection and maintenance | IMC-2024 §606.3 |
| Action | Shut down the air distribution system, or switch to smoke control mode if the unit is part of one | IMC-2024 §606.4 |
| Signal | Supervisory at a constantly attended location, not a fire alarm, where the building is monitored | IMC-2024 §606.4.1; IFC-2024 §907.3.1 |
| Not a substitute | Duct detectors do not replace required open-area detection | IFC-2024 §907.3.1 |
| NFPA 90A trigger, supply side | Detector downstream of filters and ahead of branches in supply systems over 2,000 cfm | NFPA 90A-2027 Ch. 6 ⚑ |
| NFPA 90A trigger, return side | Detector at each story's return in multi-story systems over 15,000 cfm | NFPA 90A-2027 Ch. 6 ⚑ |
| Remote indicator | Where the detector is concealed or high above the floor, a remote alarm indicator at an approved place | NFPA 72-2025 Ch. 17 ⚑ |
| Smoke damper detector | Within 5 ft of the damper with no air inlets or outlets between | IBC-2024 §717.3.3.2; IMC-2024 §607.3.3.2 |
| Periodic test | Annual functional test, plus a check that the detector actually samples duct air | NFPA 72-2025 Ch. 14 ⚑ |

**How it's tested**

1. Check each unit over the threshold against the mechanical schedule and confirm which rule (mechanical code, NFPA 90A, or both) the design followed.
2. Inspect the installation: detector on a straight run where the manufacturer allows, sampling tube spanning the duct with holes facing upstream, end plugged, exhaust tube in place, housing gasket sealed.
3. Confirm the detector model suits the duct velocity range, including the lowest speed a variable-speed fan will run at.
4. With the fan running, measure the differential pressure across the sampling and exhaust tubes and compare with the manufacturer's range; this is the proof of airflow through the housing (NFPA 72-2025 Ch. 14 ⚑).
5. Introduce smoke or listed aerosol so it enters through the sampling tube, not just a magnet test at the head.
6. Verify at the fire alarm panel: a supervisory signal with the right device label, and the right signal at the supervising station.
7. Verify the fan stops (or changes to smoke mode), associated smoke dampers close, and the building automation system shows the trip rather than fighting it.
8. Check the remote indicator and test switch where the detector is out of sight. ⚑
9. Reset, restart the unit and confirm dampers reopen and the unit returns to its previous mode.
10. Trip the detector with the unit's hand-off-auto switch in HAND; the shutdown must still work.

**Cause and effect**

| Input | Outputs |
| --- | --- |
| Duct detector on a general air handler | Supervisory signal; that unit stops; its smoke dampers close; no general evacuation signal |
| Duct detector on a unit that is part of smoke control | Supervisory signal; no general evacuation signal; the unit does not simply stop, it runs or stops as the approved smoke control sequence says for that zone; firefighter's panel can override |
| Duct detector trouble (dirty, low flow, wiring) | Trouble signal identified as a duct detector; unit keeps running |
| Area smoke detection in the data hall (alarm) | Per the project matrix: commonly air-handler shutdown or damper closure for that zone, ahead of any agent release |
| Fire alarm system reset | Units restart only if the sequence allows automatic restart; otherwise manual restart at the unit |

**What goes wrong**

- Sampling tube installed backwards, too short for the duct width, or with the end open: the head tests fine with a magnet and never sees duct air.
- Detector mounted right after an elbow or damper where flow is turbulent or stratified.
- Programmed as an alarm, so one dirty detector evacuates the building and may start release sequences. Reprogram to supervisory.
- Shutdown wired through the building automation system only; a controller fault or an operator override defeats it. Expect a hardwired or fire alarm relay interlock at the starter or drive.
- Variable-speed drive in bypass ignores the stop command.
- No access door or the detector buried above a hard ceiling, so nobody can test or clean it.

**Judgment calls**

- Mechanical code and NFPA 90A point to different sides of the unit (return versus supply). Where both are adopted or the insurer cites NFPA 90A, expect detectors on both; do not accept "the other code doesn't ask for it" without the designer's code analysis. ⚑
- Supervisory, not alarm, is deliberate: duct detectors get dirty and see dust, so the codes keep them from evacuating the building while still stopping the fan.
- Recirculating cooling units that only serve their own room can fall under the stays-in-the-room exception, and a hall with full area detection can use the area-detection exception; either way the shutdown on area detection still has to be tested (IMC-2024 §606.2, §606.2.1, §606.4).
- If the operator objects to shutting down cooling on a single duct detector, the answer is in the design (exceptions, area detection, smoke control mode), not in disabling the interlock on site.

**FM Global**

- FM Global's data center data sheet expects air handling to be interlocked with detection so smoke is not recirculated through IT equipment, and treats smoke damage to electronics as a loss driver in its own right; confirm the required interlocks with the insurer's field engineer (FM DS 5-32 ⚑).

**Ask on site**

- Which code or standard set the duct detector locations: the mechanical code, NFPA 90A, or the insurer?
- Is each shutdown hardwired or by fire alarm relay, and what happens with the drive in bypass or the unit in HAND?
- Which duct detectors, if any, are part of a release or smoke control sequence?

### Fire, smoke and combination dampers

Dampers close the holes that ducts make in rated walls and floors. A fire damper closes on heat, a smoke damper closes on a smoke signal, and a combination damper does both. At acceptance, every one has to be found, reached, operated and recorded.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Listing standards | Fire dampers UL 555; smoke dampers UL 555S; combination dampers both | IBC-2024 §717.3.1; IMC-2024 §607.3.1 |
| Fire damper rating, wall or floor rated under 3 h | 1.5 h | IBC-2024 Table 717.3.2.1; IMC-2024 Table 607.3.2.1 |
| Fire damper rating, assembly rated 3 h or more | 3 h | IBC-2024 Table 717.3.2.1 |
| Smoke damper leakage and temperature rating | Class I or II; 250°F minimum | IBC-2024 §717.3.2.2; IMC-2024 §607.3.2.2 |
| Fire damper heat device | About 50°F above normal duct temperature, not under 160°F | IBC-2024 §717.3.3.1 |
| Heat device in a smoke control system | Up to 350°F permitted | IBC-2024 §717.3.3.1 |
| Static-rated fire dampers | Only where the HVAC system shuts down automatically on fire; otherwise dynamic-rated | IBC-2024 §717.2.3; IMC-2024 §607.2.3 |
| Smoke damper actuation | Closes on a listed smoke detector: in-duct within 5 ft, or area or corridor detection where permitted | IBC-2024 §717.3.3.2 |
| Fire barriers | Fire damper required, with exceptions | IBC-2024 §717.5.2 |
| Shaft enclosures | Fire and smoke dampers required, with exceptions | IBC-2024 §717.5.3 |
| Smoke barriers | Smoke damper at each duct or transfer opening, with exceptions | IBC-2024 §717.5.5 |
| Access | Large enough to inspect and maintain the damper and its operating parts | IBC-2024 §717.4.1; IMC-2024 §607.4.1 |
| Access door for dampers with fusible links or internal operators | 12 in. square minimum, or a removable duct section | IBC-2024 §717.4.1 |
| Access label | Letters 1/2 in. high minimum naming the damper type | IBC-2024 §717.4.2; IMC-2024 §607.4.2 |
| Damper that cannot be reached | Must suit remote inspection under NFPA 80 or NFPA 105 | IBC-2024 §717.4.1.2 |
| Acceptance | Operational test of every damper after installation | NFPA 80-2025 Ch. 19 ⚑; NFPA 105-2025 Ch. 7 ⚑ |
| Periodic test | 1 year after installation, then every 4 years (every 6 years in hospitals) | NFPA 80-2025 Ch. 19 ⚑; NFPA 105-2025 Ch. 7 ⚑ |
| Dampers in a smoke control system | Tested with that system at its frequency | NFPA 105-2025 Ch. 7 ⚑ |
| Upkeep after turnover | Inspected and maintained to NFPA 80 and NFPA 105 | IFC-2024 §706.1 |

Class I or II here is the same limit the smoke control section states as Class II or better (IBC-2024 §909.5.3.2). The damper section governs every smoke damper (IBC-2024 §717.3.2.2); a smoke damper in a smoke barrier of a smoke control system must meet both, and they agree.

**How it's tested**

1. Build the damper schedule from the life-safety drawings and mechanical plans: tag, location, type, rating, actuator, power-fail position, what closes it.
2. Find each damper and check the label, rating, orientation, sleeve, retaining angles and clearances against the manufacturer's installation instructions.
3. Check the access door: present, unobstructed, big enough, labeled.
4. Fire dampers: with the fan running for dynamic dampers, release the link (or use the test feature) and confirm the damper closes fully and latches; then reset with the correct link.
5. Smoke and combination dampers: remove power or command closed and confirm full closure; restore and confirm full opening; time the stroke if the sequence depends on it.
6. Confirm end switches report the true blade position to the fire alarm or control system, both open and closed.
7. Trip the assigned detector or zone and confirm the right dampers close and the fan sequence does not slam a fan against a closed damper.
8. Fail power to the actuator and confirm it drives to the fail position shown on the schedule.
9. Record each damper: location, date, tester, result, deficiencies and corrections (NFPA 80-2025 Ch. 19 ⚑).

**What goes wrong**

- No access, or access blocked by cable tray, pipe or a later ceiling.
- Damper installed outside the wall plane, or the sleeve screwed rigidly to the wall with no expansion gap or retaining angles.
- Fusible link painted, missing or replaced with wire.
- Blades hit screws, sealant or flex duct and stop short of closed.
- Actuator wired to fail open, or powered from a circuit that is not on standby power where the sequence needs it.
- End switch reports closed from the actuator shaft while the blades are stuck.
- Static damper in a system that keeps running during a fire.

**Judgment calls**

- A missing fire damper is not always a defect: fully ducted steel systems through fire barriers rated 1 h or less in sprinklered buildings are an exception, and a fire damper may be omitted where it would defeat an approved smoke control system (IBC-2024 §717.5.2). Check the exception in the code analysis before writing the issue.
- Sampling is not acceptance. The standards expect every damper to be operated; if the contractor offers a 10% sample, decline it (NFPA 80-2025 Ch. 19 ⚑).
- If a damper cannot be reached, the fix is access or a damper with remote inspection, not a note saying "inaccessible" (IBC-2024 §717.4.1.2).
- In data halls, dampers that isolate a clean agent zone are part of the enclosure integrity result (see *Enclosure integrity (door fan) testing* in Gaseous, mist and aspirating detection).

**Ask on site**

- Is there one damper schedule that ties tag, location, rating and controlling device together, and who keeps it current?
- Which dampers have end switches, and where does that status go?

### Fire doors and opening protectives

A rated wall is only as good as its doors. Fire doors must close and latch by themselves every time; at acceptance and every year after, each one is checked as an assembly of door, frame, hardware and seals. ⚑

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Installation standard | Opening protectives installed to NFPA 80 | IBC-2024 §716.1 |
| Door in a 2 h fire barrier or 2 h shaft or stair enclosure | 1.5 h door | IBC-2024 Table 716.1(2) |
| Door in a 1 h shaft, stair or exit passageway enclosure | 1 h door | IBC-2024 Table 716.1(2) |
| Door in other 1 h fire barriers | 3/4 h door | IBC-2024 Table 716.1(2) |
| Door in a 1 h corridor wall | 1/3 h (20 min) door | IBC-2024 Table 716.1(2) |
| Door in a 3 h or 4 h fire wall | 3 h door | IBC-2024 Table 716.1(2) |
| Closing | Self-closing or automatic-closing, and latching | IBC-2024 §716.2.6.1 |
| Latch | Active latch bolt on single doors and on both leaves of pairs | IBC-2024 §716.2.6.2 |
| Hold-open release | Closes on smoke detection or on loss of power to the detector or hold-open | IBC-2024 §716.2.6.6 |
| Delay before a released door starts to close | 10 s maximum | IBC-2024 §716.2.6.6 |
| Label | Permanent label on door or frame from an approved agency | IBC-2024 §716.2.9 |
| Periodic inspection | Opening protectives inspected and maintained to NFPA 80 (smoke barriers: NFPA 105 as well) | IFC-2024 §705.2 |
| Inspection frequency for swinging fire doors | After installation, after maintenance work, and annually, with written records | NFPA 80-2025 Ch. 5 ⚑ |
| Clearances, swinging doors | About 1/8 in. at head, jambs and meeting edges; 3/4 in. maximum under the door | NFPA 80-2025 Ch. 6 ⚑ |
| Operation | Swinging fire doors close from full open and latch automatically | IFC-2024 §705.2.4 |
| Hold-open or closer out of service | Door stays closed until repaired | IFC-2024 §705.2.3 |
| Sliding and rolling fire doors | Inspected and drop-tested annually, with records | IFC-2024 §705.2.6, §705.2.7 |

**How it's tested**

1. Match each opening to the door schedule and life-safety plan: required rating, label on door and on frame.
2. Look for damage and field changes: holes, unfilled hardware preps, added kick plates above the listed height, signs fixed with screws, anything that voids the label.
3. Check glazing, glazing beads and gaskets are intact and labeled.
4. Measure clearances at head, jambs, meeting edges and bottom.
5. Open the door fully and let go: it closes completely and latches without help; on pairs, the coordinator lets the inactive leaf close first.
6. For held-open doors, actuate the releasing detector or the fire alarm output and confirm release within 10 s; then cut power to the holder and confirm release.
7. For access-controlled doors, confirm the electrified lock releases as designed but the latch still holds the door closed (see *Fire safety functions: elevator recall, shunt trip, door release* in Fire alarm and communications).
8. Record each door; the annual inspection uses the same list (NFPA 80-2025 Ch. 5 ⚑).

**What goes wrong**

- Door closes but does not latch: closer too weak, latch misaligned, or room pressure holding the door open. Data hall pressurization and containment airflow are common causes.
- Painted or missing labels.
- Pairs without a coordinator, or with flush bolts that were never engaged.
- Wedges, hooks and unlisted hold-opens.
- Cables or temporary hoses run through a door opening during fit-out.
- Excessive undercut after flooring changes or where a raised floor ramp meets the door.

**Judgment calls**

- A door that fails to latch against room pressure needs an air-balance fix or a stronger listed closer within the door-force limits; removing the latch or the seals is not an option.
- Field modifications beyond what the standard allows need the label service or a field-labeling program approved by the fire official (IFC-2024 §705.2.1).
- Doors that also hold in a clean agent are part of the enclosure; seals and drop bottoms there are tested with the room (see *Enclosure integrity (door fan) testing* in Gaseous, mist and aspirating detection).

**Ask on site**

- Which doors are held open, and what releases each one: a local detector, the fire alarm, or both?
- Who records the door inspection, and does the turnover package include it?

### Firestopping and penetrations

Every cable, conduit, pipe and duct through a rated wall or floor needs a tested firestop system. Data centers have thousands of them, and cable penetrations keep changing after turnover.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Installation | Listed firestop systems installed to the manufacturer's instructions and the listing | IBC-2024 §714.2 |
| Wall through-penetrations | Tested as part of the wall, or a firestop system tested to ASTM E814 or UL 1479 | IBC-2024 §714.4.1.1, §714.4.1.2 |
| Wall firestop F rating | Not less than the wall's fire-resistance rating | IBC-2024 §714.4.1.2 |
| Floor firestop F and T ratings | At least 1 h and not less than the floor's rating | IBC-2024 §714.5.1.2 |
| Smoke barrier penetrations, L rating | 5.0 cfm per sq ft of opening, or 50 cfm total per 100 sq ft of barrier, at 0.30 in. w.g. | IBC-2024 §714.5.4 |
| Special inspection trigger | High-rise buildings and Risk Category III or IV buildings (among others) | IBC-2024 §1705.18 |
| Special inspection standard, penetrations | ASTM E2174, by an approved agency | IBC-2024 §1705.18.1 |
| Special inspection standard, joints | ASTM E2393, by an approved agency | IBC-2024 §1705.18.2 |
| After turnover | Rated assemblies and their penetration protection maintained; damaged or new openings repaired with a matching system | IFC-2024 §701.5, §703.2 |

**How it's tested**

1. Get the firestop submittal: one listed system per penetration type (wall or floor type, penetrant, annular space, sealant depth, backing).
2. Walk each rated barrier on both sides, above ceilings and below raised floors, with the life-safety plan in hand.
3. At each penetration compare the field condition with the listed system: opening size, annular space, penetrant type and fill, sealant type and depth, backing material.
4. Check the top-of-wall and wall-to-wall joints against their listed joint systems.
5. Where special inspection applies, the agency inspects during installation or does destructive sampling (IBC-2024 §1705.18.1).
6. Confirm labels or a log identify the system used at each location.
7. Record defects on the plan with photos; re-inspect after repair.

**What goes wrong**

- The wrong system for the condition: a sealant listed for metal pipe used on a cable bundle, or on plastic pipe that needs an intumescent collar.
- Cable trays run straight through the wall with loose mineral wool and no listed system.
- Overfilled cable sleeves; listed systems have a maximum cable fill.
- Penetrations sealed on one side only, or hidden above ceilings and never sealed.
- New cables pulled through a finished firestop and left open.
- Rated wall stops at the ceiling or the raised floor instead of running slab to slab.

**Judgment calls**

- For openings that will be re-entered (network and power cable routes), re-enterable listed devices or pillows cost more than sealant but survive moves and changes; sealant gets broken out and not replaced.
- A condition with no listed system needs an engineering judgment from the firestop manufacturer, accepted by the AHJ, not a field improvisation.
- A data center may be assigned a higher risk category by the owner or the jurisdiction, which brings in firestop special inspection; check the code analysis rather than assuming (IBC-2024 §1705.18).
- Sealing matters three ways in a data hall: fire rating, clean agent hold time and smoke spread to other halls.

**FM Global**

- FM Global expects penetrations in fire-rated data center walls and floors to be sealed with FM Approved firestop systems of matching rating, including cable openings in raised floors and between data halls (FM DS 5-32 ⚑; FM DS 1-23 ⚑).

**Ask on site**

- Is there a firestop log or labeling scheme, and who updates it when cables are added?
- Does the project require firestop special inspection, and who is the agency?

### Emergency lighting and exit signs

When normal power fails, people need to see the way out and the signs that mark it. In a data center the same lighting lets operators reach electrical rooms, generators and the fire pump during the event they exist for.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Normal egress illumination | 1 footcandle minimum at the walking surface | IBC-2024 §1008.2.1 |
| Stairs in use, normal illumination | 10 footcandles minimum | IBC-2024 §1008.2.1 |
| Where emergency illumination is required | Aisles, corridors and stairs in spaces and buildings needing 2 or more exits; exit discharge areas | IBC-2024 §1008.3 |
| Equipment rooms that need it | Electrical equipment rooms, fire command centers, fire pump rooms, generator rooms | IBC-2024 §1008.3 |
| Duration on emergency power | 90 min minimum | IBC-2024 §1008.3.1 |
| Power source | Storage batteries, unit equipment or an on-site generator | IBC-2024 §1008.3.1 |
| Initial emergency level | 1 footcandle average, 0.1 footcandle minimum at any point, at floor level | IBC-2024 §1008.3.2 |
| Level at end of duration | 0.6 footcandle average, 0.06 footcandle minimum | IBC-2024 §1008.3.2 |
| Uniformity | Maximum-to-minimum ratio no more than 40 to 1 | IBC-2024 §1008.3.2 |
| Exit sign placement | No point in a corridor more than 100 ft, or the sign's listed viewing distance if less, from a visible sign | IBC-2024 §1013.1 |
| Exit sign listing | UL 924; lit at all times | IBC-2024 §1013.5 |
| Externally lit sign | 5 footcandles minimum on the sign face | IBC-2024 §1013.6.2 |
| Exit sign emergency power | 90 min minimum | IBC-2024 §1013.6.3 |
| Monthly test | 30 s minimum, manual or by self-testing equipment with a monthly visual check | IFC-2024 §1032.10.1 |
| Annual test | Battery-powered equipment run on battery for 90 min | IFC-2024 §1032.10.2 |
| NFPA 101 tests | Monthly 30 s functional test and annual 1.5 h test, with written records | NFPA 101-2024 Ch. 7 ⚑ |
| Transfer time | Emergency lighting on within 10 s of losing normal power | NEC-2026 Art. 700 ⚑ |

**How it's tested**

1. Mark up the egress plan with every emergency luminaire, exit sign and the source that feeds each: unit battery, central inverter or generator-backed panel.
2. Confirm the room is in its final state: racks, containment and cable trays installed, because they shadow fixtures placed on an empty-room layout.
3. Let batteries charge for the time the manufacturer requires before any discharge test.
4. Kill normal lighting power at the branch-circuit breaker that feeds the area's normal lighting, not only with the unit's test button.
5. Confirm every emergency luminaire and sign comes on, and time the transfer.
6. In the dark, measure illumination along the centerline of each egress path at floor level; calculate average, minimum and the uniformity ratio.
7. Run the 90 min duration test and re-measure at the end against the end-of-duration values (IBC-2024 §1008.3.2).
8. Check every exit sign is visible from the direction of travel, has the correct arrow, and is not hidden by tray, duct or containment.
9. Restore power, confirm recharge indication, and record fixture by fixture.

**What goes wrong**

- Emergency fixtures fed from a different circuit than the area's normal lighting, so they do not sense the loss that matters.
- Exit signs blocked by cable tray or containment panels added after the electrical rough-in.
- Dark spots inside hot aisles and behind doors once containment is closed.
- Batteries that pass the 30 s test and die at 20 min; only the 90 min test shows it.
- Generator-backed lighting with no bridge across the start-and-transfer gap, leaving rooms dark for several seconds; acceptable only if it stays inside the transfer time limit. ⚑
- Equipment yards, generator enclosures and the exit discharge path left out of the design.

**Judgment calls**

- A photometric calculation is a design submittal, not a test. Where the AHJ accepts calculations, still do the functional blackout test and spot measurements in the worst locations.
- Self-testing units reduce labor but someone still has to look at the indicators monthly and record it (IFC-2024 §1032.10.1).
- Lighting fed from the generator or a central inverter is proven during the utility-failure test (see *The utility-failure integrated test* in Emergency power and electrical interfaces); unit batteries are proven on their own.
- If the contractor says the fixtures were factory tested, the requirement is still installed performance over the egress path for the full duration.

**Ask on site**

- Which emergency lighting is on unit batteries, which on an inverter and which on the generator?
- Was the layout checked after containment and cable tray were added?
- Who does the monthly and annual tests after turnover, and where is the log?

### Fire-resistance ratings in data center construction

Ratings decide where dampers, rated doors and firestopping are needed. The code analysis sheet in the drawings is the authority; this is what you will usually find on it.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Typical occupancy | Business Group B (the list includes electronic data entry and telephone exchanges), often with Group S storage and loading areas | IBC-2024 §304.1 |
| Fire pump room | 2 h; 1 h permitted in a fully sprinklered building that is not a high-rise | IBC-2024 §913.2.1 |
| Energy storage system room | 2 h fire barriers and horizontal assemblies | IFC-2024 §1207.7.4 |
| Refrigerant machinery room | 1 h, or sprinklers, as an incidental use | IBC-2024 Table 509.1 |
| Smoke control standby power room | 1 h, separate from normal power transformers and switchgear | IBC-2024 §909.11.1 |
| Stair pressurization equipment and duct | 2 h where inside the building | IBC-2024 §909.20.6.1 |
| Generator room for a Level 1 emergency power supply | 2 h | NFPA 110-2025 §7.2.1, §7.2.1.1, §7.2.1.3 |
| IT equipment room separation | Fire-resistance-rated separation from other occupancies in the building | NFPA 75-2024 ⚑ |
| Door in a 2 h barrier | 1.5 h | IBC-2024 Table 716.1(2) |
| Fire damper in a 2 h barrier | 1.5 h | IBC-2024 Table 717.3.2.1 |

**What goes wrong**

- Field walls do not match the life-safety plan: a rated wall drawn slab to slab stops at the ceiling.
- A room changes use late (storage becomes a battery room) and its walls, doors and dampers are never upgraded.
- Owner or insurer ratings that are stricter than code are shown in the basis of design but not on the permit drawings, so trades build to the lower one.

**Judgment calls**

- Owners and insurers often want 1 h or more between data halls and around electrical rooms for business continuity even where the building code asks for nothing; treat the stricter project requirement as the test criterion (FM DS 5-32 ⚑).
- For the systems inside these rooms, see *IT equipment rooms and raised floors* in Pre-action and the data hall, *Battery rooms: ventilation, spill control and signage* in Energy storage and hazards, and *Pump room, protection and power supply* in Fire pumps and water tanks.

### To verify: Smoke control, HVAC and passive protection

- [ ] Definitions of dedicated and non-dedicated smoke control systems — NFPA 92-2024 Ch. 3 (section not confirmed)
- [ ] Statement that artificial smoke does not demonstrate system performance — NFPA 92-2024 Annex A (location and wording not confirmed)
- [ ] Manual pull stations not used to start smoke control that depends on fire location — NFPA 92-2024 Ch. 6 (section and chapter not confirmed)
- [ ] Periodic testing: dedicated systems semiannually, non-dedicated annually — NFPA 92-2024 Ch. 8 (section not confirmed)
- [ ] Door-opening forces 30 lbf to set in motion, 15 lbf to open fully — NFPA 101-2024 Ch. 7 (section not confirmed)
- [ ] Periodic smoke control testing section numbers in the 2018 and earlier fire codes — IFC 2018 and earlier, Ch. 9 (edition difference; the 2021 and 2024 numbers are confirmed)
- [ ] Duct detectors in supply systems over 2,000 cfm, downstream of filters — NFPA 90A-2027 Ch. 6 (section and value not confirmed against the 2027 edition)
- [ ] Return-side detectors at each story for multi-story systems over 15,000 cfm — NFPA 90A-2027 Ch. 6 (section and value not confirmed against the 2027 edition)
- [ ] Remote alarm indicator for concealed or elevated duct detectors, and the height that triggers it — NFPA 72-2025 Ch. 17 (section and value not confirmed)
- [ ] Duct detector periodic test: annual functional test and verification of sampling airflow or differential pressure — NFPA 72-2025 Ch. 14 (table item not confirmed)
- [ ] HVAC interlock with detection and smoke damage guidance for data centers — FM DS 5-32 (section and revision date not confirmed)
- [ ] Damper operational test after installation, every damper — NFPA 80-2025 Ch. 19 and NFPA 105-2025 Ch. 7 (sections not confirmed)
- [ ] Damper periodic test 1 year after installation, then every 4 years, 6 years in hospitals — NFPA 80-2025 Ch. 19 and NFPA 105-2025 Ch. 7 (sections and values not confirmed against the 2025 editions)
- [ ] Smoke dampers that are part of a smoke control system tested at that system's frequency — NFPA 105-2025 Ch. 7 (section not confirmed)
- [ ] Damper test record contents — NFPA 80-2025 Ch. 19 (section not confirmed)
- [ ] Fire door inspection after installation, after maintenance and annually, with written records — NFPA 80-2025 Ch. 5 (section not confirmed)
- [ ] Swinging fire door clearances: 1/8 in. at head, jambs and meeting edges (and the tolerance by door material), 3/4 in. maximum undercut — NFPA 80-2025 Ch. 6 (section and values not confirmed; may sit in Ch. 4)
- [ ] FM Approved firestop systems for data center penetrations — FM DS 5-32 and FM DS 1-23 (sections, revision dates and the data sheet number for openings in fire barriers not confirmed)
- [ ] Emergency lighting tests: monthly 30 s and annual 1.5 h, with records — NFPA 101-2024 Ch. 7 (section not confirmed)
- [ ] Emergency lighting available within 10 s of loss of normal power — NEC-2026 Art. 700 (section not confirmed; article numbering may differ from NEC 2023)
- [ ] Fire-resistance-rated separation of IT equipment rooms and its rating — NFPA 75-2024 (chapter, section and value not confirmed)
- [ ] Owner or insurer separation between data halls and electrical rooms, 1 h or more — FM DS 5-32 (section, value and revision date not confirmed)
