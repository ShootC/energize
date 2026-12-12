## Fire alarm and communications

Fire alarm commissioning proves every input reaches the control unit and every output it commands actually happens, on normal and on standby power.

In a data center the fire alarm system is the nervous system for everything else in this guide: it receives waterflow, valve, pump, detection and suppression signals, and it commands notification, releasing, elevator recall, door release, air-handling shutdown and the signals that leave the site. This area covers the control equipment and its circuits, detection, notification, standby power, off-site transmission, the acceptance test and its paperwork, periodic testing, voice systems, the fire safety functions, releasing logic, responder radio coverage and fire department access. The agent side of clean agent systems is in *Gaseous, mist and aspirating detection*, pre-action valves are in *Pre-action and the data hall*, duct detectors are in *Smoke control, HVAC and passive protection*, and the branch circuit that feeds the panel is in *Emergency power and electrical interfaces*.

### Control units, circuits, pathway classes and survivability

The control unit (FACU) monitors inputs and drives outputs over circuits whose class says what a single fault does to them. Class and survivability are design decisions you verify by breaking the circuit on purpose and watching what still works.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Circuit types | IDC (initiating device circuit, conventional zones), SLC (signaling line circuit, addressable loop), NAC (notification appliance circuit) | NFPA 72-2025 Ch. 12 and Ch. 23 ⚑ |
| Class A | Redundant return path; keeps working past a single open; faults annunciated as trouble | NFPA 72-2025 Ch. 12 ⚑ |
| Class B | No redundant path; devices beyond a single open are lost; faults annunciated as trouble | NFPA 72-2025 Ch. 12 ⚑ |
| Class C | End-to-end communication is verified, individual paths are not monitored; loss of communication is annunciated | NFPA 72-2025 Ch. 12 ⚑ |
| Class D | Fail-safe: a fault is not annunciated, but the intended function happens on failure (door holder power) | NFPA 72-2025 Ch. 12 ⚑ |
| Class E | Not monitored for integrity | NFPA 72-2025 Ch. 12 ⚑ |
| Class N | Network (Ethernet-type) pathway: a redundant path wherever 2 or more endpoint devices depend on it, verified end to end, loss of communication is a trouble, primary and redundant paths do not share a physical segment | NFPA 72-2025 §12.3.6 ⚑ |
| Class X | Redundant path; keeps working past a single open or a single short circuit; faults annunciated | NFPA 72-2025 Ch. 12 ⚑ |
| Design targets behind circuit monitoring | Alarm actuation within 10 s and a trouble reported within 200 s | NFPA 72-2025 §12.3.6 ⚑ (annex note); NFPA 72-2025 Ch. 10 ⚑ |
| Devices lost to one SLC fault | No more than 50 addressable devices | NFPA 72-2025 Ch. 23 ⚑ |
| Survivability Level 0 | No survivability requirement | NFPA 72-2025 Ch. 12 ⚑ |
| Survivability Level 1 | Fully sprinklered building, with conductors in metal raceway or metal-armored cable | NFPA 72-2025 Ch. 12 ⚑ |
| Survivability Level 2 | 2 h rated cable, cable system or enclosure | NFPA 72-2025 Ch. 12 ⚑ |
| Survivability Level 3 | Level 2 protection in a fully sprinklered building | NFPA 72-2025 Ch. 12 ⚑ |
| Survivability Level 4 | 1 h rated cable or enclosure (added in the 2022 edition) | NFPA 72-2025 Ch. 12 ⚑ |
| Where survivability is required | Set by the emergency communications chapter, from the evacuation scheme, the construction rating and the pathway class | NFPA 72-2025 §24.3.14 |
| 2 h rated construction | Level 2 or Level 3; Class N or Class X at Level 1 is an accepted alternative | NFPA 72-2025 §24.3.14.4.3 |
| 1 h rated construction | Level 4; Class N or Class X at Level 1 is an accepted alternative | NFPA 72-2025 §24.3.14.4.4 |
| Tone-only systems that relocate or partially evacuate | Same survivability as voice systems | NFPA 72-2025 §23.10.2, §24.3.14.4.2 |
| Stray voltage on installation conductors | No more than 1 V ac/dc unless the manufacturer says otherwise | NFPA 72-2025 Table 14.4.3.2 |
| Circuit integrity at acceptance | Open a connection at 10% or more of the devices on every IDC, NAC and SLC and confirm a trouble | NFPA 72-2025 Table 14.4.3.2 |
| Smoke detection at the control unit | Required at control equipment locations that are not continuously occupied | NFPA 72-2025 Ch. 10 ⚑ |
| Cybersecurity (new enforceable chapter in 2025) | Covers network-connectable equipment: development environment, security levels, shared pathways, unused data ports, end-of-support notice | NFPA 72-2025 §11.2, §11.3, §11.5, §11.6, §11.9 |
| Network equipment maintenance plan | Document access credentials, keep access logs, owner reviews logs annually | NFPA 72-2025 §7.6.7 |

- On a single open: Class A and Class X keep every device working; on Class B every device beyond the break is lost (NFPA 72-2025 Ch. 12 ⚑).
- On a single wire-to-wire short: only Class X is required to keep working. Class A is not required to survive a short and Class B does not; without isolators a short can disable the whole circuit (NFPA 72-2025 Ch. 12 ⚑).

**How it's tested**

1. Before devices are landed, meter every conductor for stray voltage, grounds and conductor-to-conductor shorts, and record loop resistance against the manufacturer's limit.
2. Confirm the as-built riser shows the class of every circuit and where Class A or Class X returns are routed separately from the outgoing run.
3. Open one conductor at a device: a Class B circuit must show a trouble; a Class A or X circuit must show a trouble and every device must still report. ⚑
4. On a Class X circuit, short the loop between two isolators: only the faulted segment drops out. ⚑
5. Ground one conductor: the panel must show a ground-fault trouble and the circuit must still work.
6. Repeat at 10% or more of the devices on every circuit, and on every network link between panels.
7. Kill a network node and confirm the remaining nodes keep their own alarm and output functions and annunciate the loss.
8. Record each fault test against the circuit number.

**What goes wrong**

- T-taps on a Class A loop: the tapped branch has no return, so an open on it silently drops devices. Fix: re-pull as a true loop.
- Outgoing and return conductors of a Class A loop in the same conduit: one event severs both. Fix: separate routing as shown on the shop drawings.
- Isolator modules missing or all at the panel: a single short takes down the whole loop instead of one segment.
- End-of-line resistor in the panel instead of at the last device: the circuit reads normal with the field wiring disconnected.
- Network between panels built as a single spur where the design called for a ring.
- Voice riser in a 2 h building run in ordinary cable in open tray: survivability level not met.
- Ground faults that appear only when the room is humid or a cover is closed: pinched conductors in back boxes.

**Judgment calls**

- Class A costs more copper than Class B; in a data hall with hundreds of devices on one loop the question to ask is how many devices one cut cable loses, not what the minimum is.
- When the contractor says the loop "tested fine", ask for the fault-test sheet: a loop that works normally proves nothing about its class.
- Fault testing on a live releasing panel is done with the release circuits disabled first (see *Releasing service: cross-zoning, abort and supervision*).
- Fire alarm equipment that shares the building network brings the 2025 cybersecurity chapter into play; most jurisdictions are still on 2019 or 2022, so treat it as an owner requirement unless adopted.

**FM Global**

- FM Approvals examines control units against the NFPA 72 pathway classes; an FM Approved panel has been fault-tested for each class it claims (FM Class 3010 (Sep 2021) §4.3).
- FM DS 5-40 ⚑ is the fire alarm data sheet; ask the insurer's engineer which circuit class and supervision it expects for suppression-related circuits.

**Ask on site**

- Which class is each SLC, NAC and network link, and where is that shown?
- Which circuits must meet a survivability level, and what product or enclosure provides it?
- How many devices are lost if this loop is cut here?

**Edition notes**

- NFPA 72 kept Chapter 11 reserved through the 2022 edition, so the 2025 cybersecurity chapter did not renumber Chapters 12 to 29.
- Survivability Level 4 does not exist before the 2022 edition. ⚑

### Smoke and heat detector selection, spacing and placement

Detection only works if smoke or heat can reach the detector before the fire is large. Data halls move enormous volumes of air, which dilutes smoke and carries it away from ceiling detectors, so placement follows the airflow rather than the reflected ceiling plan alone.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Heat detector spacing | No more than the listed spacing between detectors, and within half the listed spacing of every wall or partition that reaches the top 15% of the ceiling height | NFPA 72-2025 §17.6.3.1.1 ⚑ |
| Heat detector alternative rule | Every point on the ceiling within 0.7 times the listed spacing of a detector | NFPA 72-2025 §17.6.3.1.1 ⚑ |
| Heat detector spacing on high ceilings | Reduced by a table for ceilings above 10 ft, up to 30 ft | NFPA 72-2025 Ch. 17 ⚑ |
| Heat detector temperature rating | At least 20°F above the highest expected ceiling temperature | NFPA 72-2025 Ch. 17 ⚑ |
| Spot smoke detector spacing, smooth ceiling | 30 ft nominal, used as a guide where no performance-based design is done | NFPA 72-2025 §17.7.4.2.3.1 ⚑ (section confirmed; the 30 ft value is from trade sources) |
| Spot smoke detector 0.7 rule | Every point on the ceiling within 21 ft (0.7 x 30 ft) of a detector | NFPA 72-2025 Ch. 17 ⚑ |
| Prescriptive smoke spacing limit | Ceilings up to 40 ft; above that a performance-based design is needed | NFPA 72-2025 §17.7.4.2.3.1 |
| Girders | A girder whose top is within 4 in. of the ceiling is treated as a beam for spacing | NFPA 72-2025 §17.7.4.2.4.2 (smoke), §17.6.3.3.3 (heat) |
| Smoke detector environment limits | Not below 32°F, above 100°F, above 93% relative humidity or in air faster than 300 ft/min unless listed for it | NFPA 72-2025 Ch. 17 ⚑ |
| High air movement: spacing at 60 air changes per hour (1 min per change) | 125 sq ft per detector | NFPA 72-2025 Ch. 17 ⚑ |
| High air movement: spacing at 30 air changes per hour (2 min per change) | 250 sq ft per detector | NFPA 72-2025 Ch. 17 ⚑ |
| High air movement: spacing at 7.5 air changes per hour or fewer (8 min or more per change) | 900 sq ft per detector (the normal 30 ft grid) | NFPA 72-2025 Ch. 17 ⚑ |
| Distance from supply diffusers | Keep spot detectors out of the supply airstream; 3 ft is the usual guidance | NFPA 72-2025 Ch. 17 ⚑ |
| Detectors in air ducts | Mounted per the manufacturer and reachable for cleaning through access doors or panels | NFPA 72-2025 §17.7.6.5.4 ⚑ |
| Open-area smoke detector listing | FM Approval requires compliance with UL 268 | FM Class 3230 (Jan 2023) §4.2 |
| Aspirating port as a spot detector | Must alarm between 0.5%/ft and 4%/ft obscuration at the port | FM Class 3230 (Jan 2023) §4.4.3 |

**How it's tested**

1. Walk the room against the approved shop drawings: count, address label and location of every detector.
2. Check each location against the as-built ceiling: beams, soffits, containment panels, cable tray and lights added after the design.
3. Check distance from supply diffusers and perforated tiles, and that detectors sit in the return air path where the design says so.
4. Confirm detector type against the environment: under-floor and above-ceiling detectors listed for the air velocity and mounted in the orientation the listing allows.
5. Test each smoke detector in place with smoke or a listed aerosol that enters the chamber; confirm the address and description at the panel.
6. Test restorable heat detectors with a listed heat source; test nonrestorable ones electrically only.
7. With the air handlers at design airflow, repeat a sample of smoke tests in the hall to prove smoke actually reaches detection.
8. Record sensitivity (or the panel's in-range report) for every smoke detector as the baseline.

**What goes wrong**

- Aisle containment installed after detection: a detector grid designed for an open hall now has cold aisles with no detector inside, or hot-aisle ceilings that trap heat. Fix: detection inside each contained volume, coordinated with *Hot and cold aisle containment, obstructions and cable trays*.
- Spot detectors on 30 ft centers in a hall with 60 or more air changes per hour: spacing was never reduced for air movement. ⚑
- Detectors within a few feet of a supply grille: clean supply air washes the chamber and delays response.
- Dust caps left on after construction, or detectors installed before dusty work finished and now reading dirty.
- Under-floor detectors mounted on the slab facing up, or hung where cable has since buried them.
- Heat detectors rated 135°F in a hot aisle or above a generator, causing nuisance alarms.
- Address and description mismatched to location ("Hall 2 row 14" reports as "Hall 1").

**Judgment calls**

- Spot detection alone is rarely the early-warning layer in a data hall; aspirating detection at the return air path sees diluted smoke that ceiling detectors miss (see *Aspirating smoke detection: classes, sensitivity and transport time*).
- Where the contractor argues the design drawings were followed, the question is whether the ceiling and airflow the designer assumed are what was built.
- For pre-action or clean agent release the detector layout is also a releasing input: closer spacing applies (see *Releasing service: cross-zoning, abort and supervision*). ⚑
- Duct smoke detectors are not area detection and do not substitute for it; they belong to *Duct smoke detectors and HVAC shutdown*.

**FM Global**

- FM DS 5-48 ⚑ covers automatic fire detection and gives its own spacing adjustments for air changes; confirm which table the insurer wants applied.
- FM DS 5-32 ⚑ asks for very early warning smoke detection in data halls; ask whether it is a condition of the insurer's acceptance.

**Ask on site**

- What air-change rate was the detector spacing based on, and at what fan speed?
- Was the detection layout re-checked after containment and overhead tray were added?
- Which detectors are releasing inputs and which are alarm only?

**Edition notes**

- The 40 ft ceiling limit on prescriptive smoke detector spacing and the girder rule are 2025 changes.
- The 2019 edition numbers the smoke detector spacing rules under 17.7.3 rather than 17.7.4 ⚑.

### Notification: audibility, intelligibility and visible signaling

Notification is proven with a sound level meter and by eye, room by room, with doors closed and the mechanical systems running. Data halls are loud, so audibility that passes in an empty shell fails once the fans are on.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Public mode audibility | 15 dB above average ambient, or 5 dB above the maximum sound lasting 60 s or more, whichever is greater, measured 5 ft above the floor | NFPA 72-2025 Ch. 18 ⚑ |
| Private mode audibility | 10 dB above average ambient, or 5 dB above the 60 s maximum | NFPA 72-2025 Ch. 18 ⚑ |
| Maximum total sound level | 110 dBA at the minimum hearing distance | NFPA 72-2025 Ch. 18 ⚑ |
| High-noise areas | Above 105 dBA average ambient, visible signals are required | NFPA 72-2025 Ch. 18 ⚑ |
| Sleeping areas | 15 dB above average, 5 dB above maximum or 75 dBA at the pillow, whichever is greatest, with a 520 Hz low-frequency signal | NFPA 72-2025 Ch. 18 ⚑ |
| Evacuation signal pattern | Distinctive, and must follow the standard evacuation signal rules | NFPA 72-2025 §10.10.7 ⚑ |
| Fire code audibility rule | 15 dBA above average ambient or 5 dBA above the 60 s maximum in every occupiable space | IFC-2024 Ch. 9 ⚑ |
| Sound level meter at acceptance | Type 2 meter, A-weighted, FAST time weighting; levels compared with the documented design | NFPA 72-2025 Table 14.4.3.2 |
| Periodic test of appliances | Verify every appliance operates, annually | NFPA 72-2025 Table 14.4.3.2 |
| Intelligibility | Voice must be intelligible in each acoustically distinguishable space where it is required | NFPA 72-2025 §14.4.12 |
| Intelligibility meters | Quantitative measurement is permitted but not required | NFPA 72-2025 §14.4.12.3 ⚑ |
| Intelligibility score when measured | 0.50 STI (0.70 CIS) is the usual pass mark in annex guidance | NFPA 72-2025 Annex D ⚑ |
| Wall-mounted visible appliance height | Lens between 80 in. and 96 in. above the floor | NFPA 72-2025 Ch. 18 ⚑ |
| Synchronization | Required where more than 2 visible appliances are in one field of view | NFPA 72-2025 Ch. 18 ⚑ |
| Visible appliance check at acceptance | Location matches the approved layout, candela setting matches the drawings, each one flashes | NFPA 72-2025 Table 14.4.3.2 |
| NAC voltage drop | Calculations required for dc and ac circuits (expanded in 2025) | NFPA 72-2025 §18.3.7 |
| Restricted audible mode (RAMO) | A new 2025 mode that caps loudness where loud signals harm occupants; areas shown on the drawings | NFPA 72-2025 §18.4.8 |
| RAMO annual test | Record ambient and maximum levels and compare with the design; review occupancy | NFPA 72-2025 §14.4.13 |
| Reduced public-mode levels | Where a maximum public-mode level is designed in, it is re-measured annually | NFPA 72-2025 §18.4.1.9, §14.4.14 |

**How it's tested**

1. Get the design ambient levels and the required level for each space from the design documents.
2. Run the mechanical systems at normal operating load; close doors.
3. Measure and record the ambient level in each space, 5 ft above the floor. ⚑
4. Activate notification and measure in each space, including the far corners, inside contained aisles and inside small rooms with closed doors.
5. Compare each reading with the larger of the two criteria; record pass or fail per room.
6. For voice systems, play the recorded message and a live page and judge intelligibility in each acoustically distinguishable space.
7. Walk every visible appliance: flashing, synchronized, unobstructed, candela setting as drawn.
8. Measure NAC voltage at the last appliance on the longest circuits, on battery, and compare with the calculation.
9. Silence, reset and record.

**What goes wrong**

- Audibility measured before the hall is energized: ambient jumps from 55 dBA to more than 85 dBA once fans run and the horns no longer clear it by 15 dB. ⚑
- Appliances outside the containment doors only; nothing audible or visible inside a hot aisle.
- Strobes blocked by cable tray, containment headers or busway installed later.
- Candela switches left at the factory setting instead of the drawing value.
- Two NAC power supplies not synchronized, so strobes in one field of view flash out of step.
- Clean agent pre-discharge and discharge signals that sound the same as the building evacuation signal.
- Voice message unintelligible in the hall because of reverberation and fan noise; louder makes it worse.

**Judgment calls**

- Ask for the ambient the design assumed; if the real ambient is higher, the fix is more appliances or visible signals, not a louder tap that breaches 110 dBA. ⚑
- In very loud equipment spaces, visible notification carries the message and hearing protection zones should be assumed.
- A contractor reading taken with the meter held at the horn is not an audibility test; readings are taken where people are.
- If the AHJ accepts a shell-condition test, schedule a re-measurement at operating load and put it in the issues log.

**Ask on site**

- What ambient sound level was each space designed for, and was it measured or assumed?
- Are the suppression pre-discharge signals distinct from the evacuation signal?
- Which spaces need intelligible voice, and which are excluded?

**Edition notes**

- Restricted audible mode operation and the annual re-measurement of reduced public-mode levels do not exist before the 2025 edition.
- The 2025 edition deleted the paragraph that forced corridor spacing for visible appliances in corridors under 20 ft wide; room or corridor spacing may now be used (NFPA 72-2025 Ch. 18 ⚑).

### Secondary power and battery calculations

The system must run through a power failure and still sound a full alarm at the end of it. You prove it twice: on paper with the battery calculation, and in the field by pulling primary power.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Standby then alarm | 24 h of standby load, then 5 min of alarm | NFPA 72-2025 Ch. 10 ⚑ |
| Voice systems | 24 h of standby, then 15 min of alarm at maximum connected load | NFPA 72-2025 Ch. 10 ⚑ |
| Carbon monoxide detection monitored off site | 24 h standby, then 5 min with all notification appliances | NFPA 72-2025 §10.6.7.2.17 ⚑ |
| Safety margin on the calculation | 20%; how it is applied (on the load or on the battery rating) differs between editions | NFPA 72-2025 Ch. 10 ⚑ |
| Recharge | Charger restores the batteries within 48 h | NFPA 72-2025 Ch. 10 ⚑ |
| Secondary supply test, acceptance and annual | Disconnect primary power, confirm the trouble, measure standby and alarm current, run general alarm 5 min (voice 15 min) | NFPA 72-2025 Table 14.4.3.2 |
| Primary supply test | Disconnect the batteries and run the system at maximum load on primary power alone | NFPA 72-2025 Table 14.4.3.2 |
| Battery temperature test, semiannual | Replace a unit more than 18°F (10°C) hotter than the cabinet interior | NFPA 72-2025 Table 14.4.3.2 |
| Charger test, semiannual | Float voltage within the manufacturer's range; where adjustable, 2.265 V per cell plus or minus 0.015 V at 77°F | NFPA 72-2025 Table 14.4.3.2 |
| Unit voltage test, semiannual | Replace a 12 V unit that reads below 13.26 V on float | NFPA 72-2025 Table 14.4.3.2 |
| Ohmic test, semiannual | Replace when conductance falls 30% or resistance or impedance rises 40% from the baseline | NFPA 72-2025 Table 14.4.3.2 |
| Replacement or load test | Every 3 years | NFPA 72-2025 Table 14.4.3.2 |
| Responder radio system standby | 12 h at 100% capacity | IFC-2024 §510.4.2.3 |
| FM Approved panel discharge test | 24 h standby then 5 min alarm (15 min for voice), then full recharge within 48 h | FM Class 3010 (Sep 2021) §4.13 |
| FM Approved pre-action and deluge releasing | 90 h of standby | FM Class 3010 (Sep 2021) §4.32 |

- What is confirmed and what is not: the 5 min and 15 min alarm durations are confirmed in the test table (NFPA 72-2025 Table 14.4.3.2), and 24 h, 5 min, 15 min and the 48 h recharge are confirmed for FM Approved panels (FM Class 3010 (Sep 2021) §4.13). The rows marked ⚑ above are open only for the NFPA 72 Chapter 10 section that sets these as the design requirement, and for the 20% margin.

**How it's tested**

1. Check the battery calculation against the as-built device count: every module, annunciator, amplifier and auxiliary load on the panel's supply.
2. Confirm the installed battery amp-hour rating is at least the calculated value with its margin, and that the charger is rated for that battery size.
3. Record battery date codes, and take baseline ohmic and float-voltage readings.
4. With the system normal, open the primary power disconnect; confirm a trouble at the panel and at the supervising station.
5. Measure standby current and compare with the calculation.
6. Put the system into full alarm on battery; measure alarm current and run for 5 min (15 min for voice) (NFPA 72-2025 Table 14.4.3.2).
7. During the alarm, measure voltage at the last appliance of the longest NAC.
8. Restore primary power; confirm the charger takes up the load and the trouble clears.
9. Disconnect the batteries and repeat a full alarm on primary power alone.
10. Repeat for every remote power supply, amplifier and releasing panel; each has its own batteries.

**Worked example**

- Standby load 1.8 A for 24 h is 43.2 Ah. ⚑
- Alarm load 6.0 A for 5 min (0.083 h) is 0.5 Ah.
- Subtotal 43.7 Ah; with a 20% margin on the load, 52.4 Ah; the next standard size up is installed. ⚑

**What goes wrong**

- Calculation based on the bid device count; modules and strobes added later were never added to it.
- Remote NAC power supplies with undersized batteries and no supervision back to the panel.
- Batteries with date codes more than a year old at turnover because the panel sat powered through construction.
- A generator-backed circuit used as the excuse for small batteries without the calculation showing it.
- Alarm test on battery run for a few seconds, not the full duration.
- Low voltage at the end of long NACs on battery: horns chirp and strobes drop out of synchronization.

**Judgment calls**

- A panel on generator power still needs its own batteries; the generator does not cover the transfer gap or a failed transfer.
- If measured current exceeds the calculation, the calculation is wrong, not the meter; get it re-issued before sign-off.
- Asking for a longer battery discharge test at acceptance means a recharge period before the system is fully protected again; plan it around the turnover date.
- Where the insurer's standard asks for more standby than the code (releasing panels), the longer figure governs if it is in the owner's requirements.

**FM Global**

- FM DS 5-40 ⚑ and the FM Approval listing of a releasing panel can require 90 h of standby for pre-action and deluge releasing; check the panel's release application instructions, not just the code.

**Ask on site**

- Where is the battery calculation for each power supply, and does it match the as-built device count?
- Which panels are releasing panels, and what standby duration were they sized for?
- Is the fire alarm branch circuit on generator power (see *Fire alarm power and fire alarm circuits*)?

**Edition notes**

- Published guidance conflicts on whether the 2022 edition changed the margin from 20% to 25% or only clarified how 20% is applied; confirm in the adopted edition before rejecting a calculation. ⚑

### Signals, supervising stations and transmission

Every condition the system detects is sorted into a signal type, and each type must look and sound different, go to the right place and get there in time. In a data center most of the signal list is supervisory, because the fire alarm system watches every valve, pump, tank and suppression panel on site.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Alarm | A fire condition needing immediate action: smoke, heat, manual station, waterflow, suppression discharge | NFPA 72-2025 Ch. 10 ⚑ |
| Supervisory | An off-normal condition of a fire protection system: valve closed, low air, pump running, low tank level, low room temperature | NFPA 72-2025 Ch. 10 ⚑ |
| Trouble | A fault in the fire alarm system itself: open circuit, ground fault, power loss, communication loss | NFPA 72-2025 Ch. 10 ⚑ |
| Pre-alarm | An early warning below the alarm threshold; must sound different from other signals | NFPA 72-2025 §10.10.8 ⚑ |
| Supervisory signals | Distinctive from other signals | NFPA 72-2025 §10.10.5 ⚑ |
| Trouble signals | Distinctive audible signal at the premises, different from alarm | NFPA 72-2025 §10.10.6 ⚑ |
| Evacuation signals | Distinctive and used for nothing else | NFPA 72-2025 §10.10.7 ⚑ |
| Valve supervisory switch | Signal within the first 2 turns of the handwheel or one-fifth of the valve's travel | NFPA 72-2025 Table 14.4.3.2 |
| Air pressure supervisory switch | Signal within 10 psi above or below the required pressure | NFPA 72-2025 Table 14.4.3.2 |
| Room and water temperature switches | Signal at 40°F, and on restoration above 40°F | NFPA 72-2025 Table 14.4.3.2 |
| Water level switch | Signal within 3 in. of the required level in a pressure tank, 12 in. in other tanks | NFPA 72-2025 Table 14.4.3.2 |
| Waterflow switch test | Flow equal to the smallest sprinkler orifice through the inspector's test, or the alarm bypass on dry, pre-action and deluge systems | NFPA 72-2025 Table 14.4.3.2 |
| Receipt at the supervising station | The correct signal is received within 90 s of actuating the device | NFPA 72-2025 Table 14.4.3.2 |
| Single communication path | Supervised at intervals of no more than 60 min; failure annunciated within 60 min | NFPA 72-2025 §26.6.3.3 |
| Multiple communication paths | Each supervised at intervals of no more than 6 h; one failure must not take down the others | NFPA 72-2025 §26.6.3.4 |
| Failed transmission | Annunciated at the protected premises | NFPA 72-2025 §26.6.3.3, §10.15 |
| Supervising station receiving equipment | Tested monthly | NFPA 72-2025 Table 14.4.3.2 |
| Monitoring by a supervising station | Required by the fire code for required fire alarm and sprinkler systems, with limited exceptions | IFC-2024 Ch. 9 ⚑ |

**Sequence**

1. Agree the signal list with the designer: every point, its type, its description text and whether it transmits off site.
2. Call the supervising station, identify the account, and place the system on test.
3. Actuate one alarm device; time receipt at the station and confirm the type and zone text they read back.
4. Actuate one supervisory device (close a valve 2 turns) and confirm it arrives as supervisory, not alarm.
5. Create one trouble (open a circuit) and confirm it arrives as trouble.
6. Disconnect one communication path; confirm the panel shows a trouble and the station sees the path failure within its supervision interval.
7. With one path failed, send an alarm and confirm it still arrives.
8. Restore, confirm restoral signals, and take the system off test with the operator's name and time recorded.

**Cause and effect**

The signal type in each row follows the definitions in Key facts, whose sections are not yet confirmed (NFPA 72-2025 Ch. 10 ⚑); the project matrix governs.

| Input | Panel indication | Local notification | Off-site signal |
| --- | --- | --- | --- |
| Smoke or heat detector, manual station | Alarm | Evacuation signal | Alarm |
| Sprinkler waterflow | Alarm | Evacuation signal | Alarm |
| Suppression system discharge | Alarm | Evacuation signal plus local discharge signals | Alarm |
| Valve closed, low air, low temperature, tank level | Supervisory | Panel sounder only | Supervisory |
| Fire pump running, phase loss, controller trouble | Supervisory | Panel sounder only | Supervisory |
| Duct smoke detector | Supervisory (alarm where the code requires it) | Panel sounder only | Supervisory |
| Aspirating detector alert or action level | Pre-alarm or supervisory | Panel sounder only | As designed |
| Open circuit, ground fault, power loss, path failure | Trouble | Panel sounder only | Trouble |

**What goes wrong**

- Valve tamper switches programmed as trouble (or as alarm) instead of supervisory.
- Fire pump running programmed as alarm, evacuating the building on every weekly test.
- Station receives a generic "fire alarm" with no zone because the point list was never sent to the monitoring company.
- Only one path installed where the design shows two, or both paths riding the same carrier equipment in the same room.
- System left on test at the supervising station overnight after a test day.
- Tamper switch that trips at 5 turns, or resets when the valve reaches fully closed.

**Judgment calls**

- A large campus may run its own proprietary supervising station in the security operations center; the same receipt, staffing and retransmission rules apply, so test it as one.
- Whether an aspirating detector's first threshold is supervisory or pre-alarm is a design decision; what matters is that operators know what each level means and that it matches the matrix.
- If the monitoring company says the account "looks fine", ask them to read back the exact text and time for each test signal.

**Ask on site**

- Who is the supervising station, how many communication paths are there, and what technology is each?
- Is the point list at the station the same revision as the as-built program?
- Which supervisory signals also go to the building management system, and which system is the listed one?

**Edition notes**

- Older systems still use digital alarm communicator transmitters on phone lines; newer editions restrict them and the supervision intervals above apply to performance-based paths (NFPA 72-2025 Ch. 26 ⚑).

### Fire alarm acceptance testing and the record of completion

Acceptance is a 100% test: every device, every circuit, every programmed output, on primary and on secondary power, witnessed and written down. Nothing in the building can be occupied until required systems are tested and approved.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Acceptance tests | Systems are tested per their installation standards and approved by the fire code official, who is notified beforehand | IFC-2024 §901.5 |
| Occupancy | A building or portion is not occupied until required systems are tested and approved | IFC-2024 §901.5.1 |
| Shop drawings | Submitted and approved before installation | IFC-2024 §907.1.2 |
| Manual box | At least 1 manual fire alarm box even in sprinklered buildings where boxes are otherwise omitted | IFC-2024 §907.2 |
| Extent of initial testing | Every component with an entry in the test table is tested at initial acceptance | NFPA 72-2025 Table 14.4.3.2 |
| Visual inspection | Done before testing, against the inspection table | NFPA 72-2025 Table 14.3.1 |
| Test plan | Written, stating what is tested and what is not | NFPA 72-2025 §14.2.10 |
| Record of completion | Prepared for every new system and revised after changes | NFPA 72-2025 §7.5.6 ⚑ |
| Sequence of operation | Documented as a logic diagram or an input/output matrix | NFPA 72-2025 Ch. 7 ⚑ |
| Reacceptance after a device is removed | Functionally test another device on the same circuit | NFPA 72-2025 §14.4.2.2 ⚑ |
| Reacceptance after control unit hardware is modified or repaired | Retest the control unit against test table items 2(1) and 2(4): functions, and lamps and LEDs | NFPA 72-2025 §14.4.2.3 ⚑ |
| Reacceptance after a site-specific software change | 100% of affected functions, plus 10% of unaffected initiating devices up to 50 devices, and a revised record of completion | NFPA 72-2025 §14.4.2.4 ⚑ |
| Permanent records | Kept by the owner for the life of the system | NFPA 72-2025 §14.6.1.3 ⚑ |
| Test records | Kept until the next test and 1 year after | NFPA 72-2025 §14.6.2.1 ⚑ |
| Fire code record of installed components | Installer, component types, count and location per floor, kept for the life of the installation | IFC-2024 §901.6.3.1 |

**How it's tested**

1. Prerequisites: permanent power on, approved shop drawings on site, contractor pre-test complete with signed device sheets, as-built drawings marked up, final program loaded and backed up.
2. Collect the documents: record of completion, battery and voltage-drop calculations, sequence of operation matrix, device list with addresses, manufacturer data, owner's manual.
3. Notify the AHJ, the owner, the supervising station, building occupants and every trade whose equipment will be commanded.
4. Decide isolation: which outputs run live (notification, door release) and which are bypassed and proven separately (suppression release, elevator recall and shunt trip, data hall air handlers).
5. Disable releasing circuits physically before any detector is touched.
6. Test the control unit: lamps, alarm, supervisory and trouble indication, silence and reset, ground-fault and open-circuit detection, power supervision.
7. Test every initiating device in place and confirm its address, description and type at the panel and annunciator.
8. Test every supervisory device at its trip point.
9. Fault-test circuits: opens and grounds at 10% or more of devices on every circuit.
10. Test every notification appliance and take sound level readings.
11. Prove every programmed output against the matrix, input by input.
12. Run on battery: standby current, then full alarm for the required time; then run on primary power with batteries disconnected.
13. Prove off-site transmission of alarm, supervisory and trouble.
14. Restore every bypass, re-enable releasing circuits, reset, and confirm the panel is normal with no disabled points.
15. Sign the record of completion and the test record; log every failure with its retest.

**Walk me through it**

1. I start with paper: approved drawings, the contractor's completed pre-test, the battery calculation, and the input/output matrix, because the matrix is my test script.
2. I notify the AHJ, the owner and the supervising station, and put the account on test.
3. I make the test safe: releasing circuits disabled at the actuator, and any output that could drop the data hall or trip an elevator bypassed and tagged, each bypass written on a list.
4. I do the visual walk: every device present, labeled, the right type for its location and matching the drawing.
5. At the panel I prove the basics: alarm, supervisory and trouble each indicate distinctly, silence and reset work, a ground and an open each produce a trouble.
6. Then every initiating device, one at a time, tested in place: smoke into smoke detectors, heat on restorable heat detectors, each manual station, each waterflow switch by flowing water, each tamper within 2 turns.
7. For each one I confirm the address and description at the panel and tick the outputs the matrix says should follow.
8. I fault-test circuits at 10% or more of devices and confirm the class behaves as designed.
9. I sound the building and measure: 15 dB over ambient with the mechanical systems running, strobes flashing in sync, voice intelligible. ⚑
10. I pull primary power, read standby current, then run a full alarm on battery for 5 min, 15 min for voice, and check voltage at the end of the longest circuit.
11. I prove alarm, supervisory and trouble at the supervising station, each within 90 s, and again with one path down.
12. I prove the fire safety functions the bypasses were hiding, one at a time under control: elevator recall and shunt trip, air handler shutdown, release circuits into a test load. Door release was never bypassed; it ran live with notification and I watched the doors close then.
13. I restore every bypass from my list, confirm the panel is clear with nothing disabled, and take the account off test.
14. I close with the signed record of completion, the device-by-device test record, as-builts and the program backup, and an issues log with every failure and its retest.

**What goes wrong**

- Contractor pre-test not actually done: the witnessed test turns into the first test and fails within the hour.
- Devices tested with a magnet or a panel walk-test only; smoke never entered the chamber.
- Matrix proven by "it's in the program" rather than by observing each output.
- Program changed after the test to fix one item, with no reacceptance of the affected functions.
- Record of completion signed with blanks: no battery data, no circuit classes, no software revision.
- Bypasses left in: a disabled NAC, a releasing disconnect still off, the account still on test.
- As-built drawings that are the shop drawings with a new title block.

**Judgment calls**

- When the contractor says it passed their pre-test, sample 10% yourself before inviting the AHJ; a failed sample means the pre-test is repeated, not the sample.
- When one item fails the second time, stop fixing symptoms and ask for the cause: wiring, device, program or design.
- If the AHJ accepts a sample rather than 100%, the commissioning test is still 100%; the AHJ's sample is their decision, not the owner's standard.
- A late program change is cheaper to retest that day under the software-change rule than to discover at integrated testing (see *Integrated testing and the cause-and-effect matrix*).

**FM Global**

- FM DS 5-40 ⚑ expects FM Approved control equipment and devices; check the listing of every panel and releasing component against the Approval Guide before the test, not after.

**Ask on site**

- Where are the contractor's signed pre-test sheets, device by device?
- What software revision is loaded, and when was the last change?
- Which outputs will be bypassed during device testing, who restores them, and where is the list?

**Edition notes**

- The fire code's own fire alarm acceptance and record-of-completion sections are in its Section 907 (IFC-2024 Ch. 9 ⚑).

### Fire alarm inspection, testing and maintenance frequencies

After turnover the system is kept in service by visual inspections and functional tests at fixed intervals. Most functional tests are annual; a few are semiannual or monthly, and those few are the ones that get missed.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Governing table for tests | Method and frequency by component | NFPA 72-2025 Table 14.4.3.2 |
| Governing table for visual inspections | Frequency by component | NFPA 72-2025 Table 14.3.1 |
| Fire code hook | Fire alarm systems are inspected, tested and maintained per NFPA 72 | IFC-2024 §901.6, IFC-2024 Table 901.6.1 |
| Control unit functions, fuses, interfaces, lamps, power supply | Annually | NFPA 72-2025 Table 14.4.3.2 |
| Off-premises transmission from the control unit | Annually | NFPA 72-2025 Table 14.4.3.2 |
| Secondary power load test | Annually | NFPA 72-2025 Table 14.4.3.2 |
| Battery temperature, charger, unit voltage and ohmic tests | Semiannually | NFPA 72-2025 Table 14.4.3.2 |
| Battery replacement or capacity load test | Every 3 years | NFPA 72-2025 Table 14.4.3.2 |
| Engine generator serving the system | Monthly | NFPA 72-2025 Table 14.4.3.2 |
| Smoke detectors, functional test | Annually | NFPA 72-2025 Table 14.4.3.2 |
| Smoke detector sensitivity | Within 1 year of installation, then every alternate year; may stretch to 5 years after two in-range tests | NFPA 72-2025 §14.4.4.3 ⚑ (section confirmed; the intervals are not) |
| Restorable heat detectors, manual stations | Annually | NFPA 72-2025 Table 14.4.3.2 |
| Nonrestorable spot heat detectors | After 15 years replace all, or lab-test 2 per 100 and repeat every 5 years | NFPA 72-2025 Table 14.4.3.2 |
| Radiant energy (flame) detectors | Semiannually | NFPA 72-2025 Table 14.4.3.2 |
| Valve supervisory switches | Semiannually | NFPA 72-2025 Table 14.4.3.2 |
| Waterflow devices | Semiannually | NFPA 72-2025 Table 14.4.3.2 |
| Other supervisory switches (air pressure, temperature, level) | Annually | NFPA 72-2025 Table 14.4.3.2 |
| Releasing: abort switches, cross-zone circuits, release solenoid circuits, supervision | Annually | NFPA 72-2025 Table 14.4.3.2 |
| Notification appliances | Annually (operation; sound levels are measured at acceptance and reacceptance) | NFPA 72-2025 Table 14.4.3.2 |
| Emergency control function interfaces | Annually | NFPA 72-2025 Table 14.4.3.2 |
| Circuit integrity | Annually | NFPA 72-2025 Table 14.4.3.2 |
| Supervising station receiving equipment | Monthly | NFPA 72-2025 Table 14.4.3.2 |
| Interface to other fire protection systems | Same frequency as the standard for the system being supervised | NFPA 72-2025 Table 14.4.3.2 |
| Responder radio system | Inspected and tested per NFPA 1225; where the fire alarm system monitors its supervisory signals, those are tested as fire alarm interface points | NFPA 72-2025 §14.4.10, §14.4.10.1 |
| Visual inspection of initiating devices and notification appliances | Semiannually | NFPA 72-2025 Table 14.3.1 ⚑ (table confirmed; the frequency is not) |
| Scope of the technician's duty | Not required to judge the adequacy of an existing approved design, but building changes that affect performance are reported to the owner | NFPA 72-2025 §14.1.6 |
| Test records | Kept until the next test and 1 year after | NFPA 72-2025 §14.6.2.1 ⚑ |

**Sequence**

1. Build the ITM schedule at turnover from the as-built device list, by frequency.
2. Before each visit: notify occupants and the supervising station, and agree which outputs are bypassed.
3. Disable releasing circuits before testing any releasing input.
4. Inspect visually first; a device that is damaged, painted, blocked or missing is a finding before any test.
5. Test by the listed method for each device type.
6. Restore every bypass and verify each interface device that was disabled is back in service.
7. Record results device by device; list deficiencies and impairments separately and give them to the owner in writing.

**What goes wrong**

- Annual test done by panel walk-test with no check that outputs still operate.
- Semiannual items (valve tampers, waterflow, batteries) folded into an annual visit and so done half as often as required.
- Sensitivity never tested because "the panel does it", with no printed in-range report on file.
- Detectors added during tenant fit-out that never made it onto the ITM device list.
- Emergency control interfaces disabled for testing and not restored; discovered at the next real alarm.

**Judgment calls**

- In an operating data hall the owner may resist functional tests that could drop cooling or release agent; the answer is a written method with bypasses and restoration checks, not skipping the test.
- Panels that monitor detector sensitivity continuously satisfy the sensitivity test only if the result is documented. ⚑
- Any time part of the system is out of service for testing or repair it is an impairment (IFC-2024 §901.7); see *Impairments, fire watch and system shutdowns*.

**Ask on site**

- Who holds the ITM contract, and does their device list match the record of completion?
- Which tests need an outage window or a suppression lockout, and who approves it?
- Where are the baseline sensitivity and battery readings from acceptance?

**Edition notes**

- The duty-to-report language for building changes and the RAMO and reduced-level annual checks are new in 2025.
- Semiannual ohmic battery testing with the 30% and 40% replacement limits replaced older annual load-voltage checks in recent editions; confirm what the adopted edition requires (NFPA 72-2025 Ch. 14 ⚑).

### Emergency communications: voice evacuation and mass notification

Voice systems tell people what to do instead of just telling them to leave, and mass notification extends that to events other than fire. Most single-story data halls use horns and strobes; voice shows up in multi-story buildings, large campuses and wherever the owner's risk analysis asks for it.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Governing chapter | Emergency communications systems: in-building fire voice, mass notification, two-way systems | NFPA 72-2025 Ch. 24 |
| Mass notification design basis | A documented risk analysis decides events, messages and priorities | NFPA 72-2025 Ch. 24 ⚑ |
| Message priority | Set by the risk analysis; mass notification may override fire alarm only where the analysis says so | NFPA 72-2025 Ch. 24 ⚑ |
| Pathway survivability | Determined by evacuation scheme, construction rating and pathway class | NFPA 72-2025 §24.3.14 |
| Standby power | 24 h standby, then 15 min at maximum connected load | NFPA 72-2025 Ch. 10 ⚑ |
| Intelligibility | Required in each acoustically distinguishable space designated for it; meters permitted, not required | NFPA 72-2025 §14.4.12, §14.4.12.3 ⚑ |
| Voice appliances at acceptance | Sound level measured throughout, and audible information verified intelligible | NFPA 72-2025 Table 14.4.3.2 |
| Mass notification control unit, annual | Functions, fuses, interfaces, lamps, power, secondary power, event log review, software backup | NFPA 72-2025 Table 14.4.3.2 |
| Two-way emergency communications | Tested annually per the manufacturer and the as-built drawings | NFPA 72-2025 Table 14.4.3.2 |
| Responder radio systems | Pointed to NFPA 1225; the fire alarm system monitors their supervisory signals where required | NFPA 72-2025 §24.9 ⚑, §24.9.1 ⚑ |
| Fire command center | Holds the voice system control unit and fire department communications | IFC-2024 §508.1.6 |

**How it's tested**

1. Confirm the notification zones on the drawings match the floors or areas the evacuation plan uses.
2. Play each recorded message to each zone; check the right message reaches the right zone and no other.
3. Take a live page from the microphone; confirm it overrides the recorded message and that the message resumes or stops as designed.
4. Measure sound levels and judge intelligibility in each designated space with normal background noise.
5. Fault a speaker circuit and an amplifier; confirm a trouble and, where a backup amplifier is provided, that it takes over.
6. Run 15 min of full-load paging on battery.
7. For mass notification, trigger each non-fire event and confirm priority against a simultaneous fire alarm.
8. Record zone by zone.

**What goes wrong**

- Speakers tapped at the highest wattage to "pass" audibility, which overloads the amplifier and wrecks intelligibility.
- Message text that names the wrong floor, or one message used for every zone.
- No backup amplifier where the design shows one, or the backup never proven under load.
- Building paging system used for emergency messages without being listed or supervised.
- Mass notification overriding the fire evacuation message with no risk analysis on file. ⚑

**Judgment calls**

- Intelligibility in a running data hall is often not achievable; the design should say so and rely on tones and strobes there, with voice in corridors, offices and lobbies.
- If the owner wants campus-wide messaging over a non-listed system, keep it separate from the fire alarm outputs and say so in the documents.

**Ask on site**

- Is there a mass notification risk analysis, and who approved the message priorities?
- Which spaces are designated for intelligible voice?

**Edition notes**

- Tone-only systems used for relocation or partial evacuation must meet the voice survivability rules from the 2025 edition on (NFPA 72-2025 §23.10.2).

### Fire safety functions: elevator recall, shunt trip, door release

Fire safety functions (emergency control functions) are the actions the fire alarm system commands in other systems. The fire alarm test proves the interface relay operates; proving the elevator, door or fan actually responds is integrated testing, and it needs the other trade present.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Interface device location | Within 3 ft of the component it controls | NFPA 72-2025 Ch. 21 ⚑ |
| Interface device location, 2025 allowance | Up to 20 ft where the conductors are in metal raceway or metal-armored cable | NFPA 72-2025 §21.2.4.1 |
| What the fire alarm test covers | The interface device's operation, and its restoration if it was disabled during testing; annually | NFPA 72-2025 Table 14.4.3.2 |
| Elevator emergency operation | Phase I recall and Phase II in-car operation per the elevator code | IBC-2024 §3003.2; ASME A17.1-2025 Section 2.27 ⚑ |
| Recall initiating devices | Smoke detectors (or other listed detection) at each elevator lobby, the machine room or control space, and the hoistway where it is sprinklered | NFPA 72-2025 Ch. 21 ⚑ |
| Lobby detector location | Within 21 ft of the centerline of each elevator door in the bank it serves | NFPA 72-2025 §21.3.5 ⚑ |
| Buildings with no required fire alarm system | Recall detectors report to a dedicated elevator recall control unit | NFPA 72-2025 §21.3.2 ⚑ |
| Recall outputs to the elevator controller | 3 signals: recall to the designated level, recall to the alternate level, and the in-car warning for fire in the machine room or hoistway | NFPA 72-2025 Ch. 21 ⚑ |
| Alternate level recall | Triggered by the lobby detector at the designated level | NFPA 72-2025 Ch. 21 ⚑ |
| Shunt trip, where required | Sprinklered hoistways, machine rooms and control spaces: main line power is removed before water is applied | IBC-2024 §3005.5 |
| Shunt trip details | Not self-resetting; sprinklers outside those spaces must not trip it; arranged per the fire alarm code's elevator shutdown rules | IBC-2024 §3005.5; NFPA 72-2022 §21.4 |
| Shunt trip heat detectors | Lower temperature rating and faster response than the sprinkler, within 24 in. of each sprinkler | NFPA 72-2025 Ch. 21 ⚑ |
| Shunt trip control power | Monitored; loss of it is a supervisory signal | NFPA 72-2025 Ch. 21 ⚑ |
| Fire service access elevators | Shunt trip not permitted | IBC-2024 §3007.4 |
| Fire service access elevator status | Continuously monitored at the fire command center | IBC-2024 §3007.7 |
| Elevator standby power | A single elevator transfers within 60 s of loss of normal power | IBC-2024 §3003.1.2 |
| Fire service elevator keys | Standardized key, with a key box where keys are nonstandard | IBC-2024 §3003.3; IFC-2024 §506.1.2 |
| Stair door unlocking | Controls to unlock all interior exit stair doors at once, at the fire command center | IFC-2024 §508.1.6 |

**How it's tested**

1. Hold a pre-test meeting with the elevator contractor and inspector; recall and shunt trip are tested with them, never without.
2. Lobby detector at any floor except the designated level: cars return to the designated level, doors open, cars stay. ⚑
3. Lobby detector at the designated level: cars go to the alternate level. ⚑
4. Machine room or control space detector: recall occurs and the in-car firefighter warning flashes. ⚑
5. Confirm a general alarm from elsewhere in the building does not recall the elevators unless the design says so. ⚑
6. Shunt trip: with the elevator contractor ready, operate the machine room heat detector; the main line breaker trips and does not reset by itself.
7. Remove shunt trip control power: a supervisory signal appears at the panel. ⚑
8. Door release: on alarm every held-open fire and smoke door releases and latches; drop power to a holder and confirm it releases.
9. Access-controlled egress doors: on alarm, and on loss of power, the locks release in the direction of egress.
10. Reset and confirm doors, elevators and breakers are returned to normal by their own trades.

**Cause and effect**

The Elevator column and the last row follow the recall and shunt trip rules in Key facts, whose sections are not yet confirmed (NFPA 72-2025 Ch. 21 ⚑); the project matrix governs.

| Input | Elevator | Doors | Air handling | Other |
| --- | --- | --- | --- | --- |
| Lobby smoke detector, upper floor | Recall to designated level | Hold-opens release | As designed | Alarm, notification |
| Lobby smoke detector, designated level | Recall to alternate level | Hold-opens release | As designed | Alarm, notification |
| Machine room or hoistway detector | Recall plus in-car warning | Hold-opens release | As designed | Alarm, notification |
| Machine room heat detector at sprinkler | Shunt trip main line power | None | None | Alarm |
| Any general alarm | None unless designed | Hold-opens release, egress locks release | Shutdown hand-off per the matrix | Notification, off-site alarm |
| Loss of shunt trip control power | None | None | None | Supervisory |

**What goes wrong**

- All detectors in the building programmed to recall elevators, stranding cars on every nuisance alarm.
- Designated-level lobby detector sends cars to the designated level, the one floor they must avoid. ⚑
- Shunt trip heat detector the same temperature rating as the sprinkler, so water can reach live equipment first. ⚑
- Shunt trip breaker with no supervision of its control voltage. ⚑
- Recall relays mounted in the fire alarm panel rather than near the elevator controller, with unsupervised wiring between.
- Door holders on a circuit that stays energized on alarm; doors propped on magnets that never drop.
- Interface relay operates but the controlled equipment was never wired to it: passes the fire alarm test, fails integrated testing.

**Judgment calls**

- Shunt trip exists to keep water off energized elevator equipment; many owners avoid it by omitting sprinklers from those spaces where the code and AHJ allow, which is a design decision to settle early.
- When the elevator inspector and the fire inspector disagree on sequence, the elevator code governs the car's behavior and the fire alarm code governs the signals; get both in the same room.
- Data hall air handler shutdown on alarm trades smoke spread against thermal runaway of the IT load; the matrix must say which units stop on which input (see *Duct smoke detectors and HVAC shutdown* and *EPO and IT equipment power-down*).

**Ask on site**

- Which floor is the designated level and which is the alternate?
- Are the hoistway and machine room sprinklered, and is there a shunt trip?
- Who witnesses the elevator tests, and when is the elevator inspector on site?

**Edition notes**

- The 2025 edition allows lobby recall detectors to be located per the general detector rules, which admits wall mounting (NFPA 72-2025 §21.3.5 ⚑).
- The 20 ft interface distance in metal raceway is new in 2025; under older editions hold to 3 ft. ⚑

### Releasing service: cross-zoning, abort and supervision

A releasing panel turns detection into discharge: it opens a pre-action valve or fires a clean agent system. The control logic is commissioned here; agent quantity, concentration, discharge and enclosure integrity are in *Clean agent acceptance testing*, and the valve side is in *Trip test and water delivery time*. An unwanted release in a data hall is a major loss event, so every test starts with the release circuit made safe.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Panel listing | The control unit is listed for releasing service and compatible with the releasing device it drives | NFPA 72-2025 Ch. 23 ⚑ |
| FM Approval of release circuits | Supervised for opens and grounds, and for the presence of the releasing device | FM Class 3010 (Sep 2021) §4.32 |
| Release circuit voltage | 20.4 V to 26.4 V dc at the end of the circuit under all conditions | FM Class 3010 (Sep 2021) §4.32 |
| FM Approved pre-action and deluge release | Class A initiating circuits and 90 h of standby power | FM Class 3010 (Sep 2021) §4.32 |
| Cross-zoning conditions | First detector gives a normal alarm; alarm verification is not used; at least 2 detectors in each protected space | FM Class 3010 (Sep 2021) §4.33 |
| Detector spacing for two-detector release | Reduced to 0.7 times the normal linear spacing | NFPA 72-2025 Ch. 23 ⚑ |
| Alarm verification elsewhere | Delay no more than 60 s; a second device overrides it | FM Class 3010 (Sep 2021) §4.34 |
| Cross-zone test | Activate one detector in each zone; verify the first-zone and second-zone sequence | NFPA 72-2025 Table 14.4.3.2 |
| Counting-zone test | Operate sensors at 4 or more locations; verify the sequence with the first and second detector | NFPA 72-2025 Table 14.4.3.2 |
| Abort switch, dead-man type | Hold it and the actuator stays de-energized past the countdown; release it and the actuator energizes | NFPA 72-2025 Table 14.4.3.2 |
| Abort switch, recycle type | Operating it restarts the countdown; when the countdown completes the actuator energizes | NFPA 72-2025 Table 14.4.3.2 |
| Release solenoid circuit | Verify the solenoid operates | NFPA 72-2025 Table 14.4.3.2 |
| Supervision of all releasing circuits | Open the circuit and verify a trouble | NFPA 72-2025 Table 14.4.3.2 |
| Releasing disconnect switch | A physical switch that isolates the release circuit for testing and gives a supervisory signal while off | NFPA 72-2025 Ch. 23 ⚑ |
| Suppression system with no required building fire alarm | May report to a dedicated function fire alarm system | NFPA 72-2025 §23.3.5.2.4 |
| Signals to the building fire alarm system | Alarm, supervisory and trouble from each releasing panel | NFPA 72-2025 Ch. 23 ⚑ |

**Sequence**

1. First detector in alarm: panel alarm, local alert signal, signal to the building fire alarm system.
2. Second detector (other zone or second count): pre-discharge signal, countdown starts, shutdowns commanded (air handling, dampers, door release, power-down where designed).
3. Abort held during the countdown: discharge is held off; the abort itself is annunciated.
4. Countdown ends with abort released: release circuit energizes; solenoid or actuator operates.
5. Discharge confirmed by the pressure or flow switch: discharge signal, discharge indication at the room entrances.
6. Manual release at any time: goes straight to release, overriding the abort where the agent standard requires it.

**How it's tested**

1. Make safe: physically disconnect every actuator from its valve or cylinder and connect a test lamp or the manufacturer's test device; confirm the disconnect gives a supervisory signal. ⚑
2. Verify panel listing, solenoid part number and coil voltage against the panel's compatibility document.
3. One detector, zone 1: alarm only, no countdown.
4. Reset; one detector, zone 2: alarm only, no countdown.
5. One detector in each zone: countdown starts; time it against the design.
6. Operate the abort during the countdown and verify its type behaves as specified.
7. Let the countdown finish: the test lamp lights; record the time.
8. Operate the manual release from normal: the lamp lights; confirm whether it bypasses the countdown and the abort as designed.
9. Open the release circuit and remove the coil from the valve: verify a trouble or supervisory signal for each.
10. Verify every shutdown output and every signal to the building fire alarm system.
11. Run the release on battery at the end of the standby calculation voltage.
12. Restore: reconnect actuators last, with the panel normal and a second person verifying; remove the test devices; confirm no supervisory signals remain.

**Cause and effect**

| Input | Notification in the space | Shutdowns | Release circuit | To building fire alarm |
| --- | --- | --- | --- | --- |
| First detector | Alert signal | None | Off | Alarm |
| Second detector, other zone | Pre-discharge signal, countdown | Air handling, dampers, doors as designed | Energizes at end of countdown | Alarm |
| Abort held | Abort indication | Unchanged | Held off | Supervisory |
| Manual release | Discharge signal | As for second detector | Energizes | Alarm |
| Discharge pressure switch | Discharge signal, entrance warning | Unchanged | Already on | Alarm |
| Disconnect switch off, coil removed, circuit open | None | None | Disabled | Supervisory or trouble |

**What goes wrong**

- Solenoid not on the panel's compatibility list, or a 12 V coil on a 24 V circuit.
- Both cross-zone detectors on the same zone, so one dirty detector region can count twice.
- Abort wired as a latching switch: someone presses it once and the system never releases.
- Releasing disconnect left off after a test, with the supervisory signal acknowledged and ignored. ⚑
- Coil lifted off the valve for testing and not supervised: panel shows normal while the system cannot release.
- Actuators reconnected with the panel still in alarm: discharge on reconnection.
- Building fire alarm system receives one common "suppression trouble" for a dozen panels.

**Judgment calls**

- Cross-zoning buys freedom from single-detector false releases at the cost of delay; for pre-action the alternative (single interlock on any detector) only fills pipe, which is why the trade-off differs between agent and water (see *Double-interlock trade-offs and design penalties*).
- If a release test fails twice, stop and trace the circuit with the actuators still disconnected; do not adjust timers or swap devices live.
- When the contractor wants to test detection with actuators connected "because the disconnect is off", refuse: the disconnect is a single point of failure during the one activity most likely to cause a release.
- Where the AHJ wants abort to hold indefinitely and the agent standard does not allow it, the standard's limits win unless a variance is documented.

**FM Global**

- FM DS 5-40 ⚑ and the FM Approval listing expect FM Approved releasing panels with approved, compatible solenoids; an unlisted pairing is a recommendation on the insurer's report even if it works.
- FM's clean agent expectations are in *Gaseous systems under FM Global*.

**Ask on site**

- What is the release logic for each zone: single detector, cross-zone or counting?
- What type of abort is installed, and what does the manual release override?
- What is the written make-safe procedure, and who signs the actuators back on?

**Edition notes**

- The agent standards set the abort type, pre-discharge delay and manual release rules; see *Clean agent acceptance testing* for NFPA 2001 and *Carbon dioxide systems and personnel safety* for NFPA 12.

### Emergency responder radio coverage (ERRCS / BDA)

Firefighters' portable radios must work inside the building. Where the public safety radio signal does not reach, the building gets a signal booster (bi-directional amplifier) and antenna system, tested floor by floor on a grid. Dense concrete, steel and coated glass make large data centers poor radio environments, and this system is often the last item holding up occupancy.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Where required | All new buildings must have approved coverage, judged from existing signal at the building exterior | IFC-2024 §510.1 |
| Small-building exception | One-story buildings of 12,000 sq ft or less with no below-grade area | IFC-2024 §510.1 |
| Permit | Construction permit to install or modify | IFC-2024 §510.3 |
| Equipment and design standard | Listed to UL 2524 and designed to NFPA 1225 | IFC-2024 §510.4 |
| Coverage | 95% of all areas and 99% of critical areas on each floor | IFC-2024 §510.4.1 |
| Signal quality into the building | Delivered audio quality (DAQ) of 3.0 or better | IFC-2024 §510.4.1.1 |
| Signal quality out of the building | DAQ of 3.0 or better | IFC-2024 §510.4.1.2 |
| Critical areas | Fire command center, fire pump rooms, exit stairs and passageways, elevator lobbies, standpipe and sprinkler valve locations | NFPA 1225-2022 Ch. 18 ⚑ |
| Standby power | Dedicated batteries, or 2 h batteries plus generator, running the system at 100% capacity for 12 h | IFC-2024 §510.4.2.3 |
| Cabinets | Booster components in NEMA 4 enclosures; batteries in NEMA 3R or better | IFC-2024 §510.4.2.4 |
| Antenna isolation | Donor to indoor antenna isolation at least 20 dB above system gain | IFC-2024 §510.4.2.4 |
| Monitoring | By a listed fire alarm control unit, or by an approved constantly attended location | IFC-2024 §510.4.2.5 |
| Supervisory signals | Loss of normal ac power; charger failure; signal source malfunction; failure of an RF-emitting device; low battery at 70% depletion of the 12 h capacity; failure of critical components; loss of the link to the fire alarm system; oscillation | IFC-2024 §510.4.2.5 |
| Single input | One supervisory input may be accepted where approved | IFC-2024 §510.4.2.5.1 |
| Fire alarm side of the interface | The fire alarm system monitors the required supervisory signals, tested as interface points | NFPA 72-2025 §24.9.1 ⚑, §14.4.10.1 |
| Personnel | Designer and lead installer hold an FCC general radio operator license and in-building system training certification | IFC-2024 §510.5.3 |
| Acceptance grid | Each floor divided into 20 roughly equal test areas | IFC-2024 §510.5.4 |
| Pass rule | More than 1 failed area fails the floor | IFC-2024 §510.5.4 |
| Finer grid | With 2 failures the floor may be re-divided into 40 areas; up to 2 nonadjacent failures then pass | IFC-2024 §510.5.4 |
| Test point | One location near the center of each area; no second try elsewhere in the area | IFC-2024 §510.5.4 |
| Amplifier gain | Measured at acceptance and kept on file; lost records mean a full retest | IFC-2024 §510.5.4 |
| Near-far check | Two portables keyed at once, one within 10 ft of an indoor antenna and one at the farthest point | IFC-2024 §510.5.4 |
| Federal rule | Complies with the FCC signal booster rule (47 CFR 90.219) | IFC-2024 §510.5.5 |
| Annual test | Coverage test, gain check, 1 h battery load test, active components within specification | IFC-2024 §510.6.1 |
| Field checks | Agency personnel may enter to verify coverage | IFC-2024 §510.6.4 |

**How it's tested**

1. Prerequisites: building envelope closed (glazing, roof, exterior walls), interior walls and major equipment in place, permanent power, frequency license holder's written consent to activate.
2. Get the fire code official's technical criteria: frequencies, required signal levels, test radio model.
3. Baseline survey with the booster off to find where the outside signal already passes.
4. Mark each floor plan with the 20-area grid and the critical areas.
5. Turn the system on; check isolation and check for oscillation with a spectrum analyzer.
6. At the center of each area make a two-way voice call through the public safety system on the agency's radio and score DAQ in both directions.
7. Test every critical area individually.
8. Record amplifier gain values.
9. Trigger each supervisory condition and confirm it at the fire alarm panel or attended location.
10. Pull ac power and confirm operation on battery; review the 12 h calculation.
11. Submit the grid results, gain values and as-built drawings to the fire code official.

**What goes wrong**

- Tested before the facade and interior partitions were finished; coverage that passed then fails once low-emissivity glass and walls are in.
- Stairwells, pump rooms and electrical rooms missed because they were not on the grid as critical areas. ⚑
- Donor antenna too close to indoor antennas: oscillation, interference with the public safety network and a shutdown order from the license holder.
- One supervisory contact wired where the jurisdiction wants each condition separate.
- Riser cable not protected to the survivability the design standard asks for.
- Battery cabinet sized for 12 h of standby current, not 100% capacity.
- No license holder consent on file; the system cannot legally be switched on for testing.

**Judgment calls**

- Do the baseline survey early: a building that passes without amplification needs no system, and one that fails needs conduit and risers planned before ceilings close.
- If the grid fails on 2 areas, the 40-area option is allowed once; repeated re-gridding to dodge a dead zone is not the intent, so fix the antenna layout.
- When the AHJ's local criteria differ from the model code (signal level in dBm instead of DAQ, different coverage percentages), the local criteria document governs; get it in writing on day one.
- In a secure hall where the owner resists a system that amplifies radio traffic, the code allows the official to accept an automatically activated system; raise it during design, not at the test.

**Ask on site**

- What do the fire code official's written technical criteria require: bands, levels, coverage percentages?
- Has a baseline survey been done with the envelope closed?
- Where do the supervisory signals land, and as how many points?

**Edition notes**

- The 2021 fire code already has the 12 h standby and the fire alarm monitoring list (IFC-2021 §510.4.2.3, §510.4.2.5); it references NFPA 1221 for design where the 2024 code references NFPA 1225.
- The 2015 fire code set a signal level of -95 dBm and 24 h of standby instead of DAQ and 12 h (IFC-2015 §510.4.1, §510.4.2.3).
- The design standard's own coverage figure for general areas has been 90% in past editions against the fire code's 95% (NFPA 1225-2022 Ch. 18 ⚑); the stricter adopted figure governs.
- NFPA 72 no longer carries these requirements; it points to NFPA 1225 (NFPA 72-2025 §24.9 ⚑, §14.4.10).

### Fire department access, fire command center and key boxes

Responders have to reach the building, get in, and find the controls. On a secured data center campus the fire code's access rules meet perimeter fences, gates and mantraps, so these are settled with the fire code official early and checked at turnover.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Access road reach | Within 150 ft of all portions of the exterior walls of the first story, measured along an approved route | IFC-2024 §503.1.1 |
| Road width | 20 ft unobstructed, not counting shoulders | IFC-2024 §503.2.1 |
| Vertical clearance | 13 ft 6 in. | IFC-2024 §503.2.1 |
| Surface | All-weather, able to carry fire apparatus loads | IFC-2024 §503.2.3 |
| Dead ends | Longer than 150 ft need an approved turnaround | IFC-2024 §503.2.5 |
| Security gates | Approved by the fire code official, with an approved emergency means of operation kept working at all times | IFC-2024 §503.6 |
| Address numbers | At least 4 in. high with a 1/2 in. stroke, contrasting with the background | IFC-2024 §505.1 |
| Key box | Required where access is restricted; listed to UL 1037; contents as the official directs | IFC-2024 §506.1 |
| Gate locks | Approved locks on gates and barriers where required | IFC-2024 §506.1.1 |
| Rekeying | Tell the fire code official and put the new key in the box immediately | IFC-2024 §506.2 |
| Elevator key box | At the lobby of the lowest fire department access level, 5 ft 6 in. above the floor | IFC-2024 §506.1.2 |
| On-site hydrants | Needed where any part of the building is more than 400 ft from a hydrant (600 ft where fully sprinklered) | IFC-2024 §507.5.1 |
| Fire command center required | High-rise buildings, and F-1 and S-1 buildings with a footprint over 500,000 sq ft, where other sections call for it | IFC-2024 §508.1 |
| Command center separation | 1 h fire barrier or horizontal assembly | IFC-2024 §508.1.2 |
| Command center size | 0.015% of the building area or 200 sq ft, whichever is greater; least dimension 10 ft or 0.7 times the square root of the room area, whichever is greater | IFC-2024 §508.1.3 |
| Layout | Approved before installation | IFC-2024 §508.1.4 |
| Storage | None unrelated to the room's function | IFC-2024 §508.1.5 |
| Command center contents | Voice system control, fire department communications, detection annunciator, elevator status, air-handling status and controls, smoke control panel, stair door unlock, sprinkler valve and waterflow display, emergency power status, fire pump status, telephone, building plans and information card, work table, generator supervision with manual start and transfer, elevator recall and power selector switches | IFC-2024 §508.1.6 |
| Room sign | Marked as the fire command center on the door | IFC-2024 §508.1.7 |
| Equipment room identification | Rooms holding fire protection or air-conditioning controls are identified with durable signs | IFC-2024 §509.1 |
| Building code counterpart | The building code repeats the command center rules in its Section 911 | IBC-2024 Ch. 9 ⚑ |

**How it's tested**

1. Drive the access route with the site plan: widths, clearances under pipe bridges and canopies, turning areas, gates.
2. Operate every gate by its emergency means, on normal power and with power off.
3. Open each key box with the fire department; check keys and access cards against a list and try them in the doors.
4. Check address and building identification from the road, and room signs on the fire pump room, valve rooms and control rooms.
5. In the command center or fire control room, check each required indicator and control against a live signal during integrated testing.
6. Confirm the building plans and information card are current as-builts.
7. Record deficiencies; access items are often conditions of the certificate of occupancy.

**What goes wrong**

- Security upgrades after permit: crash-rated gates and bollards with no emergency operation, or a guard-only entry.
- Key box holds metal keys but every door is on card access; no card, or an expired one, in the box.
- Clearance lost under a later pipe rack or cable bridge across the fire lane.
- Fire lane used for generator fuel delivery staging or contractor laydown.
- Annunciator in the security office shows floor plans that predate the last fit-out.
- Generator and fire pump status missing from the command center because they were on a different contractor's scope.

**Judgment calls**

- Most single-story data halls do not trigger a fire command center, but owners often provide a fire control room; treat its annunciation as commissioned scope either way, because responders will use it.
- Security wants fewer ways in and the fire code wants assured ways in; the resolution is a documented agreement with the fire code official on gates, key boxes and escorts, not an informal understanding with the current shift.
- Where the official grants a longer access distance because the building is sprinklered, keep that approval letter in the turnover package.

**Ask on site**

- What did the fire code official approve for gates, key boxes and access cards, and where is it written?
- Is there a fire command center or fire control room, and what must it display?
- Where does the fire department connect and stage (see *Standpipes, hose connections and the fire department connection*)?

**Edition notes**

- The 2024 code extended the command center trigger to very large F-1 and S-1 buildings; confirm how the adopted edition and local amendments treat large single-story buildings (IFC-2024 Ch. 5 ⚑).

### To verify: Fire alarm and communications

- [ ] All NFPA 72-2025 section and table numbers in this area were checked against the 2025-edition first-draft and second-draft committee reports and a trade summary, not the published code — NFPA 72, 2025, Chapters 7, 10, 11, 12, 14, 17, 18, 21, 23, 24, 26 (section numbers can shift between second draft and publication)
- [ ] Pathway class definitions A, B, C, D, E, X, what each class does on a single open and on a single wire-to-wire short (that only Class X must survive a short), and the 50-device single-fault limit — NFPA 72, 2025, Ch. 12 and Ch. 23 (section not confirmed)
- [ ] Survivability Levels 0 to 4 definitions, and that Level 4 was added in the 2022 edition — NFPA 72, 2025, Ch. 12 (section not confirmed; edition difference)
- [ ] Alarm within 10 s and trouble within 200 s — NFPA 72, 2025, Ch. 10 (section not confirmed; seen only in annex text to 12.3.6)
- [ ] Smoke detection at control unit locations — NFPA 72, 2025, Ch. 10 (section not confirmed)
- [ ] Heat detector ceiling-height reduction table and the 20°F temperature rating rule — NFPA 72, 2025, Ch. 17 (section and values not confirmed)
- [ ] The 0.7 rule for smoke detectors (21 ft) and the 30 ft nominal spacing wording — NFPA 72, 2025, Ch. 17 (30 ft value taken from trade sources; section confirmed only for the 40 ft limit)
- [ ] Smoke detector environmental limits: 32°F, 100°F, 93% RH, 300 ft/min — NFPA 72, 2025, Ch. 17 (section and values not confirmed)
- [ ] High air movement spacing: 125 sq ft at 1 min per air change, 250 sq ft at 2 min, 900 sq ft at 8 min or more — NFPA 72, 2025, Ch. 17 (table number and values not confirmed)
- [ ] 3 ft from supply diffusers — NFPA 72, 2025, Ch. 17 annex (section not confirmed; may be annex guidance only)
- [ ] 2019 edition numbering of smoke detector spacing under 17.7.3 — NFPA 72, 2019, Ch. 17 (edition difference)
- [ ] Public mode 15 dB / 5 dB, private mode 10 dB / 5 dB, 110 dBA maximum, 105 dBA visible trigger, sleeping area 75 dBA and 520 Hz — NFPA 72, 2025, Ch. 18 (sections not confirmed)
- [ ] Fire code audibility rule 15 dBA / 5 dBA, and the fire alarm acceptance, record of completion and monitoring sections — IFC, 2024, Section 907 from 907.3 on (section numbers not confirmed; the public viewer truncated inside 907.2, tried again 2026-12-11). Sections 907.1.2 and 907.2, cited in the acceptance topic, were seen and are confirmed
- [ ] Intelligibility pass mark 0.50 STI / 0.70 CIS — NFPA 72, 2025, Annex D (value not confirmed)
- [ ] Visible appliance height 80 in. to 96 in., synchronization above 2 in a field of view, and the deleted corridor-spacing paragraph — NFPA 72, 2025, Ch. 18 (sections not confirmed)
- [ ] 24 h standby plus 5 min alarm, 15 min for voice, 48 h recharge — NFPA 72, 2025, Ch. 10 (section not confirmed; values corroborated by the test table and FM Class 3010)
- [ ] Battery calculation safety margin: 20% or 25%, and whether applied to load or battery rating — NFPA 72, 2025 and 2022, Ch. 10 (value not confirmed; public sources conflict)
- [ ] Definitions of alarm, supervisory and trouble signals — NFPA 72, 2025, Ch. 3 and Ch. 10 (section not confirmed)
- [ ] Digital alarm communicator restrictions — NFPA 72, 2025, Ch. 26 (section not confirmed)
- [ ] Sequence of operation documentation (logic diagram or input/output matrix) — NFPA 72, 2025, Ch. 7 (section not confirmed; seen in annex to 14.6.1.1)
- [ ] Smoke detector sensitivity test intervals: 1 year, alternate years, 5-year extension — NFPA 72, 2025, Section 14.4.4.3 (section confirmed as the sensitivity pointer; intervals not confirmed, nor the rule that continuous panel monitoring counts only when documented)
- [ ] Semiannual visual inspection of initiating devices and notification appliances — NFPA 72, 2025, Table 14.3.1 (table confirmed to exist; frequencies not confirmed)
- [ ] Edition history of battery ohmic testing — NFPA 72, 2022 and 2019, Ch. 14 (edition difference)
- [ ] Mass notification risk analysis and message priority — NFPA 72, 2025, Ch. 24 (section not confirmed)
- [ ] Interface device within 3 ft — NFPA 72, 2025, Ch. 21 (section not confirmed; the 20 ft allowance at 21.2.4.1 is confirmed from a trade summary)
- [ ] Recall initiating devices, the three recall signals, alternate level logic — NFPA 72, 2025, Ch. 21 (section not confirmed)
- [ ] Shunt trip heat detectors (lower rating, within 24 in. of each sprinkler) and supervision of shunt trip control power — NFPA 72, 2025, Ch. 21 (section not confirmed; 2022 Section 21.4 confirmed only through the building code reference)
- [ ] Phase I and Phase II emergency operation — ASME A17.1/CSA B44, 2025, Section 2.27 (section not confirmed for the 2025 edition)
- [ ] Releasing panel listing and compatibility, the releasing disconnect switch, signals to the building system, and 0.7 spacing for two-detector release — NFPA 72, 2025, Ch. 23 (sections not confirmed)
- [ ] Critical areas list and the 90% general-area figure — NFPA 1225, 2022, Ch. 18 (section and values not confirmed; a 2027 edition may exist)
- [ ] Fire command center rules in the building code — IBC, 2024, Section 911 (section numbers not confirmed)
- [ ] How the 2021 edition triggers a fire command center — IFC, 2021, Section 508 (edition difference)
- [ ] FM DS 5-40 (fire alarm), FM DS 5-48 (automatic fire detection) and FM DS 5-32 (data centers): revision dates and the sections on circuit supervision, detector spacing by air changes, releasing standby power and very early warning detection — FM Global data sheets (not publicly confirmed)
- [ ] Section numbers checked only against NFPA's first-draft report for the edition (marked ⚑ beside the number): NFPA 72-2025 §12.3.6, §17.6.3.1.1, §17.7.6.5.4, §10.10.5–§10.10.8, §10.6.7.2.17, §14.4.12.3, §7.5.6, §14.4.2.2–§14.4.2.4, §14.6.1.3, §14.6.2.1, §24.9, §24.9.1, §21.3.2, §21.3.5 — confirm each in the published edition; numbering and wording can change between the first draft and publication (first-draft report)
