# ENERGIZE field guide

Commissioning the fire and life safety systems of a data center, and everything they tie into, to NFPA, ICC (IBC, IFC, IMC) and FM Global requirements. Every question in ENERGIZE's ten domains comes from this guide or the BCxP guide, and names the section it comes from.

## How to read this guide

- **Citations.** A requirement names its standard, edition and section, e.g. *(NFPA 72-2025 §14.4.3)*. A section number is printed only once it has been checked against the standard or a reliable public source; otherwise the citation names the standard and chapter and carries ⚑, and a question resting on it says "confirm in your edition".
- **⚑ and To verify.** Each area ends with a *To verify* list: every ⚑ item, with what to check in the standard. The public source each printed section number was checked against is listed in the project's `content/evidence/` folder.
- **Editions.** The current edition is the baseline. Where a commonly adopted older edition (for example NFPA 13 or NFPA 72 2022, IFC or IBC 2021) numbers or sets a requirement differently, the line says so. On a real project the edition is whatever the AHJ adopted: the IFC and IBC referenced-standards chapters (IFC Ch. 80, IBC Ch. 35) and local amendments decide it.
- **Paraphrase only.** Requirements are summarized in plain words, never copied from a standard. Read the standard before you quote it to an AHJ.
- **Project documents win where they go further.** The OPR, BOD, Cx plan, sequences of operation and insurer requirements can be stricter than code; the code is the floor.

### Day 1 checklist

- [ ] Site badge, safety orientation and the site's PPE rules
- [ ] The adopted code editions and local amendments for the site
- [ ] The AHJ's acceptance-test and inspection-request procedure
- [ ] The insurer's requirements, and who witnesses tests for the insurer
- [ ] The Cx plan, the test scripts and the cause-and-effect matrix for the systems you'll test
- [ ] The impairment procedure, and who to call before any system is taken out of service
- [ ] Contacts for the fire alarm, sprinkler, electrical and controls contractors

## Cx process and integrated testing

Commissioning proves, with documented tests, that every fire and life safety system does what the owner's requirements and the codes say it must, alone and together.

This area is the frame the other eight hang on. It covers who does what and when (the commissioning levels), the documents that define "pass" (OPR, BOD, Cx plan, test scripts and the cause-and-effect matrix), the tests that prove systems work together (integrated testing), the people who must accept the result (the AHJ, special inspectors and the insurer), and how you keep the building protected while you build and test it (impairments, fire watch, hot work). The system-by-system tests live in the other areas; this area tells you how to plan, run, record and close them in a data center, where a failed test costs schedule and an unplanned discharge or shutdown costs far more.

### Commissioning levels L1–L5 and who does what

The five commissioning levels are how data center projects sequence testing from the factory to the full building. They are industry practice, not code: no NFPA standard or I-code defines "Level 3". The project's Cx plan defines each level, its entry and exit criteria and who signs, so read the plan before you assume what a level means on this job.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Source of the L1–L5 levels | Industry convention, defined per project in the Cx plan | Not a code requirement |
| Standard for commissioning fire protection and life safety systems | NFPA 3, applied where the owner, the contract or the AHJ requires it | NFPA 3-2027 Ch. 1 ⚑ |
| Standard for integrated (system-to-system) testing | NFPA 4 | NFPA 4-2027 Ch. 1 ⚑ |
| Where the fire code makes NFPA 4 mandatory | High-rise buildings, and fire alarm systems integrated with smoke control | IFC-2024 §901.6.2.1 (high-rise), §901.6.2.2 (smoke control) |
| Code minimum everywhere else | Acceptance tests per the installation standards, approved by the fire code official | IFC-2024 §901.5 |

**The usual meaning of each level**

| Level | Common name | What happens | FLS examples |
| --- | --- | --- | --- |
| L1 | Factory witness testing | Equipment is tested at the factory before it ships | Fire pump shop test curve, fire alarm panel or releasing panel bench test, generator and switchgear factory tests |
| L2 | Delivery and installation verification | Equipment is checked on arrival, then checked as installed against submittals and drawings | Model and listing match the submittal, valves and devices where the drawings show them, hangers and bracing, storage damage |
| L3 | Start-up and pre-functional testing | The installer energizes, flushes, pressure-tests and starts up each component | Underground flush and hydrostatic test, pipe hydrostatic test, device programming and point-to-point checks, pump start-up |
| L4 | Functional performance testing | Each system is proven on its own against its sequence of operation | Fire pump acceptance test, fire alarm 100% device test, pre-action trip test, door fan test, AHJ acceptance tests |
| L5 | Integrated systems testing | Systems are proven together under realistic scenarios, including loss of power | Alarm in a data hall drives every output on the matrix; utility failure with the fire systems riding through |

- Some projects add an L0 (design review) or an L6 (close-out and turnover); the numbers shift but the order does not.
- A level is closed by signed checklists and a clean (or accepted) issues log, not by a date on the schedule.
- AHJ acceptance tests usually sit at L4; the code-required integrated test and the owner's L5 may be the same event or two events, so ask.

**Who does what**

| Role | What they do in FLS commissioning |
| --- | --- |
| Owner | Sets the OPR, hires the commissioning lead and (under the building code) the special inspection agencies, accepts the systems, owns impairments after turnover |
| Commissioning authority / fire commissioning agent | Leads, plans, schedules, documents and coordinates the FLS commissioning team; writes or reviews scripts; witnesses tests; keeps the issues log (NFPA 3-2027 Ch. 3 ⚑) |
| Engineer of record (registered design professional) | Writes the BOD, sequences of operation and the matrix; answers RFIs; confirms the installed system matches the design intent |
| Installing contractors | Install, start up and pre-test; perform the acceptance tests; correct deficiencies; produce test certificates, records of completion and record drawings |
| Integrated testing agent | Plans, schedules, documents, coordinates and carries out the integrated test (NFPA 4-2027 Ch. 3 ⚑); can be the same person as the fire commissioning agent if qualified |
| Manufacturer's representative | Start-up and programming of pumps, controllers, releasing panels, aspirating detection and similar |
| AHJ (fire code official, building official) | Approves plans and permits, witnesses or accepts acceptance tests, approves occupancy |
| Insurer's engineer | Reviews plans against the insurer's standards and witnesses selected acceptance tests; an AHJ in the NFPA sense but not a code official |
| Operations team | Attends tests, receives training, takes over the impairment program and the periodic testing |

**What goes wrong**

- Levels are closed "with exceptions" until L5 starts with hundreds of open L3 and L4 items: integrated tests then fail for reasons that were already known. Fix: hard entry criteria for L5.
- The installer's start-up technician is treated as the test witness: nobody independent saw the result. Fix: the Cx plan names who witnesses each test.
- Nobody is named as integrated testing agent, so each trade tests only up to its own terminal strip. Fix: name the role at the kickoff.

**Judgment calls**

- A contractor says "L4 passed, we tested it last week." Ask for the signed script and the data; if the record does not exist, the test did not happen, and you re-witness at least a sample.
- You are asked to run L5 early to protect the schedule. You can run scenarios that do not depend on open items, but say in writing which matrix rows are untested and why.
- The fire commissioning agent does not direct the contractor's means and methods and does not replace the AHJ: you observe, record and report against the OPR and the documents.

**Ask on site**

- Where does the Cx plan define each level, and who signs each one closed?
- Who is the named integrated testing agent, and is it one person for all buildings?
- Does the AHJ witness tests at L4, at L5, or both?
- Who represents the insurer, and which tests do they want to see?

### OPR, BOD, Cx plan and Cx specifications

These four documents define what "pass" means before anyone tests anything. The codes set the floor; the OPR and BOD say what this owner actually wants, which in a data center is usually stricter. (The ASHRAE commissioning process and its document set are covered in the BCxP exam area; this topic is how those documents apply to FLS.)

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| OPR | The owner's written statement of what the facility and its systems must do, and how success will be judged | NFPA 3-2027 Ch. 3 ⚑ |
| BOD | The design team's written answer: the criteria, concepts and design approach chosen for each FLS system to meet the OPR and the codes | NFPA 3-2027 Ch. 3 ⚑ |
| NFPA 3 project phases | 4: planning, design, construction, occupancy | NFPA 3-2027 Ch. 5 ⚑ |
| Planning-phase tasks | Form the team, develop the OPR, select the fire commissioning agent, set the scope, start the Cx plan | NFPA 3-2027 Ch. 5 ⚑ |
| Where code and a referenced standard conflict | The fire code governs | IFC-2024 §102.7.1 |
| Alternative materials, designs and methods | Allowed when approved and at least equivalent to what the code prescribes | IFC-2024 §104.2.3 |
| Case-by-case modifications | The fire code official may grant them for practical difficulty where the intent is met and safety is not reduced | IFC-2024 §104.2.4.1 |

**What the FLS part of an OPR should say**

- The adopted codes and editions, local amendments, and the insurer's standards the project will follow.
- The protection philosophy for each space: for example pre-action sprinklers plus very early smoke detection in data halls, clean agent in specific rooms, wet sprinklers in support areas.
- Tolerance for accidental discharge, for impairments and for shutdowns during testing (often "none without a written plan").
- Which systems the owner requires to be commissioned and how rigorously (the requirement only; how it is done belongs to the Cx plan), and whether NFPA 3 and NFPA 4 are contract requirements.
- Operations needs: training, spare parts, documentation format, who monitors the alarm signals.

**What the FLS part of a BOD should say**

- Occupancy and hazard classifications, design densities and areas, water supply data and the date of the flow test.
- Detection approach, alarm zoning, notification strategy and the monitoring arrangement.
- The sequence of operation for every interface, summarized in the cause-and-effect matrix.
- Every approved alternative, modification or performance-based design, with the approval attached.
- Where the insurer's requirement was used instead of the code minimum, and why.

**What the Cx plan and Cx specifications add**

- The Cx plan says how the OPR's commissioning requirement is carried out: it names the team, roles and schedule, defines each level with its entry and exit criteria, lists the tests for each system and their witnesses, and sets the document flow and how issues are logged and closed.
- The Cx plan carries (or references) the integrated test plan required by NFPA 4 (NFPA 4-2027 Ch. 4 ⚑).
- Cx specifications make the plan enforceable: a general commissioning section in Division 01, plus commissioning sections in Division 21 (fire suppression) and Division 28 (electronic safety and security).
- If a duty is not in a contractor's specification or contract (attend integrated tests, provide a technician and a laptop, retest at no cost), expect an argument when you ask for it.

**Sequence**

1. Planning: the owner states the OPR; the team is formed; the fire commissioning agent is selected; the Cx scope and a preliminary Cx plan are written. ⚑
2. Design: the engineer writes the BOD; the commissioning agent reviews the BOD and drawings against the OPR; Cx specifications are written into the bid documents. ⚑
3. Construction: submittals are reviewed; scripts are written; installation is verified; start-up, functional and integrated tests are run and recorded; training is given. ⚑
4. Occupancy: the turnover package is delivered; deferred and seasonal tests are completed; periodic inspection, testing and integrated testing begin. ⚑

**What goes wrong**

- The OPR says "comply with code" and nothing else: there is no basis to reject a code-compliant design the owner did not want. Fix: get the owner's real requirements in writing early.
- The BOD still shows the design-development scheme after the systems changed in a value-engineering round. Fix: the BOD is a living document; update it at each design change.
- The matrix in the BOD, the one in the fire alarm submittal and the one in the Cx plan disagree. Fix: one controlled matrix, owned by the engineer of record, with a revision date.
- An insurer recommendation was accepted in a meeting but never written into the BOD, so the installed system does not have it.

**Judgment calls**

- OPR versus code: the code is the minimum and you cannot commission below it; where the OPR is stricter, you test to the OPR and log a miss as an issue even if the AHJ would accept it.
- OPR versus installed design: do not quietly accept the design. Raise it; either the design changes or the owner revises the OPR in writing.
- A contractor argues a test is "not in my spec." Check the Cx specifications first; if it truly is missing, it is a change for the owner to decide, not a test to skip.

**Ask on site**

- Which revision of the OPR and BOD is current, and who controls changes?
- Are NFPA 3 and NFPA 4 named in the contract documents, and in which edition?
- Which approved alternatives or modifications exist, and where are the approval letters?

### Test scripts: prerequisites, isolation and return to normal

A test script is the written procedure for one test: what must be true before you start, what to isolate and whom to tell, each step with its expected result, and how the system gets back to normal. In a live or nearly live data center the isolation and restoration steps matter as much as the test, because the usual way a test goes wrong is an output nobody meant to operate, or a system left disabled afterwards.

**Sequence**

1. Confirm prerequisites: earlier-level checklists signed, open issues reviewed, approved drawings and the current matrix in hand, software and programming versions recorded.
2. Confirm test equipment: the right instruments, in calibration, with certificates recorded on the script.
3. Hold a pre-test briefing: scope, roles, radio channel, stop-work authority, and what "abort the test" means for this script.
4. Notify: the supervising station (place the account on test for a set time window), the owner's operations team, building occupants, and the fire department and AHJ where required.
5. If any protection will be out of service, open an impairment under the site procedure before isolating anything (IFC-2024 §901.7.4).
6. Isolate only what the script lists: releasing circuits, pre-action solenoids, agent actuators, shutdown relays, elevator recall, door releases; record every bypass, disabled point and lifted wire on an isolation log.
7. Verify each isolation is effective before the test (for example confirm the releasing circuit is disarmed by the manufacturer's method, not by assumption).
8. Run the test one step at a time: action, expected response, observed response, pass or fail, initials and time.
9. On an unexpected result, stop, make the system safe, record what happened, and decide with the test lead whether to continue.
10. Restore: reverse every entry on the isolation log, one by one, with a second person checking; reset panels; confirm no off-normal signals remain.
11. Confirm normal: valves open and supervised, panels clear, air or nitrogen pressure normal, pump controllers in automatic, agent actuators re-armed.
12. Close notifications: take the supervising station account off test and confirm they received the test signals you sent; close the impairment and remove tags (IFC-2024 §901.7.6).
13. Complete the record: signed script, data sheets, instrument serial numbers, attendees, issues raised, and photos where they help.

**What a good script contains**

| Section | Content |
| --- | --- |
| Header | System, location, script revision, references (drawings, sequence, matrix revision), and the governing codes and standards with their editions |
| Prerequisites | Checklists, permits, staffing, instruments, weather or load conditions |
| Isolation and notification | Who is called, what is bypassed, impairment reference |
| Steps | One action per line with the expected result and a pass/fail box |
| Acceptance criteria | The number and its source (for example a time, pressure or sound level and the section it comes from); the section citation is given here, with the criterion, and the header names only the documents |
| Return to normal | A line-by-line restoration checklist, independently verified |
| Sign-off | Tester, witness, commissioning agent, and AHJ or insurer where they attended |

**What goes wrong**

- A releasing circuit is left disabled after the test: the room is unprotected and the panel may or may not show it. Fix: isolation log plus a final walk of the panel for disabled points.
- A releasing circuit is not disabled when it should have been: agent discharges or a pre-action valve trips during a detector test. Fix: verify the isolation, do not assume it.
- The supervising station was not told, and the fire department arrives; or it was told, and the account stays on test for days. Fix: time-limited test windows and a call to close.
- Steps are signed in a batch at the end of the day. Fix: sign each step as it is done; a script is a record, not a summary.
- The script was written from the design drawings, and the installed sequence differs. Fix: walk the system with the script before test day.
- Uncalibrated or wrong-range instruments make a passing system look like a failure, or the reverse.

**Judgment calls**

- Bypass or operate for real? A bypassed output is not a tested output. Isolate outputs only where operating them would cause damage or an unacceptable outage, and prove those outputs separately, at the device, at a planned time.
- When the system fails the same step again after a "fix", stop repeating the test. Ask for the root cause in writing, and consider what else the fault could have affected before you retest more widely.
- When the contractor says it passed before you arrived, the script still needs a witnessed result. Offer to repeat the step; do not sign for something you did not see.
- If a test would take protection away from operating IT load, the owner's operations lead decides whether and when, not the test team.

**Ask on site**

- What is the supervising station's account number and procedure for placing the system on test?
- Who holds the keys, passwords and programming tool for each panel?
- What is the site rule for disabling a releasing circuit, and who verifies it?

### Integrated testing and the cause-and-effect matrix

Integrated testing proves the systems work together: a real input on one system produces the right outputs on every other system, end to end. Each system's own acceptance test stops at its terminals; the integrated test is the only place the whole chain is seen working, and it is where data center projects find their worst surprises.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Interconnected systems | When the initiating system has its required test, the intended response of the subordinate systems must be verified | IFC-2024 §901.6.2 |
| High-rise buildings | Integrated testing to NFPA 4 before the certificate of occupancy | IFC-2024 §901.6.2.1 |
| Fire alarm integrated with smoke control | Integrated testing to NFPA 4 before the certificate of occupancy | IFC-2024 §901.6.2.2 |
| Repeat interval for those two cases | Not more than 10 years, unless the NFPA 4 integrated test plan sets another interval | IFC-2024 §901.6.2.1 (high-rise), §901.6.2.2 (smoke control); each section states the interval for its own case |
| After an equipment failure in the test | Only the functions affected by the repaired or replaced equipment need retesting, not the whole test | IFC-2024 §901.6.2.1 |
| What NFPA 4 covers | End-to-end integration of fire protection and life safety systems; it does not replace each system's own acceptance test | NFPA 4-2027 Ch. 1 ⚑ |
| Integrated testing agent | Named by the owner; plans, schedules, documents, coordinates and carries out the test; must know how the installed systems interact | NFPA 4-2027 Ch. 4 ⚑ |
| Integrated test plan | Written; lists the systems, the scenarios, the expected responses, the extent of testing and the frequency | NFPA 4-2027 Ch. 4 ⚑ |
| Test methods | Inputs are actuated and the real outputs observed, under normal power and on loss of power, with scenarios that match the design objectives | NFPA 4-2027 Ch. 5 ⚑ |
| Frequency | Initial test, then as the test plan states; retest affected interfaces after a modification | NFPA 4-2027 Ch. 6 ⚑ |
| Record | A written report of scenarios, results and deficiencies, kept by the owner | NFPA 4-2027 Ch. 7 ⚑ |

- The I-codes mandate NFPA 4 only for the cases above; most data centers are neither, so on most data center projects NFPA 4 applies because the OPR, the specifications, the AHJ or the insurer calls for it.
- End-to-end means input device to final output (the damper moves, the valve opens, the unit stops), not a relay clicking in a panel.
- A partial test checks only the interfaces touched by a change; the test plan should say when a partial test is acceptable and when the full test is repeated.

**Cause and effect**

A matrix reads across: one input per row, and every output it must (and must not) cause. This is a typical data hall pattern, to learn the shape from; the project's approved matrix always governs.

| Input | Outputs |
| --- | --- |
| Aspirating detection, first (alert) threshold | Supervisory signal and operator alert only; no notification appliances, no release, no shutdown |
| First smoke detector or first detection zone in the hall | Alarm at the panel and supervising station; notification as designed; no release yet where two inputs are required |
| Second detector or second zone (cross-zone confirmed) | Alarm and notification from the first input continue, and the pre-discharge signal is added where the design has one; releasing panel energizes the pre-action solenoid (or starts the clean agent pre-discharge timer); HVAC shutdown and damper closure as designed |
| Low supervisory air or nitrogen alone (double-interlock pre-action) | Supervisory signal at the panel and supervising station only; no notification appliances; valve stays closed |
| Detection plus loss of supervisory pressure (double-interlock pre-action) | Valve opens; waterflow alarm follows |
| Waterflow switch | Alarm, notification, supervising station; fire pump starts on pressure drop, not from the fire alarm |
| Valve supervisory (tamper) switch | Supervisory signal at the panel and supervising station only; no alarm, no notification appliances |
| Fire pump running, phase loss or phase reversal, controller trouble | Supervisory signals at the fire alarm panel and supervising station |
| Duct smoke detector | Supervisory (or alarm where the design requires); the served air handler stops |
| Manual pull station | Alarm and notification; does not by itself release suppression unless it is a dedicated release station |
| Clean agent abort switch held | Pre-discharge timer is held as designed; supervisory or trouble signal |
| Loss of utility power | Generators start and transfer; fire pump on its emergency source; fire alarm on standby power; no false alarm or release on transfer or retransfer |
| Emergency power off (EPO) | IT power and designated air movement off as designed; confirm what the fire alarm does and does not do on EPO |

**How it's tested**

1. Entry criteria: every system has passed its own acceptance test, its record is signed, and open issues that affect the scenarios are closed.
2. The integrated testing agent issues the test plan and scripts: scenarios, expected outputs from the matrix, roles, locations of observers.
3. Pre-test meeting with every trade whose equipment is an input or an output: fire alarm, sprinkler, suppression, mechanical, controls, electrical, elevator, security, and operations.
4. Notify and isolate as the script says; open an impairment for anything deliberately disabled.
5. For each scenario, actuate the real input, then observe and time each real output at the device, not at the graphics screen.
6. Check the negatives: outputs that must not happen (a single detector must not release; a supervisory must not sound evacuation).
7. Repeat the selected scenarios on standby power, and through a transfer and retransfer.
8. Log every deviation as an issue with its matrix row; retest the affected functions after correction.
9. Restore every system, close notifications and the impairment, and issue the report.

**Walk me through it**

1. Before the day: confirm every individual system has a signed acceptance record, the matrix is the approved revision, and the test plan names the scenarios, the observers and the pass criteria.
2. Hold the pre-test meeting with all trades and operations; agree radio channel, stop-work authority and which outputs are isolated and why.
3. Call the supervising station and place the account on test; notify the owner, occupants, and the AHJ and insurer if they are witnessing.
4. Open the impairment for anything disabled, tag it, and verify each isolation, especially releasing circuits and agent actuators.
5. Post observers at the outputs: releasing panel, pre-action valve, air handlers and dampers, doors, elevators, fire pump controller, generator and transfer switches, building management screen.
6. Scenario one, first detection input in the data hall: confirm alarm, notification and supervising station signal, and confirm nothing releases on a single input.
7. Scenario two, second input: confirm the release output (solenoid or agent circuit at the isolation point), the pre-discharge sequence, HVAC shutdown and damper closure, and time them.
8. Scenario three, waterflow and valve supervisory: flow the inspector's test or auxiliary drain, confirm alarm and signals, close a valve and confirm supervisory.
9. Scenario four, loss of utility: confirm generators start and transfer, the fire pump has power, the fire alarm rides through on standby power, and nothing false-alarms or releases on transfer or retransfer.
10. Repeat the key alarm scenario while on generator power.
11. Record each output as pass or fail against its matrix row, with times; log every deviation.
12. Restore: re-arm releasing circuits and actuators with a second-person check, reset panels, valves open and supervised, pump controllers in automatic, air pressure normal.
13. Take the supervising station off test and confirm the signals they received match what you sent; close the impairment and remove tags.
14. Issue the report: scenarios, results, open issues, and the date for retesting anything that failed.

**What goes wrong**

- The matrix says "HVAC shutdown" but the fire alarm relay only signals the building management system, which was never programmed to act. Fix: test to the final device.
- Outputs work on normal power and fail on generator, because a control panel or damper actuator is on an unbacked circuit.
- Transfer or retransfer causes a momentary power dip that drops a releasing panel into trouble or trips a pre-action valve.
- Two systems each assume the other does the shutdown (for example both or neither closes a damper).
- Detector labels in the panel do not match the room names operations uses, so responders are sent to the wrong hall.
- The test only proves positives; an unintended output (a release from one detector) is found later, the hard way.

**Judgment calls**

- Test every input, or a sample? Individual device testing belongs to each system's acceptance test; the integrated test must cover every different input type and every output on the matrix at least once, and the plan must state the sample and why.
- When one output fails, you need not repeat the whole test; retest that function and anything the repair could have touched, and write down what you chose not to repeat and why.
- When the contractor wants to simulate an input from the panel, accept it only for repeat runs after the real device has been proven once.
- When the AHJ does not require NFPA 4 but the OPR does, the OPR stands: the AHJ's acceptance is the minimum, not the end of commissioning.

**FM Global**

- The insurer's data sheets for data centers and for detection and suppression expect interlocks (power-down, air handling shutdown, damper closure) to be functionally tested, not just reviewed (FM DS 5-32 ⚑).
- Ask the insurer's engineer early which integrated scenarios they want to witness; adding them on the day costs a remobilization.

**Ask on site**

- Which revision of the matrix is approved, and who can change it?
- Which outputs will be isolated during the integrated test, and how will each be proven separately?
- Does the test plan include loss of power, transfer and retransfer?
- After turnover, who repeats integrated testing, and how often does the plan say?

**Edition notes**

- The 10-year repeat interval is the fire code's, for the two mandated cases; NFPA 4 itself leaves the interval to the test plan, so check the adopted fire code edition and the plan (NFPA 4-2027 Ch. 6 ⚑).

### AHJ acceptance testing and witness tests

The authority having jurisdiction decides whether the building may be occupied. The fire code requires every fire protection and life safety system to pass the acceptance tests in its installation standard, with the fire code official told before the test, and it prohibits occupancy until required systems are tested and approved. On a data center, a failed or missed AHJ test can hold the certificate of occupancy for an entire building.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Acceptance tests | Each system is tested per its installation standard and approved by the fire code official | IFC-2024 §901.5 |
| Notice | The fire code official must be notified before any required acceptance test | IFC-2024 §901.5 |
| Occupancy | No occupancy of a building or portion until its required systems are tested and approved | IFC-2024 §901.5.1 |
| Statement of compliance | The official may require the installer's written statement that the system matches the approved plans and was tested, with deviations noted | IFC-2024 §901.2.1 |
| Construction permits | Required to install or modify sprinkler, alternative extinguishing, fire alarm, fire pump, standpipe, gas detection, smoke control, energy storage and emergency responder communication systems | IFC-2024 §105.6.1, §105.6.2, §105.6.5, §105.6.6, §105.6.7, §105.6.8, §105.6.11, §105.6.20, §105.6.24 |
| Inspection requests | The permit holder tells the official when work is ready and gives access | IFC-2024 §109.2.1 |
| Covering work | Work must not go past an inspection point or be concealed without approval; the official can require it uncovered | IFC-2024 §109.2.2, §109.3 |
| Failed work | Corrected, then resubmitted for inspection and test | IFC-2024 §110.2.1 |
| Conditional (partial) occupancy | The official may allow a portion to be occupied before the whole permit is complete if it can be done safely, with written limits | IFC-2024 §105.3.4 |
| Certificate of occupancy | A building must not be used or occupied until the building official issues one | IBC-2024 §111.1 |
| Temporary occupancy | The building official may issue a temporary certificate for portions that can be occupied safely | IBC-2024 §111.3 |

- The code does not say who performs the test or that the official must witness it: the AHJ's own procedure decides which tests they attend, how much notice they need and what paperwork they want.

**How it's tested**

1. Learn the AHJ's procedure on day one: how to request an inspection, lead time, fees, required forms, and which tests they witness.
2. Confirm the permit and approved (stamped) drawings are on site and that the installation matches them, including approved revisions.
3. Pre-test everything, fully, with the contractor, days before the AHJ arrives; fix and retest what fails.
4. Assemble the paperwork the AHJ will ask for: contractor's material and test certificates, record of completion, pump test data, calculations, product data, special inspection reports.
5. Request the inspection with the notice the AHJ requires, and confirm the day before.
6. On the day: brief the inspector on the scope, have the contractor run the test, have drawings and the matrix open, and keep a list of every comment.
7. Get the result in writing: approval, approval with conditions, or a correction list.
8. Correct, document, and request reinspection of the failed items.
9. File the signed approvals in the turnover package.

**What goes wrong**

- The first full run of a test is in front of the AHJ, and it fails. Fix: never use the AHJ as the pre-test.
- The installed system differs from the stamped drawings, and the revision was never submitted. Fix: resubmit before the test, not after.
- The paperwork is not ready, so the AHJ cannot sign even though the system works.
- Ceilings or walls are closed before a required inspection, and the AHJ asks for them opened.
- The contractor books the AHJ without telling the commissioning team, and the supervising station, the owner or a prerequisite test is missed.
- The inspection is cancelled late; some AHJs charge a reinspection fee or push the next slot out by weeks.

**Judgment calls**

- Rescheduling: if the pre-test shows a real problem, cancel early. A cancelled inspection costs days; a failed one costs credibility and often a full retest.
- Partial acceptance: phased data centers are often accepted hall by hall. Agree with the AHJ what must be complete for each phase (water supply, pump, alarm and monitoring for the occupied portion, exits, separations from construction areas) and get the conditions in writing.
- When the AHJ accepts something the OPR or the insurer does not, it is still an open issue for the owner; AHJ approval does not waive the contract.
- When the AHJ asks for more than the code or the design, do not argue at the riser. Record the request, ask for the code basis in writing, and take it to the engineer of record and the owner; the formal routes are an alternative-method or modification request or an appeal.
- When the AHJ and the insurer disagree, the usual answer is to meet both (the stricter requirement); the owner decides if that is not possible.
- You do not speak for the contractor or the engineer to the AHJ. Answer what you observed; pass design questions to the engineer of record.

**Ask on site**

- Which tests does this AHJ witness in person, and how much notice do they need?
- Does the AHJ accept phased or partial occupancy, and what must be complete for each phase?
- Does the AHJ require a third-party test or a specific form for any system?
- Who on the project is the single point of contact for booking inspections?

**Edition notes**

- The 2024 fire code renumbered parts of its administrative chapter (inspections are in Section 109, maintenance and records in Section 110); the 2021 and 2018 editions number these differently, so confirm section numbers in the adopted edition (IFC-2021 Ch. 1 ⚑).

### Special inspections and third-party testing

Special inspections are a building code requirement: for certain work, the owner must hire an independent approved agency to inspect or test it, in addition to the building official's own inspections. For fire and life safety the ones you will meet are firestopping, sprayed and intumescent fire-resistive materials, and smoke control.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Who hires the special inspector | The owner or the owner's agent, not the contractor | IBC-2024 §1704.2 |
| Independence | The approved agency must be objective, competent and independent of the contractor doing the work | IBC-2024 §1703.1.1 |
| Qualifications | The agency documents each inspector's competence and experience to the building official before work starts | IBC-2024 §1704.2.1 |
| Statement of special inspections | Submitted with the permit application; prepared by the registered design professional in responsible charge | IBC-2024 §1704.2.3, §1704.3 |
| Reports | Records go to the building official and the design professional; discrepancies go to the contractor first, then to the official if not corrected; a final report is required | IBC-2024 §1704.2.4 |
| Unusual work | The building official may require special inspection for alternative materials or unusual applications | IBC-2024 §1705.1.1 |
| Firestop and joint inspection: when required | High-rise buildings, Risk Category III or IV buildings, and Group R fire areas with an occupant load over 250 | IBC-2024 §1705.18 |
| Penetration firestops | Inspected by an approved agency to ASTM E2174 | IBC-2024 §1705.18.1 |
| Fire-resistant joint systems | Inspected by an approved agency to ASTM E2393 | IBC-2024 §1705.18.2 |
| Sprayed fire-resistive material | Special inspection of surface condition, application, thickness, density and bond strength | IBC-2024 §1705.15 |
| Sprayed material bond strength | At least 150 psf | IBC-2024 §1705.15.6 |
| Intumescent fire-resistive materials | Special inspection required | IBC-2024 §1705.16 |
| Smoke control | Tested by a special inspector | IBC-2024 §1705.19 |
| Smoke control test timing | During ductwork erection, before concealment (leakage, device locations); and before occupancy (pressure differences, flows, controls) | IBC-2024 §1705.19.1 |
| Smoke control inspector qualifications | Expertise in fire protection engineering and mechanical engineering, and certification as an air balancer | IBC-2024 §1705.19.2 |
| Building official's own inspection of rated penetrations and joints | Before they are concealed | IBC-2024 §110.3.8 |

- Many data centers are neither high-rise nor Risk Category III or IV, so the code may not require firestop special inspection; check the risk category on the code summary sheet, then check the specifications, because owners and insurers often require it anyway.
- Special inspection is not commissioning: the special inspector reports to the building official on specific code items; you still verify the system against the OPR.
- Other third-party testing you will see is contract-driven rather than Chapter 17: enclosure integrity (door fan) testing, electrical acceptance testing, air balancing, emergency responder radio coverage testing.

**Sequence**

1. Find the statement of special inspections in the permit set and list the FLS items on it.
2. Confirm the agency and inspectors are approved before the work starts.
3. Tell the agency when work is ready, before it is concealed.
4. Read each report; log every discrepancy as an issue until the agency closes it.
5. Collect the final report for the turnover package and for the certificate of occupancy.

**What goes wrong**

- Firestop is installed and covered by ceilings or cable before inspection; ASTM E2174 inspection needs witnessing during installation or destructive sampling afterwards.
- The firestop installer uses a listed system for the wrong penetrant, annular space or wall type; the product is right but the system is not.
- Data center cable trays are re-penetrated after inspection, during fit-out, and never re-sealed. Fix: a penetration permit process and a final walk before turnover.
- The smoke control special inspector is brought in only at the end, after the duct leakage stage has been concealed.

**Judgment calls**

- The contractor offers its own inspector to save time. The code wants an agency hired by the owner and independent of the contractor; a contractor's quality check is welcome but it is not the special inspection.
- When the code does not require firestop special inspection, recommend sampling anyway where rated walls separate data halls, electrical rooms and battery rooms: those separations are what limit a loss.

**Ask on site**

- What FLS items are on the statement of special inspections, and which agency holds each?
- What is the building's risk category, and is it a high-rise?
- Who authorizes new penetrations in rated walls after the firestop inspection?

**Edition notes**

- Chapter 17 item numbers shift between editions: firestop special inspection is 1705.18 in the 2024 and 2021 building codes but was numbered lower in earlier editions, and the Group R trigger was added in 2021 (IBC-2021 Ch. 17 ⚑).

### Issues log, punch list and turnover package

The issues log is the commissioning team's memory: every deviation from the OPR, the documents or the codes, from discovery to verified closure. The turnover package is what the owner operates the building from for the next 20 years. A data center handed over with an incomplete package cannot run a compliant inspection and testing program.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Initial system records | Installer, component types, manufacturers, locations, and manuals; kept for the life of the installation | IFC-2024 §901.6.3.1 |
| Inspection, test and maintenance records | Kept on site or at an approved location for at least 3 years and available to the fire code official | IFC-2024 §110.3 |
| Records generally | Inspection, testing and maintenance records are kept as the code's recordkeeping section requires | IFC-2024 §901.6.3 |
| Fire alarm documentation | Record of completion, record drawings, sequence of operation, site-specific software, and inspection and test records | NFPA 72-2025 Ch. 7 ⚑ |
| Integrated test record | The integrated test plan and report stay with the owner | NFPA 4-2027 Ch. 7 ⚑ |
| Commissioning record | The Cx plan, OPR, BOD, issues log and final report are part of the commissioning documentation | NFPA 3-2027 Ch. 7 ⚑ |

**Issues log versus punch list**

| | Issues log | Punch list |
| --- | --- | --- |
| Owner | Commissioning agent | Contractor, architect or owner's representative |
| What goes on it | Anything that fails a test or does not meet the OPR, BOD, documents or code: performance, design, documentation, training | Incomplete or defective work items, usually found at a walk-through near substantial completion |
| Closed by | Evidence, then verification or retest by the commissioning agent | Contractor sign-off and a back-check |
| Typical entry | "Pre-action zone 3: water delivery time exceeds the limit on trip test" | "Missing escutcheon, room 114" |

**Sequence**

1. Log the issue the day it is found: unique number, date, system, location, what was observed, the requirement it misses (with its source), who found it.
2. Assign one responsible party and a priority (for example: life safety or blocks energization; blocks the next level; must close before turnover; minor).
3. The responsible party responds with a proposed correction; design issues go to the engineer of record.
4. The correction is made and the party reports it complete with evidence.
5. The commissioning agent verifies: a retest for a functional failure, an inspection or document review for the rest.
6. Close the issue with the date, the verifier and the evidence; reopen it if the retest fails.
7. Issues the owner chooses to accept as-is are closed as "accepted by owner" with the owner's written decision, never silently.
8. At turnover, publish the open-issues list with owners and dates; it goes in the final report.

**Turnover package contents for FLS**

- Record (as-built) drawings for every system, including the fire alarm riser, device addresses and the as-tested cause-and-effect matrix.
- Hydraulic calculations and the hydraulic data placard information; water supply test data.
- Contractor's material and test certificates for aboveground and underground piping.
- Fire alarm record of completion and the inspection and testing record; a copy of the site-specific software and passwords handed to the owner.
- Fire pump acceptance test data with the factory curve; controller settings.
- Clean agent records: agent quantity and cylinder weights or pressures, enclosure integrity test report, discharge-sequence test record.
- Aspirating detection records: transport times and sensitivity settings as commissioned.
- Special inspection final reports; smoke control test report; firestop inspection records.
- AHJ approvals, permits and the certificate of occupancy; insurer's plan review and acceptance correspondence.
- Signed test scripts for every level, the integrated test report, and the final issues log.
- O&M manuals, manufacturer data sheets, spare parts (including the spare sprinkler cabinet and wrench), and special tools.
- Training records: who was trained, on what, by whom, with the materials or recording.
- Warranty certificates with start and end dates and the contact for each.
- The inspection, testing and maintenance schedule for year one, and the impairment procedure.

**What goes wrong**

- Issues are closed on the contractor's word, without a retest. Fix: no closure without evidence the commissioning agent has seen.
- "Record drawings" are the design drawings with a new title block; device addresses and pipe routing do not match the building.
- The matrix in the package is the design matrix, not the one proven at the integrated test.
- The warranty clock started at equipment delivery, long before turnover, and nobody told the owner.
- Training is a 20-minute walk-through for the day shift only.
- The fire alarm program and passwords stay with the installer, so the owner cannot change service companies.

**Judgment calls**

- What may stay open at turnover? Nothing that leaves a required system impaired, unmonitored or untested; documentation and minor items may, with an owner and a date.
- When an issue fails retest twice, escalate it rather than cycling it: ask for a root-cause statement from the contractor and a review by the engineer of record.
- When the contractor disputes an issue as "not a code violation," say which document it misses. Many valid issues are OPR or specification misses, not code violations.
- When the owner wants to take the building with open issues, write down the risk and any interim measures plainly, and get the acceptance in writing.

**Ask on site**

- What tool holds the issues log, and who can close an issue?
- What does the contract list as turnover deliverables, and in what format does operations want them?
- When does each warranty start, and who tracks the dates?

### Impairments, fire watch and system shutdowns

An impairment is any time a fire protection system, or part of one, is out of service. Commissioning creates impairments on purpose (isolating a valve, disabling a releasing circuit), and construction creates them by accident. In a live data center an impairment is a business risk as well as a code matter: the halls hold very high values, operations will not accept a shutdown, and the insurer expects to be told.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Required system out of service | Notify the fire department and the fire code official immediately | IFC-2024 §901.7 |
| Where the official requires it | Evacuate the building, or provide an approved fire watch for everyone left unprotected, until the system is back | IFC-2024 §901.7 |
| Fire watch duties | Only two: keep constant patrols and watch for fire; no other duties | IFC-2024 §901.7 |
| Fire watch communications | At least 1 approved means of notifying the fire department | IFC-2024 §901.7 |
| Exception | Facilities with an approved notification and impairment management program; for water-based systems the program follows NFPA 25 | IFC-2024 §901.7 |
| Impairment coordinator | Assigned by the owner; if nobody is named, the owner is the coordinator | IFC-2024 §901.7.1 |
| Tag | Required wherever a system or part of one is out of service | IFC-2024 §901.7.2 |
| Tag locations | Each fire department connection, system control valve, fire alarm control unit, fire alarm annunciator and fire command center, saying what is out of service | IFC-2024 §901.7.3 |
| Planned impairment | Authorized by the impairment coordinator after 8 checks | IFC-2024 §901.7.4 |
| Emergency impairment | Act to limit risk, then carry out the same planned-impairment steps | IFC-2024 §901.7.5 |
| Restoration | 5 steps before the coordinator confirms the system is back | IFC-2024 §901.7.6 |
| Water-based system out for more than 10 h in a 24 h period | The coordinator arranges one of: evacuation, an approved fire watch, a temporary water supply, or a program to remove ignition sources and limit fuel | NFPA 25-2026 Ch. 15 ⚑ |
| Construction sites | Impairments during construction follow the same fire code section | IFC-2024 §3306.2 |

**Sequence**

Before a planned impairment, the coordinator confirms (IFC-2024 §901.7.4):

1. The extent and expected duration of the impairment are known.
2. The affected areas have been inspected and the added risk assessed.
3. Recommendations have been given to management or the owner.
4. The fire department has been notified.
5. The insurance carrier, the alarm company, the owner and other AHJs have been notified.
6. Supervisors in the affected areas have been notified.
7. The tag system is in place.
8. Tools and materials are on site so the work is not delayed.

To restore (IFC-2024 §901.7.6):

1. Inspect and test to confirm the system is working.
2. Tell supervisors that protection is back.
3. Tell the fire department.
4. Tell the owner, the insurance carrier, the alarm company and the others involved.
5. Remove the impairment tags.

**Planning a shutdown in a live data center**

- Shrink it: isolate the smallest zone, for the shortest time, and never impair two layers of protection in the same space at once (for example detection and suppression together).
- Stop hot work and other ignition sources in the impaired area for the duration.
- Have the parts, people and permits ready before the valve closes; work continuously until protection is restored, including out of hours if needed.
- Plan the return: who reopens the valve, who verifies it (a main drain test after a control valve has been closed), who re-arms releasing circuits.
- Agree a back-out plan and a time at which operations is told the impairment is running long.
- Tell the insurer before, not after, and use their permit and tag system if the site is on one (see *FM Global: approvals, data sheets, plan review and witness tests*).

**What goes wrong**

- A control valve is closed for a tie-in and left closed: the classic large-loss cause. Fix: tag, log, and a physical valve walk at the end of every shift.
- A releasing circuit or a detection zone stays disabled after testing; the panel shows a disabled point that nobody reads.
- The fire watch is a person with other work to do, or one person for an area too large to patrol.
- The impairment was called in but never called back as restored; the alarm company and insurer still show the system out.
- Several contractors impair the same system on the same day without knowing it. Fix: one coordinator, one log.
- An emergency impairment (a broken fitting, a frozen line) is handled as a repair, and none of the notifications are made.

**Judgment calls**

- Fire watch or shut down the hazard? A fire watch replaces detection, not suppression; where sprinklers are out over operating load, also reduce the hazard (no hot work, remove combustibles) and shorten the duration.
- Disable one device or the whole zone? Disable the smallest thing that makes the work safe, and record it; a whole-panel bypass for a one-detector job is how a room ends up unprotected.
- When the contractor says the shutdown will take "an hour or two," plan and notify for the realistic duration; a duration threshold for added measures is cumulative within the 24 h period. ⚑
- When operations refuses the impairment window, the test waits. The owner owns the risk decision; you supply the plan and the consequences of not testing.
- During construction before turnover, the contractor may hold the impairment role; make sure the handover of that role to the owner is a dated, explicit step.

**FM Global**

- FM-insured sites use the insurer's Red Tag Permit System: a permit and tag for each impairment, notice to the insurer before a planned impairment, and notice again on restoration (FM DS 2-81 ⚑).
- The insurer expects precautions scaled to the impairment: hot work stopped, hazardous processes shut down, temporary protection, continuous work until restored. ⚑

**Ask on site**

- Who is the impairment coordinator today, and for each building: the contractor or the owner?
- What is the notification list (fire department, AHJ, alarm company, insurer, operations), and who makes each call?
- When does this AHJ require a fire watch, and who is allowed to stand one?
- Where is the impairment log, and how are tags issued and returned?

**Edition notes**

- NFPA 25-2026 expanded its impairment provisions; confirm the 10 h threshold, the list of measures and the section numbers in the adopted edition (NFPA 25-2026 Ch. 15 ⚑; NFPA 25-2023 Ch. 15 ⚑).
- Fire alarm impairments have their own notification rules in NFPA 72, and NFPA 101 sets duration thresholds for alarm and sprinkler outages where it is adopted (NFPA 72-2025 Ch. 10 ⚑; NFPA 101-2024 Ch. 9 ⚑).

### Construction-phase fire safety and hot work

Buildings burn most easily while they are being built: combustibles everywhere, protection not yet in service, and ignition sources at work. The fire code's construction chapter, NFPA 241 and the hot work rules control this period. On a phased data center campus the stakes are higher, because construction runs next to operating halls.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Scope | Buildings under construction, alteration or demolition; NFPA 241 applies to what the chapter does not cover | IFC-2024 §3301.1 |
| Site safety plan | Written, approved, in place before the building permit is issued; changes resubmitted | IFC-2024 §3303.1 |
| Plan contents | 13 listed items, including the hot work permit plan, fire department vehicle access, waste control, and site security and fire watch | IFC-2024 §3303.1.1 |
| Site safety director | Named by the owner; responsible for compliance with the plan | IFC-2024 §3303.2 |
| Daily inspection | The site safety director inspects daily and keeps records | IFC-2024 §3303.3 |
| Fire watch in nonworking hours | New construction over 40 ft above lowest adjacent grade, or multistory with more than 50,000 sq ft per story, or as the official requires | IFC-2024 §3303.5.1 |
| Combustible waste | Removed from the building at the end of each shift | IFC-2024 §3304.1.2 |
| Smoke detectors in dusty work | Covered or removed during the work; cleaned or replaced after | IFC-2024 §3306.3 |
| Temporary covers on fire protection devices | Removed as soon as work in that room or area is finished | IFC-2024 §3306.4 |
| Sprinklers before occupancy | No occupancy until the sprinkler system is tested and approved (conditional permits aside) | IFC-2024 §3306.5 |
| Sprinkler valves during construction | Operated only by authorized people with notice; checked at the end of each work period when protection is turned off and on | IFC-2024 §3306.5.1 |
| Portable extinguishers | At each stairway on floors with combustibles, in every storage and construction shed, and at special hazards | IFC-2024 §3306.6 |
| Fire department access | Vehicle access to within 100 ft of temporary or permanent fire department connections | IFC-2024 §3307.1 |
| Water supply timing | Available when combustible materials arrive, when vertical combustible construction starts, or when a standpipe is installed | IFC-2024 §3307.2 |
| Water supply where combustibles are on site | At least 500 gpm, from a hydrant within 500 ft | IFC-2024 §3307.2.1 |
| Standpipe supply | At least 500 gpm, with a hydrant within 100 ft of the fire department connection | IFC-2024 §3307.4 |
| Construction standpipe | In a building that will need standpipes under Section 905.3.1: at least 1, in service before construction passes 40 ft above the lowest level of fire department vehicle access, extended to within one floor of the highest point of construction that has secured decking | IFC-2024 §3307.5 |
| Hot work permit | An operational permit (or an approved hot work program) is required | IFC-2024 §105.5.25 |
| Hot work on site | The site safety director makes sure hot work and its permits follow the hot work chapter | IFC-2024 §3305.9 |
| Combustibles in the hot work area | Removed, or shielded from sparks, slag and heat | IFC-2024 §3504.1.1 |
| Openings | Wall, floor, duct and shaft openings covered or guarded so sparks cannot pass | IFC-2024 §3504.1.2 |
| Sprinklers during hot work | Must not be shut off for the work; nearby sprinklers may be shielded temporarily, and the shields must be removed afterwards | IFC-2024 §3504.1.8 |
| Detection during hot work | Take approved precautions against unwanted alarms | IFC-2024 §3504.1.9 |
| Fire watch after hot work (fire code) | At least 30 min after the work ends; the official or the responsible manager can extend it | IFC-2024 §3504.2.1 |
| Extinguisher at hot work | At least one, rated 2-A:20-B:C, within 30 ft | IFC-2024 §3504.2.6 |
| Pre-hot-work check | Done before work starts; report kept on site | IFC-2024 §3504.3.1 |
| Permit and check records | Available during the work and kept for 48 h after | IFC-2024 §3503.3, §3503.5 |
| The 35 ft rule (worker safety rule) | A fire watch is required where combustibles are within 35 ft of the work, or could be ignited beyond it, or openings within 35 ft expose combustibles | 29 CFR §1910.252(a)(2)(iii)(A) |
| Fire watch after hot work (worker safety rule) | At least 30 min | 29 CFR §1910.252(a)(2)(iii)(B) |
| Moving combustibles | At least 35 ft from the work where practical; otherwise shield them | 29 CFR §1910.252(a)(2)(vii) |
| The 35 ft rule (NFPA) | Combustibles within 35 ft moved or protected; openings within 35 ft covered | NFPA 51B-2024 Ch. 5 ⚑ |
| Fire watch after hot work (NFPA) | At least 1 h after the work ends, with further monitoring as the permit authorizing individual decides | NFPA 51B-2024 Ch. 5 ⚑ |
| Program manager | The owner names a fire prevention program manager for the construction site | NFPA 241-2027 Ch. 4 ⚑ |

**Sequence**

A hot work permit, start to finish:

1. Ask first whether the job can be done without hot work (cold cutting, mechanical joints) or moved to a designated shop area.
2. The permit authorizing individual inspects the area and issues a permit for a stated place and time. ⚑
3. Clear or shield combustibles within 35 ft; cover floor, wall and duct openings; check the other side of walls and the floor below (29 CFR §1910.252(a)(2)(vii); IFC-2024 §3504.1.2).
4. Confirm sprinklers are in service; if detection must be isolated, do it under an impairment for the smallest zone and time.
5. Post a trained fire watch with an extinguisher and a way to raise the alarm.
6. Do the work; stop if conditions change.
7. Keep the fire watch for the required time after the work ends (use the longest of the fire code, NFPA 51B, the site program and the insurer).
8. Restore any isolated detection, close the impairment, sign off and file the permit.

**What goes wrong**

- Hot work while the sprinkler zone is shut for the same job: the two controls cancel each other.
- Detectors bagged for dusty work stay bagged for weeks; the hall is energized with covered detectors.
- The fire watch leaves when the welder does.
- Sparks travel through an unsealed penetration or down a riser to combustibles on another level nobody checked.
- Permanent sprinklers are in but the valve is cycled daily and found closed one morning.
- Hydrants are installed but the main is not charged, or the access road to the fire department connection is blocked by deliveries.

**Judgment calls**

- Which fire watch time applies? The fire code's 30 min is the legal minimum where that code is adopted; NFPA 51B and insurers ask for longer. ⚑ Use the longest that applies and write it on the permit.
- Hot work next to an operating data hall: treat the live side as the exposure. Smoke alone can damage IT equipment and trip aspirating detection; consider additional shielding, isolating only the nearest sampling zone under an impairment, and a watch on the live side.
- When the contractor says a permit is not needed for "a quick tack weld," the answer is no; short jobs cause as many fires as long ones.

**FM Global**

- The insurer's hot work data sheet asks for a fire watch during the work and for 1 h after, then monitoring of the area for up to 3 more hours, with the periods depending on construction and occupancy (FM DS 10-3 ⚑).
- The insurer's construction data sheet expects permanent protection to be put in service as early as practical and combustible construction materials to be controlled (FM DS 1-0 ⚑).

**Ask on site**

- Who is the site safety director and who can authorize hot work permits?
- What fire watch duration does the site program use, and who checks it is kept?
- Which sprinkler systems are in service today, and who controls the valves?

**Edition notes**

- The fire code's construction chapter was reorganized for 2024; the 2021 and 2018 editions put these requirements under different section numbers, so confirm in the adopted edition (IFC-2021 Ch. 33 ⚑).
- NFPA 51B raised its post-work fire watch from 30 min to 1 h in its 2019 edition (NFPA 51B-2019 Ch. 5 ⚑).
- The worker safety rule cited above is the general industry welding rule; construction sites fall under the construction safety rules in 29 CFR Part 1926, which have their own fire prevention requirements for welding and cutting.

### FM Global: approvals, data sheets, plan review and witness tests

Large data centers are very often insured by FM Global (the company now brands itself simply as FM), and its engineering requirements are written into many owners' OPRs. You need to know the two different things people mean by "FM", what the insurer does on a project, and what to do where its requirements and the code differ.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| FM Approvals | The testing and certification arm: it examines products against its own Approval Standards and lists those that pass as "FM Approved" | FM Approvals standards, by class number |
| FM Global data sheets | The insurer's engineering guidelines for how to protect a property; installation, design and maintenance recommendations | FM Global Property Loss Prevention Data Sheets |
| Legal status | Neither is law; they bind through the insurance relationship and through the owner's contract documents | Not a code requirement |
| When code and data sheet differ | Meet both: the code is the legal minimum, the data sheet is the owner's insurer's requirement | Project OPR |
| Conflicts in the fire code's eyes | The fire code governs over referenced standards; a stricter insurer requirement is still allowed | IFC-2024 §102.7.1 |
| Insurer on the notification list | The fire code's impairment steps include notifying the insurance carrier before a planned impairment and on restoration | IFC-2024 §901.7.4, §901.7.6 |

**FM Approvals versus FM Global data sheets**

| | FM Approvals | FM Global data sheets |
| --- | --- | --- |
| What it is | A product certification, like a listing | Design and installation guidance from the insurer |
| Applies to | A specific product model: a valve, sprinkler, pump, detector, wall panel, agent system | A facility, occupancy or hazard |
| Shown by | The approval mark on the product and its entry in the online Approval Guide | A data sheet number, such as 5-32 for data centers |
| Comparable to | A testing laboratory listing | An NFPA installation standard, but written from a property-loss viewpoint |
| Typical question | "Is this exact model FM Approved for this use?" | "Does this design meet the data sheet?" |

- A product can be FM Approved and still be installed in a way the data sheets do not accept; and a data sheet can call for FM Approved equipment where the code would accept any listed product.
- "Listed" and "FM Approved" are not the same thing: check the submittal for the specific approval the specification asks for.

**Data sheets you will meet on a data center**

| Data sheet | Subject |
| --- | --- |
| FM DS 5-32 ⚑ | Data centers and related facilities |
| FM DS 2-0 ⚑ | Installation of automatic sprinklers |
| FM DS 3-26 ⚑ | Sprinkler design for nonstorage occupancies |
| FM DS 3-7 ⚑ | Fire protection pumps |
| FM DS 3-10 ⚑ | Private fire service mains |
| FM DS 2-81 ⚑ | Fire protection system inspection, testing and maintenance, and impairments |
| FM DS 4-9 ⚑ | Clean agent (halocarbon and inert gas) systems |
| FM DS 5-48 ⚑ | Automatic fire detection |
| FM DS 5-33 ⚑ | Lithium-ion battery energy storage systems |
| FM DS 10-3 ⚑ | Hot work management |
| FM DS 1-0 ⚑ | Safeguards during construction, alteration and demolition |

**Sequence**

How the insurer takes part in a project:

1. Design: the owner or the design team sends drawings, calculations and product data to the insurer's plan review office before fabrication.
2. The insurer returns a letter: acceptance, or comments and recommendations against the data sheets.
3. The engineer of record answers each comment; accepted changes go into the BOD and the drawings; anything declined is the owner's decision, in writing.
4. Construction: the insurer's field engineer visits, and asks for notice of key acceptance tests.
5. Witnessed tests typically include underground flushing and hydrostatic tests, fire pump acceptance, sprinkler hydrostatic tests, pre-action trip tests, and gaseous system and enclosure integrity tests.
6. The field engineer reports the results; open recommendations are tracked like any other issue.
7. Operation: the site runs the insurer's impairment (Red Tag) and hot work permit systems, and the insurer makes periodic visits.

**The Red Tag Permit System**

- Purpose: make sure no fire protection impairment is forgotten, by tying a physical tag on the impaired valve or system to a permit and a notice to the insurer. ⚑
- Before a planned impairment: fill in the permit, take the precautions on it, notify the insurer, hang the red tag on the impaired equipment. ⚑
- During: work continuously, keep hot work and hazardous operations stopped in the area, keep the fire watch or temporary protection the permit calls for. ⚑
- After: restore and test the system (including a drain test after a control valve was closed), remove the tag, and notify the insurer that protection is restored. ⚑
- It sits alongside the fire code's impairment steps and the NFPA 25 program; one site procedure should satisfy all three (FM DS 2-81 ⚑).

**What goes wrong**

- The plan review letter arrives after pipe is fabricated, and its comments are treated as optional.
- A substituted product is listed but not FM Approved, and the specification required approval.
- The insurer was not told about a key test, did not witness it, and asks for it to be repeated.
- The AHJ approved the system, so the team assumes the insurer is satisfied; the open insurer recommendations surface at the first renewal visit.
- The contractor's impairment process is used during construction and the red tag system is never started, so the insurer has no record of impairments in an already-insured building.

**Judgment calls**

- The insurer wants more than code (for example a higher design density, or protection in a space the code exempts). It is not your decision or the contractor's: put the requirement, the cost and the risk in front of the owner, and record the answer.
- The insurer wants something the code does not allow. The code wins on legality; ask the engineer of record to find a design that satisfies both, or to seek an approved alternative from the AHJ.
- The data sheet cited in a comment has been revised since the design was accepted. Ask the insurer which revision the acceptance was based on, and get that in writing.
- The contractor says "FM never looks at that." Test to the documents anyway; the insurer's engineer is not the only reader of your record.

**Ask on site**

- Is the site FM-insured, and has the plan review acceptance letter been issued for each system?
- Who is the insurer's field engineer, and which tests do they want notice of, and how many days?
- Are the red tag and hot work permit kits on site, and who is trained to use them?
- Which open insurer recommendations is the owner tracking?

### Design review and submittal review

The engineer of record owns the design and its code compliance, the AHJ reviews it against the code before issuing a permit, and the insurer reviews it against its data sheets. The commissioning reviewer asks different questions: does the design meet the OPR and BOD, can every system be tested, operated and maintained as drawn, and do the systems agree with each other? A comment in a review log costs a line; the same problem found at functional testing costs a change order and a retest. (The general method is in the BCxP guide under *3C. Review project documents including feedback*; this topic is what to look for in fire and life safety.)

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Fire protection shop drawings | Submitted to show compliance with the code and the construction documents, approved before installation starts, and as complete as the installation standards require | IFC-2024 §106.2.2 |
| Applicant's responsibility | The applicant makes sure the construction documents carry every fire protection requirement and the shop drawings are complete and compliant | IFC-2024 §106.2.3 |
| Effect of the official's approval | It does not relieve the applicant of compliance with the code | IFC-2024 §106.2.4 |
| Changes during construction | Work that departs from the approved documents is resubmitted as amended construction documents | IFC-2024 §106.3 |
| Approved set | Kept on site while the work is in progress; the official keeps a set at least 180 days after completion | IFC-2024 §106.4 |
| Deferred submittals | Items the design professional in responsible charge lists as deferred (often the fire protection shop drawings) go through that professional to the building official and are not installed until approved | IBC-2024 Ch. 1 ⚑ |
| Sprinkler working plans and hydraulic calculations | Content list; submitted for approval before installation | NFPA 13-2025 Ch. 28 ⚑ |
| Fire alarm documentation | A minimum set where the AHJ requires documentation; design documents, shop drawings and completion documents only where another law, code or standard, or the project specifications, require them | NFPA 72-2025 §7.2, §7.3, §7.4, §7.5 |
| Notification circuit voltage drop | Calculations required for dc and ac appliance circuits | NFPA 72-2025 §18.3.7 |
| Approved | Acceptable to the AHJ | IFC-2024 Ch. 2 ⚑; NFPA 72-2025 Ch. 3 ⚑ |
| Listed | In a list published by an organization acceptable to the AHJ that evaluates products, inspects production periodically, and states that the product meets a standard or suits a stated purpose | IFC-2024 Ch. 2 ⚑; NFPA 72-2025 Ch. 3 ⚑ |
| Labeled | Carries the mark of such an organization, which inspects production, showing the product meets the standard | IFC-2024 Ch. 2 ⚑; NFPA 72-2025 Ch. 3 ⚑ |
| Compatibility | Devices powered from a control unit's circuits, and releasing devices, are listed for use with that control unit | NFPA 72-2025 Ch. 10 ⚑, Ch. 23 ⚑ |

**Who reviews what**

| Reviewer | Reviews against | Produces |
| --- | --- | --- |
| Engineer of record | Design intent, contract documents, codes | Submittal actions, RFI answers |
| AHJ | The adopted codes and standards | Approved plans, permit conditions |
| Insurer | Data sheets and its approval listings | A plan review letter with recommendations |
| Commissioning reviewer | OPR, BOD, Cx plan; testability, maintainability, coordination | A comment log; never an approval |

**What an FLS design review checks**

- OPR and BOD: each FLS requirement in the OPR has a design response in the BOD, the drawings and the specifications, including the insurer's requirements.
- Testability: inspector's test connections, at the far end of dry and pre-action systems; drains that can take full flow somewhere safe; a fire pump test header or flow meter loop and a way to forward-flow the backflow preventer; damper access doors; remote test stations for duct detectors; reachable aspirating detection test points; a doorway and adjoining space for the door-fan equipment; and a disconnect switch at each releasing panel, plus a way to prove each solenoid or actuator without discharging agent or filling pipe.
- Maintainability: valves, gauges, compressors, panels and batteries reachable without a lift over live racks or entry to an energized electrical room.
- Coordination: the cause-and-effect matrix and every discipline's sequences of operation agree (air handlers, dampers, EPO, elevators, doors, monitoring); one controlled matrix (see *OPR, BOD, Cx plan and Cx specifications*).
- Interlock type: the pre-action type matches the OPR and the insurer, and the design carries any penalties that come with it (see *Double-interlock trade-offs and design penalties* in Pre-action and the data hall).
- Water delivery and supervisory gas: system volume against the delivery time limits, air or nitrogen, and a supply that restores pressure in time (see *Trip test and water delivery time* and *Supervisory air or nitrogen: pressure, leakage and restoration*).
- Hydraulic margin: the sprinkler standard sets none; check the OPR's and insurer's margin and the flow test's age (see *Hydraulic calculations and design basis* in Sprinklers, underground and standpipes).
- Fire alarm calculations: secondary power, notification circuit voltage drop and circuit loading (see *Secondary power and battery calculations* in Fire alarm and communications).
- Clean agent: concentration, hold time, pressure venting and an enclosure that can pass a door-fan test once ceilings and floors close (see *Clean agent design concentration and safety limits* and *Inert gas, aerosol and pressure venting* in Gaseous, mist and aspirating detection).
- Detection against airflow: spacing reduced for the air change rate, detectors out of direct supply air, and listed for the air velocity (see *Smoke and heat detector selection, spacing and placement*).

**Sequence**

1. Schematic design: review the BOD's FLS narrative, code analysis and adopted editions against the OPR; confirm who the insurer is.
2. Design development: review layouts, risers, the first matrix and sequences, and the testability items above; confirm the insurer's plan review has started.
3. Construction documents (typically 90% and 100%): full review, including calculations and the commissioning sections of Divisions 01, 21 and 28; back-check earlier comments.
4. Before issue for construction: final back-check; unresolved comments go to the owner for a decision.
5. Log each comment: number, sheet or section, comment, basis (OPR item, code section and edition, or insurer document), priority, the designer's response and the back-check result. Close it only when the change is seen in the next issue.

**Submittal review**

- Product data: the exact model marked, with its listing or approval and that listing's limits (temperature, spacing, air velocity, voltage).
- Shop drawings and working plans: device counts, locations, zones, pipe sizes and valve locations match the design and the calculations.
- Calculations: hydraulic, battery, voltage drop, agent quantity and flow, venting and aspirating transport time.
- Compatibility documents: detectors and the initiating circuits, solenoids and actuators against the releasing panel's list, notification power supplies and synchronization.
- Listed is not approved: the AHJ approves, and a listing covers only its stated use. FM Approved is a certification by FM Approvals; where the insurer or the specification calls for it, a listing by another laboratory does not satisfy it, so check the Approval Guide for the exact model and arrangement (see *FM Global: approvals, data sheets, plan review and witness tests*).
- Substitutions go through the contract's substitution procedure and the engineer of record; check listing, compatibility, approval, hydraulics and the OPR, and resubmit to the AHJ if permit documents change (IFC-2024 §106.3).

**Review actions in common use** (wording varies by firm)

| Action | Meaning | Proceed? |
| --- | --- | --- |
| No exceptions taken | Conforms with the design intent | Yes |
| Make corrections noted | Minor corrections; no resubmittal unless requested | Yes, with the corrections |
| Revise and resubmit | Significant problems | Not for the affected items |
| Rejected | Does not meet the documents | No; a new submittal |
| For information only | Recorded, not reviewed | Not an approval |

The stamp is the engineer's contract action, not the AHJ's approval; its wording usually limits the review to general conformance and leaves the contractor responsible.

**What goes wrong**

- Installation starts before the AHJ approves the shop drawings, or the set on site is out of date.
- The fire alarm submittal's matrix differs from the design matrix.
- A substituted solenoid or detector is not on the panel's compatibility list.
- A product is listed, but not for this use (air velocity, concealed space, coil voltage).
- The specification required FM Approved; the submittal shows another listing only.
- The inspector's test outlet would flood a data hall, so the full-flow test never happens.
- The calculations rest on an old flow test, and the margin is gone.
- "Will comply" responses are never back-checked.

**Ask on site**

- Which submittals does the Cx plan send to the commissioning reviewer, and with what turnaround?
- Has the AHJ approved each set of shop drawings, and is that set on site?
- Which products must be FM Approved?

### Lockout/tagout and NFPA 70E electrical safety

A data center puts the commissioning engineer beside switchgear, UPS modules and batteries fed from several directions at once. Two sets of rules apply: the OSHA regulations, which bind the employer, and NFPA 70E, the consensus standard most owners write into contracts and site programs. The Cx engineer usually witnesses rather than switches, but standing inside a boundary is exposure. This topic helps you spot an unsafe test; it qualifies nobody for electrical work.

**Key facts: OSHA**

| Fact | Value | Citation |
| --- | --- | --- |
| Energy control program | Procedures, training and periodic inspections, so equipment is isolated and made inoperative before servicing | 29 CFR §1910.147(c)(1) |
| Lock or tag | A lock wherever the device can take one, unless tagout is shown to give full protection; isolating devices on equipment installed or overhauled after January 2, 1990 must accept a lock | 29 CFR §1910.147(c)(2) |
| Devices | Durable, standardized by color, shape or size, substantial (tag ties hold at least 50 lb), identify who applied them | 29 CFR §1910.147(c)(5)(ii) |
| Periodic inspection | At least annually, by an authorized employee not using that procedure; certified | 29 CFR §1910.147(c)(6) |
| Training | Authorized, affected and other employees trained to their roles; retrained after changes | 29 CFR §1910.147(c)(7) |
| Someone else's lock | Only under a documented procedure: confirm they are off site, try to reach them, tell them before they resume | 29 CFR §1910.147(e)(3) |
| Outside contractors | Host and contractor tell each other their procedures | 29 CFR §1910.147(f)(2) |
| Group lockout | One authorized employee responsible; each worker adds a personal lock to the group device or lockbox | 29 CFR §1910.147(f)(3) |
| Shift change | Orderly transfer keeps protection continuous | 29 CFR §1910.147(f)(4) |
| Scope | Excludes construction, and electrical work on utilization equipment, which the electrical subpart covers | 29 CFR §1910.147(a)(1)(ii) |
| De-energize first | Unless that adds hazards (deactivating emergency alarm systems is an example given) or is infeasible | 29 CFR §1910.333(a)(1) |
| Electrical lockout | A 1910.147 procedure serves if it covers electrical hazards, adds a second measure wherever a tag is used without a lock, and tests the parts before work | 29 CFR §1910.333(b)(2) |
| Control devices | Push buttons, selector switches and interlocks are never the only means of de-energizing | 29 CFR §1910.333(b)(2)(ii)(B) |
| Verify dead | A qualified person confirms the equipment cannot restart and tests the parts, including for induced voltage and backfeed; over 600 V the tester is checked before and after | 29 CFR §1910.333(b)(2)(iv) |
| Construction | De-energized circuits made inoperative and tagged wherever they can be energized | 29 CFR §1926.417 |

Construction electrical work falls under Part 1926 Subpart K, whose work-practice sections are 1926.416 and 1926.417 (29 CFR §1926.400). Site programs usually apply one lockout standard to everyone.

**Sequence** (29 CFR §1910.147(d))

1. Prepare: know each energy type, its magnitude and how to control it.
2. Shut the equipment down normally.
3. Operate every energy isolating device.
4. Apply locks and tags.
5. Relieve or restrain stored energy; keep checking if it can reaccumulate.
6. Verify isolation before work starts.

To release (29 CFR §1910.147(e)), inspect the area, account for everyone, have each person remove their own device, and notify those affected. To test mid-job, clear the area, remove the devices, energize and test, then de-energize and relock (29 CFR §1910.147(f)(1)).

**Key facts: NFPA 70E (2027 edition)**

| Fact | Value | Citation |
| --- | --- | --- |
| Electrically safe work condition (ESWC) | At 50 V or more, required before work inside the limited approach boundary or interaction that raises arc flash likelihood | NFPA 70E-2027 §110.2(B) |
| Exceptions | Normal operation of sound, closed equipment; operating a disconnect; infeasibility; greater hazard; under 50 V | NFPA 70E-2027 §110.2(B) |
| Energized work | Qualified persons, a permit, shock and arc flash risk assessments | NFPA 70E-2027 §130.2(A)(1) ⚑ |
| Permit contents | Equipment, task, justification, work practices, both risk assessments, keeping unqualified people out, job briefing, approval | NFPA 70E-2027 §130.3(B) |
| No permit | Testing, troubleshooting, voltage measuring; thermography and visual inspection outside the restricted approach boundary | NFPA 70E-2027 §130.3(C) |
| Additional person | Where the permit calls for shock or arc flash PPE: one more person trained in emergency response, outside the limited approach or arc flash boundary, whichever is larger | NFPA 70E-2027 §130.2(A)(2) |
| Complex lockout | Several sources, crews, employers, disconnects or work periods: written plan, person in charge | NFPA 70E-2027 §120.5(A)(5) |
| Retest | When circuit conditions change or the job is left unattended | NFPA 70E-2027 §120.5(B)(6) |
| Qualified person | Trained in the equipment, its hazards, approach distances and test instruments; qualified task by task; retrained at least every 3 years | NFPA 70E-2027 §110.4(A)(2), §110.4(A)(4) |
| Unqualified persons | Inside the limited approach boundary only when advised and escorted; never inside the restricted one | NFPA 70E-2027 §130.4(F)(3) ⚑ |
| Arc flash boundary | Where incident energy falls to 1.2 cal/cm²; arc-rated clothing wherever exposure can reach that level | NFPA 70E-2027 Art. 100, §130.7(C)(6) |
| PPE selection | Incident energy analysis or the PPE category method, not both on one piece of equipment | NFPA 70E-2027 §130.5(F)(1), §130.5(F)(2) |
| Incident energy analysis | Accounts for protective device clearing time; reviewed at least every 5 years | NFPA 70E-2027 §130.5(G) |
| Equipment label | Nominal voltage, arc flash boundary, and either incident energy with working distance or PPE category (not both); owner responsible | NFPA 70E-2027 §130.5(H) |
| PPE category minimum arc ratings | 1: 4 cal/cm²; 2: 8; 3: 25; 4: 40 | NFPA 70E-2027 Table 130.7(C)(15)(c) |
| Battery hazard thresholds | 50 V and 5 mA ac; 100 V and 40 mA dc; 1000 W short-circuit power | NFPA 70E-2027 §360.3(A) |
| Battery arc flash assessment | Battery systems at 150 V or more | NFPA 70E-2027 §360.3(B)(4)(a)(1) |

**Establishing an ESWC** (NFPA 70E-2027 §120.6)

1. Find every source from current drawings, diagrams and tags.
2. Interrupt the load, then open the disconnect for each source.
3. Where possible, see the blades open or the breaker racked out.
4. Release stored electrical energy; block stored mechanical energy.
5. Apply locks and tags under the documented procedure.
6. Test each phase conductor at each point of work, phase to phase and phase to ground, with a rated tester checked on a known source before and after.
7. Ground where induced voltage or stored energy is possible.

**Shock approach boundaries** (fixed circuit parts)

| Nominal voltage | Limited approach | Restricted approach | Citation |
| --- | --- | --- | --- |
| 50–150 V ac | 3 ft 6 in | Avoid contact | NFPA 70E-2027 Table 130.4(E)(a) |
| 151–750 V ac | 3 ft 6 in | 1 ft 0 in | NFPA 70E-2027 Table 130.4(E)(a) |
| 50–300 V dc | 3 ft 6 in | Avoid contact | NFPA 70E-2027 Table 130.4(E)(b) |
| 301 V–1 kV dc | 3 ft 6 in | 1 ft 0 in | NFPA 70E-2027 Table 130.4(E)(b) |

**In a data center**

- Isolate every source: utility, generators, UPS output, batteries, static transfer switches and backfeed paths.
- UPS capacitors and battery buses stay charged after isolation.
- Follow the site lockout program and the approved method of procedure, add a personal lock to the group lockbox when exposed, and switch nothing without the site's authorization.
- FLS work touching energized gear: fire pump controllers, transfer switch tests, shunt trip and EPO circuits, elevator shunt trip relays, fire alarm power supplies (see *EPO and IT equipment power-down* and *Fire alarm power and fire alarm circuits* in Emergency power and electrical interfaces).

**What goes wrong**

- The lock goes on a control switch, not the disconnect.
- One source is locked out and the bus is fed back through a UPS bypass or tie breaker.
- The tester was never proved on a known source, so a dead meter reads dead.
- A fire alarm relay test fires a shunt trip while an electrician is in the panel.
- Labels predate a change to the distribution system.

**Judgment calls**

- A fire alarm panel can nearly always be de-energized under an impairment with a fire watch (see *Impairments, fire watch and system shutdowns*), so losing the alarm rarely justifies live work on it.
- If the method of procedure does not show every source, stop and ask.

**Edition notes**

- The 2027 edition moved the energized work permit from 130.2 to 130.3 and the battery article from 320 to 360; the ESWC process stays at 120.6 (NFPA 70E-2024 §130.2(B) ⚑, §120.6 ⚑, Art. 320 ⚑).
- OSHA requires the before-and-after tester check over 600 V; NFPA 70E requires it at every voltage.

### To verify: Cx process and integrated testing

- [ ] Scope and application statement, and where NFPA 3 says it applies only when required — NFPA 3-2027 Ch. 1 (section not confirmed; edition not seen)
- [ ] Definitions of OPR, BOD and fire commissioning agent — NFPA 3-2027 Ch. 3 (section not confirmed)
- [ ] The four phases and the planning-phase task list; which chapter holds team roles and qualifications — NFPA 3-2027 Ch. 4 and Ch. 5 (section not confirmed; chapter layout may differ from 2024)
- [ ] Commissioning documentation list — NFPA 3-2027 Ch. 7 (section not confirmed)
- [ ] Scope: end-to-end integration only, not individual system tests — NFPA 4-2027 Ch. 1 (section not confirmed)
- [ ] Definition and duties of the integrated testing agent — NFPA 4-2027 Ch. 3 and Ch. 4 (section not confirmed)
- [ ] Required contents of the integrated test plan — NFPA 4-2027 Ch. 4 (section not confirmed)
- [ ] Test methods: real inputs, observed outputs, loss-of-power scenarios — NFPA 4-2027 Ch. 5 (section not confirmed)
- [ ] Test frequencies: initial, periodic per the plan, and after modifications; whether NFPA 4 itself states any fixed interval — NFPA 4-2027 Ch. 6 (value and section not confirmed)
- [ ] Integrated test documentation and retention — NFPA 4-2027 Ch. 7 (section not confirmed)
- [ ] Fire alarm documentation list (record of completion, record drawings, software) — NFPA 72-2025 Ch. 7 (section not confirmed)
- [ ] Fire alarm impairment notification rules — NFPA 72-2025 Ch. 10 (section not confirmed)
- [ ] The more-than-10 h in 24 h threshold, whether the hours are counted cumulatively within the 24 h period, the list of measures, and what the 2026 edition added — NFPA 25-2026 Ch. 15 and NFPA 25-2023 Ch. 15 (value and section not confirmed; edition difference)
- [ ] Outage-duration thresholds for alarm and sprinkler systems — NFPA 101-2024 Ch. 9 (value and section not confirmed)
- [ ] The 35 ft rule, the 1 h post-work fire watch and further monitoring, and the permit authorizing individual's duties — NFPA 51B-2024 Ch. 4 and Ch. 5 (value and section not confirmed)
- [ ] That the 1 h fire watch first appeared in the 2019 edition — NFPA 51B-2019 Ch. 5 (edition difference)
- [ ] Fire prevention program manager requirement and its chapter — NFPA 241-2027 Ch. 4 (section not confirmed; edition not seen)
- [ ] Older fire code numbering for administrative sections (inspections, records) — IFC-2021 Ch. 1 (edition difference)
- [ ] Older fire code numbering for the construction chapter (site safety plan, fire watch, water supply, standpipes) — IFC-2021 Ch. 33 (edition difference)
- [ ] Older building code numbering for firestop special inspection and when the Group R trigger was added — IBC-2021 Ch. 17 (edition difference)
- [ ] Data sheet titles and current revision dates for every FM data sheet listed — FM DS 5-32, 2-0, 3-26, 3-7, 3-10, 2-81, 4-9, 5-48, 5-33, 10-3, 1-0 (revision not confirmed)
- [ ] Interlock functional-testing expectations for data centers — FM DS 5-32 (section not confirmed)
- [ ] Red Tag Permit System purpose and steps (before, during, after), the precautions expected during an impairment, and where the impairment guidance sits — FM DS 2-81 (steps and section not confirmed)
- [ ] Hot work fire watch and monitoring periods (1 h plus up to 3 h, varying by construction and occupancy) — FM DS 10-3 (value not confirmed)
- [ ] Expectations for protection during construction — FM DS 1-0 (section not confirmed)
- [ ] Deferred submittals: listed by the design professional in responsible charge, reviewed by them, and not installed until the building official approves — IBC-2024 Ch. 1 (section not confirmed)
- [ ] Sprinkler working plans and hydraulic calculations: content and approval before installation — NFPA 13-2025 Ch. 28 (section not confirmed)
- [ ] Definitions of approved, listed and labeled — IFC-2024 Ch. 2 and NFPA 72-2025 Ch. 3 (section not confirmed)
- [ ] Compatibility listing of detectors, appliances and releasing devices with the control unit — NFPA 72-2025 Ch. 10 and Ch. 23 (section not confirmed)
- [ ] Conditions for energized work: qualified persons, work permit, shock and arc flash risk assessments — NFPA 70E-2027 Art. 130 (section 130.2(A)(1) seen only in the first draft)
- [ ] Unqualified persons inside the limited approach boundary only when advised and escorted — NFPA 70E-2027 Art. 130 (section 130.4(F)(3) seen only in the first draft)
- [ ] 2024 numbering of the work permit (130.2), the ESWC process (120.6) and the battery article (320) — NFPA 70E-2024 Art. 120, Art. 130 and Art. 320 (seen only in first-draft revision headers; edition difference)
- [ ] Every 2027 section and table number in the lockout topic, and that 2027 is the edition in force — NFPA 70E-2027 (checked against the second-draft ballot; the NFPA document page was unavailable)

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

## Sprinklers, underground and standpipes

Sprinkler, underground and standpipe acceptance proves the piping is clean and tight under pressure and the water gets where it is needed.

In a data center the wet-pipe and dry-pipe systems protect the offices, corridors, loading dock, storage, mechanical and electrical support spaces and generator enclosures, and the same underground main, risers and control valves feed the pre-action systems over the data halls. This area covers the path of the water from the street to the sprinkler: the private fire service main and hydrants, the flow test and the hydraulic calculation that depends on it, wet and dry system acceptance, sprinkler layout, standpipes and the fire department connection (FDC), valves and backflow preventers, and the inspection, testing and maintenance (ITM) baseline you hand over. Pre-action valves and data hall protection are in Pre-action and the data hall; fire pumps and tanks are in Fire pumps and water tanks; waterflow and tamper signals at the panel are in Fire alarm and communications; impairment handling is in Cx process and integrated testing.

### Underground mains: flushing, hydrostatic testing and restraint

The private fire service main is buried once and feeds every system on the site, so its tests are the only chance to prove it is clean, tight and restrained. Rocks and construction debris left in an unflushed main end up in the alarm valves, pre-action valves and sprinkler orifices of a finished building. NFPA 24 is the installation standard for private mains (IFC-2024 §507.2.1); NFPA 13 repeats the same underground rules for the piping that feeds a sprinkler system.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Flushing velocity the flow table is built on | 10 ft/s | NFPA 24-2025 Ch. 10 ⚑; NFPA 24-2013 Table 10.10.2.1.3 |
| Flushing flow, 4 in. pipe | 390 gpm | NFPA 24-2025 Ch. 10 ⚑; NFPA 24-2013 Table 10.10.2.1.3 |
| Flushing flow, 6 in. pipe | 880 gpm | NFPA 24-2025 Ch. 10 ⚑; NFPA 24-2013 Table 10.10.2.1.3 |
| Flushing flow, 8 in. pipe | 1,560 gpm | NFPA 24-2025 Ch. 10 ⚑; NFPA 24-2013 Table 10.10.2.1.3 |
| Flushing flow, 10 in. pipe | 2,440 gpm | NFPA 24-2025 Ch. 10 ⚑; NFPA 24-2013 Table 10.10.2.1.3 |
| Flushing flow, 12 in. pipe | 3,520 gpm | NFPA 24-2025 Ch. 10 ⚑; NFPA 24-2013 Table 10.10.2.1.3 |
| Flushing duration | No fixed time: flush until the discharge runs clear | NFPA 24-2025 Ch. 10 ⚑ |
| Where the supply cannot reach the table flow | The system demand flow including hose, or the most the supply can deliver, is accepted | NFPA 24-2025 Ch. 10 ⚑ |
| Hydrostatic test pressure | 200 psi, or 50 psi above working pressure, whichever is greater | NFPA 13-2025 Ch. 6 ⚑; NFPA 13-2022 §6.10.2.2.1 |
| Hydrostatic test duration | 2 h, with the pressure held within 5 psi of the test pressure | NFPA 13-2025 Ch. 6 ⚑; NFPA 13-2022 §6.10.2.2.1 |
| Hydrostatic pass criterion | Gauge loss of less than 5 psi, or no visible leakage | NFPA 13-2025 Ch. 6 ⚑; NFPA 13-2022 §6.10.2.2.2 |
| Section that holds the underground hydrostatic test in the older private mains standard | Section 10.10.2.2 | NFPA 24-2025 Ch. 10 ⚑; NFPA 24-2019 §10.10.2.2 |
| Backfill before the hydrostatic test | Trench backfilled between joints so the pipe cannot move; joints left exposed where the AHJ wants to see them | NFPA 24-2025 Ch. 10 ⚑ |
| Minimum depth of cover | 2.5 ft, and at least 1 ft below the frost line | NFPA 24-2025 Ch. 10 ⚑ |
| Depth of cover under driveways | 3 ft | NFPA 24-2025 Ch. 10 ⚑ |
| Depth of cover under railroad tracks | 4 ft | NFPA 24-2025 Ch. 10 ⚑ |

The underground criterion is not the aboveground one. A buried main passes on either measure in the row above: a gauge loss under 5 psi over the 2 h, or no visible leakage at the joints left exposed. Most joints are buried, so in practice the 5 psi gauge reading decides. Aboveground sprinkler piping is a different test with a stricter criterion, no gauge drop and no visible leak; see *Wet-pipe acceptance: hydrostatic test, alarms and main drain*. ⚑

**Allowable leakage.** Where make-up water is measured during the 2 h test (pumped in from a calibrated container to hold the test pressure), the amount allowed comes from a formula based on pipe length, diameter and test pressure (NFPA 24-2025 Ch. 10 ⚑). L is the allowable make-up water in gal/h, S the length of pipe tested in ft, D the nominal pipe diameter in inches and P the average test pressure in psi (gauge):

```latex
L = \frac{S \, D \, \sqrt{P}}{148{,}000}
```

Example: 1,000 ft of 8 in. main tested at 200 psi allows 1,000 × 8 × 14.14 ÷ 148,000 = 0.76 gal/h, about 1.5 gal over the 2 h test. ⚑

**Thrust blocks and joint restraint.** Water pushing on every bend, tee, dead end, reducer, valve and hydrant tries to pull unrestrained push-on joints apart. The standard gives two ways to hold the pipe: concrete thrust blocks bearing on undisturbed soil, or a restrained joint system such as mechanical joint restraint glands, rods and clamps, or locking gaskets (NFPA 24-2025 Ch. 10 ⚑). The force on a bend, used to size a block, is basic hydraulics, where T is thrust in lb, P the pressure in psi, A the pipe cross-sectional area in in² and θ the bend angle:

```latex
T = 2 \, P \, A \, \sin\!\left(\frac{\theta}{2}\right)
```

- A thrust block is sized on the test pressure, not the normal pressure, and on the bearing strength of the actual soil.
- Rods, clamps and bolts are coated against corrosion after installation and before backfill (NFPA 24-2025 Ch. 10 ⚑).
- A block must leave the joint and its bolts accessible, not encase them.
- The riser stub into the building (the lead-in) needs its own restraint: it is a 90° bend at the end of a run.

**How it's tested**

1. Check the approved underground drawings, the pipe and fitting submittals (listed for fire service and the pressure class) and the depth of cover against the frost depth.
2. Inspect before backfill: bedding, joint assembly, restraint at every change of direction, coating on rods and clamps, and thrust blocks poured against undisturbed soil and cured.
3. Have the trench backfilled between joints, or fully where the AHJ allows, so the pipe cannot move under pressure. ⚑
4. Fill slowly from the low end, bleed air at hydrants and high points, and let the line stand so cement-lined pipe absorbs water before the test clock starts.
5. Flush each section: through hydrants and through the lead-in with a full-size flushing connection and hoses or a diffuser, at the table flow for the pipe size, until the water runs clear. ⚑
6. Measure the flushing flow with a pitot gauge or a calibrated flow device and record how the flow was obtained, so the flow claimed is the flow achieved.
7. Pressurize to 200 psi, or 50 psi above working pressure if that is more, measured at the lowest point of the section under test. ⚑
8. Hold for 2 h; record start and finish pressures and any make-up water, and walk the exposed joints. ⚑
9. Operate every hydrant fully open and closed under pressure, and check that the barrel drains; operate every control valve through its full travel and leave it open.
10. Obtain the signed contractor's material and test certificate for underground piping before the sprinkler contractor connects the riser.

Order of the two tests: flushing first, then the hydrostatic test, is the default in this guide and the usual practice, and some AHJ checklists require it. The standard requires the main and the lead-in to be flushed before they are connected to the system piping, and it lists flushing ahead of the hydrostatic test; whether it fixes the order between the two is not confirmed here, so follow the AHJ's sequence where it differs. ⚑

**The contractor's material and test certificate for underground piping.** This is the record form printed in the standard: pipe types and class, joint type, whether joints are restrained, the flushing flow and how it was measured, through which openings, the hydrostatic pressure and duration, the measured leakage against the allowable, the number of hydrants and that all operated, and that control valves were left open, with signatures of the installer and the owner's representative (NFPA 24-2025 Ch. 10 ⚑).

**What goes wrong**

- Flushing through a 2 in. drain or a single 2½ in. hose: the flow is a fraction of the table value and debris stays in the pipe. Fix: flush through a full-size opening with enough hoses, and measure the flow.
- The riser was connected before flushing: debris is now in the system valve and the cross mains. Fix: disconnect, flush the lead-in, and inspect and clean the valve and strainers.
- Hydrostatic test run against a closed gate valve or a backflow preventer: the valve seeps and the test "fails", or the test only proves the valve. Fix: test against blind flanges or test caps.
- Pressure creeps up or down with sun and temperature on exposed pipe. Fix: test at a steady time of day and read the criterion (less than 5 psi) with a calibrated gauge. ⚑
- Thrust block poured against backfill, or missing at the lead-in: the joint separates during the test or the first pump start. Fix: excavate, restrain correctly and retest.
- Depth of cover less than the frost depth at a regraded area. Fix: lower the pipe or get an engineered alternative approved before winter.

**Judgment calls**

- The contractor says the municipal supply cannot reach 10 ft/s in a 12 in. main (3,520 gpm). The standard accepts less where the table flow is not attainable, but ask for the measured flow, and consider a temporary pump or flushing with the fire pump once it is commissioned: a low-velocity flush moves sand, not stones. ⚑
- The contractor says the test passed but there is no gauge calibration record or no witness. An unwitnessed test is a claim, not a record: repeat the 2 h test with the AHJ or owner's representative present. The fire code official is to be notified before acceptance tests (IFC-2024 §901.5).
- The test failed once and "passed" after pumping more water in. Make-up water is only acceptable when it is measured against the leakage allowance; otherwise find the leak. ⚑
- The underground was installed by a site utility contractor, not the sprinkler contractor. The interface is usually a flange 5 ft outside the building or 1 ft above the floor: confirm who flushes and tests each side and that both certificates exist.

**FM Global**

- FM DS 3-10 ⚑ covers private fire service mains for insured sites and calls for FM Approved pipe, fittings, valves and hydrants.
- Insured sites usually loop the main around the building with sectional valves so a break takes out one leg, not the whole site; confirm the loop and valve spacing against FM DS 3-10 ⚑ and the insurer's plan review letter.
- The insurer's field engineer may want to witness the flush and the hydrostatic test; schedule them like an AHJ witness test.

**Ask on site**

- Who installed the underground, and where exactly does their scope stop and the sprinkler contractor's start?
- Where are the signed underground certificates, and what flushing flow was measured, by what method?
- Is every bend and the lead-in restrained by blocks or by restrained joints, and are there photos before backfill?
- What is the local frost depth and what cover was actually achieved?

**Edition notes**

- The private mains standard was reorganized in recent editions; the older section numbers printed above (NFPA 24-2019 §10.10.2.2; NFPA 24-2013 Table 10.10.2.1.3) may not match the 2025 edition.
- The sprinkler standard repeats the underground rules in its Chapter 6 from the 2019 edition on (NFPA 13-2022 §6.10.2.2.1); in the 2016 and earlier editions they sat in Chapter 10.

### Hydrants, fire flow and flow testing

Hydrants give the fire department its water, and the hydrant flow test gives the designer the supply curve that every hydraulic calculation on the project leans on. A wrong or stale flow test undermines every system downstream.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| A water supply able to deliver the required fire flow is required for new buildings | Approved supply | IFC-2024 §507.1 |
| How the required fire flow is set | By an approved method (commonly Appendix B, only where the jurisdiction adopted it) | IFC-2024 §507.3 |
| Fire flow test for the code official | Official notified beforehand; test witnessed or documented before final approval | IFC-2024 §507.4 |
| On-site hydrants and mains needed when part of the building is farther than this from a street hydrant | 400 ft | IFC-2024 §507.5.1 |
| Same trigger for a building sprinklered throughout | 600 ft | IFC-2024 §507.5.1 |
| Hydrant near the FDC of a building with standpipes | Within 100 ft | IFC-2024 §507.5.1.1 |
| Clear space around a hydrant | 3 ft | IFC-2024 §507.5.5 |
| Private hydrants | Inspected annually and after each use; flow tested and maintained annually | IFC-2024 §507.5.3 |
| Minimum residual pressure the fire flow is rated at | 20 psi | NFPA 291-2025 Ch. 4 ⚑; NFPA 291-2022 §4.2.2 |
| Minimum pressure drop for a valid test | Residual at least 10% below static | NFPA 291-2025 Ch. 4 ⚑; NFPA 291-2022 §4.4.6 |
| Same criterion in the 2019 edition | A 25% drop, or the full fire demand flowing | NFPA 291-2019 §4.3.6 |
| When to test | At a time of peak demand on the water system | NFPA 291-2025 Ch. 4 ⚑; NFPA 291-2022 §4.3.1 |
| Pitot readings to avoid | Below 10 psi, where possible (in practice a smaller outlet raises the reading) | NFPA 291-2025 Ch. 4 ⚑; NFPA 291-2022 §4.8.6 |
| Public hydrant flow test interval | Every 5 years | NFPA 291-2025 Ch. 4 ⚑; NFPA 291-2022 §4.15.1 |
| Fire flow reduction for a building sprinklered throughout | To 25% of the table value, but not below 1,000 gpm | IFC-2024 Appendix B ⚑ |
| Flow test age for a sprinkler design | Taken within 12 months before the working plans are submitted, unless the AHJ approves otherwise | NFPA 13-2025 Ch. 5 ⚑ |

**Discharge from a pitot reading.** Q is flow in gpm, c the outlet coefficient, d the outlet diameter in inches and p the pitot pressure in psi (NFPA 291-2025 Ch. 4 ⚑; NFPA 291-2022 §4.9.3). The standard prints the constant as 29.83 or 29.84 depending on edition.

```latex
Q = 29.83 \, c \, d^{2} \sqrt{p}
```

- Coefficient c is about 0.90 for a smooth, rounded outlet, 0.80 for a square, sharp-edged outlet and 0.70 for an outlet that projects into the barrel (NFPA 291-2025 Ch. 4 ⚑).
- Measure the outlet diameter; do not assume it.

**Flow available at 20 psi.** Q_R is the flow at the residual pressure you want, Q_F the total test flow, h_r the drop from static to the wanted residual and h_f the drop measured in the test (NFPA 291-2025 Ch. 4 ⚑; NFPA 291-2022 §4.12.1.2):

```latex
Q_R = Q_F \times \left(\frac{h_r}{h_f}\right)^{0.54}
```

Example: static 70 psi, residual 55 psi at 1,200 gpm. Q at 20 psi = 1,200 × (50 ÷ 15)^0.54 = 1,200 × 1.92 = about 2,300 gpm. ⚑

**Hydrant color coding.** The marking scheme is a recommendation, shared with the water works industry, and applies only where the water authority uses it (NFPA 291-2025 Ch. 5 ⚑; NFPA 291-2022 §5.1). Tops and nozzle caps are painted by capacity (NFPA 291-2022 §5.2.1.2).

| Class | Rated capacity at 20 psi residual | Cap and bonnet color | Citation |
| --- | --- | --- | --- |
| AA | 1,500 gpm or more | Light blue | NFPA 291-2025 Ch. 5 ⚑; NFPA 291-2022 §5.1 |
| A | 1,000 to 1,499 gpm | Green | NFPA 291-2025 Ch. 5 ⚑ |
| B | 500 to 999 gpm | Orange | NFPA 291-2025 Ch. 5 ⚑ |
| C | Under 500 gpm | Red | NFPA 291-2025 Ch. 5 ⚑; NFPA 291-2022 §5.1 |

**How it's tested**

1. Get permission from the water authority and notify the code official and the alarm monitoring company; plan where the water will go.
2. Pick the residual (test) hydrant nearest the site connection and one or more flow hydrants downstream of it, so the water flows past the test hydrant.
3. Put a cap gauge on the test hydrant, open it fully, bleed the air and record the static pressure.
4. Open the flow hydrant fully, one outlet at a time, until the residual drop is big enough to be valid.
5. Read the pitot pressure with the blade in the center of the stream, half a diameter from the outlet, and read the residual at the test hydrant at the same moment.
6. Close the flow hydrant slowly to avoid water hammer, then recheck static.
7. Calculate the flow, and record date, time, hydrant locations and elevations, main size, static, residual, pitot, outlet size and coefficient.

**Reading a flow test into a supply curve**

- Plot two points on N^1.85 graph paper: static pressure at 0 gpm, and residual pressure at the test flow; the straight line through them is the supply curve.
- The curve is valid at the test hydrant's location and elevation: correct for elevation (0.433 psi per ft) and friction loss between there and the base of the riser.
- Adjust the curve for seasonal and daily pressure swings using the water authority's data (IFC-2024 §903.3.5).
- Plot the system demand point (flow including hose, and pressure) on the same graph: it must sit below the supply curve.
- With a fire pump, the supply curve at the pump discharge is the city curve plus the pump curve; see *Pump curves, rated points and the affinity laws* in Fire pumps and water tanks.

**What goes wrong**

- The flow hydrant was upstream of the test hydrant, or on a different main: the residual does not represent the supply to the site.
- Too little flow: a 2 psi drop on a 70 psi static gives a curve that can be drawn almost anywhere.
- The test was run at 2 a.m. with full tanks, and the design has no allowance for daytime demand.
- A flow test several years old was reused after the area was built out.
- Hydrant outlets face the wrong way, sit too low for a hose wrench swing, or lack vehicle protection (IFC-2024 §507.5.6).

**Judgment calls**

- Is the fire flow a sprinkler design number? No. Fire flow is the fire department's hose water for the site, set by the fire code; sprinkler demand comes from the sprinkler standard. Both have to be met, but they are different calculations.
- A water authority's computer model is sometimes offered in place of a field test. It can be acceptable to the AHJ, and it can be more conservative, but ask what demand condition it models.
- If the available flow at 20 psi falls short of the required fire flow, the fixes are a bigger or looped main, a tank and pump, or an approved reduction; it is a design-stage problem, so check it early. ⚑

**FM Global**

- FM calls for a current water supply test and usually asks that it be repeated on a set cycle; FM Approved flow test equipment is examined to read within ±2% of full scale (FM Class 1046 (Nov 2024) §4.1).
- FM sets its own hose stream allowances and durations by occupancy in FM DS 3-26 ⚑ and the occupancy data sheets, which can exceed the fire code's.

**Ask on site**

- When and where was the flow test done, at what time of day, and who witnessed it?
- Has the designer adjusted the curve for fluctuation and elevation, and by how much?
- Did the jurisdiction adopt the fire-flow and hydrant-spacing appendices?

### Wet-pipe acceptance: hydrostatic test, alarms and main drain

Acceptance of a wet-pipe system proves three things: the piping holds pressure, flowing water raises an alarm, and the supply at the riser is what the design assumed. Acceptance tests are run to the installation standard and the code official is notified first (IFC-2024 §901.5); the space cannot be occupied until the systems are tested and approved (IFC-2024 §901.5.1).

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Hydrostatic test pressure | 200 psi | NFPA 13-2025 Ch. 29 ⚑; NFPA 13-2022 §29.2.1.1 |
| Hydrostatic test duration | 2 h without loss | NFPA 13-2025 Ch. 29 ⚑; NFPA 13-2022 §29.2.1.1 |
| How loss is judged | A drop in gauge pressure or visible leakage | NFPA 13-2025 Ch. 29 ⚑; NFPA 13-2022 §29.2.1.2 |
| Where normal working pressure is above 150 psi | Test at 50 psi above working pressure | NFPA 13-2025 Ch. 29 ⚑; NFPA 13-2022 §29.2.1.3 |
| Where the test pressure is read | At the low point of the system or zone under test | NFPA 13-2025 Ch. 29 ⚑; NFPA 13-2022 §29.2.1.6 |
| FDC piping | Hydrostatically tested with the system | NFPA 13-2025 Ch. 29 ⚑; NFPA 13-2022 §29.2.1.8 |
| Cold weather | An interim air test is allowed; the water test is still owed | NFPA 13-2025 Ch. 29 ⚑; NFPA 13-2022 §29.2.1.5 |
| Interim air test | 40 psi for 24 h; fix leaks that lose more than 1.5 psi | NFPA 13-2025 Ch. 29 ⚑; NFPA 13-2022 §29.2.2 |
| Modification to an existing system | Tested at system working pressure | NFPA 13-2025 Ch. 30 ⚑; NFPA 13-2022 §30.8.1 |
| Modification affecting more than 20 sprinklers | New work isolated and tested at 200 psi for 2 h | NFPA 13-2025 Ch. 30 ⚑; NFPA 13-2022 §30.8.1.1 |
| Flow that must operate the waterflow alarm | The flow of one sprinkler of the smallest orifice installed | IFC-2024 §903.4.3 |
| Local waterflow alarm | Sounds within 5 min of flow starting at the inspector's test connection and keeps sounding until flow stops | NFPA 13-2025 Ch. 29 ⚑ |
| Waterflow signal at the fire alarm control unit | Within 90 s of flow | NFPA 72-2025 Ch. 17 ⚑ |
| Vane-type waterflow switch sensitivity (approval criterion) | Operates at a flow between 4 and 20 gpm | FM Class 1042 (May 2024) §4.5 |
| Vane-type waterflow switch retard (approval criterion) | Adjustable from instant up to 120 s maximum | FM Class 1042 (May 2024) §3.2.3 |
| Exterior waterflow alarm | Audible and visual device on the outside of the building for each system | IFC-2024 §903.4.3 |
| Main drain test at acceptance | Drain opened until pressure stabilizes; static and residual recorded | NFPA 13-2025 Ch. 29 ⚑ |
| Spare sprinklers | At least 6, with a wrench for each type, in a cabinet | NFPA 13-2025 Ch. 16 ⚑ |

**How it's tested**

1. Prerequisites: approved shop drawings and calculations on site, the signed underground certificate, piping complete and hung, sprinklers or plugs installed, and ceilings open where joints must be seen.
2. Walk the system against the drawings: pipe sizes, hanger spacing, sway bracing where required, sprinkler type and temperature rating, and obstructions.
3. Notify the code official, the owner and the monitoring company; put the fire alarm points in test.
4. Fill the system, vent the air at the high points and at the inspector's test connection, and connect the test pump through a valve that can isolate it, with the test gauge on the system side of that valve.
5. Raise the pressure to 200 psi at the low-point gauge (or 50 psi above working pressure where that is over 150 psi), isolate the test pump and start the 2 h clock. ⚑
6. Walk every joint, drop and fitting, including the FDC piping up to its check valve; record start and end pressure. ⚑
7. Accept only no drop and no visible leak; repair, then restart the full 2 h. ⚑
8. Relieve the test pressure and return the system to normal supply pressure.
9. Waterflow test: open the inspector's test connection fully and time from full flow to the local alarm and to the signal at the fire alarm control unit.
10. Confirm the signal is identified correctly at the panel and at the supervising station, and that the exterior waterflow device operates.
11. Main drain test: record static pressure, open the main drain fully, wait for the gauge to settle, record residual pressure, close slowly and confirm the static returns. ⚑
12. Operate each control valve: confirm the supervisory signal and its restoration, then lock or seal it open.
13. Forward-flow test the backflow preventer at system demand; see *Valves, supervision and backflow prevention*. ⚑
14. Check the hydraulic data plate, the general information sign, valve identification signs, the spare sprinkler cabinet and its list.
15. Complete and sign the contractor's material and test certificate for aboveground piping.

**Walk me through it**

1. Before I test, I confirm the underground was flushed and hydro-tested and I have that signed certificate, because I will not push debris into a new riser.
2. I walk the system against the approved drawings: pipe sizes, hangers, sprinkler types and temperature ratings, and anything wider than 4 ft that needs sprinklers under it.
3. I notify the AHJ, the owner and the monitoring company, and put the alarm points in test.
4. We fill and vent, then pump to 200 psi read at the low point, or 50 psi over working pressure if the system normally runs above 150 psi. ⚑
5. We hold it for 2 h. I walk every joint. The criterion is no gauge drop and no visible leakage, and the FDC piping is included. ⚑
6. If it loses pressure, the leak is found and fixed and the 2 h starts again; nobody tops it up. ⚑
7. Next the alarm: I open the inspector's test connection, which flows like one sprinkler, and time it. The local alarm has 5 min by the sprinkler standard and the panel signal has 90 s by the fire alarm code; I want it well inside both, and I check the retard is not set so long that it eats the 90 s. ⚑
8. I verify the right zone shows at the panel and the supervising station received waterflow, not supervisory.
9. Then the main drain: static, open fully, let it settle, residual, close slowly. Those two numbers go on the certificate; they are the baseline every annual test will be compared against. ⚑
10. I close each control valve a couple of turns to prove the tamper signal, reopen it fully, and lock it.
11. I forward-flow the backflow preventer at design demand, check the data plate matches the calculations, count the spare sprinklers, and collect the signed aboveground certificate. ⚑
12. Last, I return the alarm points to normal with the monitoring company and confirm every valve is open.

**Cause and effect**

| Input | Outputs |
| --- | --- |
| Inspector's test connection opened (one-sprinkler flow) | Waterflow alarm at the fire alarm control unit for that zone; building notification; alarm signal to the supervising station; exterior waterflow device sounds |
| System control valve moved off fully open | Supervisory signal at the panel and supervising station; no alarm; no notification appliances |
| Control valve returned to fully open | Supervisory signal restores |
| Main drain opened | No signal expected upstream of the waterflow device; an alarm check valve trim may ring if the flow lifts the clapper, which is a finding to explain, not ignore |
| Water supply pressure surge | No alarm: the retard setting or the retard chamber absorbs it |

**What goes wrong**

- The pressure drops 3 to 5 psi over 2 h with no visible leak: usually trapped air cooling, a leaking test pump check valve, or a weeping fitting above a ceiling. Fix: vent properly, isolate the pump, and retest.
- Leaks "cured" with sealing additives. Chemicals such as sodium silicate or brine are not allowed for stopping leaks (NFPA 13-2025 Ch. 29 ⚑): remake the joint.
- The waterflow switch retard is set to its maximum, and the alarm arrives after 90 s. Fix: shorten the retard to the least that rides through surges and retest. ⚑
- The inspector's test connection has no restricting orifice, or one larger than the smallest sprinkler, so the test proves nothing about one-sprinkler sensitivity.
- The inspector's test or main drain discharges where it floods a loading dock, washes out landscaping or cannot take full flow.
- The main drain residual is far below what the calculation expected: a partly closed valve upstream, a stuck check valve, or an undersized or obstructed lead-in.
- Sprinklers painted or loaded with overspray, shipping caps left on, concealed cover plates caulked or painted in the field. Fix: replace the sprinkler or the listed cover; they cannot be cleaned.
- The hydraulic data plate is missing or copied from another system.

**Judgment calls**

- Why water at 200 psi and not an air test? Air stores energy and hides small leaks; the standard only allows air as an interim measure in freezing weather and still requires the water test. ⚑
- Why 2 h and no drop? Threaded and grooved joints under ceilings over electrical equipment are exactly where a slow weep does the most damage in a data center; the long hold finds them before the ceiling closes. ⚑
- The contractor says it passed last week before the ceilings went in. Ask for the certificate with the witness signature and the gauge serial number; if nobody independent saw it, witness a retest of at least the zones over critical rooms.
- The AHJ only wants to witness the last 15 min of the hold. That is the AHJ's call; your record should still show the full 2 h with start and end readings. ⚑
- It fails a second time. Stop chasing drips one by one: isolate by zone, find whether one crew or one fitting type is the pattern, and widen the inspection.
- A small tenant-type change, such as relocating 10 sprinklers, does not need a 200 psi test; working pressure is enough unless more than 20 sprinklers are affected and the work can be isolated. ⚑

**FM Global**

- FM DS 2-0 ⚑ is the installation data sheet for sprinklers on insured sites; its test and obstruction rules are close to the sprinkler standard's but not identical, and the insurer's plan review letter governs differences.
- FM expects FM Approved sprinklers, valves, waterflow devices and pipe couplings, and usually asks for the insurer's own acceptance or witness visit before the system is counted as in service.

**Ask on site**

- Which zones have been hydro-tested, who witnessed each, and where are the gauge calibration records?
- Where do the inspector's test connections and main drains discharge, and can they take full flow?
- What retard setting is on each waterflow switch?
- What static and residual pressure did the calculation assume at the riser?

**Edition notes**

- The acceptance chapter is Chapter 29 in the 2022 edition (NFPA 13-2022 §29.2.1.1); in the 2019 edition the same rules were in Chapter 28, and in the 2016 and earlier editions in Chapter 25.
- The 2025 edition's chapter layout follows 2022 as far as public summaries show; confirm the exact paragraph numbers before quoting them.

### Dry-pipe systems: trip test and water delivery

A dry-pipe system holds air or nitrogen in the piping and water behind a dry-pipe valve, for spaces that can freeze: loading docks, unheated generator or equipment enclosures, and exterior canopies. Its weakness is delay, so acceptance centers on how long the valve takes to trip and how long water takes to arrive. Pre-action systems, which add a detection interlock, are in *Trip test and water delivery time* in Pre-action and the data hall.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Air (pneumatic) acceptance test | 40 psi for 24 h; fix leaks that lose more than 1.5 psi | NFPA 13-2025 Ch. 29 ⚑; NFPA 13-2022 §29.2.2 |
| System volume with no water delivery time limit | Up to 500 gal | NFPA 13-2025 Ch. 8 ⚑; NFPA 13-2016 §7.2.3.3 |
| System volume with no time limit when a quick-opening device is fitted | Up to 750 gal | NFPA 13-2025 Ch. 8 ⚑; NFPA 13-2016 §7.2.3.4 |
| Basic water delivery limit | 60 s from fully opening the inspector's test connection to water at that connection | NFPA 13-2025 Ch. 8 ⚑ |
| Water delivery, light hazard | 60 s with 1 remote sprinkler open | NFPA 13-2025 Ch. 8 ⚑; NFPA 13-2016 Table 7.2.3.6.1 |
| Water delivery, ordinary hazard | 50 s with 2 remote sprinklers open | NFPA 13-2025 Ch. 8 ⚑; NFPA 13-2016 Table 7.2.3.6.1 |
| Water delivery, extra hazard | 45 s with 4 remote sprinklers open | NFPA 13-2025 Ch. 8 ⚑; NFPA 13-2016 Table 7.2.3.6.1 |
| Water delivery, high-piled storage | 40 s with 4 remote sprinklers open | NFPA 13-2025 Ch. 8 ⚑; NFPA 13-2016 Table 7.2.3.6.1 |
| Water delivery, dwelling units | 15 s with 1 remote sprinkler open, whatever the volume | NFPA 13-2025 Ch. 8 ⚑; NFPA 13-2016 Table 7.2.3.6.1 |
| Where the consolidated water delivery rules sit in the 2025 edition | One section on dry-pipe water delivery | NFPA 13-2025 §8.2.4 |
| Gridded piping | Not allowed in dry-pipe systems | NFPA 13-2025 §8.2.1 |
| System air pressure | Per the valve's instructions, or 20 psi above the calculated trip pressure | NFPA 13-2025 Ch. 8 ⚑; NFPA 13-2022 §8.2.6.7.1 |
| Air supply capacity | Restores normal air pressure within 30 min | NFPA 13-2025 Ch. 8 ⚑ |
| Differential ratio of a differential-type dry-pipe valve | Typically 5.0 to 6.5 (water psi held per psi of air) | FM Class 1020 (Dec 2025) §1.9 |
| Quick-opening device location | As close as practical to the dry-pipe valve | NFPA 13-2025 Ch. 8 ⚑; NFPA 13-2022 §8.2.4.2 |
| Antiflooding device | Listed device between the riser and the quick-opening device unless the device is listed without one | NFPA 13-2025 Ch. 8 ⚑; NFPA 13-2022 §8.2.4.8 |
| Check valves subdividing a dry system | Only in heated areas | NFPA 13-2025 Ch. 8 ⚑; NFPA 13-2022 §8.2.3.9 |
| Hazen-Williams C for black or galvanized steel in a dry system | 100 | NFPA 13-2025 Ch. 28 ⚑ |
| Design area penalty | Area of operation increased 30% without changing the density | NFPA 13-2025 §19.2.3.2.6 |
| Pipe pitch (non-refrigerated areas) | Mains ¼ in. per 10 ft, branch lines ½ in. per 10 ft, back to a drain | NFPA 13-2025 Ch. 16 ⚑ |

**How it's tested**

1. Hydrostatically test the piping at 200 psi for 2 h like a wet system, with the dry valve clapper held off its seat or isolated as the manufacturer requires. ⚑
2. Drain fully, including every low-point auxiliary drain (drum drip).
3. Run the 24 h air test at 40 psi and record start and end pressure. ⚑
4. Set the valve: priming water where required, normal air pressure, and the water supply valve open; record air and water pressures.
5. Notify the monitoring company; confirm the low-air supervisory signal by bleeding air slowly before the trip point.
6. Full-flow trip test with the control valve wide open: fully open the inspector's test connection at the most remote point and start the stopwatch.
7. Record the air pressure at which the valve trips, the time to trip, and the time until water discharges at the test connection.
8. Confirm the waterflow alarm (pressure switch on the valve trim) at the panel and the supervising station.
9. Where a quick-opening device (accelerator or exhauster) is fitted, test with it in service and record that it operated.
10. Close the supply, drain the system and all auxiliary drains, reset the valve per the manufacturer, restore air, and confirm the compressor or nitrogen supply recovers pressure within 30 min. ⚑
11. Record trip pressure, trip time and water delivery time on the aboveground certificate and on a tag at the valve.

**What goes wrong**

- Water delivery over the limit: the system is too large, the air pressure is set far above what the valve needs, or the quick-opening device is isolated or flooded. Fix: lower the air pressure to the manufacturer's value, restore the device, or subdivide the system.
- Water left in low points after the test freezes and splits fittings in the first cold snap. Fix: drain every auxiliary drain and check the pitch.
- Pipe back-pitched toward a trapped section with no drain.
- The compressor short-cycles: air leaks that the 24 h test should have found.
- The valve room is unheated or relies on heat tape; the valve and supply need a heated, lighted enclosure.
- Pendent sprinklers on return bends in a freezing area that are not listed dry pendents.
- Corrosion at the air-water interface in galvanized pipe; nitrogen, a vapor corrosion inhibitor or vacuum is the mitigation.

**Judgment calls**

- Can the contractor skip the timed test because the system is under 500 gal? The volume limit removes the time criterion, not the trip test: you still trip it and record the times as the baseline. ⚑
- A listed calculation program can be used instead of the field delivery test for design purposes (NFPA 13-2025 Ch. 8 ⚑); for commissioning, still run the trip test and compare.
- Higher air pressure feels safer against false trips but lengthens delivery; set the pressure the manufacturer gives for the supply pressure and no more.
- Nitrogen or dry air over shop air: nitrogen slows corrosion and lets the designer use C = 120 instead of 100, but it adds a generator or cylinders that must be maintained. ⚑

**FM Global**

- FM DS 2-0 ⚑ sets its own water delivery limits and design-area adjustments for dry systems; check the limits in the insurer's review, which can be tighter than the table above.
- FM approval testing of dry-pipe valves and quick-opening devices is defined in FM Class 1020, the examination standard for automatic water control valves.

**Ask on site**

- What is the calculated system volume, and was a quick-opening device needed to meet the limit?
- What air pressure does the manufacturer's chart give for this supply pressure, and what is actually set?
- Where is every auxiliary drain, and who drains them before winter?

**Edition notes**

- The 2025 edition rewrote the dry-pipe section into a new order: water delivery, check-valve subdivision and manifold test connection rules are consolidated in one place (NFPA 13-2025 §8.2.4), so 2022 paragraph numbers no longer match.
- In the 2022 edition, section 8.2.4 was the quick-opening device section (NFPA 13-2022 §8.2.4.2); in 2025 that number is water delivery. Check the edition before quoting a number.
- New in 2025: installation rules for vapor corrosion inhibitor systems (NFPA 13-2025 §8.2.11) and a section for listed vacuum dry and vacuum pre-action systems (NFPA 13-2025 §8.11).
- In 2022 only nitrogen let a dry or pre-action system use C = 120; in 2025 the allowance extends to systems protected by a vapor corrosion inhibitor or vacuum (NFPA 13-2025 §28.3.4.8.1).
- Whether any delivery time, volume threshold or sprinkler count changed in 2025 is not confirmed here; public summaries describe the content as largely the same. ⚑
- In the 2016 and earlier editions, dry systems were in Chapter 7 (NFPA 13-2016 §7.2.3.3).
- Periodic trip tests are in *Water-based system inspection, testing and maintenance*.

### Hydraulic calculations and design basis

The hydraulic calculation is the proof that the worst-placed sprinklers get their design flow from the real water supply. A commissioning engineer does not redo it, but must be able to read it, check its inputs against the building, and confirm the installed system matches it.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Design method for new systems | A single density and area point per hazard class (older editions offered density/area curves) | NFPA 13-2025 Ch. 19 ⚑; NFPA 13-2022 §19.2.3.1.1 |
| Light hazard | 0.10 gpm/ft² over 1,500 ft² | NFPA 13-2025 Ch. 19 ⚑ |
| Ordinary hazard Group 1 | 0.15 gpm/ft² over 1,500 ft² | NFPA 13-2025 Ch. 19 ⚑ |
| Ordinary hazard Group 2 | 0.20 gpm/ft² over 1,500 ft² | NFPA 13-2025 Ch. 19 ⚑ |
| Extra hazard Group 1 | 0.30 gpm/ft² over 2,500 ft² | NFPA 13-2025 Ch. 19 ⚑ |
| Extra hazard Group 2 | 0.40 gpm/ft² over 2,500 ft² | NFPA 13-2025 Ch. 19 ⚑ |
| Hose stream allowance, light hazard | 100 gpm | NFPA 13-2025 Table 19.2.3.1.2 |
| Hose stream allowance, ordinary hazard | 250 gpm | NFPA 13-2025 Table 19.2.3.1.2 |
| Hose stream allowance, extra hazard | 500 gpm | NFPA 13-2025 Ch. 19 ⚑ |
| Water supply duration, light hazard | 30 min | NFPA 13-2025 Ch. 19 ⚑ |
| Water supply duration, ordinary hazard | 60 to 90 min | NFPA 13-2025 Ch. 19 ⚑ |
| Water supply duration, extra hazard | 90 to 120 min | NFPA 13-2025 Ch. 19 ⚑ |
| When the lower duration applies | Waterflow and supervisory devices electrically supervised and monitored at an approved, constantly attended location | NFPA 13-2025 Ch. 19 ⚑ |
| Dry-pipe and double-interlock pre-action systems | Design area increased 30% | NFPA 13-2025 §19.2.3.2.6 |
| Hazen-Williams C, black or galvanized steel, wet system | 120 | NFPA 13-2025 Ch. 28 ⚑ |
| Hazen-Williams C, black or galvanized steel, dry or pre-action system | 100 (120 with nitrogen, a vapor corrosion inhibitor or vacuum) | NFPA 13-2025 §28.3.4.8.1 for the 120 allowance; the base value of 100 is NFPA 13-2025 Ch. 28 ⚑ |
| Hazen-Williams C, cement-lined ductile iron | 140 | NFPA 13-2025 Ch. 28 ⚑ |
| Hazen-Williams C, copper, stainless steel and plastic | 150 | NFPA 13-2025 Ch. 28 ⚑ |
| Elevation pressure | 0.433 psi per ft of height | Physics |
| Supply data used for the design | Adjusted for seasonal and daily fluctuation | IFC-2024 §903.3.5 |

**The two formulas.** Flow from a sprinkler, where Q is gpm, K the sprinkler's K-factor and P the pressure at the sprinkler in psi:

```latex
Q = K \sqrt{P}
```

Friction loss (Hazen-Williams), where p is psi per ft of pipe, Q the flow in gpm, C the roughness coefficient and d the actual inside diameter in inches:

```latex
p = \frac{4.52 \, Q^{1.85}}{C^{1.85} \, d^{4.87}}
```

- Minimum flow at a sprinkler is density × the area that sprinkler covers: 0.15 gpm/ft² × 130 ft² = 19.5 gpm, which a K-5.6 sprinkler delivers at (19.5 ÷ 5.6)² = 12.1 psi. ⚑
- No sprinkler may be calculated below 7 psi (NFPA 13-2025 Ch. 28 ⚑).
- The design area is the hydraulically most demanding rectangle, with its long side parallel to the branch lines and at least 1.2 times the square root of the area (NFPA 13-2025 §28.2.4.2.1).

**Sequence: checking the supply against the demand**

1. Confirm the hazard classification of each space against how it is really used (storage that crept into a mechanical room changes the answer).
2. Confirm the calculation uses the right density, area, hose allowance and duration for that hazard, plus any 30% area increase.
3. Confirm the remote area is truly the most demanding one: farthest and highest, and also any area with larger spacing or smaller pipe.
4. Check the C-factors, pipe schedules and inside diameters match the installed pipe.
5. Check that backflow preventer, meter, strainer and valve losses and all elevation changes are included.
6. Read the demand at the base of the riser or at the supply connection: total flow (sprinklers plus hose) and required pressure.
7. Compare it with the adjusted supply curve at that flow; note the margin in psi and in percent.
8. Compare the hydraulic data plate on the riser with the final calculation.
9. Compare the calculated residual at the riser with the main drain test and, where there is a pump, with the pump acceptance curve.

**The hydraulic data plate.** A permanent, corrosion-resistant sign at each system riser states the location of the design area or areas, the density and area, the required flow and residual pressure at the base of the riser, the occupancy or commodity classification and maximum storage height, and the hose stream allowance included (NFPA 13-2025 Ch. 29 ⚑). A separate general information sign records the system's design basis for later evaluation, such as hazard, presence of antifreeze or dry pipe, and the flow test data used.

**Safety margin: code and practice**

- Code: the sprinkler standard requires the supply to meet the demand; it sets no numerical safety margin.
- Code: the fire code requires the supply test data to be adjusted for seasonal and daily fluctuations as the water authority and code official approve (IFC-2024 §903.3.5).
- Local amendment: many jurisdictions add a fixed cushion, commonly 10% or 5 to 10 psi; it is law only where adopted.
- Practice: designers and owners commonly hold 10% or 10 psi between demand and the adjusted supply, to cover supply decline and pipe aging.
- Practice: with a fire pump, the demand is kept at or below 150% of rated flow and normally well under it, so the pump is not the limit; see *Pump curves, rated points and the affinity laws* in Fire pumps and water tanks.

**What goes wrong**

- The calculation used the raw flow test, taken at night, with no fluctuation adjustment.
- The backflow preventer was changed from a double check to a reduced-pressure assembly late in the job, adding roughly 10 psi of loss that the calculation never saw.
- Field changes rerouted the main around steel or ductwork, adding elbows and length that were never recalculated.
- The remote area was picked by distance alone and misses a higher-demand area nearer the riser.
- A mechanical or battery room was calculated as light hazard like the office next door.
- The data plate states a different density or pressure from the approved calculation.

**Judgment calls**

- A 2 psi margin is legal under the standard. Raise it anyway: record it as a risk for the owner, because the first drop in municipal pressure makes the system deficient, and fixing it after turnover means a pump or larger pipe.
- The AHJ wants 10% and the designer says the standard needs none. The adopted amendment decides; ask to see it in writing.
- The insurer wants a higher density or a bigger area than the code. The insurer's criteria are a contract and OPR matter, not a code matter, but for an insured data center they usually govern the design.
- As-built changes: small relocations within the same pipe size seldom matter; any change in pipe size, length of a main, or added sprinklers in the remote area needs a revised calculation in the turnover package.

**FM Global**

- FM classifies non-storage occupancies as hazard categories HC-1, HC-2 and HC-3 in FM DS 3-26 ⚑ rather than light, ordinary and extra hazard, with its own densities, demand areas, hose allowances and durations.
- FM demand areas for HC-2 and HC-3 are typically larger than the 1,500 ft² ordinary hazard area, which often makes the FM design the governing one (FM DS 3-26 ⚑).
- Data hall criteria are in *Data center protection under FM Global* in Pre-action and the data hall.

**Ask on site**

- Which calculation is the governing remote area, and what is the margin against the adjusted supply?
- What fluctuation adjustment did the water authority give?
- Have field reroutes been recalculated, and is the data plate from the final calculation?
- Does the owner's insurer require a design above code, and is that in the BOD?

**Edition notes**

- The 2022 edition replaced the density/area curves with single points for new systems; the curves remain for evaluating existing systems (NFPA 13-2022 §19.2.3.1.1). The 2019 and earlier editions let the designer pick any point on the curve, for example a lower density over 3,000 ft².
- Design approaches moved to Chapter 19 and calculation procedures to Chapter 27 in the 2019 reorganization; calculation procedures are Chapter 28 from 2022 on.

### Sprinkler selection, spacing and obstructions

A sprinkler only works if it is the right type, opens at the right temperature, and can throw its pattern without something in the way. In data center support spaces the usual problem is obstruction: ducts, cable trays, busway and pipe racks installed after the sprinklers were laid out.

**Key facts (standard spray upright and pendent sprinklers)**

| Fact | Value | Citation |
| --- | --- | --- |
| Maximum coverage per sprinkler, light hazard (hydraulically calculated) | 225 ft² | NFPA 13-2025 Ch. 10 ⚑ |
| Maximum coverage per sprinkler, ordinary hazard | 130 ft² | NFPA 13-2025 Table 10.2.4.2.1(b) |
| Maximum coverage per sprinkler, extra hazard | 100 ft² (130 ft² where the density is under 0.25 gpm/ft²) | NFPA 13-2025 Ch. 10 ⚑ |
| Maximum spacing between sprinklers, light and ordinary hazard | 15 ft | NFPA 13-2025 Table 10.2.4.2.1(a); NFPA 13-2025 Table 10.2.4.2.1(b) |
| Maximum spacing, extra hazard | 12 ft (15 ft where the density is under 0.25 gpm/ft²) | NFPA 13-2025 Ch. 10 ⚑ |
| Maximum distance from a wall | Half the allowed spacing between sprinklers | NFPA 13-2025 Ch. 10 ⚑ |
| Minimum distance from a wall | 4 in. | NFPA 13-2025 Ch. 10 ⚑ |
| Minimum distance between sprinklers | 6 ft (to prevent cold soldering), unless baffled | NFPA 13-2025 §10.2.6.4.2 |
| Deflector distance below the ceiling, unobstructed construction | 1 in. to 12 in. | NFPA 13-2025 §10.2.7.1.1.1 for the 12 in. limit; the 1 in. minimum is NFPA 13-2025 Ch. 10 ⚑ |
| Ordinary temperature rating | 135°F to 170°F, for ceiling temperatures up to 100°F | NFPA 13-2025 Ch. 7 ⚑ |
| Intermediate temperature rating | 175°F to 225°F, for ceiling temperatures up to 150°F | NFPA 13-2025 Ch. 7 ⚑ |
| High temperature rating | 250°F to 300°F, for ceiling temperatures up to 225°F | NFPA 13-2025 Ch. 7 ⚑ |
| Glass bulb colors | Orange 135°F, red 155°F, yellow 175°F, green 200°F, blue 286°F | NFPA 13-2025 Ch. 7 ⚑ |
| Quick-response element | Response time index (RTI) of 50 (m·s)^½ or less | NFPA 13-2025 Ch. 3 ⚑ |
| Standard-response element | RTI of 80 (m·s)^½ or more | NFPA 13-2025 Ch. 3 ⚑ |
| Three-times rule | Keep the sprinkler at least 3 times the obstruction's largest dimension away, capped at 24 in. | NFPA 13-2025 Ch. 10 ⚑; NFPA 13-2022 §10.2.7.3.1.3 |
| Three-times rule in light and ordinary hazard | Applies to structural members only | NFPA 13-2025 Ch. 10 ⚑; NFPA 13-2022 §10.2.7.3.1.4 |
| Beam rule | The closer the sprinkler is to the side of an obstruction, the less its deflector may sit above the obstruction's bottom | NFPA 13-2025 Ch. 10 ⚑; NFPA 13-2022 §10.2.7.2 |
| Fixed obstruction more than 4 ft wide | Sprinklers required underneath | NFPA 13-2025 §9.5.5.3.2.1; NFPA 13-2022 §10.2.7.4.2 |
| Zone where obstructions block pattern development | Within 18 in. below the deflector | NFPA 13-2025 §9.5.5.2.1 |
| Clearance from deflector to the top of storage | 18 in. minimum | NFPA 25-2023 §5.2.1.2.1 |
| Clearance for ESFR and CMSA sprinklers | 36 in. | NFPA 13-2025 Ch. 13 ⚑ |

**Selection points**

- Light hazard occupancies need quick-response sprinklers in new systems (NFPA 13-2025 §9.4.3.1).
- Sprinklers near heat sources need a higher rating: near unit heaters, under skylights, in unventilated attics, and in hot aisles or near generator exhausts where the normal ceiling temperature exceeds 100°F. ⚑
- Too high a rating delays operation; too low a rating in a hot space causes an accidental discharge. Measure the real ceiling temperature at full load.
- Upright, pendent and sidewall sprinklers go only in their listed orientation; extended-coverage sprinklers only at their listed spacing and pressure.
- Sprinklers exposed to damage (low mechanical spaces, under grating) need listed guards.
- An escutcheon or cover plate is part of the sprinkler's listing; only the listed one may be used.

**Obstruction rules in practice**

- Under 18 in. below the deflector, the beam rule and the three-times rule govern where the sprinkler may sit relative to the object.
- Ducts, cable tray stacks, busway groups, pipe racks, platforms, open-grate mezzanines and overhead doors wider than 4 ft need sprinklers beneath them, whatever their distance below the ceiling (NFPA 13-2025 §9.5.5.3.2.1).
- Obstructions 4 ft wide or less may be covered by sprinklers on either side, placed by the beam rule (NFPA 13-2025 Ch. 10 ⚑; NFPA 13-2022 §10.2.7.2).
- Several narrow items side by side with small gaps (three 18 in. cable trays, a bank of conduit) are judged as one obstruction in practice; agree the rule with the AHJ early.
- The 2025 edition names the sprinkler under an obstruction a supplemental sprinkler; it should generally match the ceiling sprinklers in K-factor, orientation and coverage type (NFPA 13-2025 §9.5.5.3.3.2).
- A supplemental sprinkler under open grating, or under an obstruction that is not flat and solid, needs a water shield so ceiling sprinkler spray does not cool it (NFPA 13-2025 §9.5.5.3.3.4).
- Containment panels and cable trays over data hall aisles are covered in *Hot and cold aisle containment, obstructions and cable trays* in Pre-action and the data hall.

**How it's tested (inspected)**

1. Walk every room with the approved sprinkler drawings and the coordinated ceiling and MEP drawings.
2. Read the sprinkler identification number, K-factor, temperature and year on a sample of sprinklers per room and match them to the submittal.
3. Measure spacing, wall distance and deflector distance where it looks wrong, and in every room that was reconfigured.
4. Look up from under each duct, tray stack and platform: measure its width; over 4 ft means a sprinkler must be underneath.
5. Look across at deflector height: anything within 18 in. below the deflector gets checked against the beam and three-times rules.
6. Check clearance to storage racks and stacked material, and to the top of equipment.
7. Check for paint, overspray, caps and tape on sprinklers, and that concealed cover plates are the listed type and unpainted.
8. Log every finding with room, grid location and photo; re-inspect after the last trade finishes, because obstructions arrive late.

**What goes wrong**

- A 5 ft wide duct or tray stack installed after the sprinkler rough-in, with no sprinkler under it.
- A column, truss web or other structural member right beside a sprinkler, inside the three-times distance; in an extra hazard space the same goes for a pipe, light fixture or cable tray. In light and ordinary hazard the three-times rule covers structural members only, so a light fixture, pipe or cable tray beside a sprinkler is judged by the beam rule and the 18 in. zone instead. ⚑
- Intermediate-temperature sprinklers specified for a hot mechanical space but ordinary ones installed, or the reverse in an office.
- Mixed quick-response and standard-response sprinklers in one compartment.
- Upright sprinklers installed pendent, or pendent sprinklers on return bends missing in a system fed with raw water.
- Storage piled to the deflector in a spare-parts room.
- Sprinklers omitted from an electrical room without meeting the conditions for omission. ⚑

**Judgment calls**

- Sprinklers in electrical rooms: the standard requires them unless specific conditions are all met, such as a dedicated room of 2 h fire-rated construction with dry-type equipment and no storage (NFPA 13-2025 Ch. 9 ⚑). An owner's wish to keep water off switchgear is handled with pre-action or shields, not by leaving sprinklers out.
- A late obstruction: add a sprinkler under it, or move the obstruction? Adding a supplemental sprinkler is usually faster, but it must be on the hydraulic calculation if it is in the remote area.
- The contractor says the object is "only 46 in. wide." Measure the whole assembly including supports and adjacent items; the rule is about what blocks water.
- The AHJ accepts an obstruction the insurer does not, or the reverse: resolve it in writing before ceilings close, and log the decision.

**FM Global**

- FM DS 2-0 ⚑ has its own obstruction and spacing rules, which differ in detail from the sprinkler standard (for example how groups of objects and open-grid ceilings are treated); on insured sites inspect against the set the insurer reviewed.
- FM occupancy data sheets may require a specific K-factor, response type or temperature rating; they override the designer's default choice where the OPR invokes FM.

**Ask on site**

- Was sprinkler layout coordinated against the final duct, tray and busway model, and what changed after rough-in?
- What is the normal ceiling temperature in the hot spaces at full load?
- Which rooms have sprinklers omitted, and on what basis?

**Edition notes**

- Before the 2019 reorganization, standard spray spacing and obstruction rules were in Chapter 8; from 2019 they are in Chapter 10 (NFPA 13-2022 §10.2.7.3.1.3), with general rules in Chapter 9.
- The term supplemental sprinkler and its matching and water shield rules are new in the 2025 edition (NFPA 13-2025 §9.5.5.3.3.2, §9.5.5.3.3.4).

### Standpipes, hose connections and the fire department connection

Standpipes give firefighters water inside a building too large or too tall to stretch hose from the street; the FDC lets the fire department's pumper boost any water-based system. Large single-story data centers can need hose connections because of floor area, and multistory ones because of height. Standpipes are installed to NFPA 14 (IFC-2024 §905.2).

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Class I | 2½ in. hose connections for the fire department | NFPA 14-2024 Ch. 3 ⚑ |
| Class II | 1½ in. hose stations for trained occupants | NFPA 14-2024 Ch. 3 ⚑ |
| Class III | Both 1½ in. and 2½ in. connections | NFPA 14-2024 Ch. 3 ⚑ |
| Where standpipes are required by height | 4 or more stories, or a floor more than 30 ft above or below fire department vehicle access | IFC-2024 §905.3.1 |
| Class I hose connection locations | Each story in every required exit stairway, at the main floor landing unless approved otherwise, plus other listed locations | IFC-2024 §905.4 |
| Flow, first standpipe | 500 gpm (two 2½ in. outlets at 250 gpm each) | NFPA 14-2024 Ch. 7 ⚑ |
| Flow, each additional standpipe | 250 gpm | NFPA 14-2024 Ch. 7 ⚑ |
| Maximum total flow | 1,000 gpm in a fully sprinklered building; 1,250 gpm otherwise | NFPA 14-2024 Ch. 7 ⚑ |
| Minimum residual pressure, 2½ in. outlet at design flow | 100 psi | NFPA 14-2024 Ch. 7 ⚑ |
| Minimum residual pressure, 1½ in. Class II outlet | 65 psi | NFPA 14-2024 Ch. 7 ⚑ |
| Where acceptance tests are found | The system acceptance chapter | NFPA 14-2024 Ch. 11 ⚑ |
| Hydrostatic test | 200 psi, or 50 psi above working pressure if greater, for 2 h | NFPA 14-2024 Ch. 11 ⚑; NFPA 14-2016 §11.4.1 |
| Flow test | Flow the calculated outlets together and verify design flow and pressure | NFPA 14-2024 Ch. 11 ⚑; NFPA 14-2016 §11.5.1 |
| Manual standpipe flow test | Pumper or portable pump connected to the FDC | NFPA 14-2024 Ch. 11 ⚑; NFPA 14-2016 §11.5.2 |
| Automatic dry standpipe over 750 gal | 250 gpm at the most remote outlet within 3 min of opening it | NFPA 14-2024 Ch. 11 ⚑; NFPA 14-2016 §11.5.7.2 |
| Backflow preventer on a standpipe supply | Forward-flow tested at system demand | NFPA 14-2024 Ch. 11 ⚑; NFPA 14-2016 §11.5.3.1 |
| Standpipe water supply valves | Supervised open, with a supervisory signal | IFC-2024 §905.9 |
| FDC location | Street side or facing the fire apparatus access road, fully visible | IFC-2024 §912.2.1 |
| FDC access | Kept clear of fences, plants, walls and other obstructions | IFC-2024 §912.4 |
| FDC working space | 36 in. wide, 36 in. deep, 78 in. high | IFC-2024 §912.4.2 |
| FDC sign | Metal sign with raised letters at least 1 in. high naming the service (sprinklers, standpipes or both) | IFC-2024 §912.5 |
| FDC sign pressure | Shows the pressure required to deliver the standpipe system demand, where that is over 150 psi | IFC-2024 §912.5.4 |
| Potable supply to sprinkler and standpipe systems | Backflow protection per the plumbing code | IFC-2024 §912.6 |
| FDC upkeep | Inspected, tested and maintained per NFPA 25, with records | IFC-2024 §912.7 |
| FDC inlet height | 18 in. to 48 in. above grade | NFPA 13-2025 Ch. 16 ⚑ |
| Manual and semiautomatic dry standpipes | Hydrostatically tested at 200 psi for 2 h every 5 years | NFPA 25-2026 Ch. 6 ⚑; NFPA 25-2023 §6.3.2.1 |
| Standpipe flow test | Every 5 years | NFPA 25-2026 Ch. 6 ⚑ |

**How it's tested**

1. Flush the underground and the FDC piping up to its check valve.
2. Check hose and FDC threads against the responding fire department's threads by fitting a sample coupling or cap.
3. Hydrostatically test at 200 psi (or working pressure plus 50 psi) for 2 h, read at the low point of each zone. ⚑
4. Operate every hose valve through its travel and leave caps hand-tight.
5. Flow test: flow 250 gpm from each of the two most remote 2½ in. outlets on the most demanding standpipe, then 250 gpm from each additional standpipe, up to the calculated total. ⚑
6. Measure flow with a pitot or flow meter on a roof manifold or hoses to a safe drain, and read residual pressure at the topmost outlet.
7. Test each pressure-regulating hose valve at its design flow and record inlet and outlet pressures, static and residual.
8. For a manual standpipe, have a pumper supply the FDC and verify the same flow and pressure. ⚑
9. Run the main drain test, test waterflow and valve supervisory signals, and record everything on the contractor's certificate.

**What goes wrong**

- FDC inlets face a wall or sit behind landscaping, or the swivels are seized or full of debris.
- No ball drip at the FDC check valve, so the line stays full and freezes.
- FDC sign missing, or does not say which building or zone it serves where several buildings share one (IFC-2024 §912.5.2).
- Pressure-regulating valves set for the wrong floor, giving far less than 100 psi at flow. ⚑
- Fire department threads do not match.
- Hose connections hidden behind stored equipment or locked cabinets.

**Judgment calls**

- The flow test may be waived only with the AHJ's approval; for a system fed by a fire pump, it is normally run together with the pump acceptance test so one flow proves both.
- 100 psi at the top outlet is a fire department hose requirement, not a sprinkler one: do not let it be traded away because the sprinkler demand is lower. ⚑
- An FDC at the AHJ's preferred location may conflict with site security fencing; the code allows a gate with a sign and emergency operation where approved (IFC-2024 §912.4).

**FM Global**

- FM DS 4-4N ⚑ is FM's standpipe and hose data sheet; insured sites generally follow NFPA 14 with FM Approved hose valves and FDC components.

**Ask on site**

- What does the fire department want on the FDC: thread, locking caps, location and signage?
- Which outlets were used in the calculation, and where will test water go?
- Are there pressure-regulating valves, and what are the settings per floor?

**Edition notes**

- The 2024 edition of NFPA 14 was substantially rewritten and reorganized, so the older numbers above (NFPA 14-2016 §11.4.1) may not match it.
- The 2024 edition also dropped the requirement for check valves in interconnected standpipes (NFPA 14-2024 Ch. 7 ⚑).
- The 2026 edition of NFPA 25 exempts FDC piping 10 ft long or less from the periodic hydrostatic test where it can be inspected inside and out (NFPA 25-2026 §13.8.5.2).

### Valves, supervision and backflow prevention

One closed valve defeats a perfect sprinkler system, and closed valves are the classic cause of large sprinklered-building losses. Acceptance proves every valve is open, identified, supervised, and reports to the panel, and that the backflow preventer passes the full design flow.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| What must be electrically supervised | Water supply control valves, pumps, tanks, water levels and temperatures, critical air pressures and waterflow switches, by a listed fire alarm control unit | IFC-2024 §903.4.1 |
| Supervision exceptions that matter on a data center | Jockey pump valves, diesel fuel valves and dry or pre-action trim valves to pressure switches may be sealed or locked open; underground key valves in roadway boxes are exempt | IFC-2024 §903.4.1 |
| Signals | Alarm, supervisory and trouble distinct from each other and sent to an approved supervising station | IFC-2024 §903.4.2 |
| Floor control valves in a high-rise | Supervised indicating valve at the riser connection on each floor | IFC-2024 §903.3.9 |
| Fire pump suction, discharge, bypass and backflow isolation valves | Supervised open by one of four methods | IFC-2024 §913.4 |
| The four supervision methods | Supervising station signal; local signal at a constantly attended location; locked open; sealed with weekly recorded inspection inside a fenced enclosure under the owner's control | IFC-2024 §913.4 |
| Valve supervisory (tamper) switch | Signals within 2 turns of the handwheel or one-fifth of the valve's travel from open | NFPA 72-2025 Ch. 17 ⚑ |
| Tamper restoration | Signal clears only when the valve is fully open | NFPA 72-2025 Ch. 17 ⚑ |
| Control valve type | Listed indicating valve; not able to close in under 5 s from fully open at maximum operating speed | NFPA 13-2025 Ch. 16 ⚑ |
| Backflow preventer at acceptance | Forward-flow tested at the system demand, including hose where hose is supplied through it | NFPA 13-2025 Ch. 29 ⚑ |
| Means to forward-flow test | Permanently provided downstream of the backflow preventer (test header, hose valves or a bypass to drain) | NFPA 13-2025 Ch. 16 ⚑ |
| Backflow preventer, periodic | Forward-flow test at system demand every year | NFPA 25-2026 Ch. 13 ⚑; NFPA 25-2017 §13.7.2.1 |
| Control valve full operation | Each valve operated through its full range and returned every year | NFPA 25-2026 Ch. 13 ⚑ |
| Control valve inspection | Weekly if sealed; monthly if locked; less often if electrically supervised | NFPA 25-2026 Ch. 13 ⚑ |

**How it's tested**

1. List every valve that can shut off water: city connection, post indicator valves, backflow isolation valves, pump suction and discharge, riser, sectional and floor control valves, and trim valves.
2. For each, confirm it is a listed indicating type (outside screw and yoke, butterfly with indicator, or post indicator), identified by a sign that says what it controls. ⚑
3. Close each supervised valve slowly and count turns: the supervisory signal must arrive within 2 turns or one-fifth of travel. ⚑
4. Confirm the panel shows a supervisory signal (not alarm, not trouble) with the correct device description, and that the supervising station receives it.
5. Reopen fully and confirm the signal restores only at full open; for a post indicator valve, check the target reads OPEN. ⚑
6. Lock or seal the valve open where the owner's or insurer's program calls for it.
7. Backflow forward-flow test: flow the system demand through the assembly using the test header or hose valves, measure the flow, and record the pressure upstream and downstream. ⚑
8. Have the backflow assembly's own performance test (the check and relief valve test required by the water authority) done by a certified tester and filed.
9. Confirm check valves are installed in the correct direction with access for inspection, and the FDC check valve has an automatic ball drip.

**Cause and effect**

| Input | Outputs |
| --- | --- |
| Riser or sectional control valve closed 2 turns | Supervisory signal for that valve at the panel and the supervising station; no evacuation |
| Post indicator valve closed | Supervisory signal; target shows SHUT |
| Backflow isolation valve closed | Supervisory signal |
| Fire pump suction or discharge valve closed | Supervisory signal |
| Dry or pre-action low air pressure | Supervisory signal |
| Valve room or tank low temperature | Supervisory signal |
| Tamper switch wiring cut or cover removed | Trouble signal |

**What goes wrong**

- A valve left closed or partly closed after testing. The main drain test catches it: a low or slow-recovering residual means a restriction upstream.
- Tamper switch set so loosely that the valve is half closed before it signals, or it restores before the valve is fully open.
- Two valves wired to one address with a generic label, so nobody knows which valve is off normal.
- Tamper switches reporting as alarm or trouble because of programming.
- Backflow preventer never forward-flowed because no test header or drain was provided.
- A reduced-pressure assembly installed where its relief discharge has no drain big enough, flooding the valve room.
- A check valve installed backward, or with no clearance to open the cover.
- A valve in a ceiling space or locked room with no access and no sign.

**Judgment calls**

- Locks or tamper switches? For a data center, both: the fire code requires electrical supervision, and locks or seals stop the casual closure that supervision only reports. Insurers commonly expect both.
- Double check or reduced-pressure assembly is the water authority's decision, based on the hazard to the potable supply (for example antifreeze or chemical additives); the designer must carry its friction loss in the calculation.
- The contractor offers the backflow tester's certificate as proof of the forward-flow test. They are different tests: the certificate proves the checks hold backward; the forward-flow test proves the assembly opens enough to pass design flow.
- If full demand cannot be flowed through the assembly because of drainage limits, flow the most that can be handled, record it, and log the limitation for the owner; then fix the drainage.

**FM Global**

- FM's valve supervision and impairment guidance is in FM DS 2-81 ⚑: valves locked open and inspected on a set cycle, and a tag (permit) system whenever a valve is shut.
- Shutting any valve on an insured site normally requires notifying the insurer through its impairment program before the valve is touched; see *Impairments, fire watch and system shutdowns* in Cx process and integrated testing.

**Ask on site**

- Is there a single valve list with location, normal position, tamper address and lock status?
- Where is the forward-flow test connection, and where does the water go?
- Who holds the keys to valve locks, and what is the impairment procedure for closing a valve?

**Edition notes**

- The fire code's supervision rule and its numbering are the same in the 2021 edition (IFC-2021 Ch. 9 ⚑).
- Tamper switch testing and signal timing are covered in *Fire alarm inspection, testing and maintenance frequencies* in Fire alarm and communications.

### Water-based system inspection, testing and maintenance

NFPA 25 takes over the day the system is accepted: the fire code makes it the ITM standard for water-based systems (IFC-2024 Table 901.6.1). The acceptance records are the baseline every later test is compared against, so what a commissioning engineer hands over decides whether the owner's first annual inspection means anything. NFPA 25 checks that the system still works as installed; it does not re-evaluate whether the design suits the hazard.

**Key facts: frequencies to know at turnover**

| Fact | Value | Citation |
| --- | --- | --- |
| Gauges on wet systems | Inspected quarterly | NFPA 25-2026 Ch. 5 ⚑ |
| Gauges on dry and pre-action systems | Inspected weekly, or monthly where air pressure is supervised at a constantly attended location | NFPA 25-2026 Ch. 13 ⚑ |
| Gauges | Replaced or calibrated every 5 years; accurate within 3% of full scale | NFPA 25-2026 Ch. 13 ⚑ |
| Sprinklers, pipe, fittings and hangers | Inspected from floor level every year | NFPA 25-2026 Ch. 5 ⚑ |
| Storage clearance below sprinkler deflectors | 18 in. minimum | NFPA 25-2026 Ch. 5 ⚑; NFPA 25-2023 §5.2.1.2.1 |
| Waterflow alarm devices, mechanical (water motor gong) | Tested quarterly | NFPA 25-2026 Ch. 13 ⚑ |
| Waterflow alarm devices, vane and pressure switch type | Tested semiannually | NFPA 25-2026 Ch. 13 ⚑ |
| Dry and pre-action waterflow alarm test method | Through the bypass, the inspector's test connection or automated testing | NFPA 25-2026 §13.2.3.6 |
| Main drain test | Every year at each water supply lead-in | NFPA 25-2026 Ch. 13 ⚑; NFPA 25-2017 §13.2.5 |
| Main drain test where the only supply is through a backflow preventer or pressure-reducing valve | Quarterly on at least one system downstream | NFPA 25-2026 Ch. 13 ⚑; NFPA 25-2017 §13.2.5 |
| Main drain trigger | A 10% drop in full-flow pressure from the acceptance or earlier tests is investigated | NFPA 25-2026 Ch. 13 ⚑; NFPA 25-2017 §13.2.5.3 |
| Backflow preventer forward-flow test | Every year at system demand | NFPA 25-2026 Ch. 13 ⚑; NFPA 25-2017 §13.7.2.1 |
| Dry-pipe valve trip test | Every year, in warm weather | NFPA 25-2026 Ch. 13 ⚑; NFPA 25-2017 §13.4.5.2.2 |
| Dry-pipe full-flow trip test | Every 3 years, control valve fully open | NFPA 25-2026 Ch. 13 ⚑; NFPA 25-2017 §13.4.5.2.2.2 |
| Quick-opening devices | Tested quarterly | NFPA 25-2026 Ch. 13 ⚑; NFPA 25-2017 §13.4.5.2.4 |
| Dry system air leakage test | Every 3 years | NFPA 25-2026 Ch. 13 ⚑ |
| Internal assessment of piping | Every 5 years | NFPA 25-2026 Ch. 14 ⚑ |
| Standpipe flow test | Every 5 years | NFPA 25-2026 Ch. 6 ⚑ |
| Manual and semiautomatic dry standpipe hydrostatic test | Every 5 years, 200 psi for 2 h | NFPA 25-2026 Ch. 6 ⚑; NFPA 25-2023 §6.3.2.1 |
| Private hydrants | Inspected annually and after use; flow tested annually | IFC-2024 §507.5.3 |
| Exposed private main piping | Inspected annually; flow tested every 5 years | IFC-2024 §507.5.3 |
| Automated test equipment that does not flow water | A real water-flow test every 3 years | NFPA 25-2026 §4.7.4.2 |

**Key facts: sprinkler testing and replacement ages**

| Fact | Value | Citation |
| --- | --- | --- |
| Standard-response sprinklers | Sample tested at 50 years, then every 10 years | NFPA 25-2026 Ch. 5 ⚑; NFPA 25-2023 §5.3.1.1.1 |
| Standard-response sprinklers at 75 years | Tested every 5 years, or replaced | NFPA 25-2026 Ch. 5 ⚑; NFPA 25-2023 §5.3.1.1.1.4 |
| Fast-response sprinklers (not ESFR or CMSA) | Sample tested at 25 years, then every 10 years | NFPA 25-2026 Ch. 5 ⚑; NFPA 25-2023 §5.3.1.1.1.1 |
| ESFR and CMSA sprinklers | Sample tested at 20 years, then every 10 years | NFPA 25-2026 Ch. 5 ⚑; NFPA 25-2023 §5.3.1.1.1.2 |
| Dry sprinklers | Sample tested at 20 years, then every 10 years | NFPA 25-2026 Ch. 5 ⚑; NFPA 25-2023 §5.3.1.1.1.5 |
| Sprinklers in harsh or corrosive environments | Sample tested every 5 years, or replaced | NFPA 25-2026 Ch. 5 ⚑; NFPA 25-2023 §5.3.1.1.2 |
| Sprinklers made before 1920 | Replaced, no testing option | NFPA 25-2026 Ch. 5 ⚑; NFPA 25-2023 §5.4.1.1 |
| Sample size | 4 sprinklers or 1% of those in the sample area, whichever is more | NFPA 25-2026 §5.3.1.2 |
| One sample sprinkler fails | Every sprinkler the sample represents is replaced | NFPA 25-2026 §5.3.1.3 |
| Recessed, flush or concealed escutcheons and cover plates | Replaced with listed parts when missing, damaged, corroded, loaded or field painted | NFPA 25-2026 §5.2.1.1.5 |
| Spare sprinkler cabinet list | Lists each sprinkler by identification number with K-factor and temperature rating, the wrench model, and the quantity installed | NFPA 25-2026 §5.4.1.6.6.1 |

**Obstruction investigation and internal assessment**

- The 5-year internal assessment opens the system at a flushing connection at the end of a main and removes a sprinkler near the end of a branch line, looking for foreign organic and inorganic material (NFPA 25-2026 Ch. 14 ⚑).
- An obstruction investigation goes further and is triggered by conditions, not the calendar; it examines at least 4 points: the system valve, the riser, a cross main and a branch line (NFPA 25-2026 Ch. 14 ⚑; NFPA 25-2017 §14.3.2.2).
- Typical triggers: material discharged during a main drain or flow test, plugged sprinklers or inspector's test, foreign material in a dry valve or check valve, pinhole leaks, repeated false trips of a dry valve, a dry system water delivery time markedly longer than at acceptance, and work on the supply main without flushing (NFPA 25-2026 Ch. 14 ⚑).
- New in 2026: failing to keep the nitrogen supply in service, other than as a planned impairment, is a trigger (NFPA 25-2026 §14.3.1).
- If the investigation finds enough material to obstruct pipe or sprinklers, a full flushing program follows (NFPA 25-2026 Ch. 14 ⚑; NFPA 25-2017 §14.3.3).

**What the 2026 edition changed**

- Notification of the owner and AHJ applies to planned and emergency impairments alike (NFPA 25-2026 §4.1.4.1).
- Impairments and deficiencies are corrected on a schedule the AHJ approves (NFPA 25-2026 §4.1.6.2).
- Ice in piping between the supply and the sprinklers is an impairment, and frozen components are thawed or replaced before the system is restored (NFPA 25-2026 §4.1.2.6).
- Corrosion-mitigation equipment relied on for a C-factor of 120 (nitrogen, vapor corrosion inhibitor, vacuum) is itself inspected, tested and maintained per its manufacturer (NFPA 25-2026 §4.1.5.1).
- ITM is done by people qualified for the specific task they perform (NFPA 25-2026 §4.1.1.3); the 2026 edition removed the earlier list of ways a person could become qualified.
- Abandoned systems get sprinklers, hose valves and alarm devices removed and pipe marked (NFPA 25-2026 §4.1.13).
- Full impairment procedure and fire watch: see *Impairments, fire watch and system shutdowns* in Cx process and integrated testing.

**Sequence: the turnover baseline**

1. File the underground and aboveground material and test certificates.
2. Record static and residual main drain pressures for every riser, with date and which valves were open.
3. Record dry and pre-action trip pressures, trip times and water delivery times.
4. Record the backflow forward-flow test: flow and pressure upstream and downstream.
5. File the flow test, the final hydraulic calculations and as-built drawings; confirm data plates match.
6. Hand over the valve list with normal positions, tamper addresses and locks.
7. Stock the spare sprinkler cabinet with every type installed, the wrenches and the list.
8. Give the owner the ITM schedule by frequency, the manufacturer's literature, and a copy of NFPA 25 or access to it.
9. Record the installation year of sprinklers by area, so the testing clock can be tracked.
10. Walk the owner's staff through valve locations, the main drain test and the impairment procedure.

**What goes wrong**

- No acceptance main drain numbers were recorded, so the 10% comparison has nothing to compare with. ⚑
- Gauges older than 5 years, or reading differently on the two sides of an open alarm valve. ⚑
- Annual "inspection" reports that tick boxes but show no flow, pressure or time values.
- A dry system's delivery time growing year on year with no investigation.
- Spare cabinet missing types that were added during fit-out.
- An inspector's test connection that discharges indoors, so it is never opened fully.
- Corrosion and microbiological growth in dry and pre-action pipe found only when pinhole leaks appear over equipment.

**Judgment calls**

- The owner asks why the brand-new system needs an inspection contract in year one. Weekly, monthly and quarterly tasks start at turnover. Field experience, not a figure from the standard, is that the first year is when valves get left closed after fit-out work and low points freeze in the first winter.
- The ITM contractor classes a finding as a noncritical deficiency and the owner wants to defer it. NFPA 25 separates impairments (the system may not work), critical deficiencies and noncritical deficiencies (NFPA 25-2026 Ch. 3 ⚑); in a data center, anything affecting a system over critical load deserves an impairment-level response whatever the label.
- The AHJ has adopted the 2020 or 2023 edition, not 2026. Follow the adopted edition for compliance, and adopt later clarifications (such as impairment notification) as owner policy where they are stricter.
- Sample testing or replacement at the age limits: for a small population, replacing is often cheaper than lab testing and resets the clock.

**FM Global**

- FM DS 2-81 ⚑ is FM's fire protection inspection, testing and maintenance data sheet; its frequencies for valve inspections, main drain tests and dry valve trips are broadly similar to NFPA 25 but not identical, and insured sites are audited against it.
- FM expects weekly or monthly recorded valve inspections depending on how the valve is secured, and use of its impairment notification program whenever protection is shut (FM DS 2-81 ⚑).

**Ask on site**

- Which edition of NFPA 25 has the jurisdiction adopted, and does the insurer audit to FM DS 2-81?
- Who is the owner's impairment coordinator from day one?
- Where are the acceptance baselines kept, and has the ITM contractor been given them?
- Is automated or remote testing equipment installed, and how is it verified?

**Edition notes**

- The fast-response sprinkler first test moved from 20 years to 25 years in the 2023 edition (NFPA 25-2023 §5.3.1.1.1.1); dry sprinklers went from 15 years in 2020 to 20 years in 2023 (NFPA 25-2023 §5.3.1.1.1.5).
- The 2026 edition adds that dwelling-unit sprinklers in service for 50 years are replaced with fast-response sprinklers or sample tested (NFPA 25-2026 §5.3.1.1.1.7).
- Main drain numbering has moved between editions: public sources place it in section 13.2.5 for 2017 (NFPA 25-2017 §13.2.5) and under different paragraph numbers in 2023; cite your adopted edition.
- In the 2023 edition dry and pre-action waterflow alarms had to be tested through the bypass; 2026 adds the inspector's test connection and automated testing as options (NFPA 25-2026 §13.2.3.6).
- The dry system water delivery increase that triggers an obstruction investigation may have changed in recent editions (public summaries mention both 50% and 25%); confirm it in the adopted edition. ⚑

### To verify: Sprinklers, underground and standpipes

- [ ] Flushing flow table (10 ft/s; 390, 880, 1,560, 2,440 and 3,520 gpm for 4 to 12 in.), the "flush until clear" criterion and the fallback where the table flow is not attainable — NFPA 24-2025 Ch. 10 (section and table numbers not confirmed for 2025; table number confirmed only for 2013)
- [ ] Underground hydrostatic test (200 psi or working + 50 psi, 2 h, ±5 psi, less than 5 psi loss) section numbers — NFPA 24-2025 Ch. 10 and NFPA 13-2025 Ch. 6 (confirmed for NFPA 13-2022 and NFPA 24-2019 only)
- [ ] Allowable leakage formula L = SD√P ÷ 148,000 and when measured make-up water applies — NFPA 24-2025 Ch. 10 (value and section not confirmed)
- [ ] Backfill between joints before testing; coating of rods and clamps; thrust block and restrained joint provisions — NFPA 24-2025 Ch. 10 (sections not confirmed)
- [ ] Depth of cover: 2.5 ft minimum, 1 ft below frost, 3 ft under driveways, 4 ft under railroad tracks — NFPA 24-2025 Ch. 10 (values and section not confirmed)
- [ ] Contents of the contractor's material and test certificate for underground piping — NFPA 24-2025 Ch. 10 (figure number not confirmed)
- [ ] FM requirements for private mains: FM Approved components, looping, sectional valves, flushing — FM DS 3-10 (revision date and sections not confirmed)
- [ ] NFPA 291 section numbers for 20 psi residual, 10% drop, peak-demand timing, pitot below 10 psi, discharge formula and constant (29.83 or 29.84), 20 psi projection formula, 5-year interval — NFPA 291-2025 Ch. 4 (confirmed for the 2022 edition only)
- [ ] Outlet coefficients 0.90, 0.80 and 0.70 — NFPA 291-2025 Ch. 4 (section not confirmed)
- [ ] Hydrant classes and colors: AA light blue 1,500 gpm or more, A green 1,000 to 1,499, B orange 500 to 999, C red under 500 — NFPA 291-2025 Ch. 5 (top and bottom classes confirmed for the 2022 edition only)
- [ ] Sprinklered-building fire flow reduction (to 25% of the table value, not below 1,000 gpm), durations, and hydrant spacing — IFC-2024 Appendix B and Appendix C (not confirmed; apply only where adopted)
- [ ] Flow test no older than 12 months before working plan submittal — NFPA 13-2025 Ch. 5 (section not confirmed)
- [ ] FM hose stream allowances and durations; hazard categories HC-1 to HC-3 with their densities and demand areas — FM DS 3-26 (revision date, values and sections not confirmed)
- [ ] Aboveground hydrostatic test paragraph numbers (200 psi, 2 h, 50 psi over working pressure above 150 psi, low-point gauge, FDC piping, cold-weather air test, 40 psi for 24 h with 1.5 psi loss) — NFPA 13-2025 Ch. 29 (confirmed for the 2022 edition only; the source for the air test section does not state its edition)
- [ ] Modification testing (working pressure; more than 20 sprinklers isolated and tested at 200 psi) — NFPA 13-2025 Ch. 30 (confirmed for 2022 only)
- [ ] Local waterflow alarm within 5 min of flow at the inspector's test connection; main drain test recorded at acceptance; ban on leak-sealing additives — NFPA 13-2025 Ch. 29 (sections not confirmed)
- [ ] Waterflow alarm initiation within 90 s; valve supervisory signal within 2 turns or one-fifth travel, restoring only at full open — NFPA 72-2025 Ch. 17 (sections not confirmed; owned by the fire alarm area)
- [ ] Spare sprinklers: minimum 6, and the larger counts for bigger systems — NFPA 13-2025 Ch. 16 (section not confirmed)
- [ ] FM installation rules for sprinklers, obstructions, dry system water delivery and acceptance tests — FM DS 2-0 (revision date and sections not confirmed)
- [ ] Dry-pipe volume thresholds (500 gal; 750 gal with a quick-opening device), the 60 s limit, and the water delivery table (60, 50, 45, 40 and 15 s with 1, 2, 4, 4 and 1 sprinklers) — NFPA 13-2025 Ch. 8 (confirmed for 2016 numbering only; confirm values and paragraph numbers in the 2025 water delivery section)
- [ ] Whether the 2025 rewrite changed any dry-pipe value, and that gridded dry systems were already prohibited before 2025 — NFPA 13-2025 Ch. 8 (edition difference not confirmed)
- [ ] Dry system air pressure (20 psi above trip pressure), 30 min air restoration, quick-opening device and antiflooding rules, check valves only in heated areas, listed calculation program option — NFPA 13-2025 Ch. 8 (confirmed for 2022 numbering only, or not confirmed)
- [ ] Pipe pitch for dry systems: mains ¼ in. per 10 ft, branch lines ½ in. per 10 ft — NFPA 13-2025 Ch. 16 (value and section not confirmed)
- [ ] Single-point densities and areas (0.10, 0.15, 0.20 over 1,500 ft²; 0.30, 0.40 over 2,500 ft²), the extra hazard hose allowance (500 gpm) and durations (30, 60 to 90, 90 to 120 min) and the condition for the lower duration — NFPA 13-2025 Ch. 19 (values and table numbers not confirmed; the 100 and 250 gpm hose allowances are confirmed in Table 19.2.3.1.2)
- [ ] Hazen-Williams C values (120, 100, 140, 150) and the 7 psi minimum sprinkler pressure — NFPA 13-2025 Ch. 28 (table and sections not confirmed; only the 120 allowance for corrosion-mitigated dry pipe is confirmed, in 28.3.4.8.1, and the base value of 100 for dry and pre-action steel pipe has no confirmed section)
- [ ] Hydraulic data plate and general information sign contents — NFPA 13-2025 Ch. 29 (section not confirmed)
- [ ] Standard spray coverage and spacing (225 and 100 ft²; 12 ft for extra hazard; 4 in. and half-spacing from walls; deflector 1 in. minimum) — NFPA 13-2025 Ch. 10 (table and section numbers not confirmed; 130 ft², 15 ft, the 6 ft baffle rule and the 12 in. deflector limit are confirmed)
- [ ] Temperature rating bands, maximum ceiling temperatures and glass bulb colors — NFPA 13-2025 Ch. 7 (table number not confirmed)
- [ ] RTI limits for quick response (50 or less) and standard response (80 or more) — NFPA 13-2025 Ch. 3 (section not confirmed)
- [ ] Three-times rule, structural-members-only limit and beam rule — NFPA 13-2025 Ch. 10 (confirmed for 2022 numbering only)
- [ ] Whether the private mains standard fixes the order of flushing and the hydrostatic test, and its rule that flushing is complete before connection to system piping — NFPA 24-2025 Ch. 10 (not confirmed; public AHJ checklists differ on the order)
- [ ] Underground pass criterion reads as either a gauge loss under 5 psi or no visible leakage — NFPA 13-2025 Ch. 6 and NFPA 24-2025 Ch. 10 (wording confirmed for NFPA 13-2022 only)
- [ ] 18 in. clearance to storage in the installation standard, and 36 in. for ESFR and CMSA — NFPA 13-2025 Ch. 10 and Ch. 13 (sections not confirmed; 18 in. confirmed in NFPA 25-2023)
- [ ] Conditions for omitting sprinklers from electrical equipment rooms — NFPA 13-2025 Ch. 9 (section not confirmed)
- [ ] Standpipe classes, flows (500 + 250 gpm, 1,000 and 1,250 gpm maximum), residual pressures (100 psi and 65 psi) — NFPA 14-2024 Ch. 3 and Ch. 7 (section numbers not confirmed after the 2024 reorganization)
- [ ] Standpipe acceptance tests: hydrostatic, flow, manual standpipe via FDC, dry standpipe 250 gpm in 3 min, backflow forward flow — NFPA 14-2024 Ch. 11 (confirmed for the 2016 edition only)
- [ ] Removal of the check valve requirement for interconnected standpipes — NFPA 14-2024 Ch. 7 (section not confirmed)
- [ ] FDC inlet height 18 to 48 in. above grade — NFPA 13-2025 Ch. 16 (section not confirmed)
- [ ] FM standpipe and hose guidance — FM DS 4-4N (data sheet number, revision and sections not confirmed)
- [ ] Indicating valve requirement and 5 s minimum closing time; permanent means for forward-flow testing; forward-flow test at acceptance — NFPA 13-2025 Ch. 16 and Ch. 29 (sections not confirmed)
- [ ] Control valve inspection frequencies (weekly sealed, monthly locked, electrically supervised interval) and annual full operation — NFPA 25-2026 Ch. 13 (values and sections not confirmed)
- [ ] FM valve supervision, inspection frequencies and impairment program — FM DS 2-81 (revision date and sections not confirmed)
- [ ] IFC 2021 numbering of the sprinkler supervision rule — IFC-2021 Ch. 9 (edition difference not checked)
- [ ] Gauge inspection frequencies, 5-year gauge replacement or calibration and 3% accuracy — NFPA 25-2026 Ch. 5 and Ch. 13 (sections not confirmed)
- [ ] Annual floor-level sprinkler inspection; 18 in. storage clearance paragraph — NFPA 25-2026 Ch. 5 (clearance paragraph confirmed for the 2023 edition only)
- [ ] Waterflow alarm device test frequencies (quarterly mechanical, semiannual vane and pressure switch) — NFPA 25-2026 Ch. 13 (sections not confirmed)
- [ ] Main drain test frequency, quarterly condition and 10% trigger paragraph numbers — NFPA 25-2026 Ch. 13 (confirmed for 2017 only; numbering moved in 2023)
- [ ] Backflow forward-flow, dry valve trip (annual, 3-year full flow), quick-opening device quarterly and 3-year air leakage tests — NFPA 25-2026 Ch. 13 (confirmed for 2017 numbering only, or not confirmed)
- [ ] 5-year internal assessment, obstruction investigation triggers, 4 examination points, flushing program, and the dry system delivery-time trigger (50% or 25%) — NFPA 25-2026 Ch. 14 (confirmed for 2017 numbering only; trigger value not confirmed)
- [ ] Standpipe 5-year flow test and 5-year hydrostatic test — NFPA 25-2026 Ch. 6 (hydrostatic test confirmed for the 2023 edition only)
- [ ] Sprinkler testing ages (50, 75, 25, 20, 20 years; harsh environments 5 years; pre-1920 replacement) — NFPA 25-2026 Ch. 5 (confirmed for the 2023 edition only)
- [ ] Definitions of impairment, critical deficiency and noncritical deficiency — NFPA 25-2026 Ch. 3 (section not confirmed)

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

## Fire pumps and water tanks

The field acceptance test proves the installed pump reproduces its certified shop curve at churn, 100% and 150% of rated flow.

A data center campus usually cannot rely on the public main alone: the sprinkler and pre-action demand of large data halls, plus hose streams, is met by one or more fire pumps taking suction from a dedicated storage tank or a boosted city connection. This area covers the pump, its driver and controller, the jockey pump, the pump room and its power supply, the tank, and the periodic testing that keeps them in service. It ties to the underground and sprinkler systems the pump feeds (see *Hydraulic calculations and design basis* in Sprinklers, underground and standpipes), to the fire alarm system that supervises it (see *Signals, supervising stations and transmission* in Fire alarm and communications), and to the generator plant that backs up an electric pump (see *Transfer switches, transfer times and load shed* in Emergency power and electrical interfaces). NFPA 20 governs installation and acceptance, NFPA 22 the tank, NFPA 25 the periodic work, and NEC Article 695 the electrical supply.

### Fire pump acceptance test

The field acceptance test proves three things at once: the pump as installed still makes its factory curve, the driver and controller start and carry it under every condition, and the water supply can feed it. In a data center it is also the first time the campus fire water system is run at full demand, so it finds supply and piping defects as often as pump defects.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Flow points for a constant-speed pump | churn (no flow), 100% and 150% of rated flow | NFPA 20-2025 Ch. 14 ⚑ |
| Hydrostatic test of suction and discharge piping | 200 psi, or 50 psi above the maximum working pressure where that is higher | NFPA 20-2025 Ch. 14 ⚑ |
| Hydrostatic test duration | 2 h | NFPA 20-2025 Ch. 14 ⚑ |
| Suction piping flush | at a tabulated rate by pipe size or the system demand, whichever is greater, before the pump is connected to it | NFPA 20-2025 Ch. 14 ⚑ |
| Starts during the test | at least 6 automatic and 6 manual | NFPA 20-2025 Ch. 14 ⚑ |
| Electric driver run per start | at least 5 min at full speed | NFPA 20-2025 Ch. 14 ⚑ |
| Diesel driver run per start | no 5 min run is needed between successive starts until the cumulative cranking time reaches 45 s | NFPA 20-2025 Ch. 14 ⚑ |
| Total pump running time during the test | not less than 1 h | NFPA 20-2025 Ch. 14 ⚑ |
| Electric motor voltage during the test | not more than 5% below or 10% above rated voltage | NFPA 20-2025 Ch. 14 ⚑ |
| Electric motor current | not above full-load amperes times the service factor at any flow point | NFPA 20-2025 Ch. 14 ⚑ |
| Alternate power transfer | made with the pump at peak (150%) load; no overcurrent device on either source may open | NFPA 20-2025 Ch. 14 ⚑ |
| Starts on the alternate source | at least half of the automatic and manual starts, where an alternate source is provided | NFPA 20-2025 Ch. 14 ⚑ |
| Acceptance criterion | the installed pump matches the manufacturer's certified shop test curve within the accuracy of the test equipment | NFPA 20-2025 Ch. 14 ⚑ |
| Factory curve limits the shop curve already meets | at least 65% of rated pressure at 150% of rated flow; not more than 140% of rated pressure at any point including shutoff | FM Class 1311 (Aug 2023) §4.2.1 |

**Who must attend**

- The pump manufacturer, the engine manufacturer (diesel), the controller manufacturer and the transfer switch manufacturer (where there is one), or their factory-authorized representatives (NFPA 20-2025 Ch. 14 ⚑; NFPA 20-2016 §14.2.1).
- The AHJ is notified of the time and place in advance (NFPA 20-2025 Ch. 14 ⚑; NFPA 20-2016 §14.2.2).
- The installing contractor, the electrical contractor, the owner's representative, the commissioning engineer, and the insurer's engineer where the site is insured to FM Global standards.

**How it's tested**

1. Confirm the paperwork: certified shop test curve for this serial number, approved shop drawings, driver and controller data, and the contractor's certificate for flushing and hydrostatic testing of the suction and discharge piping (NFPA 20-2025 Ch. 14 ⚑; NFPA 20-2016 §14.1.2, §14.1.3).
2. Confirm all power and control wiring is complete and checked, including the alternate source, the jockey pump and remote signals (NFPA 20-2025 Ch. 14 ⚑; NFPA 20-2016 §14.2.3).
3. Walk the installation: suction and discharge valves open and supervised, suction reducer and elbow orientation, circulation relief valve piped to drain, sensing lines and their orifice check valves, coupling guard, alignment record, tank level or city supply available.
4. Notify the supervising station and site operations, and place the pump signals on test; confirm where the test water goes (hose header to a safe discharge area, or a flow meter loop).
5. Set up calibrated suction and discharge gauges, a tachometer, and a voltmeter and ammeter (electric) at the controller; record nameplate data.
6. Bump or check rotation, then start the pump at churn: record suction and discharge pressure, speed, voltage and current, and confirm the circulation relief valve is flowing. ⚑
7. Open hose valves (or the meter loop) to 100% of rated flow: record pitot or meter readings, pressures, speed, volts and amps. ⚑
8. Increase to 150% of rated flow and record the same data; confirm suction pressure stays at or above 0 psi (NFPA 20-2025 Ch. 4 ⚑).
9. With the pump at peak load, simulate loss of normal power and confirm transfer to the alternate source and retransfer without opening any overcurrent device. ⚑
10. Complete the start count: automatic starts by dropping pressure at the sensing line, manual starts at the controller, emergency-run handle (electric), remote start where fitted, each battery set and the manual crank contactors (diesel), split between normal and alternate power. ⚑
11. Test the controller functions: phase reversal and phase loss signals, minimum run timer or manual stop, pressure recorder, and every remote signal at the fire alarm panel. ⚑
12. Diesel only: verify overspeed shutdown and reset, low oil pressure, high coolant temperature, failure-to-start (overcrank), low fuel and battery and charger failure signals. ⚑
13. Correct the readings to rated speed, convert to net pressure, plot against the shop curve and judge the result (see *Pump curves, rated points and the affinity laws*).
14. Restore: close hose valves slowly, return the controller to automatic, verify jockey and fire pump start and stop pressures, take signals off test, and confirm the tank is refilling.
15. Record: test data sheet, plotted curve, instrument calibration, attendee list, deficiencies, and the as-left settings.

**What goes wrong**

- Suction pressure collapses at 150%: a partly closed suction valve, an undersized or obstructed supply, or a low tank; the pump is fine and the supply is not.
- Motor draws more than full-load amperes times service factor at 150%: low voltage at the controller, or the wrong impeller trim. ⚑
- Transfer switch trips the generator breaker at peak load: the alternate source was not sized for starting the pump under load. ⚑
- Start count done entirely on normal power, or entirely on one battery set: the required split was skipped. ⚑
- Remote signals never checked at the fire alarm panel: the pump passed hydraulically and the building still cannot see it.

**Judgment calls**

- If the supply cannot deliver 150%, the test may run to the maximum flow available, but it must at least prove 100% of rated flow and the system demand; record why, because the same limit will govern every annual test (NFPA 20-2025 Ch. 14 ⚑).
- A meter loop that recirculates to suction proves the pump and not the supply; ask for the hose header on acceptance so the tank outlet, suction pipe and vortex plate see full flow.
- When the contractor says it passed but there is no certified curve on site, there is nothing to pass against: stop and get the curve for that serial number.
- When the AHJ accepts a result the insurer's engineer does not, record both positions and close the insurer's point as an issue; do not sign turnover on the lower bar without the owner's decision.

**Walk me through it**

1. I start with paper: the certified shop curve, the flushing and hydrostatic certificates for suction and discharge piping, and proof the manufacturers' representatives and the AHJ are present or notified. ⚑
2. I confirm wiring is complete on both power sources, valves are open, the tank is full, and signals are on test with the supervising station.
3. Calibrated gauges go on suction and discharge; I record nameplate flow, pressure and speed.
4. First point is churn: suction, discharge, speed, volts and amps, and I check the circulation relief valve is discharging. ⚑
5. Second point is 100% of rated flow through the hose header, read by pitot at each nozzle. ⚑
6. Third point is 150%: same readings, and suction pressure must not go below zero. ⚑
7. At peak load I fail normal power and watch the transfer to the alternate source and back, with no breaker opening. ⚑
8. I complete at least 6 automatic and 6 manual starts, half on the alternate source, each electric start run 5 min, and keep the pump running at least 1 h in total. ⚑
9. I test the controller: phase reversal, phase loss, run timer, emergency-run handle, and for a diesel both battery sets, overspeed and the engine trouble signals, each one seen at the fire alarm panel. ⚑
10. I correct the data to rated speed with the affinity laws, plot net pressure against flow, and compare with the shop curve: it must match within instrument accuracy, with volts and amps inside limits. ⚑
11. I restore to automatic, confirm jockey and pump start pressures, clear the test with the supervising station, and issue the record.

**FM Global**

- FM Global's pump data sheet expects FM Approved pumps, drivers and controllers and commonly an acceptance test witnessed by its field engineer; the Approval curve limits are the 65% and 140% points above (FM DS 3-7 ⚑; FM Class 1311 (Aug 2023) §4.2.1).

**Ask on site**

- Where is the certified shop curve for this serial number, and who holds the flushing and hydrostatic certificates?
- Where does 150% of rated flow discharge to, and has the site drainage been checked for it?
- Is the alternate source sized to start the pump at peak load, and who operates the generator plant during the transfer test?

**Edition notes**

- The attendance, notification and wiring-complete requirements are in the same chapter in older editions (NFPA 20-2016 §14.2.1, §14.2.2, §14.2.3); section numbers within the chapter have moved between editions, so check the adopted edition before citing.

### Pump curves, rated points and the affinity laws

A fire pump is bought on three points of one curve, and the acceptance and annual tests are judged by plotting field data against that curve. Field data only compares to the shop curve after it is converted to net pressure and corrected to rated speed.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Rated point | 100% of rated flow at 100% of rated pressure | FM Class 1311 (Aug 2023) §4.2.1 |
| Overload (peak) point | at least 65% of rated pressure at 150% of rated flow | FM Class 1311 (Aug 2023) §4.2.1 |
| Shutoff (churn) limit | not more than 140% of rated pressure | FM Class 1311 (Aug 2023) §4.2.1 |
| Shape of the curve near shutoff | shutoff head not less than 99% of the maximum head (no significant hump) | FM Class 1311 (Aug 2023) §4.2.1 |
| Smallest rated pressure for an Approved split-case pump | 40 psi | FM Class 1311 (Aug 2023) §2.1.2 |
| The same three points in the installation standard | 150% of rated flow at not less than 65% of rated head; shutoff not above 140% | NFPA 20-2025 Ch. 6 ⚑ |
| Diesel governor speed regulation | within 10% between shutoff and maximum load | FM Class 1333 (Apr 2022) §3.4.2 |

**Worked numbers**

- A pump rated 1,500 gpm at 125 psi must make at least 81 psi (65% of 125) at 2,250 gpm (150% of 1,500).
- The same pump may not exceed 175 psi net (140% of 125) at churn.
- Net pressure is what the pump adds: discharge 190 psi with suction 55 psi is 135 psi net.

**Formulas**

Net pressure (add the velocity pressure difference only where suction and discharge gauge connections are different pipe sizes, and correct for any difference in gauge elevation):

```latex
P_{net} = P_{discharge} - P_{suction} + (P_{v,d} - P_{v,s})
```

Flow from a pitot reading at a hose nozzle (Q in gpm, c the nozzle coefficient, d the orifice diameter in inches, P the pitot pressure in psi):

```latex
Q = 29.84 \, c \, d^{2} \sqrt{P}
```

Affinity laws for a change in speed N with the same impeller (Q flow, P pressure or head, BHP power):

```latex
\frac{Q_2}{Q_1} = \frac{N_2}{N_1} \qquad \frac{P_2}{P_1} = \left(\frac{N_2}{N_1}\right)^{2} \qquad \frac{BHP_2}{BHP_1} = \left(\frac{N_2}{N_1}\right)^{3}
```

**Sequence**

1. For each test point compute total flow by summing the nozzle flows (or read the meter).
2. Compute net pressure from the discharge and suction gauges.
3. Record measured speed at that point; correct flow by the speed ratio and net pressure by the speed ratio squared to rated speed.
4. Plot corrected net pressure against corrected flow on the same sheet as the certified shop curve.
5. Plot the uncorrected discharge pressure against flow as well: that is what the system actually receives and is compared with the system demand.
6. Compare: field points should lie on the shop curve within gauge accuracy; record volts and amps (electric) or speed (diesel) beside each point.

**Worked correction**

- Rated speed 1,770 rpm, measured 1,740 rpm, measured 1,480 gpm at 118 psi net.
- Speed ratio is 1,770 / 1,740 = 1.017.
- Corrected flow is 1,480 x 1.017 = 1,505 gpm.
- Corrected net pressure is 118 x 1.017 squared = 122 psi.

**What goes wrong**

- Discharge pressure plotted instead of net pressure: the pump looks far better than it is when suction pressure is high.
- No speed correction on a diesel running 2% slow: pressure reads about 4% low and the pump is wrongly failed.
- A corrected pass treated as the end of the job: the correction is a diagnosis that shows the pump itself is sound. The governor still has to be set to rated speed and the test run again, because the as-left pump must make the curve at the speed it will actually run (see *Troubleshooting a failed pump test*).
- Speed correction used to excuse an electric motor: an induction motor far below nameplate speed has a voltage or overload problem that the correction hides.
- Wrong nozzle coefficient or a damaged playpipe tip: flow is overstated or understated at every point by the same percentage.

**Judgment calls**

- Corrected data tells you about the pump; uncorrected data tells you about the protection. A pump that only meets demand after correction does not meet demand.
- A field curve sitting above the shop curve is not a pass to wave through: check the impeller trim, the speed and the gauges before accepting it, and check churn pressure plus maximum suction pressure against component ratings.
- A flat or rising curve near shutoff matters where pumps run in parallel; ask for the factory curves of both pumps overlaid.

**Ask on site**

- What is the rated speed on the nameplate, and what instrument will measure speed during the test?
- Are the suction and discharge gauge taps the same pipe size, and at the same elevation?

### Electric and diesel controllers and their signals

The controller is the only thing that starts the pump, so its sensing, timers and signals get tested function by function. In a data center the remote signals matter as much as the start: nobody is in the pump house when it runs.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Electric controller: remote signals | pump or motor running; loss of phase; phase reversal; controller connected to the alternate source (where there are two sources) | NFPA 20-2025 Ch. 10 ⚑ |
| Electric controller: local running indication | a visible indicator whenever the controller is in a motor-running condition | NFPA 20-2025 §10.4.6.3 |
| Diesel controller: remote signals | engine running; controller main switch off or in manual; common trouble on engine or controller | NFPA 20-2025 Ch. 12 ⚑ |
| Diesel controller: local engine trouble signals | low oil pressure, high coolant temperature, failure to start (overcrank), overspeed shutdown, battery failure, charger failure, low fuel level | NFPA 20-2025 Ch. 12 ⚑ |
| Electric minimum run time after an automatic start (where automatic stop is used) | 10 min | NFPA 20-2025 Ch. 10 ⚑ |
| Diesel minimum run time after an automatic start (where automatic stop is used) | 30 min | NFPA 20-2025 Ch. 12 ⚑ |
| Diesel attempt-to-start cycle | 6 crank periods of about 15 s separated by 15 s rests, alternating battery sets | NFPA 20-2025 Ch. 12 ⚑ |
| Pressure sensing line | 1/2 in. nominal, one per controller, connected between the discharge check valve and the discharge control valve, with no shutoff valve | NFPA 20-2025 Ch. 4 ⚑ |
| Sensing line dampening | two check valves about 5 ft apart, each with a 3/32 in. orifice in the clapper | NFPA 20-2025 Ch. 4 ⚑ |
| Pressure recorder | senses and records pressure at each controller | NFPA 20-2025 Ch. 10 ⚑ |
| Controller automatic test feature | starts, runs and stops the motor at the no-flow test frequency and duration NFPA 25 requires | NFPA 20-2025 §10.5.2.7.1 |
| Overspeed shutdown on an Approved engine | shuts the engine down when it tries to exceed 110% to 120% of rated speed (setting per the engine maker) and needs a manual reset; where local codes require the engine to keep running, the shutdown may be disabled and only the overspeed alarm kept | FM Class 1333 (Apr 2022) §3.4.3 |

The 10 min and 30 min minimum run after an automatic start is an installation rule for how the controller's automatic stop behaves (NFPA 20-2025 Ch. 10 ⚑, Ch. 12 ⚑). The 10 min and 30 min no-flow test run is a separate periodic-testing rule (NFPA 25-2026 Ch. 8 ⚑). The values match, but they are two requirements in two standards.

**Cause and effect**

| Input | Outputs | Citation |
| --- | --- | --- |
| System pressure falls to the start setpoint | pump starts; pump running signal to the fire alarm system (supervisory) | NFPA 20-2025 Ch. 10 ⚑ |
| Manual start at the controller | pump starts and runs until stopped by hand |  |
| Emergency-run mechanical handle (electric) | contactor closed mechanically, bypassing the control circuit |  |
| Remote start or deluge/pre-action start contact (where fitted) | pump starts; cannot be stopped remotely |  |
| Loss of any phase on the line side | loss-of-phase signal, local and remote | NFPA 20-2025 Ch. 10 ⚑ |
| Phase sequence reversed | phase-reversal signal, local and remote | NFPA 20-2025 Ch. 10 ⚑ |
| Normal power lost (electric with alternate source) | transfer switch moves to alternate source; alternate-source signal | NFPA 20-2025 Ch. 10 ⚑ |
| Diesel fails to start after the full crank cycle | failure-to-start signal; common engine trouble remote | NFPA 20-2025 Ch. 12 ⚑ |
| Diesel overspeed | engine shuts down and locks out; overspeed signal; manual reset at the engine | FM Class 1333 (Apr 2022) §3.4.3; NFPA 20-2025 Ch. 12 ⚑ |
| Low oil pressure or high coolant temperature during a fire start | signal only: the engine keeps running | NFPA 20-2025 Ch. 12 ⚑ |
| Controller selector off or in manual (diesel) | switch-position supervisory signal | NFPA 20-2025 Ch. 12 ⚑ |
| Pressure restored and run timer expired (automatic stop enabled) | pump stops; otherwise it runs until stopped at the controller | NFPA 20-2025 Ch. 10 ⚑, Ch. 12 ⚑ |

**How it's tested**

1. Bleed pressure at the sensing line and record the pressure at which the controller starts the pump; compare with the setting on the data sheet.
2. Restore pressure and time the minimum run timer, or confirm the controller is set for manual stop only.
3. Electric: operate the emergency-run handle and confirm the motor runs with the control circuit bypassed.
4. Electric: simulate phase loss and phase reversal by the controller manufacturer's method and read each signal at the fire alarm panel. ⚑
5. Electric with transfer switch: fail normal power under load and confirm transfer, the alternate-source signal, and retransfer. ⚑
6. Diesel: start from each battery set with the manual crank buttons, then by pressure drop; disable fuel or use the test function to run the full crank cycle to failure-to-start. ⚑
7. Diesel: trip the overspeed device by the engine manufacturer's test method, confirm shutdown, signal and manual reset.
8. Diesel: simulate low oil pressure, high temperature, charger failure and battery failure and confirm each local signal and the common remote trouble. ⚑
9. Record every setting as left, and the point-by-point fire alarm verification.

**What goes wrong**

- Sensing line tapped on the system side of the discharge control valve, or fitted with an isolation valve: closing one valve blinds the controller. ⚑
- Jockey and fire pump sharing one sensing line: each controller needs its own. ⚑
- Orifice check valves installed backwards or left out: the pump hunts on pressure surges, or the pressure reading is sluggish on a real drop. ⚑
- Remote signals landed as one summary point: the fire alarm system cannot tell running from phase loss.
- Diesel controller left in manual after the test: the switch-position signal exists to catch exactly this. ⚑

**Judgment calls**

- Automatic stop is a convenience, not the default: a pump that is the only supply to the systems it serves is normally set for manual stop, and FM Global and many AHJs want manual stop everywhere (NFPA 20-2025 Ch. 10 ⚑; FM DS 3-7 ⚑).
- A diesel in a fire start is sacrificed to keep pumping: only overspeed stops it, which is why low oil pressure and high temperature are signals and not shutdowns (NFPA 20-2025 Ch. 12 ⚑).
- Pump running is a supervisory signal, not an alarm, at most sites; waterflow from the sprinkler system is the alarm. See *Signals, supervising stations and transmission* in Fire alarm and communications.

**FM Global**

- Remote monitoring and automated weekly testing packages have their own Approval standard: an automated churn test must start by pressure drop and run at least 10 min for an electric pump or 30 min for a diesel (FM Class 1330 (Feb 2024) §3.5.1.3).
- The same standard blocks an automated start when the room is flooded, the room is below 39°F or above 120°F, the coupling guard is off, or the controller already has a trouble (FM Class 1330 (Feb 2024) §3.5.1.1).

**Ask on site**

- Is each controller set for automatic or manual stop, and who decided?
- Which pump signals reach the fire alarm panel as separate points, and which reach the building management system?
- Is there a remote start from a pre-action or deluge releasing panel?

### Jockey pump and pressure settings

The jockey (pressure maintenance) pump makes up small leakage so the fire pump only starts on a real demand. Its settings decide whether the fire pump short-cycles, starts late, or never starts at all.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Jockey rated capacity | not less than the normal leakage rate of the system | NFPA 20-2025 §4.27.3 |
| Jockey discharge pressure | enough to hold the desired system pressure | NFPA 20-2025 §4.27.4 |
| Relief valve on the jockey discharge | needed where a centrifugal jockey pump's shutoff pressure exceeds the working pressure rating of the system components, and wherever a turbine-vane (peripheral) jockey pump is used | NFPA 20-2025 §4.27.5.1 |
| Fire pump used as its own pressure maintenance pump | not permitted | NFPA 20-2025 Ch. 4 ⚑ |
| Jockey sensing line | its own line, separate from the fire pump's | NFPA 20-2025 Ch. 4 ⚑ |
| Jockey stop setpoint (annex guidance, not a requirement) | fire pump churn pressure plus minimum static suction pressure | NFPA 20-2025 Annex A ⚑ |
| Jockey start setpoint (annex guidance) | at least 10 psi below the jockey stop | NFPA 20-2025 Annex A ⚑ |
| Fire pump start setpoint (annex guidance) | 5 psi below the jockey start | NFPA 20-2025 Annex A ⚑ |
| Additional fire pumps (annex guidance) | each a further 10 psi lower | NFPA 20-2025 Annex A ⚑ |

**Code or practice**

- Code: the jockey must cover normal leakage, hold system pressure, have its own sensing line, and not over-pressurize components. ⚑
- Annex guidance: the setpoint ladder above; it is the usual starting point and is not enforceable text unless the specification adopts it. ⚑
- Practice only: sizing the jockey at about 1% of fire pump rated flow, or to make up the allowable underground leakage within about 10 min.
- Practice only: a jockey run-period timer and a cycle counter so excessive starts show up as a trend.

**Worked setpoints**

- Fire pump rated 125 psi with 140 psi churn; minimum static suction 50 psi.
- Jockey stop is 140 + 50 = 190 psi. ⚑
- Jockey start is 190 - 10 = 180 psi. ⚑
- Fire pump start is 180 - 5 = 175 psi. ⚑
- Check: 175 psi must still be above the highest system demand pressure at the pump discharge, and 190 psi plus any suction rise must be below component ratings.

**How it's tested**

1. Record the as-found start and stop setpoints of the jockey and each fire pump from the controllers.
2. Bleed pressure slowly at the jockey sensing line: confirm the jockey starts at its setpoint and the fire pump does not.
3. Let the jockey restore pressure and confirm it stops at its setpoint.
4. Bleed faster than the jockey can keep up: confirm the fire pump starts at its setpoint.
5. Count jockey starts over a quiet hour; frequent cycling means a leak, a failed check valve or a waterlogged sensing arrangement.

**What goes wrong**

- Fire pump start set above the jockey start: the fire pump starts on every small leak.
- Setpoints based on maximum suction pressure: on a low-suction day the jockey can never reach its stop pressure and runs continuously.
- Jockey cycling every few minutes: leaking check valve, weeping test header valve, or underground leakage that should have been caught at the hydrostatic test.
- Jockey shutoff pressure above the system rating with no relief valve.

**Judgment calls**

- If the fire pump start pressure by the ladder is below the demand of the most remote system, the ladder is wrong for this site, not the demand; raise it with the designer.
- A variable-speed fire pump controller changes the ladder: the set pressure, not churn, anchors the settings, and the manufacturer's representative sets it.

**Ask on site**

- Who calculated the setpoints, and from which churn and suction pressures?
- How many jockey starts per day is the site seeing during construction?

### Diesel drivers: fuel, batteries, cooling and run timers

A diesel pump has no dependence on site power, which is why data centers often pair one diesel with one electric pump. It adds fuel, starting, cooling and exhaust systems that each need their own checks.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Fuel tank size | 1 gal per horsepower, plus 5% for expansion and 5% for sump | NFPA 20-2025 Ch. 11 ⚑ |
| Fuel tank use | dedicated to the fire pump engine | NFPA 20-2025 Ch. 11 ⚑ |
| Fuel level kept in service | at least two-thirds of tank capacity | NFPA 25-2026 Ch. 8 ⚑ |
| Starting batteries | two battery units, each able to crank the engine alone | FM Class 1333 (Apr 2022) §3.5.2 |
| Cranking capacity proven at listing | 12 cycles of 15 s crank and 15 s rest (6 min) at 40°F, 6 cycles from each battery | FM Class 1333 (Apr 2022) §3.5.1, §3.5.2 |
| Battery chargers | one per battery unit, listed for fire pump service | NFPA 20-2025 Ch. 11 ⚑ |
| Engine power margin at listing | engine rated with a 10% reserve over the power the pump needs | FM Class 1333 (Apr 2022) §3.3.2 |
| Engine derating for altitude | 3% per 1,000 ft above 300 ft | NFPA 20-2025 Ch. 11 ⚑ |
| Engine derating for temperature | 1% per 10°F above 77°F | NFPA 20-2025 Ch. 11 ⚑ |
| Jacket water heater | holds engine coolant at 120°F | FM Class 1333 (Apr 2022) §3.7.1 |
| Governor | holds speed within 10% across the load range | FM Class 1333 (Apr 2022) §3.4.2 |
| Overspeed shutdown | 110% to 120% of rated speed, manual reset (may be alarm-only where local codes require the engine to keep running) | FM Class 1333 (Apr 2022) §3.4.3 |
| Weekly run | no-flow, 30 min | NFPA 25-2026 Ch. 8 ⚑ |
| Minimum run after an automatic start, before automatic stop | 30 min | NFPA 20-2025 Ch. 12 ⚑ |

**Cooling**

- Heat-exchanger engines take raw cooling water from the pump discharge, upstream of the discharge check valve, through a loop with strainer, pressure regulator and an automatic valve, plus a manual bypass with the same parts (NFPA 20-2025 Ch. 11 ⚑).
- The raw water discharges to a visible open waste cone or drain; that flow is how the operator knows the engine is being cooled.
- Because cooling water flows whenever the engine runs, a heat-exchanger-cooled diesel pump does not need a separate circulation relief valve (FM Class 1311 (Aug 2023) §3.2.11).
- Radiator-cooled engines need the room's air path sized for the radiator and do need the circulation relief valve.

**How it's tested**

1. Check fuel: tank size against engine horsepower, level at least two-thirds, level gauge, low-level switch, vent and fill piped outdoors, and flexible connections at the engine. ⚑
2. Check both batteries and both chargers: voltage, charger output, cable terminations, and loss-of-charger signal. ⚑
3. Check the cooling loop: both strainers clean, regulator setting, bypass valves closed, waste cone visible. ⚑
4. Confirm the jacket water heater is energized and the block is warm.
5. Start from battery 1, then battery 2, with the manual crank controls; then start automatically by pressure drop.
6. Run at churn, 100% and 150%: record speed, oil pressure, coolant temperature and cooling water flow at each point.
7. Test overspeed shutdown, reset it, and restart.
8. Set the weekly test timer day and time, and confirm the 30 min run. ⚑
9. Check exhaust: insulated or guarded inside the room, flexible section at the engine, termination outdoors away from air intakes.

**What goes wrong**

- Fuel tank sized for the old engine after a horsepower change in submittals.
- Cooling loop bypass left open after testing: it wastes water and can starve the pump discharge at low flows.
- Cooling water strainer plugged with construction debris from an unflushed suction main: high coolant temperature within minutes at load.
- One battery carrying both starts because the selector or a cable is wrong.
- Engine speed set low at the factory for a different pump: every point reads low until the governor is set to nameplate speed.

**Judgment calls**

- Weekly 30 min runs burn fuel and wet-stack a lightly loaded engine; do not shorten the run to save fuel, keep the tank above two-thirds instead. ⚑
- The low oil pressure and high temperature shutdowns that operate during a timer-started weekly test must not operate on a fire start; test both modes. ⚑
- Fuel quality is an ITM item from day one: fuel delivered early in construction can be a year old at turnover. See *Generator fuel storage and day tanks* in Energy storage and hazards for tank and spill rules.

**Ask on site**

- What horsepower is on the engine nameplate, and what is the tank's usable capacity?
- When was the fuel delivered, and has it been sampled?
- Is the weekly timer start coordinated with site operations and the supervising station?

### Pump room, protection and power supply

The pump room has to survive the fire the pump is fighting, stay warm and dry, and keep power on the motor when everything else is being shut down. For an electric pump, the electrical rules deliberately run the motor to destruction instead of tripping it.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Room separation, building not fully sprinklered or a high-rise | 2 h fire-rated construction, or 50 ft separation for a detached pump house | NFPA 20-2025 Ch. 4 ⚑ |
| Room separation, fully sprinklered non-high-rise | 1 h fire-rated construction, or 50 ft separation | NFPA 20-2025 Ch. 4 ⚑ |
| Minimum room temperature | 40°F | NFPA 20-2025 Ch. 4 ⚑ |
| Room contents | pump equipment only; not a storage room | NFPA 20-2025 Ch. 4 ⚑ |
| Floor | pitched to a drain so water clears the pump, driver and controller | NFPA 20-2025 Ch. 4 ⚑ |
| Lighting | normal lighting plus emergency lighting, not fed from the engine starting batteries | NFPA 20-2025 Ch. 4 ⚑ |
| Power source capacity | carries locked-rotor current of the fire pump and jockey motors plus full-load current of accessories | NEC-2023 §695.3(A) |
| Overcurrent device in the supply | sized to carry the locked-rotor current of the largest pump motor plus the other loads indefinitely | NEC-2023 §695.4(B)(2)(a)(1) |
| Alternative overcurrent device | listed for fire pump service, not field adjustable, holds 600% of full-load current for 2 min and 300% for 10 min | NEC-2023 §695.4(B)(2)(a)(2) |
| Supply conductor ampacity | 125% of pump and jockey motor full-load current plus 100% of accessories | NEC-2023 §695.6(B)(1) |
| Overload protection | none: fire pump power circuits have short-circuit protection only | NEC-2023 §695.6(C) |
| Ground-fault protection of equipment | not permitted in the fire pump power circuit | NEC-2023 §695.6(G) |
| Voltage drop while starting | not more than 15% below rated voltage at the controller line terminals | NEC-2023 §695.7(A) |
| Voltage drop while running | not more than 5% below motor rated voltage at 115% of full-load current | NEC-2023 §695.7(D) |
| Transformer dedicated to the pump | at least 125% of pump and jockey motor loads plus 100% of accessories; no secondary overcurrent protection | NEC-2023 §695.5(A), §695.5(B) |
| Transfer of power | takes place in the pump room | NEC-2023 §695.3(F) |
| Listing | controllers, motors and transfer switches listed for fire pump service | NEC-2023 §695.10 |
| Protection from water | controllers and transfer switches located or shielded so escaping water cannot reach them | NEC-2023 §695.12(E) |
| Surge protection | a listed surge-protective device in or on the controller | NEC-2023 §695.15 |

**What to check in the room**

- Suction: outside screw and yoke gate valve on suction, eccentric reducer with the flat side up, and enough straight pipe ahead of the suction flange where an elbow lies in the plane of a split-case pump's shaft (NFPA 20-2025 Ch. 4 ⚑).
- Discharge: check valve then indicating control valve, with the sensing lines and test header connected between them. ⚑
- Every valve in the suction and discharge path supervised open (see *Valves, supervision and backflow prevention* in Sprinklers, underground and standpipes).
- Circulation relief valve piped to a visible drain: 3/4 in. for pumps rated up to 2,500 gpm and 1 in. for 3,000 gpm to 5,000 gpm (FM Class 1311 (Aug 2023) §3.2.11).
- Sprinkler protection in the room, with guards where heads can be struck.
- Supply conductors routed outside the building or protected against fire for their run inside it (NEC-2026 Art. 695 ⚑).
- The fire pump disconnect, where one is allowed, identified as the fire pump disconnect, lockable closed, and kept apart from the other building disconnects (NEC-2026 Art. 695 ⚑).

**Cause and effect**

| Input | Outputs | Citation |
| --- | --- | --- |
| Building emergency power off (EPO) or main breaker shunt trip | fire pump supply must stay energized: it is tapped ahead of or separate from those devices |  |
| Loss of normal power to the pump | fire pump transfer switch starts and transfers to the generator source; alternate-source signal | NFPA 20-2025 Ch. 10 ⚑ |
| Generator load shed | fire pump is never shed; it is a priority load |  |
| Room temperature low | low-temperature supervisory signal where room temperature is monitored |  |
| Suction or discharge valve off normal | valve supervisory signal |  |

**What goes wrong**

- Fire pump fed from a distribution board downstream of the building main: opening the main for firefighting kills the pump.
- Upstream breaker with an adjustable trip set like a normal motor feeder: it opens on locked rotor before the controller's own protection acts.
- Ground-fault protection left enabled on the upstream device.
- Generator-side feeder sized for running current only: voltage sags more than 15% on start.
- Unit heater on a circuit that is switched off with construction power; the room freezes the first winter.
- Floor drain undersized for the packing drip, cooling water and relief valve discharge together.

**Judgment calls**

- The reason there is no overload protection is that a burned-out motor in a fire is acceptable and a tripped one is not; when an electrical engineer proposes "better" protection, that is the answer.
- Where the room is reached through the building, ask how firefighters get to it: a protected route from outside is part of the room's rating, not an extra.
- A transfer switch upstream in the main electrical room does not meet the in-the-pump-room rule even if it is listed.

**FM Global**

- FM Global's pump data sheet favors a detached or cut-off pump house of noncombustible construction, located and drained so a flood or a tank failure cannot take out the pump (FM DS 3-7 ⚑).

**Ask on site**

- Where exactly is the fire pump tapped from, and what opens upstream of it during an EPO or a utility shutdown?
- Show the voltage drop calculation for starting on the generator source.
- What heats the room, and is that heater on a supervised, permanent circuit?

**Edition notes**

- The electrical section numbers above are from the 2023 NEC (NEC-2023 §695.3(A), §695.7(A)); the 2026 NEC keeps fire pumps in Article 695 as far as public summaries show, but confirm each subsection number against the adopted edition (NEC-2026 Art. 695 ⚑).
- The building and fire codes also set pump room separation and a 40°F minimum in their fire pump section (IBC-2024 Ch. 9 ⚑; IFC-2024 Ch. 9 ⚑); where they differ from NFPA 20, the adopted code governs.

### Water storage tanks

Where the public supply cannot meet demand and duration, a dedicated tank is the water supply, and the pump is only as reliable as the tank's level, temperature and outlet. NFPA 22 covers the tank; NFPA 25 covers keeping it in service.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Common types | ground-level suction tanks (welded steel, bolted steel, concrete), elevated gravity tanks, pressure tanks, lined embankment-supported tanks | NFPA 22-2023 |
| Capacity | system demand plus hose stream for the required duration, set by the system standard, not by NFPA 22 | NFPA 22-2023 Ch. 4 ⚑ |
| Automatic refill | able to refill the tank within 8 h | NFPA 22-2023 Ch. 14 ⚑ |
| Minimum water temperature | 42°F at the coldest water | NFPA 22-2023 Ch. 16 ⚑ |
| Low water temperature signal | 40°F | NFPA 25-2026 Ch. 9 ⚑ |
| Suction outlet | anti-vortex plate at the tank discharge to the pump | NFPA 22-2023 Ch. 14 ⚑ |
| Water level inspection | monthly, or quarterly where level is supervised | NFPA 25-2026 Ch. 9 ⚑ |
| Water temperature inspection in cold weather | daily, or weekly where a low-temperature signal is supervised | NFPA 25-2026 Ch. 9 ⚑ |
| Interior inspection | every 3 years for steel tanks without corrosion protection, every 5 years for others | NFPA 25-2026 Ch. 9 ⚑ |
| Level and temperature signals test | annually | NFPA 25-2026 Ch. 9 ⚑ |

**What to check at acceptance**

1. Capacity: usable volume between the overflow and the top of the anti-vortex plate against the hydraulic demand and duration. ⚑
2. Level supervision: high and low level signals to the fire alarm panel, and a local level gauge that agrees with a manual measurement.
3. Fill: automatic fill valve operation, fill rate, and a bypass.
4. Heating: heater and circulation operating, low-temperature signal proved.
5. Outlet: anti-vortex plate installed, suction valve open and supervised, no air drawn at 150% pump flow with the tank at low level. ⚑
6. Leak test and settlement record from the tank erector, vent and overflow screened and clear.

**What goes wrong**

- Tank sized on nominal volume: the water below the vortex plate and above the overflow is not usable.
- Fill valve isolated after commissioning; the tank slowly falls after each weekly test.
- Level transmitter reporting to the building management system only, with nothing on the fire alarm panel.

**FM Global**

- FM Global has its own tank data sheet, with wind, seismic and foundation criteria that can govern the tank design on an insured site (FM DS 3-2 ⚑).

**Ask on site**

- What duration and hose allowance was the tank sized for, and what refills it?

### Fire pump inspection, testing and maintenance

After turnover the pump is proved by a short no-flow run every week or month and a full flow test every year, each compared with the acceptance curve. ⚑ In a data center these are the tests operations will try to shorten, so know which parts are fixed.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Governing schedule | the manufacturer's instructions and the summary table of pump ITM frequencies | NFPA 25-2026 Table 8.1.1.2 ⚑ |
| Pump house, pump and driver visual inspection | weekly | NFPA 25-2026 Table 8.1.1.2 ⚑ |
| Diesel pump no-flow (churn) test | weekly | NFPA 25-2026 Table 8.1.1.2 ⚑ |
| Diesel run time at each no-flow test | 30 min | NFPA 25-2026 Ch. 8 ⚑ |
| Electric pump no-flow (churn) test | weekly or monthly, depending on the installation | NFPA 25-2026 Table 8.1.1.2 ⚑ |
| Electric pumps that stay weekly | those serving high-rise buildings beyond fire department pumping capacity, with limited-service controllers, vertical turbine pumps, or taking suction from ground-level tanks | NFPA 25-2026 Ch. 8 ⚑ |
| Electric run time at each no-flow test | 10 min | NFPA 25-2026 Ch. 8 ⚑ |
| How the no-flow test is started | automatically, by a pressure drop at the sensing line | NFPA 25-2026 Ch. 8 ⚑ |
| Flow (performance) test | annually, at no flow, rated flow and peak flow | NFPA 25-2026 Table 8.1.1.2 ⚑ |
| Fire pump alarm signals test | annually | NFPA 25-2026 Table 8.1.1.2 ⚑ |
| Main pressure relief valve test | annually | NFPA 25-2026 Table 8.1.1.2 ⚑ |
| Diesel fuel test | annually | NFPA 25-2026 Table 8.1.1.2 ⚑ |
| Transfer switch and standby generator | per NFPA 110 | NFPA 25-2026 Table 8.1.1.2 ⚑ |
| Circulation relief valve | inspected at each no-flow test, verified flowing at churn | NFPA 25-2026 §8.2.3.1 ⚑, §8.2.3.2 ⚑ |
| Annual test pass criterion: net pressure | at least 95% of the original manufacturer's curve, the original unadjusted field test curve, or a curve generated from the nameplate, at each flow point | NFPA 25-2026 §8.3.7.2.3 ⚑ |
| Annual test pass criterion: flow | supplies 100% of rated flow and meets the most demanding system it serves | NFPA 25-2026 §8.3.7.2.3 ⚑ |
| Supply cannot flow beyond rated | acceptable if the pump meets system demand and at least 95% of the reference curve at rated flow | NFPA 25-2026 §8.3.7.2.3.1 ⚑ |
| Recirculating (meter loop) annual test | a full discharge test through the hose header at least every 3 years | NFPA 25-2026 Ch. 8 ⚑ |

The 10 min and 30 min run times here are periodic-testing rules. The minimum run after an automatic start before an automatic stop (10 min electric, 30 min diesel) is a separate installation rule for the controller (NFPA 20-2025 Ch. 10 ⚑, Ch. 12 ⚑); the values match but the requirements are different (see *Electric and diesel controllers and their signals*).

**How it's tested**

1. Weekly or monthly no-flow test: notify the supervising station, drop pressure at the sensing line, and record the start pressure. ⚑
2. While it runs, record suction and discharge pressure, check packing drip, bearing and casing temperature, noise and vibration, and confirm circulation relief valve flow. ⚑
3. Electric: record the time to reach full speed and, on reduced-voltage starters, the time on the first step; diesel: record oil pressure, speed, coolant temperature and cranking time.
4. Run the full 10 min or 30 min, stop, confirm the circulation relief valve has closed, return to automatic, restore signals. ⚑
5. Annual flow test: repeat the three acceptance points with calibrated gauges, record volts and amps or speed, correct to rated speed, and plot on the acceptance curve. ⚑
6. Annual: test the transfer switch under flow, the alarm signals, and the relief valve where fitted; inspect alignment and electrical connections. ⚑
7. Judge against the 95% criterion and the system demand; anything short goes to investigation, not next year's test. ⚑

**What goes wrong**

- Weekly run started with the start button: the pressure switch, sensing line and automatic start are never exercised. ⚑
- Diesel run cut to 10 min to save fuel: the engine never reaches operating temperature. ⚑
- Annual test compared with last year's result, not the acceptance curve: 3% a year for four years is a 12% loss nobody flagged. ⚑
- No acceptance curve in the turnover package, so every annual test defaults to the nameplate curve.

**Judgment calls**

- The 95% line is a pass/fail trigger for investigation: a pump at 94% that still meets system demand is impaired on paper and usually still usable; a pump at 96% that cannot meet demand is a failed water supply. ⚑
- The commissioning record sets the baseline for the life of the pump: issue the unadjusted field curve, the corrected curve and the gauge calibration data together.
- Coordinate pump tests with data hall work: a weekly start during a pre-action system outage can fill piping nobody expected to fill. See *Impairments, fire watch and system shutdowns* in Cx process and integrated testing.

**FM Global**

- FM Global's ITM data sheet sets its own frequencies for pump starts and flow tests, and its engineers trend each annual curve against the acceptance curve; check which schedule the site's insurer expects (FM DS 2-81 ⚑).
- An Approved automated testing package can run the weekly churn unattended, but only with the interlocks and prewarning the Approval standard lists (FM Class 1330 (Feb 2024) §3.5.1.1, §3.5.1.3).

**Ask on site**

- Which curve will operations use as the baseline, and where is it kept?
- Is the electric pump on a weekly or monthly schedule, and why?
- Does the annual test discharge through the hose header or a meter loop?

**Edition notes**

- Monthly testing of some electric pumps entered NFPA 25 in the 2017 edition; jurisdictions on older editions, and many insurers, still expect weekly for all pumps (NFPA 25-2026 Ch. 8 ⚑).
- The frequency table and the 95% criterion above were confirmed against the public revision reports for the 2026 edition; confirm section numbers in the published edition (NFPA 25-2026 Table 8.1.1.2 ⚑, §8.3.7.2.3 ⚑).

### Troubleshooting a failed pump test

When field points fall below the shop curve, the cause is usually the supply, the instruments or the speed before it is the pump. Work from the cheapest check to the most expensive, and never open the pump casing before the gauges have been swapped.

**Sequence**

1. Check the instruments: swap or re-zero gauges, confirm gauge ranges and calibration, check pitot position and the nozzle size and coefficient.
2. Check the arithmetic: net pressure not discharge pressure, speed correction applied, correct rated point and impeller diameter on the curve being used.
3. Check speed: tachometer reading at each point against nameplate rated speed.
4. Check electrical input (electric): voltage at the controller under load, current on each phase, phase balance.
5. Check suction: pressure at each flow point, every suction-side valve fully open, strainer and tank outlet clear, tank level.
6. Check for air: noise like gravel, fluctuating gauges, vortexing at the tank, leaking suction-side joints or packing.
7. Check the discharge side: relief valve not passing, circulation relief not stuck open, test header and bypass valves in the right position, check valve fully opening.
8. Check rotation and assembly: rotation arrow against actual, coupling alignment.
9. Only then inspect the pump: impeller diameter, wear ring clearance, debris in the impeller eye.

**Symptom to cause**

| Symptom | Likely cause | Check or fix |
| --- | --- | --- |
| Churn is on the curve; 100% and 150% fall away progressively | restriction or shortage on the suction side | read suction gauge at each point; open valves, clear strainer, check supply |
| Suction gauge drops toward 0 psi at high flow | partly closed suction valve, undersized or obstructed suction main, low tank | valve position survey; flow test of the supply |
| All points low by about the same percentage, speed low | diesel governor set low, or motor slowed by low voltage | set governor to rated speed; fix voltage; apply affinity correction to confirm |
| All points low, speed correct | impeller trimmed smaller than the curve, worn impeller or wear rings, wrong curve | compare nameplate and impeller diameter with the certified curve |
| Pressure and flow far below the curve at every point, motor current low | wrong rotation | swap two motor leads on the load side; re-prove phase-reversal signal |
| Gauges bouncing, crackling noise, flow unstable | air entrainment or cavitation | check tank vortex plate and level, suction leaks, suction pressure |
| Churn pressure low but flow points normal | main relief valve or a test or drain valve passing water at churn | look at the relief valve sight cone and drains |
| Discharge pressure capped at one value at every flow | relief valve set too low, or pressure-limiting control active | reset by the manufacturer's representative; retest |
| Motor current high at 150% | low voltage, oversize impeller, or tight packing or misalignment | measure volts under load; check packing and alignment |
| Flow by pitot disagrees with flow meter | wrong nozzle coefficient, pitot held off-center, uncalibrated meter | repeat with a second method |
| Diesel overheats during test | cooling loop strainer plugged, regulator set low, loop valve closed | clean strainers, open bypass temporarily, reset regulator |

**What goes wrong**

- A butterfly valve too close to the suction flange, or an elbow turned sideways into a split-case pump: uneven flow into the impeller, noise and a low curve at high flow (NFPA 20-2025 Ch. 4 ⚑).
- Construction debris from an unflushed suction main lodged in the impeller eye: low at every flow, often with vibration.
- Backflow preventer on the suction side with more loss than allowed for: looks like a weak supply.
- Compound suction gauge replaced with a discharge-range gauge: suction readings too coarse to compute net pressure.
- Relief valve used to control churn pressure on an electric constant-speed pump: it is not allowed for that purpose and it bleeds off the curve (NFPA 20-2025 Ch. 4 ⚑).

**Judgment calls**

- Why not just correct for speed and call it a pass: the affinity laws explain a low reading, they do not fix the engine or the voltage; the as-left condition must make the curve at the speed it will actually run.
- This agrees with *Pump curves, rated points and the affinity laws*: correct for speed first so a slow driver is not mistaken for a bad pump, then fix the speed and retest. The correction tells you where the fault is; it is not the pass.
- If it fails again after the first fix, stop repeating the flow test and isolate the variable: prove the supply by itself with a hydrant or main flow test, then the pump on a known supply.
- If the contractor says it passed, ask for the raw readings, the gauge calibration and the plot against the certified curve; a pass is a plot, not a statement.
- If the AHJ accepts a pump below its curve because it still meets demand, record it as a deficiency against the acceptance criterion anyway: the insurer and next year's 95% comparison both start from the curve. ⚑
- A pump that cannot be made to pass stays an impairment; the systems it feeds are not accepted until it is resolved or the owner formally accepts an alternative supply.

**Ask on site**

- Was the suction main flushed before the pump was connected, and at what flow?
- When were the test gauges and the flow meter last calibrated?
- Has anyone changed the impeller, the driver speed or the relief valve setting since the shop test?

### To verify: Fire pumps and water tanks

- [ ] Acceptance test section numbers and values: flow points, 6 automatic and 6 manual starts, 5 min per electric start, the diesel allowance of no 5 min run between starts until cranking totals 45 s, 1 h total run, half of starts on alternate source, transfer at peak load, voltage limits of 5% below and 10% above, current within service factor, reduced-flow allowance — NFPA 20-2025 Ch. 14 (sections not confirmed in a public source; values from memory of earlier editions)
- [ ] Hydrostatic test of suction and discharge piping at 200 psi or 50 psi over working pressure for 2 h, the flushing rate table, and the certificate requirement — NFPA 20-2025 Ch. 14 (section not confirmed; NFPA 20-2016 §14.1.2 and §14.1.3 confirmed only as the hydrostatic and certificate sections)
- [ ] Attendance, AHJ notification and wiring-complete sections in the current edition — NFPA 20-2025 Ch. 14 (confirmed only for NFPA 20-2016 §14.2.1, §14.2.2, §14.2.3)
- [ ] Pump characteristic limits of 65% of rated head at 150% flow and 140% maximum at shutoff — NFPA 20-2025 Ch. 6 (section not confirmed; values confirmed in FM Class 1311)
- [ ] Suction pressure not below 0 psi at 150% flow, and the allowance for suction from a ground-level tank — NFPA 20-2025 Ch. 4 (section and tank allowance not confirmed)
- [ ] Sensing line size, connection point, orifice check valves at 5 ft with 3/32 in. orifices, one line per controller, no fire pump used as pressure maintenance — NFPA 20-2025 Ch. 4 (sections not confirmed)
- [ ] Suction valve type, eccentric reducer, straight-pipe rule ahead of the suction flange, butterfly valve distance, and the limits on using a main relief valve — NFPA 20-2025 Ch. 4 (sections and distances not confirmed)
- [ ] Pump room separation of 1 h or 2 h or 50 ft, 40°F minimum, drainage, lighting, no storage — NFPA 20-2025 Ch. 4 (section and table not confirmed); and the matching fire pump sections of IBC-2024 Ch. 9 and IFC-2024 Ch. 9 (publisher's site blocked automated access)
- [ ] Electric controller remote signals, pressure recorder, 10 min minimum run and when automatic stop is not permitted — NFPA 20-2025 Ch. 10 (sections not confirmed)
- [ ] NFPA 20-2025 §4.27.3, §4.27.4, §4.27.5.1, §10.4.6.3 and §10.5.2.7.1 — NFPA 20-2025 Ch. 4 and Ch. 10 (confirmed against the public second-draft revision report only; numbering in the published edition may differ)
- [ ] Diesel controller signals, crank cycle of 6 periods of 15 s, 30 min minimum run, and overspeed as the only fire-start shutdown — NFPA 20-2025 Ch. 12 (sections not confirmed)
- [ ] Fuel tank at 1 gal per hp plus 5% plus 5%, dedicated tank, chargers, cooling loop arrangement, derating of 3% per 1,000 ft and 1% per 10°F — NFPA 20-2025 Ch. 11 (sections and values not confirmed)
- [ ] Jockey and fire pump setpoint ladder (churn plus minimum static suction; 10 psi; 5 psi; 10 psi per added pump) — NFPA 20-2025 Annex A (annex paragraph number not confirmed)
- [ ] All Article 695 subsection numbers, the fire-protected routing of supply conductors and the disconnect marking and location rules — NEC-2026 Art. 695 (sections confirmed for NEC-2023 only; 2026 numbering not confirmed)
- [ ] Tank capacity basis, 8 h refill, 42°F minimum water temperature, anti-vortex plate — NFPA 22-2023 Ch. 4, Ch. 14, Ch. 16 (chapters and values not confirmed)
- [ ] Tank ITM: level monthly or quarterly, temperature daily or weekly, 40°F signal, interior inspection at 3 or 5 years, annual signal tests — NFPA 25-2026 Ch. 9 (sections and values not confirmed)
- [ ] No-flow run times of 10 min and 30 min, automatic start by pressure drop, the list of electric pumps that stay weekly, fuel at two-thirds, and the 3-year hose header test for meter loops — NFPA 25-2026 Ch. 8 (sections not confirmed)
- [ ] NFPA 25-2026 Table 8.1.1.2 ⚑, §8.2.3.1 ⚑, §8.2.3.2 ⚑, §8.3.7.2.3 ⚑ and §8.3.7.2.3.1 ⚑ — NFPA 25-2026 Ch. 8 (confirmed against the public first-draft revision report only; numbering and wording in the published edition may differ)
- [ ] FM Global positions on Approved equipment, witnessed acceptance, manual stop, and pump house location — FM DS 3-7 (data sheet section and revision date not confirmed)
- [ ] FM Global tank design criteria — FM DS 3-2 (data sheet section and revision date not confirmed)
- [ ] FM Global pump ITM frequencies — FM DS 2-81 (data sheet section, revision date and frequencies not confirmed)
- [ ] Section numbers checked only against NFPA's first-draft report for the edition (marked ⚑ beside the number): NFPA 25-2026 Table 8.1.1.2, §8.2.3.1, §8.2.3.2, §8.3.7.2.3, §8.3.7.2.3.1 — confirm each in the published edition; numbering and wording can change between the first draft and publication (first-draft report)

## Emergency power and electrical interfaces

Emergency power testing proves every life-safety load rides through a utility failure, is back within its required time, and returns to normal without anyone touching it.

A data center has far more standby generation than life safety needs, because the generators exist to keep the IT load and its cooling running. The fire and life safety (FLS) loads are a small slice of that plant, but they are the only slice the codes regulate tightly: how fast power comes back, how long it lasts, how the wiring is separated, and how the system is tested. This area covers the standards that classify and test the sources (NFPA 110 for generators, NFPA 111 for stored energy), the National Electrical Code articles that sort loads into emergency, legally required standby and optional standby, the transfer equipment between them, and the electrical interfaces the FLS commissioning engineer owns or witnesses: the utility-failure integrated test, emergency power off (EPO), fire alarm power, and UPS and battery rooms. Battery calculations sit in Fire alarm and communications, fire pump power in Fire pumps and water tanks, emergency lighting in Smoke control, HVAC and passive protection, and battery energy storage and generator fuel in Energy storage and hazards.

### Emergency power supply systems: level, type and class

NFPA 110 does not say which loads need emergency power; it says how good the system must be once another code calls for one. It describes every system with three labels: level (how critical), type (how many seconds until power is back) and class (how many hours it runs without refuelling). Reading those three labels off the design documents is the first check on any generator serving life safety loads.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Level 1 | Used where failure of the equipment could cost human life or cause serious injury | NFPA 110-2025 §4.4.1 |
| Level 2 | Used where failure is less critical to human life and safety | NFPA 110-2025 §4.4.2 |
| Type | Maximum time, in seconds, the load terminals of the transfer switch may be without acceptable power | NFPA 110-2025 §4.3 |
| Types listed | U (basically uninterruptible), 10 (10 s), 60 (60 s), 120 (120 s), M (manual, no time limit), X (other time set by the application, code or user) | NFPA 110-2025 Table 4.1(b) |
| Class | Minimum time, in hours, the system runs at rated load without being refuelled or recharged | NFPA 110-2025 §4.2 |
| Classes listed | 0.083 (5 min), 0.25 (15 min), 2 (2 h), 6 (6 h), 48 (48 h), X (other time set by the application, code or user) | NFPA 110-2025 Table 4.1(a) |
| What Level 1 and Level 2 must deliver | Power within the load's operating limits, for the class duration, within the type time | NFPA 110-2025 §4.4.4 |
| Low-fuel alarm | A sensor on the main tank signals when less than the fuel needed for the class at full load remains | NFPA 110-2025 §5.5.2 |
| Main tank size, class of 24 h or less | At least 133% of the low-fuel sensor quantity | NFPA 110-2025 §5.5.3.1 |
| Main tank size, class over 24 h | At least 100% of the low-fuel sensor quantity | NFPA 110-2025 §5.5.3.2 |
| Level 1 fuel | Fuel for a Level 1 source is not used for any other purpose, unless a drawdown level or similar passive feature reserves the required quantity | NFPA 110-2025 §5.5.1, §5.5.1.1 |
| Cranking cycle | About 15 s of cranking then about 15 s of rest | NFPA 110-2025 §5.6.4.2.1 |
| Crank limiter | Cycle crank of 3 cycles times out at 75 s; continuous crank times out at 45 s | NFPA 110-2025 Table 5.6.4.2 |
| Starting battery recharge time | 24 h for Level 1, 36 h for Level 2 | NFPA 110-2025 Table 5.6.4.2 |
| Start signal circuit, Level 1 | Monitored for broken, disconnected or shorted wires; a fault on it starts the generator | NFPA 110-2025 §5.6.5.9 |
| Annunciation | Level 1: local plus remote (elsewhere on site, or off site over a network); Level 2: local | NFPA 110-2025 §5.6.6.2 |
| Indoor Level 1 generator room | Separate room with 2 h fire-resistance-rated separation, holding only the generator and its own equipment | NFPA 110-2025 §7.2.1, §7.2.1.1, §7.2.1.3 |
| Separation from the normal service | Level 1 equipment is not in the same room as normal service equipment rated over 150 V to ground and 1000 A or more | NFPA 110-2025 §7.2.3 |
| Working space at the set | At least 36 in. in the direction of access | NFPA 110-2025 §7.2.6 |
| Lighting at the source | Battery-powered emergency lighting at the generator location, charged from the load side of the transfer switch | NFPA 110-2025 §7.3.1, §7.3.2 |
| Normal lighting, Level 1 room | At least 3.0 fc average at floor level | NFPA 110-2025 §7.3.3 |
| Suppression in the generator room | Carbon dioxide or halon only where combustion air comes from outside; dry chemical only where the generator maker certifies it will not harm the set | NFPA 110-2025 §7.11.2 |

**What drives each choice**

- **Level** comes from the code that requires the load: the building and fire codes and NFPA 101 for egress lighting, fire alarm, smoke control and elevators; NFPA 20 for a fire pump with a standby source. NFPA 110 only defines what Level 1 and Level 2 mean.
- **Type** follows the electrical code's restoration time: 10 s for emergency systems, so Type 10; 60 s for legally required standby, so Type 60 (see *Emergency, legally required and optional standby systems*). ⚑
- **Class** follows the required run time: the adopted building or fire code sets the minimum duration for each load, and the fuel tank is then sized from the class (IFC-2024 Ch. 12 ⚑; IBC-2024 Ch. 27 ⚑).
- **EPS and EPSS are different things**: the emergency power supply (EPS) is the source itself; the emergency power supply system (EPSS) runs from the source through the transfer switches to their load terminals. The type time is measured at the transfer switch load terminals, not at the generator breaker.
- **Mission-critical generation is usually optional standby.** The big generator plant serving IT load is outside NFPA 110's mandatory scope unless it also feeds Level 1 or Level 2 loads; where one plant feeds both, the whole source is built and tested to the Level 1 requirements. ⚑

**What goes wrong**

- The drawings show a tank sized for the IT run time but nobody can state the NFPA 110 class: ask for level, type and class in writing, then check the low-fuel alarm setpoint against the class.
- A shared bulk tank serves generators and other fuel users with no reserved quantity: the fix is a drawdown level (a higher suction for the other users) or a dedicated tank.
- The low-fuel alarm is set at a convenient percentage, not at the quantity needed to run the class at full load: have the designer calculate it from the full-load burn rate.
- The generator start circuit is plain two-wire with no monitoring on a Level 1 system: pull a wire during acceptance; the set should start.
- The generator room is used for storage, or houses unrelated equipment: nothing unrelated to the source belongs there (NFPA 110-2025 §7.11.1).
- No battery emergency light at an outdoor walk-in enclosure: only enclosures without walk-in access are exempt.

**Judgment calls**

- When the contractor says "it's optional standby, NFPA 110 doesn't apply", trace every life safety load to its source. One emergency panel on the plant makes the source a Level 1 EPS. ⚑
- When a single plant feeds both IT and life safety, the life safety loads must be picked up within their type time even if the IT load sequence is slower; check the load-add sequence puts them first.
- A 48 h tank does not make the system Class 48. The class is what the code requires and the design declares; a larger tank is simply margin.

**Ask on site**

- What level, type and class is each generator system declared as, and which document says so?
- Which life safety loads are on generator, which are on batteries only, and which are on both?
- Where is the low-fuel alarm set, and how was that quantity calculated?
- Where does the remote generator annunciator report, and who watches it?

**Edition notes**

- The 2025 edition added Type X, relaxed the tank rule for classes over 24 h (earlier editions applied the 133% rule to every class), added the monitored start circuit for Level 1, and split routine inspection by level (NFPA 110-2025 Table 4.1(b), §5.5.3.2, §5.6.5.9, §8.4.1.2.1).

### Emergency, legally required and optional standby systems

The National Electrical Code sorts on-site backup power into three groups by what is at stake, and the group decides the restoration time, the wiring separation and the coordination study. In a data center nearly all generator capacity is optional standby; the small emergency and legally required branches are where the FLS engineer's attention goes.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Emergency system (Article 700) restoration time | Power or lighting available within the time the application needs, never more than 10 s | NEC-2026 §700.12 ⚑ |
| Legally required standby (Article 701) restoration time | Not more than 60 s | NEC-2026 §701.12 ⚑ |
| Optional standby (Article 702) restoration time | None set by code; may be manual | NEC-2026 Art. 702 ⚑ |
| Load priority where one source serves all three | 1 emergency, 2 legally required standby, 3 optional standby, with automatic load pickup and shedding where capacity is short | NEC-2026 §700.4 ⚑ |
| Emergency transfer equipment | Automatic, listed and marked for emergency use, and built so normal and emergency sources cannot be tied together by accident | NEC-2026 §700.5 ⚑ |
| What an emergency transfer switch may feed | Emergency loads only | NEC-2026 §700.5 ⚑ |
| Emergency wiring separation | Kept entirely independent of all other wiring and equipment, with a short list of exceptions (inside transfer equipment, exit and emergency luminaires fed from two sources, and similar) | NEC-2026 §700.10(B) ⚑ |
| Emergency circuit identification | Boxes and enclosures permanently marked; exposed cable or raceway marked at intervals of 25 ft or less | NEC-2026 §700.10(A) ⚑ |
| Extra fire protection of emergency feeders: where | Assembly occupancies for 1000 or more people, buildings with an occupiable floor more than 75 ft above fire department access, educational occupancies over 300 occupants | NEC-2026 §700.10(D)(1) ⚑ |
| Extra fire protection of emergency feeders: how | In fully sprinklered spaces, or a listed 2 h protective system, 2 h fire-resistive cable, a 2 h rated assembly, or concrete encasement | NEC-2026 §700.10(D)(2) ⚑ |
| Emergency feeder equipment in those occupancies | In sprinklered spaces or in 2 h rated rooms | NEC-2026 §700.10(D)(3) ⚑ |
| Source control (start) wiring | Independent of other wiring and monitored; loss of integrity starts the generator | NEC-2026 §700.10(D)(4) ⚑ |
| Selective coordination, emergency | Emergency overcurrent devices coordinate with every supply-side and load-side device; the study is by an engineer or other qualified person and is documented | NEC-2026 §700.32(A) ⚑ |
| Selective coordination, legally required | Required as well | NEC-2026 §701.32 ⚑ |
| Selective coordination, optional standby | Not required by the code | NEC-2026 Art. 702 ⚑ |
| Replacing or changing breakers later | Coordination is re-evaluated whenever devices are replaced or the system is modified | NEC-2026 §700.32(B) ⚑, §700.32(C) ⚑ |
| Records | A written record of tests and maintenance is kept and made available | NEC-2026 §700.3(D) ⚑ |
| Single alternate source out for service | Permanent switching means to connect a portable or temporary source are required, unless one of the listed exceptions applies | NEC-2026 §700.3(F) ⚑ |

**What loads go where**

- **Emergency (Article 700):** loads the building or fire code names as needing *emergency* power, typically egress and exit lighting, fire alarm and emergency voice systems where they rely on the generator, and similar loads essential to getting people out. ⚑
- **Legally required standby (Article 701):** loads the code names as needing *standby* power, typically smoke control, elevators, and ventilation or other systems whose loss would hamper firefighting or rescue. ⚑
- **Optional standby (Article 702):** everything the owner chooses to back up to protect property and business: IT load, UPS, cooling.
- **Fire pumps** have their own article (Article 695) and their own transfer arrangement; see *Pump room, protection and power supply* in Fire pumps and water tanks.
- **The classification of each load comes from the adopted building and fire code, not from the designer's preference** (IBC-2024 Ch. 27 ⚑; IFC-2024 Ch. 12 ⚑).

**Cause and effect**

| Input | Emergency branch | Legally required branch | Optional branch | Citation |
| --- | --- | --- | --- | --- |
| Normal source lost | Transfers automatically, powered within 10 s | Transfers automatically, powered within 60 s | Transfers as designed, often after the other two | NEC-2026 §700.12 ⚑, §701.12 ⚑ |
| Generator capacity short (a set fails) | Last to be shed | Shed after optional | Shed first | NEC-2026 §700.4 ⚑ |
| Normal source restored | Retransfers after the stabilizing delay | Retransfers after the delay | Retransfers after the delay | NFPA 110-2025 §6.2.8 |
| Fault on an optional feeder | Stays energized (selective coordination) | Stays energized | Only the faulted feeder's device opens; the rest of the optional branch stays energized only if the design coordinates it, because the code does not require coordination there | NEC-2026 §700.32(A) ⚑, §701.32 ⚑ |

**What goes wrong**

- Emergency and optional circuits share a raceway, a panelboard or a vertical switchboard section: separation must begin at the source or at dedicated distribution sections. ⚑
- An emergency transfer switch also feeds a convenience load such as a controls panel or a unit heater: move the load to another switch. ⚑
- The coordination study covers the normal source only: fault current from the generator is much lower, so devices that coordinate on utility may not coordinate on generator; ask for both cases.
- Breaker settings in the field do not match the study: compare every adjustable trip setting against the study's table before energization.
- A breaker is swapped late in construction for a different frame or trip unit: coordination must be re-run. ⚑
- Emergency raceways are not marked, or are marked only at boxes: walk a feeder and count the markings. ⚑

**Judgment calls**

- When the designer calls the smoke control system "optional" to avoid coordination, go back to the building code text: if the code says standby power is required, the load is legally required standby whatever the drawings say. ⚑
- When the AHJ wants a load treated as emergency that the design treats as standby, the AHJ decides; the practical cost is a 10 s transfer and independent wiring, so raise it early. ⚑
- Coordination "to 0.1 s" is not the same as full selective coordination; the article asks for coordination over the full range of overcurrents and times. If the study is truncated, ask what the adopted code and the AHJ accept. ⚑

**Ask on site**

- Which panels and transfer switches are emergency, which are legally required, and which are optional? Is that marked on the equipment?
- Is there a selective coordination study on both sources, and who signed it?
- If the single emergency generator is down for service, where does the temporary source connect?

**Edition notes**

- NEC-2023 uses the same article numbers 700, 701 and 702 and the same section numbers for the 10 s and 60 s limits and for selective coordination (NEC-2023 Art. 700 ⚑).
- NEC-2026 pulled health care emergency power out of Article 700 so that Article 517 stands on its own; this does not affect data centers but changes cross-references. ⚑
- The concrete encasement option for emergency feeders was 2 in. through NEC-2023; the 2026 revision cycle proposed 5 in., with an engineered alternative (NEC-2026 §700.10(D)(2) ⚑ for the published thickness).
- The 2026 edition publishes, as an informative annex, the structure planned for the 2029 edition, in which many article numbers change; expect section numbers in this area to move again. ⚑

### Transfer switches, transfer times and load shed

The transfer switch is where "power within 10 seconds" is actually met or missed, and its time delays decide how FLS equipment experiences an outage: one interruption on the way to generator and, with open transition, a second one on the way back. ⚑

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| What an automatic transfer switch must do | Be electrically operated and mechanically held, transfer and retransfer automatically, and show visibly when it is not in automatic | NFPA 110-2025 §6.2.1 |
| Listing | Listed for emergency service as a factory-assembled, factory-tested unit, and for the load types served | NFPA 110-2025 §6.1.4, §6.1.6 |
| Normal source sensing | Undervoltage sensing on all ungrounded lines of the normal source | NFPA 110-2025 §6.2.2.1 |
| Generator source sensing | Voltage and frequency sensed; transfer is inhibited until both are in range | NFPA 110-2025 §6.2.2.2, §6.2.2.3 |
| Interlock | Mechanical interlock or approved alternative prevents tying the two sources together by accident | NFPA 110-2025 §6.2.3 |
| Manual operation | Instructions and equipment for safe manual transfer if the switch fails | NFPA 110-2025 §6.2.4 |
| Time delay on start | Provided, to ride through momentary dips; set at 1 s minimum (0.5 s for gas turbines) | NFPA 110-2025 §6.2.5, §8.4.5 |
| Time delay on transfer to generator | No minimum; an adjustable delay is provided on Level 1 switches to sequence loads | NFPA 110-2025 §6.2.7, §8.4.5 |
| Time delay on retransfer to normal | 5 min minimum, with automatic bypass if the generator fails | NFPA 110-2025 §8.4.5, §6.2.8, §6.2.9 |
| Engine cooldown before shutdown | 5 min minimum unloaded run; not required on air-cooled sets of 15 kW or less | NFPA 110-2025 §6.2.10, §6.2.10.1 |
| Test switch | Each automatic transfer switch has a means to simulate normal source failure and transfer the load | NFPA 110-2025 §6.2.12 |
| Position indication | Two pilot lights or other approved indicators | NFPA 110-2025 §6.2.13 |
| Motor loads | Provisions to limit currents from transferring motor loads where they could damage equipment or trip protection | NFPA 110-2025 §6.2.14 |
| Paralleled sets: load add | First-priority loads connect when the bus is live; further loads connect in priority order as each set joins the bus | NFPA 110-2025 §6.3.1 |
| Paralleled sets: load shed | On loss of a set, load drops lowest priority first so the highest-priority load is last affected | NFPA 110-2025 §6.3.1 |
| Bypass-isolation switch | Lets the transfer switch be isolated while the bypass works as a manual transfer switch to either source | NFPA 110-2025 §6.4.4 |
| Reconnecting after bypass | Possible without an interruption longer than the type time | NFPA 110-2025 §6.4.5 |
| Single emergency feeder | Redundant transfer equipment or a bypass-isolation switch is required so the switch can be maintained | NEC-2026 §700.5 ⚑ |
| Monthly operation | Each transfer switch is electrically operated to the alternate position and back | NFPA 110-2025 §8.4.6, §8.4.6.1 |
| Monthly start signal | Where there are several switches, the one that starts the monthly test is rotated | NFPA 110-2025 §8.4.3.2 |
| Protection | Overcurrent devices in the system are coordinated for selective tripping and rated for the available fault current from both sources | NFPA 110-2025 §6.5.1, §6.5.2, §6.5.3 |

**Transition types**

- **Open transition** breaks the old source before making the new one: the load sees a short outage on every transfer, including the retransfer to a healthy utility.
- **Delayed transition** holds in a center-off position for a set time so motor and transformer residual voltage decays before reconnection.
- **Closed transition** makes the new source before breaking the old one when both are healthy and in sync: no outage on retransfer or on a test, but the two sources are briefly in parallel, which needs the utility's agreement and protection for that condition.
- **Bypass-isolation** adds a manual parallel path so the automatic switch can be drawn out and serviced without dropping life safety loads.

In short, for the load: open transition interrupts it briefly on every transfer; delayed transition interrupts it on purpose, for a set time; closed transition does not interrupt it when both sources are healthy, and cannot prevent the outage when the normal source fails. These descriptions are general industry usage and are not cited to a section of a standard. ⚑

**How it's tested**

1. Confirm the listing, the short-circuit rating marked on the switch, and that the upstream protective device type and settings match that marking.
2. Record every time-delay setting as found, and compare with the design settings.
3. With the generator available, operate the test switch: time the start delay, the engine start, and the transfer.
4. Confirm the switch will not transfer until generator voltage and frequency are in range.
5. Return the normal source: time the retransfer delay (5 min minimum) and the engine cooldown (5 min minimum).
6. During the retransfer delay, fail the generator: the switch must bypass the delay and return to normal at once.
7. Operate the bypass-isolation switch to each source and draw the automatic switch out; confirm the load stays on.
8. Confirm "not in automatic" and switch position indications reach the remote annunciator or monitoring system.
9. For paralleled sets, fail one set with load applied and confirm loads shed in the documented priority order and life safety loads stay on.
10. Record the times, restore every switch to automatic, and confirm no "not in auto" indication remains.

**What goes wrong**

- Retransfer delay left at a factory or startup value of a few seconds: the load bounces back onto an unstable utility.
- Load shed drops the wrong breaker because priorities were entered backwards or a breaker was relabelled: prove each shed step with the actual breaker, not the screen.
- An elevator or large motor trips on out-of-phase transfer: a delayed transition or an in-phase monitor is missing or disabled.
- The switch is left in bypass, or the generator in "off" or "manual", after the test: the "not in automatic" alarm is the safeguard, so prove that alarm.
- Neutral switching does not match the grounding scheme (separately derived or not): ground-fault protection misoperates on generator.

**Judgment calls**

- Closed transition spares FLS equipment a second outage but is not allowed everywhere; if the design is open transition, every FLS panel must ride through two interruptions per event, and the integrated test must show both.
- When a monthly test does not show the type time (for example a warm engine and a test-switch start), the capability must still be confirmed at least annually (NFPA 110-2025 §8.4.6.2).
- A load shed scheme that sheds a legally required load before an optional one is a code defect, not a tuning item. ⚑

**Ask on site**

- Which switches are open, delayed or closed transition, and which have bypass-isolation?
- What are the as-left time delays, and who is allowed to change them?
- What is the load shed priority list, and where do the life safety loads sit in it?

### The utility-failure integrated test

This is the test that defines a data center: open the utility and watch the whole building respond. For life safety it proves three things at once: every FLS load is back within its required time, no FLS system does anything it should not during the gap, and everything returns to normal when the utility comes back without a single manual reset. NFPA 110 requires the on-site acceptance test to start from a real loss of normal power in a new, unoccupied building; the integrated test wraps the FLS systems around that event (see *Integrated testing and the cause-and-effect matrix* in Cx process and integrated testing).

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| How the outage is created, new unoccupied building | Open all switches or breakers supplying normal power, with the engine cold and the emergency load at operating level | NFPA 110-2025 §7.13.4.3.1 |
| How the outage is created, existing occupied building | At least one transfer switch test function, or open the normal supply to all transfer switches in the system under test | NFPA 110-2025 §7.13.4.3.2 |
| Paralleled sets | Paralleling and load shed controls are verified against the design documents | NFPA 110-2025 §7.13.4.3.3 |
| Start function | Engine start is confirmed from the initiating circuit of every transfer switch | NFPA 110-2025 §7.13.4.3.4 |
| Times recorded | Start delay, cranking time, time to operating speed, time to steady state with all switches on emergency | NFPA 110-2025 §7.13.4.3.4 |
| Run on building load | Not less than 1.5 h, with no minimum load for this part | NFPA 110-2025 §7.13.4.3.4 |
| Retransfer | Delay on return to normal recorded for each switch, minimum setting 5 min | NFPA 110-2025 §7.13.4.3.4 |
| Emergency loads restored | Within 10 s | NEC-2026 §700.12 ⚑ |
| Legally required standby loads restored | Within 60 s | NEC-2026 §701.12 ⚑ |
| AHJ notice | Advance notice so the AHJ can witness | NFPA 110-2025 §7.13.3 |
| Verifying isolation before work on de-energized parts | A qualified person tests and verifies the parts are de-energized | 29 CFR §1910.333(b)(2)(iv) |
| Contractors and lockout | Site and outside employers tell each other their lockout procedures | 29 CFR §1910.147(f)(2) |

**How it's tested**

1. Prerequisites: every FLS system has passed its own acceptance test, generators and transfer switches have passed theirs, batteries are fully charged, and the cause-and-effect matrix has a column for "loss of normal power" and one for "return of normal power".
2. Notify the AHJ, the supervising station, the insurer, the utility and operations; place the fire alarm on test for signals only, not for functions.
3. Brief the team and post an observer with a stopwatch and a checklist at each station: main switchboard, each transfer switch, generator controls, fire alarm control unit, each releasing panel, fire pump controller, smoke control panel, elevators, a stair for egress lighting, and the building monitoring system.
4. Record the as-found state: all systems normal, no troubles, generators in automatic, engines cold.
5. Open the utility breakers (not a test switch) and start the clocks.
6. During the gap, observe: emergency lighting on from batteries or within 10 s; fire alarm and releasing panels on battery with a power trouble only; no alarm, no release, no elevator recall, no EPO trip. ⚑
7. Record generator start and the time each transfer switch closes on emergency; confirm emergency loads at 10 s or less and standby loads at 60 s or less. ⚑
8. On generator, walk every station: panels have cleared the AC trouble, air compressors or nitrogen generators for pre-action systems are running, fire pump controller shows power available on its alternate source, smoke control and stair pressurization fans are available, elevators are operating in their standby power sequence.
9. Run selected FLS functions on generator power: a fire alarm from a device in each major zone, one smoke control sequence, a fire pump start if the pump has a standby source, and an elevator recall.
10. Hold on generator for the planned duration (the acceptance run is at least 1.5 h).
11. Close the utility; record the retransfer delay, the transfer, and whether it was open or closed transition.
12. After retransfer, walk every station again: no latched troubles, no devices needing reset, dampers and doors back to normal, compressors caught up, generators cooled down and back in automatic.
13. Collect event logs from the fire alarm, the generator controls and the monitoring system; reconcile the times; log every exception as an issue.

**Cause and effect**

| Input | Fire alarm and releasing panels | Suppression | Smoke control, HVAC and elevators | Lighting and egress | Citation |
| --- | --- | --- | --- | --- | --- |
| Utility lost (gap before generator) | Run on battery; AC power trouble; no alarm, no outputs change | No release; pre-action air holds; fire pump controller shows normal source lost | Fans stop; dampers go to their fail position; elevators stop | Battery units on at once; generator-fed egress lighting within 10 s | NEC-2026 §700.12 ⚑ |
| Generator on line | AC trouble clears by itself; chargers recharge | Air compressors restart; fire pump available on alternate source; jockey pump available | Standby loads available within 60 s; elevators run per their standby sequence | Exit signs and egress lighting steady | NEC-2026 §701.12 ⚑ |
| Fire alarm while on generator | Full alarm sequence as on normal power | Releasing sequence unchanged | Smoke control and recall work on standby power | No change |  |
| Utility restored (retransfer) | With open transition a second brief AC loss; no trouble latched | No release on the bump; compressors keep running | Fans restart in sequence; elevators return to normal | No dark interval beyond the battery units |  |

**Walk me through it**

1. Before the day, I confirm every fire and life safety system and every generator and transfer switch has passed its own test, and that the matrix says what each system should do when power goes and when it comes back.
2. I notify the AHJ, the supervising station, the insurer and operations, and I put observers with stopwatches at the switchboard, each transfer switch, the fire alarm panel, the releasing panels, the fire pump controller, the smoke control panel, the elevators and a stair.
3. I record everything normal, engines cold, generators in auto.
4. We open the real utility breakers. In the gap I am looking for what should not happen: no alarm, no release, no recall, no EPO trip; panels on battery showing only a power trouble; battery lights on.
5. We time the generators: emergency loads back within 10 seconds, legally required standby within 60. ⚑
6. On generator I walk the stations: troubles cleared themselves, pre-action air compressors are running, the fire pump controller sees its alternate source, fans and elevators are available.
7. Then I prove the building still protects itself on generator: a real alarm, a smoke control sequence, an elevator recall, and a pump start where the pump has standby power.
8. We run at least an hour and a half, then close the utility and time the retransfer delay, at least five minutes.
9. I watch the retransfer bump as closely as the outage, because open transition is a second power loss.
10. Last, I walk it all again: nothing latched, nothing needing a reset, generators cooled down and back in auto. Any hand reset is a finding. I pull the event logs and the times go in the record.

**What goes wrong**

- An EPO or shunt-trip circuit built with an undervoltage release drops out on the outage and trips the room: use a design that needs energy to trip, or back the control power with a UPS and supervise it.
- A releasing panel or aspirating detector reboots on the retransfer bump and comes back in alarm or fault: weak or disconnected batteries, or a power supply with no ride-through; test battery condition first.
- Pre-action air compressor is on a non-generator panel: air pressure decays during a long outage until the low-air supervisory or the valve trips; move the circuit.
- The fire alarm control unit's dedicated circuit is on an optional standby panel that is shed under load shed: trace it and move it.
- Door holders, dampers or access-controlled doors need a manual reset after the event: the sequence must restore by itself.
- Elevators all try to run at once on standby power, or none recalls: the standby power selector and recall sequence were never tested together (see *Fire safety functions: elevator recall, shunt trip, door release* in Fire alarm and communications).
- Fire pump controller alarms phase reversal on the generator source: generator phase rotation differs from the utility's.
- Generator-fed egress lighting takes longer than 10 s because the emergency switch waits behind a load-add sequence. ⚑

**Judgment calls**

- A transfer switch test button is not a utility failure: it does not test undervoltage sensing, the start circuit from every switch, or what control power does when the whole building is dark. Do it for real once, at acceptance, in the unoccupied building.
- When the contractor says a panel "always shows that fault after a power bump, just reset it", the answer is no: the requirement is return to normal without anyone touching it, and a reset that needs a technician at 3 a.m. is a defect.
- When the owner will not allow a real outage because early IT load is already live, agree in writing which parts are proven by partial tests, and schedule the full test before the next load step.
- If the test fails and is repeated, repeat the whole event, cold engines included; a warm-engine rerun hides slow starts.

**FM Global**

- FM DS 5-23 ⚑ covers emergency and standby power systems as a property-loss matter, and the insurer may ask for load test evidence and fuel arrangements beyond the code minimum.
- FM DS 5-32 ⚑ treats loss of power and cooling in a data center as a loss scenario; ask the insurer's engineer which parts of the integrated test they want to witness.

**Ask on site**

- Will the test open the real utility breakers, and has the utility been told?
- Which FLS loads are on which transfer switch, and what is each one's place in the load-add sequence?
- Is the retransfer open or closed transition?
- Who has authority to abort, and what is the abort criterion?

### Generator acceptance and periodic testing

NFPA 110 sets a two-part on-site acceptance test and a routine of weekly, monthly, annual and three-yearly checks. The numbers are easy to mix up, and environmental rules cap how many hours an emergency engine may run for testing.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Acceptance required | An on-site acceptance test is the final approval test for every system; a new Level 1 system does not comply until it passes | NFPA 110-2025 §7.13.2, §7.13.2.1 |
| Part 1: building load test | From a cold start on loss of normal power, run on the system's actual loads for not less than 1.5 h | NFPA 110-2025 §7.13.4.3.4 |
| Cooldown between parts | Not less than 5 min | NFPA 110-2025 §7.13.4.4 |
| Part 2: full-load test duration | 2 h | NFPA 110-2025 §7.13.4.5.1 |
| Part 2: load steps | Not less than 30% of nameplate kW for the first 30 min, not less than 50% for the next 30 min, 100% for the next 60 min | NFPA 110-2025 §7.13.4.5.4 |
| Part 2: load source | Building load, topped up by a load bank to 100% of nameplate kW less site derating | NFPA 110-2025 §7.13.4.5.2 |
| Coolant temperature | Stable for at least 30 min before the end of the full-load test | NFPA 110-2025 §7.13.4.5.3 |
| High-temperature alarm | A full-load site test must not bring in the high-temperature pre-alarm or shutdown | NFPA 110-2025 §5.6.7.7 |
| Power factor | Unity power factor (resistive load bank) allowed on site if the maker ran the rated power factor test before shipment | NFPA 110-2025 §7.13.4.5.5 |
| Readings | Voltage, frequency and amperes (and oil pressure and water temperature) at first load and every 15 min | NFPA 110-2025 §7.13.4.5.8 |
| Paralleled sets | Each unit may be full-load tested on its own | NFPA 110-2025 §7.13.4.5.6 |
| Cycle crank test | Engine prevented from starting; the full crank and rest cycle is observed | NFPA 110-2025 §7.13.4.6, §7.13.4.6.2 |
| Charger after crank test | Charge rate recorded every 5 min for 15 min or until stable | NFPA 110-2025 §7.13.4.6.3 |
| Safeties | Engine safeties and alarms tested on site as the maker recommends | NFPA 110-2025 §7.13.4.7 |
| Documents for the AHJ | Prototype test evidence (Level 1), torsional analysis, letter of compliance, certified rated-load factory test | NFPA 110-2025 §7.13.4.8 |
| Weekly | Level 1 sources inspected weekly; automated monitoring may stand in for the weekly inspection | NFPA 110-2025 §8.4.1.1.1, §8.4.10 |
| Level 2 inspection | Visual inspection at least monthly | NFPA 110-2025 §8.4.1.2.1 |
| Monthly exercise | At least monthly, for at least 30 min, under load | NFPA 110-2025 §8.4.2 |
| Monthly load, diesel | Either load that holds the maker's minimum exhaust gas temperature, or not less than 30% of standby nameplate kW at operating temperature | NFPA 110-2025 §8.4.2.1.1 |
| Monthly load, spark-ignited | The available system load | NFPA 110-2025 §8.4.2.1.2 |
| Annual load bank (diesel that cannot meet the monthly criteria) | Not less than 50% of nameplate kW for 30 continuous min, then not less than 75% for 1 continuous h; 1.5 h total | NFPA 110-2025 §8.4.2.4 |
| How a routine test starts | By simulating an outage at a transfer switch test switch, the paralleling gear or by opening a normal breaker; includes a cold start | NFPA 110-2025 §8.4.3, §8.4.4 |
| Three-yearly test, Level 1 | At least once every 36 months, run continuously for the class duration; may stop at 4 h if the class is longer | NFPA 110-2025 §8.4.9, §8.4.9.1, §8.4.9.2 |
| Three-yearly test load, diesel | Not less than 30% of nameplate kW, or the load that holds minimum exhaust temperature | NFPA 110-2025 §8.4.9.5.1, §8.4.9.5.2 |
| Combining tests | The 36-month test may be combined with a monthly and the annual load bank test; then the last hour is at not less than 75% of nameplate kW | NFPA 110-2025 §8.4.9.6, §8.4.9.7 |
| Circuit breakers, Level 1 | Exercised annually with the source off; over 1000 V also tested under simulated overload every 3 years | NFPA 110-2025 §8.4.7, §8.4.7.1 |
| Starting batteries, Level 1 | Inspected weekly; tested monthly (specific gravity, or conductance, ohmic, load or cranking-voltage test) | NFPA 110-2025 §8.3.6.1, §8.3.6.1.1, §8.3.6.1.2 |
| Fuel quality | Tested at least annually | NFPA 110-2025 §8.3.7 |
| After repairs | An operational test from a transfer switch for at least 30 min | NFPA 110-2025 §8.3.2.1 |
| Records | Kept for all inspections, tests, exercising and repairs, and available to the AHJ | NFPA 110-2025 §8.5.1, §8.5.2 |
| Emergency engine testing hours (federal air rules) | Maintenance checks and readiness testing limited to 100 h per calendar year | 40 CFR §60.4211(f)(2) |
| Non-emergency running | Up to 50 h per calendar year, counted inside the 100 h | 40 CFR §60.4211(f)(3) |
| Emergency operation | No time limit in real emergencies | 40 CFR §60.4211(f)(1) |
| Hour meter | Non-resettable hour meter on emergency engines that do not meet non-emergency standards | 40 CFR §60.4209(a) |
| Existing engines | The same 100 h testing limit appears in the rule for existing engines | 40 CFR §63.6640(f)(2) |

**How it's tested**

1. Check the documents: factory test report, prototype evidence, letter of compliance, fuel analysis, battery data, air permit run-hour limits.
2. Confirm support systems are complete and running: fuel, cooling, ventilation, exhaust, starting batteries and charger, jacket water heater.
3. Notify the AHJ in advance.
4. With the engine cold, fail the normal source and record start delay, crank time, time to speed, and time until all switches are on emergency.
5. Run on building load for at least 1.5 h, recording voltage, frequency and current.
6. Restore normal power; record retransfer delay (5 min minimum) and cooldown.
7. Let the engine cool at least 5 min.
8. Start the 2 h full-load test: 30% for 30 min, 50% for 30 min, 100% for 60 min, readings every 15 min.
9. Confirm coolant temperature levels off at least 30 min before the end and no high-temperature pre-alarm appears.
10. Run the cycle crank test with the engine prevented from starting; watch the full crank and rest cycle and the overcrank alarm.
11. Record charger output every 5 min until it stabilizes.
12. Test the safeties and each alarm point through to the remote annunciator.
13. Return everything to automatic, refill fuel, and file the record with the engine hours used.

**What goes wrong**

- The load bank test was done at the factory or at startup and is offered in place of the site test: the site test is its own requirement.
- The 100% step is cut to "what the building can provide": a load bank makes up the difference.
- Temperature never stabilizes because the test is stopped at exactly 2 h: extend it; the stable period is part of the criterion.
- Wet stacking on lightly loaded diesels: unburned fuel in the exhaust from months of low-load runs; this is what the 30% rule and the annual load bank are for.
- Monthly tests always start from the same transfer switch: the others' start circuits go unproven.
- Records show run time but not load: a monthly test with no kW or exhaust temperature recorded cannot be shown to comply.
- Commissioning burns through the annual testing hours: track hours per engine from the first start against the air permit.

**Judgment calls**

- Owner test plans for data centers usually go well beyond NFPA 110 (longer full-load runs, block-load steps, reactive load banks). Those are contract requirements; keep them separate from the code record so the AHJ sees a clean NFPA 110 test.
- If the generator fails the full-load test on temperature in hot weather, do not accept a rerun on a cool morning as proof; the criterion is stability relative to ambient, and site derating must be declared.
- When the contractor says the cycle crank test "is hard on the starter", point to the allowance for the maker's own method of preventing the start; the test is still required.
- When the air permit hours are nearly used up, readiness testing required by the fire code or the insurer can justify more hours only with records; get the environmental lead involved before the test, not after.

**FM Global**

- FM DS 5-23 ⚑ may call for exercising and load testing practices, fuel quality management and generator room protection beyond NFPA 110; confirm the insurer's test frequency and duration before writing the maintenance schedule.

**Ask on site**

- Has each engine's site full-load test been done at 100% of nameplate, and where is the 15-minute log?
- How many hours has each engine run this calendar year, and what is the permit limit?
- Who holds the fuel test report, and when is the next one due?

**Edition notes**

- Editions up to 2019 numbered the full-load acceptance test and the annual load bank test differently (NFPA 110-2019 §7.13.4.3 ⚑ and §8.4.2.3 ⚑); many AHJ checklists still quote the old numbers.
- Before 2025, Level 2 sources carried the same weekly inspection as Level 1; the 2025 edition made Level 2 a monthly visual inspection and monthly battery inspection (NFPA 110-2025 §8.4.1.2.1, §8.3.6.2).

### EPO and IT equipment power-down

An emergency power off (EPO) control lets firefighters or operators remove power from IT equipment and its dedicated cooling in one action. It is also the single most dangerous button in a data center: one accidental push drops the room. The code question to settle first is whether the room needs one at all.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| When the electrical code requires it | A disconnecting means is one of the conditions for using Article 645's alternative wiring methods; a room wired entirely to the general wiring rules does not invoke it | NEC-2026 §645.5 ⚑ |
| Other conditions that come with Article 645 | Dedicated or dampered HVAC, listed equipment, access limited to needed personnel, fire-rated separation, only room-related equipment inside | NEC-2026 §645.5 ⚑ |
| What is disconnected | Power to all electronic equipment in the room or in designated zones | NFPA 75-2024 §11.4.5.1 |
| HVAC | A similar means disconnects all dedicated HVAC serving the room or zones | NFPA 75-2024 §11.4.5.2 |
| Dampers | Operating the HVAC disconnect closes all required fire and smoke dampers | NFPA 75-2024 §11.4.5.3 |
| Location of remote controls | Approved locations readily accessible to authorized personnel and emergency responders in a fire | NFPA 75-2024 §11.4.5.4.1.1 |
| Grouping | Controls for electronic equipment power and for HVAC are grouped and marked; one control for both is allowed | NEC-2026 §645.10(A)(2) ⚑ |
| Zones | Each zone needs an approved means to confine fire and smoke to that zone | NFPA 75-2024 §11.4.5.4.1.4 |
| Accidental operation | Extra means to prevent unintentional operation are permitted | NEC-2026 §645.10(A)(4) ⚑ |
| Alternative without remote controls | Allowed where there is an approved power-down procedure, qualified staff continuously available to advise responders, smoke detection, approved fire protection, and compliant under-floor cabling | NFPA 75-2024 §11.4.5.4.2 |
| Critical operations data systems | Remote disconnect controls not required when the listed conditions are met | NEC-2026 §645.10(B) ⚑ |
| UPS inside the room | The UPS and its supply and output circuits come under the disconnecting means, which must also disconnect the battery from its load | NEC-2026 §645.11 ⚑ |
| UPS exceptions | Sources limited to 750 VA or less, and integrated electrical systems under Article 685 | NEC-2026 §645.11 ⚑ |
| Supervision of disconnect power | Where the disconnecting means needs power to operate, that power is supervised by the fire alarm control panel | NFPA 75-2024 Ch. 9 ⚑ |

**What EPO must and must not do**

- It must remove power from the IT equipment in the room or zone, including power from a UPS inside the room: opening the UPS input alone leaves the load on battery.
- It must stop the dedicated HVAC and close the dampers it is responsible for.
- It must be obvious, marked, and reachable by responders at the approved locations.
- It must not trip on loss of its own control power, on a ground fault in its wiring, or on a power transfer.
- It must not be an automatic output of a single smoke detector. Any automatic power-down on fire detection or suppression release is a separate, deliberately designed sequence (see *Releasing service: cross-zoning, abort and supervision* in Fire alarm and communications).
- It must not reach beyond its zone: one zone's button must not drop the neighbouring hall.

**How it's tested**

1. Get the design basis in writing: is the room using Article 645, and is the EPO remote-control or the procedural alternative?
2. Review the schematic: energize-to-trip or de-energize-to-trip, source of control power, supervision, and every breaker and UPS the circuit trips.
3. Inspect each station: location, marking, guard or cover, pre-alarm sounder if fitted, zone identification.
4. With IT load absent, operate each station in turn and confirm every listed breaker opens, the UPS output drops and the battery disconnects, dedicated HVAC stops and dampers close.
5. Confirm stations in one zone do not trip another zone.
6. Remove EPO control power and confirm a supervisory or trouble signal and no trip. ⚑
7. Open one wire on the station loop and confirm a trouble and no trip.
8. Transfer the room between sources and confirm no trip.
9. Reset, restore power in the documented order, and record which station was tested, what tripped and the time.
10. In a live facility, test in maintenance bypass: lift or isolate the trip outputs under a method of procedure, prove each station as far as the trip relay, restore the outputs with a second person verifying, and prove the final trip element only at a planned outage.

**What goes wrong**

- Undervoltage-release trip coils: the room trips when control power blinks. Convert to shunt trip with supervised power.
- Station mounted beside the door release button or light switch with no cover: add a guarded, two-action station and clear labels.
- EPO opens the UPS input but not its output or battery breaker: the load stays energized on battery, defeating the purpose.
- EPO for the hall also shunt-trips equipment outside the hall through a shared trip bus.
- Maintenance bypass key left in bypass with no indication: bypass position must alarm at a staffed location.
- Fire alarm relay wired to the EPO circuit "for future use" with no sequence defined: remove it or define and test it.

**Judgment calls**

- Many operators design out the EPO by not using Article 645's wiring allowances; that is legitimate. What is not legitimate is an EPO that is installed, labelled, and secretly disabled. If it is on the wall it must work; if it is not wanted, it is removed by design change with the AHJ's agreement. ⚑
- When the AHJ asks for an EPO the code does not require, show the wiring basis and the staffed-site procedure; if the AHJ still wants a responder power-down, negotiate its location (a secured fire command location, not the hall door) and its guarding. ⚑
- When the contractor says it passed by simulation, ask which trip elements actually opened. At least once before IT load arrives, every breaker in the trip list opens for real.
- An automatic power-down on suppression release reduces ignition energy and re-flash risk but costs the room; it is a design decision for the owner, the insurer and the AHJ, not something commissioning adds.

**FM Global**

- FM DS 5-32 ⚑ addresses de-energizing IT equipment and shutting down air movement as part of fire response in data centers; confirm whether the insurer expects an automatic power-down interlock, a manual one, or a documented procedure.

**Ask on site**

- Is this room wired under Article 645, and if not, why is there an EPO?
- What exactly does each button trip, and is the circuit energize-to-trip?
- How is the EPO bypassed for maintenance, and where does the bypass alarm?
- Has the fire department agreed the station locations?

**Edition notes**

- NEC-2023 has the special-requirements list in 645.4; the 2026 revision renumbered it to 645.5, with the disconnecting means still in 645.10 and the UPS rule in 645.11 (NEC-2023 Art. 645 ⚑).
- NFPA 75-2024 carries the matching text in its building services chapter and extracts the UPS rule from the electrical code (NFPA 75-2024 §11.5.1, §11.5.1.1).

### Fire alarm power and fire alarm circuits

A fire alarm system needs two independent power supplies, and the primary one comes off the building's electrical system through a circuit with its own rules. ⚑ Most fire alarm power findings at acceptance are found at the panelboard, not at the fire alarm panel.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Branch circuit | The circuit supplying fire alarm equipment supplies no other loads | NEC-2026 §760.41(B) ⚑ |
| Finding the breaker | The location of the branch-circuit overcurrent device is permanently identified at the fire alarm control unit | NEC-2026 §760.41(B) ⚑ |
| Marking | The disconnecting means has red identification, is accessible only to qualified personnel, and is identified as the fire alarm circuit | NEC-2026 §760.41(B) ⚑ |
| Red marking | Must not damage the device or hide the maker's markings | NEC-2026 §760.41(B) ⚑ |
| Protection types not allowed | Not supplied through ground-fault or arc-fault circuit interrupters | NEC-2026 §760.41(B) ⚑ |
| Multiwire circuits | The fire alarm branch circuit is not part of a multiwire branch circuit | NEC-2026 §760.41(B) ⚑ |
| Power-limited systems | The same branch-circuit rules apply to the supply of power-limited fire alarm equipment | NEC-2026 §760.121(B) ⚑ |
| Surge protection | A listed surge-protective device on the supply side of the fire alarm control panel, as close as practicable | NEC-2026 §760.33 ⚑ |
| Non-power-limited circuit protection | Not over 7 A for 18 AWG and 10 A for 16 AWG conductors | NEC-2026 §760.43 ⚑ |
| Dedicated circuit, marking and mechanical protection in the fire alarm code | Parallel requirements, including a breaker lock | NFPA 72-2025 Ch. 10 ⚑ |
| Secondary supply | Batteries, or batteries with a generator, sized for standby plus alarm time | NFPA 72-2025 Ch. 10 ⚑ |
| Detection in the generator room | Where provided, installed to the fire alarm code | NFPA 110-2025 §7.11.3 |

**How it's tested**

1. At the control unit, find the label that says which panelboard and breaker feed it. ⚑
2. At that panelboard, confirm the breaker is red-marked, labelled as the fire alarm circuit, fitted with a lock-on device, and feeds nothing else. ⚑
3. Confirm the panelboard's place in the distribution: normal only, or on a generator-backed branch, and whether that branch can be shed.
4. Repeat for every remote power supply, notification booster, releasing panel, aspirating detector and transmitter: each has its own primary power.
5. Open the breaker: the control unit shows a power trouble, runs on battery, and the trouble reaches the supervising station as designed.
6. Close the breaker: the trouble clears without a manual reset.
7. Confirm the surge-protective device is installed and its status indicator is healthy. ⚑
8. Record the panelboard, breaker number and lock for each unit on the record of completion.

**What goes wrong**

- The fire alarm circuit shares a breaker with a receptacle or a door controller. ⚑
- The breaker is unmarked, or marked with paint that hides its rating. ⚑
- No lock-on device, or a lock that prevents the breaker from tripping. ⚑
- The label at the control unit names the wrong panelboard after a late distribution change. ⚑
- Remote power supplies are fed from the nearest convenient circuit.
- The feeding panelboard is optional standby and is dropped by load shed; the fire alarm then runs on battery for the whole event without anyone intending it.
- A fire alarm panel is plugged into an IT-style UPS that is not listed for the purpose.

**Judgment calls**

- Batteries, not the generator, are what carry the fire alarm through the transfer gap; generator backing is useful for long outages but does not replace the battery calculation (see *Secondary power and battery calculations* in Fire alarm and communications).
- A releasing panel or aspirating detector is fire alarm equipment for power purposes even when a different contractor installs it; hold it to the same circuit rules.
- Circuit survivability and pathway class are separate questions from power (see *Control units, circuits, pathway classes and survivability* in Fire alarm and communications).

**Ask on site**

- Which panelboard and breaker feed each fire alarm control unit and each remote power supply?
- Are those panelboards on generator, and are they exempt from load shed?
- Who holds the keys to the breaker locks?

**Edition notes**

- The ban on multiwire branch circuits for fire alarm supply was added in the 2026 cycle; NEC-2023 has the dedicated circuit, red identification and the ground-fault and arc-fault exclusions in the same section (NEC-2023 Art. 760 ⚑).
- The 2026 cycle reorganized the limited-energy articles and moved cable and wiring-method rules for power-limited circuits into consolidated limited-energy articles; fire alarm keeps its own article, but cable rule numbers moved (NEC-2026 Art. 760 ⚑).

### UPS and battery interfaces with fire protection

UPS and battery rooms are where electrical and fire protection sequences cross: a fire signal may need to stop air, release an agent or remove power, and each of those has a consequence for the IT load. This topic covers the interfaces; battery fire protection itself is in *BESS fire, explosion and deflagration protection* and *Battery rooms: ventilation, spill control and signage* in Energy storage and hazards.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| UPS in the IT room | Comes under the room's disconnecting means; the means also disconnects the battery from its load | NFPA 75-2024 §11.5.1, §11.5.1.1 |
| Battery location | Battery systems may be in the same room as the equipment they support | NFPA 75-2024 §11.5.2.1.1 |
| Battery access | In a locked noncombustible cabinet or enclosure unless the room is restricted to authorized personnel | NFPA 75-2024 §11.5.2.1.2 |
| Battery room separation | At least a 1 h fire barrier from the rest of the building | NFPA 75-2024 §11.5.2.1.3 |
| Battery room separation, listed sensitive occupancies in the building | At least a 2 h fire barrier | NFPA 75-2024 §11.5.2.1.4 |
| Battery environment | Temperature controlled or analyzed to stay in the safe range for the battery technology | NFPA 75-2024 §11.5.2.2 |
| Emergency lighting | Provided in the IT equipment area | NFPA 75-2024 §11.3.5 |
| HVAC dampers | Operate on smoke detection and on operation of the disconnecting means | NFPA 75-2024 §11.1.3 |
| Stored-energy room suppression | Where suppression is installed: clean agent, pre-action, or another system the AHJ approves, compatible with the battery type | NFPA 111-2025 §7.4.2 |
| Stored-energy room gas ventilation | Enough ventilation to limit flammable gas, in line with the energy storage standard | NFPA 111-2025 §7.3.2 |
| Stored-energy location, Level 1 | Not in the same room as normal supply equipment rated over 150 V to ground and 1000 A or more | NFPA 111-2025 §7.2.1.1 |
| Lithium-ion batteries | Rules moved out of the IT equipment standard into the energy storage standard | NFPA 855-2026 ⚑ |

**Cause and effect**

| Input | Outputs |
| --- | --- |
| EPO station operated | UPS output off; battery disconnected from load; dedicated HVAC off; dampers closed |
| Smoke detection alarm in UPS or battery room | Fire alarm; HVAC and damper action per the design; pre-action valve armed or first zone of a release sequence; no automatic UPS shutdown unless the design says so |
| Clean agent release in UPS or battery room | Room HVAC off and dampers closed to hold concentration; power-down only if designed |
| Hydrogen or off-gas detection, first level | Supervisory signal; ventilation to high rate |
| Hydrogen or off-gas detection, second level | Alarm; actions per the energy storage design |
| Battery room ventilation failure | Supervisory signal at a staffed location |
| Loss of utility | UPS carries the IT load on battery until generators are on line; no fire protection action |
| Battery management system thermal alarm | Signal to operations and, where designed, to the fire alarm; see Energy storage and hazards |

**What goes wrong**

- The fire alarm shuts down room cooling on a single detector and the UPS overheats: check what stops and what keeps running.
- EPO trips the UPS output but the battery breaker has no trip coil.
- Battery room exhaust fan failure is not monitored anywhere.
- Gas detection is powered from the circuit it is meant to protect, or is not on backed-up power.
- A clean agent room has a continuously running exhaust for hydrogen that is not shut or dampered on release, so the agent concentration is lost; the two needs must be reconciled in the design.
- Battery cabinets added late overload the room's ventilation or separation basis.

**Judgment calls**

- Whether fire detection should ever shut down a UPS automatically is a design decision with real cost both ways; commissioning's job is to make sure the matrix states it and the test proves exactly that, not more.
- A UPS fed by the generator system is not a stored-energy emergency system under NFPA 111; do not let its battery test regime be confused with the life safety one (see *Stored-energy emergency and standby power*).

**FM Global**

- FM DS 5-28 ⚑ and FM DS 5-32 ⚑ may add protection, separation and monitoring recommendations for battery and UPS rooms; lithium-ion systems are covered in *Lithium-ion protection under FM Global* in Energy storage and hazards.

**Ask on site**

- On an EPO, which UPS breakers open, and does the battery breaker open?
- What does a fire alarm in the UPS room do to that room's cooling?
- Where do ventilation failure and gas detection signals report?

### Stored-energy emergency and standby power

NFPA 111 is the battery-based counterpart to NFPA 110: it covers stored-energy systems (central battery inverters and UPS used as the code-required emergency or standby source). It classifies them the same way, with shorter times.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Out of scope | A UPS supplied by a generator system, optional standby systems, unit equipment, and systems under 500 VA or 24 V | NFPA 111-2025 §1.1.4.1 |
| Types | O (no interruption), U (UPS with utility as preferred source), A (0.25 cycle), B (1.0 cycle), 10 (10 s), M (manual) | NFPA 111-2025 Table 4.2.2 |
| Classes | 0.033 (2 min), 0.083 (5 min), 0.25 (15 min), 1.5 (90 min), X (other) | NFPA 111-2025 Table 4.3 |
| Levels | Level 1 where failure could cost life or cause serious injury; Level 2 where less critical | NFPA 111-2025 §4.5.1, §4.5.2 |
| Acceptance: first test | With batteries fully charged and a load bank at rated load, fail normal power and run 15 min or the class time, whichever is shorter | NFPA 111-2025 §7.6.2.1 |
| Acceptance: recharge | Then 24 h on normal power | NFPA 111-2025 §7.6.2.2 |
| Acceptance: system load test | Then a load test for 100% of the class duration | NFPA 111-2025 §7.6.2.3, §7.6.2.3.3 |
| Failed parts | Replaced, noted on the record, and the system retested | NFPA 111-2025 §7.6.3 |
| Routine | Level 1 equipment inspected monthly and tested as the maker recommends | NFPA 111-2025 §8.4.1 |
| Annual test | Either 100% of rated load for 60% of the class duration, or 60% of rated load for 100% of the class duration | NFPA 111-2025 §8.4.4 |
| Records | Written record of checks and tests, available to the AHJ | NFPA 111-2025 §8.4.5 |

**What goes wrong**

- A central lighting inverter is tested for a few minutes and called good: the acceptance load test runs the full class, 90 min for Class 1.5.
- The annual test is done at whatever load happens to be connected, for a short time: it must meet one of the two load and duration pairs.
- The system load test is run straight after the first discharge without the 24 h recharge.

**Judgment calls**

- The data center's big UPS plant is normally outside this standard because generators back it; a small central inverter feeding egress lighting is inside it. Identify which is which before writing test scripts.

**Ask on site**

- Is any code-required emergency load fed only by a battery inverter, and what type and class is it?

### To verify: Emergency power and electrical interfaces

- [ ] All NFPA 110-2025 section and table numbers — NFPA 110, 2025, Ch. 4–8 (checked against the committee's second draft of the 2025 edition, not the published standard; confirm none moved at publication)
- [ ] All NFPA 111-2025 section and table numbers — NFPA 111, 2025, Ch. 1, 4, 7, 8 (checked against the committee's first draft of the 2025 edition; confirm against the published standard)
- [ ] All NEC-2026 section numbers in Articles 645, 700, 701 and 760 — NEC, 2026 (checked against first-draft committee output for the 2026 edition, which is marked subject to revision; confirm against the published code)
- [ ] Optional standby has no restoration time and no selective coordination requirement — NEC, 2026, Art. 702 (section numbers not confirmed)
- [ ] Selective coordination for legally required standby — NEC, 2026, section 701.32 (subsection text seen only in part)
- [ ] Concrete encasement thickness for emergency feeders, 2 in. or 5 in. — NEC, 2026, section 700.10(D)(2) (value proposed in first draft; published value not confirmed)
- [ ] NEC-2023 numbering for the 10 s and 60 s limits and selective coordination — NEC, 2023, Art. 700 and 701 (older edition not checked)
- [ ] NEC-2023 location of the IT room special-requirements list and disconnecting means — NEC, 2023, Art. 645 (older edition not checked; first-draft markup shows 645.4 becoming 645.5)
- [ ] Branch-circuit rules for power-limited fire alarm supplies match the non-power-limited ones — NEC, 2026, section 760.121(B) (revision listed in first draft; text not read)
- [ ] Where the 2026 code placed power-limited fire alarm cable and wiring-method rules after the limited-energy reorganization — NEC, 2026, Art. 760 and the new limited-energy articles (article numbers not confirmed)
- [ ] NEC-2023 fire alarm branch circuit section — NEC, 2023, Art. 760 (older edition not checked)
- [ ] Which loads need emergency power and which need standby power, required durations, and the reference to NFPA 110 and 111 — IFC, 2024, Ch. 12 (section 1203) and IBC, 2024, Ch. 27 (section 2702) (sections not confirmed; publisher's site blocked automated access)
- [ ] Fire alarm dedicated branch circuit, marking, breaker lock, and secondary supply durations — NFPA 72, 2025, Ch. 10 (section numbers not confirmed)
- [ ] Supervision by the fire alarm control panel of power needed to operate the IT room disconnecting means — NFPA 75, 2024, Ch. 9 (subsection number unclear in the source)
- [ ] Older numbering of the full-load acceptance test and the annual load bank test — NFPA 110, 2019, sections 7.13.4.3 and 8.4.2.3 (sources quote these numbers without stating the edition)
- [ ] Lithium-ion battery rules removed from NFPA 75 and governed by the energy storage standard — NFPA 855, 2026 and NFPA 75, 2024, Ch. 11 (edition difference; not checked)
- [ ] The 2026 code carries the planned 2029 structure in an informative annex, and health care emergency power moved from Article 700 to Article 517 — NEC, 2026, Annex L and Art. 517 (taken from published change summaries; not checked in the code)
- [ ] Insurer requirements for emergency and standby power systems: test frequency, load, fuel, room protection — FM DS 5-23 (revision date and sections not confirmed)
- [ ] Insurer requirements for battery and UPS rooms — FM DS 5-28 (title, scope, revision date and sections not confirmed)
- [ ] Insurer expectations for IT power-down, air movement shutdown and integrated testing in data centers — FM DS 5-32 (2026 revision; sections not confirmed)
- [ ] A source that feeds both optional standby loads and Level 1 or Level 2 loads is built and tested to the Level 1 requirements throughout, and one emergency panel on a plant makes it a Level 1 source — NFPA 110, 2025, Ch. 4, 5 and 7 and NEC, 2026, Art. 700 (stated as general practice; no section found that says it in these words)
- [ ] Open, delayed and closed transition: which standard defines them and what each does to the load — the transfer switch product standard (UL 1008) and NFPA 110, 2025, Ch. 6 (described from general industry usage; no section checked)
- [ ] Cause and effect rows that rest on the electrical code: restoration within 10 s and 60 s, shed order, and which branches must stay energized on a downstream fault — NEC, 2026, sections 700.4, 700.12, 700.32, 701.12 and 701.32 (first-draft numbering; confirm in the published code)
- [ ] Section numbers checked only against NFPA's first-draft report for the edition (marked ⚑ beside the number): NEC-2026 §700.3, §700.4, §700.5, §700.10, §700.12, §700.32, §701.12, §701.32, §645.5, §645.10, §645.11, §760.33, §760.41, §760.43, §760.121 — confirm each in the published edition; numbering and wording can change between the first draft and publication (first-draft report)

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

## Energy storage and hazards

Battery fire protection commissioning proves a layered defense works in order.

This area covers the hazards that sit beside the data hall rather than in it: battery energy storage systems (BESS) and UPS battery rooms, the gas and refrigerant detection that guards them and the chiller plant, and generator fuel. Each is a chain of layers (listing and fire test data, spacing, battery management, gas detection and ventilation, explosion control, fire detection, suppression, emergency response), and commissioning proves each layer acts in the right order and reports to the right place. The fire alarm side of these interfaces is in Fire alarm and communications, UPS shutdown and EPO are in Emergency power and electrical interfaces, and clean agent design is in Gaseous, mist and aspirating detection.

### Stationary energy storage: listing and large-scale fire testing

The listing and the fire test report are the design basis for everything else: spacing, suppression density, explosion control and how much energy may sit in one room all trace back to them. On day one, find out which test report the installation relies on and whether the installed product is the one that was tested.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Lithium-ion capacity above which the fire code's ESS rules apply | more than 20 kWh | IFC-2024 Table 1207.1.3 |
| Lead-acid (all types) capacity above which the ESS rules apply | more than 70 kWh | IFC-2024 Table 1207.1.3 |
| Nickel-cadmium, nickel metal hydride and nickel zinc threshold | more than 70 kWh | IFC-2024 Table 1207.1.3 |
| Flow battery threshold | more than 20 kWh | IFC-2024 Table 1207.1.3 |
| Other battery technologies threshold | more than 10 kWh | IFC-2024 Table 1207.1.3 |
| Capacitor ESS and other electrochemical ESS threshold | more than 3 kWh | IFC-2024 Table 1207.1.3 |
| Lead-acid electrolyte volume treated as equal to 70 kWh | 50 gal | IFC-2024 Table 1207.1.3 |
| How capacity is counted | nameplate energy, not usable energy; for amp-hour ratings, kWh = rated volts × amp-hours ÷ 1,000 | IFC-2024 Table 1207.1.3 |
| System listing required for ESS | UL 9540 | IFC-2024 §1207.3.1 |
| Lead-acid UPS exempt from the UL 9540 listing | UPS listed to UL 1778 and used for standby power | IFC-2024 §1207.3.1 |
| Chargers, inverters and the energy storage management system | covered by the UL 9540 listing or listed separately | IFC-2024 §1207.3.2 |
| What the management system must do | monitor and balance cell voltage, current and temperature, and disconnect or make safe on a hazardous condition | IFC-2024 §1207.3.4 |
| Large-scale fire test method named by the fire code | UL 9540A, run or witnessed and reported by an approved laboratory | IFC-2024 §1207.1.7 |
| What the large-scale fire test must show | fire in one unit does not spread to the next unit, and indoors stays within the room, area or walk-in unit for the test duration | IFC-2024 §1207.1.7 |
| Maximum quantity of lithium-ion in one fire area without analysis and testing | 600 kWh | IFC-2024 Table 1207.5 |
| Maximum quantity of lead-acid or nickel-cadmium in one fire area | unlimited | IFC-2024 Table 1207.5 |
| Route to exceed the maximum quantity | hazard mitigation analysis plus large-scale fire testing, approved by the fire code official | IFC-2024 §1207.5.2 |
| Hazard mitigation analysis in the 2026 battery standard | the default for most installations, not only a trigger-based extra | NFPA 855-2026 §4.4 ⚑ |

**UL 9540 and UL 9540A are different things**

- UL 9540 (UL 9540-2023, 3rd edition) is the *listing* standard for the complete system: batteries, management system, power conversion, enclosure and its safety controls.
- UL 9540A is a *test method* that produces data; a system is not "listed to" UL 9540A, and a report can exist for a product that performed badly.
- Cell level: shows whether thermal runaway can be forced, at what temperature the cell vents and runs away, and the composition, volume and lower flammable limit of the vent gas.
- Module level: shows whether runaway spreads cell to cell inside a module, the heat release and gas generation, and whether there is flaming or debris outside the module.
- Unit level: an initiating unit with target units and walls at the manufacturer's stated clearances; shows spread between units, wall and target temperatures, heat flux and explosion hazard.
- Installation level: the unit arrangement tested with its intended fire protection in a representative room, to show the protection works.
- Under the 5th edition (UL 9540A-2025) a product that met the unit-level performance criteria could stop there without an installation-level test. ⚑
- Under the 6th edition (UL 9540A-2026) the cell and module tests remain, and testing continues to an installation-level large-scale fire test with pass and fail criteria even when the earlier criteria are met. ⚑
- The 6th edition deliberately ignites the vent gas so the test develops a real fire, and it evaluates the fire hazard and the explosion hazard separately. ⚑
- The 6th edition keeps the unit-level test mainly for residential systems. ⚑
- The 6th edition's effective date is 1 January 2027, so 5th-edition and 6th-edition reports will both turn up on projects. ⚑

**Hazard mitigation analysis: when the fire code asks for one**

- A technology that is not in the threshold table (IFC-2024 §1207.1.6).
- More than one technology in a fire area where they could interact badly (IFC-2024 §1207.1.6).
- As the basis for going over the maximum allowable quantity (IFC-2024 §1207.1.6).
- Whenever the fire code official asks for one to cover a hazard the code does not address (IFC-2024 §1207.1.6).
- The analysis looks at single failures only: runaway in one unit, failure of the management system, and failure of an external protection system such as ventilation, gas detection, fire detection or suppression (IFC-2024 §1207.1.6.1).
- Approval rests on two outcomes: the fire stays inside the rated ESS room for the rating period, and people can get out (IFC-2024 §1207.1.6.2).
- Any system the analysis credits must be installed, tested and maintained to a recognized standard and its design parameters, so it lands on the commissioning list (IFC-2024 §1207.1.6.3).

**What goes wrong**

- The submittal offers a UL 9540A report in place of a UL 9540 listing: ask for the listing certificate and check the model and nameplate against it.
- The test report covers a different cell, module count, rack layout or enclosure than the one installed: the report does not apply until the laboratory or listing agency says it does.
- The layout uses clearances tighter than the tested ones: the tested unit-to-unit and unit-to-wall distances are minimums.
- The report shows the test relied on a suppression or ventilation feature that the project deleted in value engineering.
- A repair used non-identical parts: that is a retrofit, which needs a permit, listed components and re-commissioning (IFC-2024 §1207.3.6, §1207.3.7).
- Second-life batteries from vehicles: not allowed unless approved and refurbished under UL 1974 (IFC-2024 §1207.3.9).

**Judgment calls**

- When the contractor says the system "passed UL 9540A", ask which edition, which test level, and what the performance results were; the answer decides spacing and protection.
- A 5th-edition unit-level report is still accepted in most jurisdictions, but an insurer or AHJ working to the 2026 standards may want large-scale fire test data; raise it early, because it cannot be fixed in the field. ⚑
- The fire code text has stale cross-references of its own: IFC-2024 §1207.5.1 still points to an old section number for the fire test, which is now IFC-2024 §1207.1.7. Read the intent and confirm it with the AHJ.

**Ask on site**

- Which UL 9540 listing covers the installed system, and is the nameplate model the listed one?
- Which UL 9540A report (edition, test level) is the design basis, and what clearances and protection did it use?
- Is there a hazard mitigation analysis, and which systems does it credit?
- Which edition of the fire code and of NFPA 855 did the AHJ adopt?

**Edition notes**

- The 2021 fire code numbers these differently: thresholds are IFC-2021 Table 1207.1.1, the hazard mitigation analysis is IFC-2021 §1207.1.4 and the large-scale fire test is IFC-2021 §1207.1.5.
- NFPA 855-2026 is reported to require large-scale fire testing more broadly and to drop the older maximum-stored-energy trigger for the analysis (NFPA 855-2026 Ch. 4 and Ch. 9 ⚑).
- NFPA 75-2024 sends lithium-ion batteries in IT equipment areas to NFPA 855.

### BESS fire, explosion and deflagration protection

A lithium-ion failure produces flammable gas before it produces flame, so protection is layered: keep groups small and apart, detect early, keep gas below its flammable limit or vent the deflagration, and cool with water. Suppression limits spread; it does not stop thermal runaway inside a cell.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Maximum group size without test data | 50 kWh per group | IFC-2024 §1207.5.1 |
| Separation between groups, and from groups to walls | 3 ft | IFC-2024 §1207.5.1 |
| Route to larger groups or smaller spacing | large-scale fire testing, approved by the fire code official | IFC-2024 §1207.5.1 |
| Sprinkler density for groups up to 50 kWh | 0.3 gpm/ft² | IFC-2024 §1207.5.5 |
| Sprinkler design area | the room area or 2,500 ft², whichever is smaller | IFC-2024 §1207.5.5 |
| Sprinkler density for groups over 50 kWh | set by large-scale fire testing | IFC-2024 §1207.5.5 |
| Clean agent, CO2, water mist, water spray or aerosol in place of sprinklers | only where approved on the basis of large-scale fire testing | IFC-2024 §1207.5.5 |
| Water-reactive battery technologies | an approved alternative extinguishing system based on large-scale fire testing | IFC-2024 §1207.5.5.1 |
| Fire detection in ESS rooms, indoor areas and walk-in units | automatic smoke detection or radiant-energy detection | IFC-2024 §1207.5.4 |
| Where detection alarms go | a supervising station, or where approved a constantly attended location | IFC-2024 §1207.5.4 |
| Room separation from the rest of the building | 2 h fire barriers and horizontal assemblies | IFC-2024 §1207.4.3, §1207.7.4 |
| Highest floor for ESS | not more than 75 ft above the lowest fire department vehicle access | IFC-2024 §1207.5.3 |
| Lowest floor for ESS | not below the lowest level of exit discharge | IFC-2024 §1207.5.3 |
| Explosion control for lithium-ion | required, to the fire code's explosion control section | IFC-2024 Table 1207.6 |
| Explosion control methods | deflagration venting (NFPA 68) or deflagration prevention (NFPA 69) | IFC-2024 §911.1 |
| Gas level that allows a waiver of explosion control | cannot exceed 25% LFL anywhere in the space under runaway or fault conditions | IFC-2024 §1207.6.3 |
| Cabinet alternative to explosion control | no debris, shrapnel or enclosure pieces ejected in large-scale fire testing | IFC-2024 §1207.6.3 |
| Thermal runaway protection for lithium-ion | required; may be part of a management system evaluated with the battery to UL 1973 | IFC-2024 Table 1207.6 |
| Largest outdoor walk-in unit before it counts as an indoor installation | 53 ft × 8 ft × 9.5 ft high | IFC-2024 §1207.5.6 |
| Outdoor clearance to buildings, lot lines, public ways, stored combustibles and hazardous materials | 10 ft | IFC-2024 §1207.8.3 |
| Reduced outdoor clearance with a 1 h free-standing barrier | 3 ft, barrier extending 5 ft above and 5 ft beyond the ESS | IFC-2024 §1207.8.3 |
| Reduced clearance to a building wall | 3 ft where the wall is noncombustible, has no openings and is rated 2 h | IFC-2024 §1207.8.3 |
| Remote outdoor installation | more than 100 ft from buildings, lot lines and other exposures | IFC-2024 §1207.8.1 |
| Outdoor ESS to any means of egress | at least 10 ft | IFC-2024 §1207.5.8 |
| Vegetation control around outdoor ESS | 10 ft on each side | IFC-2024 §1207.5.7 |
| Combustible storage | none in ESS rooms, areas or walk-in units | IFC-2024 §1207.4.6 |
| Rooftop ESS: roof-edge setback | the height of the equipment, and not less than 5 ft | IFC-2024 §1207.9.5 |
| Rooftop ESS: standpipe | a Class I outlet at roof level or in the top of the stair | IFC-2024 §1207.9.5 |

Room separation is set by two sections that work together: one says ESS rooms and indoor areas are separated from the rest of the building and allows ESS to share a room with the equipment it supports (IFC-2024 §1207.4.3), and it sends the reader to the section that sets the 2 h rating (IFC-2024 §1207.7.4). In a building used only for ESS, the 2 h separation is from the areas where administrative and support staff are (IFC-2024 §1207.7.4).

**Venting or prevention**

- Deflagration venting (NFPA 68-2023) accepts that gas may ignite and gives the pressure a path out through relief panels sized for the enclosure strength and the gas properties.
- Deflagration prevention (NFPA 69-2024) keeps gas from reaching a flammable mixture: gas detection starts exhaust that holds the concentration at or below 25% LFL.
- For lithium-ion the fire code requires explosion control but does not itself require exhaust ventilation (IFC-2024 Table 1207.6). An exhaust started by gas detection is therefore design-dependent: required by the design where prevention is the chosen method or the hazard mitigation analysis credits it, optional otherwise, and not there at all in a design that relies on venting.
- Venting is passive and needs no power, but the panels must discharge to a safe area: not at an egress path, an air intake, a fire department connection or the next unit.
- Prevention is active: it depends on sensors, fans, dampers, power and controls, and every one of them must be tested and must keep working during the event.
- Gas data for either design comes from the cell-level and module-level UL 9540A results.
- Outdoor units in remote locations may omit suppression where the fire code official approves (IFC-2024 Table 1207.8).
- An outdoor walk-in unit needs no spacing between units and its own walls (IFC-2024 Table 1207.8).

**Cause and effect**

This is a typical matrix; the project's sequence of operation and hazard mitigation analysis govern. The exhaust rows apply only where the design has an exhaust; see *Venting or prevention*.

| Input | Outputs |
| --- | --- |
| Management system: cell over-temperature, over-voltage or under-voltage | Open the affected string or rack contactors; fault to the site monitoring system; supervisory signal where the design calls for it |
| Off-gas or flammable gas, first stage | Local alert; start exhaust ventilation; signal to the monitoring point |
| Flammable gas above 25% LFL | Exhaust runs and stays on until gas is below 25% LFL; gas alarm distinct from the fire alarm; stop charging and isolate the unit |
| Gas detection fault or power loss | Trouble signal at the supervising station or a constantly attended location |
| Exhaust fan or airflow failure | Supervisory signal at the supervising station or a constantly attended location |
| Smoke or radiant-energy detection | Fire alarm; signal to the supervising station; notification at the unit and at the fire alarm annunciator; shut down and isolate the ESS as designed |
| Sprinkler waterflow or special-system release | Fire alarm; ESS shutdown; HVAC and damper action as designed |
| Manual emergency stop at the unit | Disconnect the ESS; exhaust and detection stay powered |

**What goes wrong**

- The exhaust fan shuts down on a fire alarm through a generic fan-shutdown program, removing explosion prevention exactly when it is needed: exclude the ESS exhaust from general shutdown and prove it runs.
- Deflagration panels are blocked by a later-installed cable tray, a security cage or stacked material, or they face a walkway.
- The gas detection controller is powered from the circuit that the ESS shutdown opens.
- The sprinkler density came from the room's general hazard classification, not from the 0.3 gpm/ft² or tested value for ESS.
- A clean agent system is installed as the only protection with no large-scale fire test to support it.
- Groups are spaced 3 ft apart on paper, but site-built cable ladders and plinths bridge the gap.

**Judgment calls**

- Why water when clean agent is cleaner: agent can knock down flame, but it does not cool cells, the hold time ends, and gas keeps venting into a closed room; sprinklers keep cooling for as long as the water supply lasts.
- Why not rely on venting alone: reported NFPA 855-2026 changes favor an NFPA 69 prevention system or a tested performance-based design over venting as the primary method (NFPA 855-2026 Ch. 9 ⚑).
- If the contractor says explosion control was waived, ask for the test evidence and the approval letter; the waiver is the fire code official's to give, not the designer's (IFC-2024 §1207.6.3).
- If the AHJ wants more separation than the code minimum outdoors, the tested unit-to-unit distance and the insurer's distance are the reference points; see *Lithium-ion protection under FM Global*.

**Ask on site**

- Is explosion control by venting, by prevention, or waived, and where is the calculation or test evidence?
- What starts the exhaust fan, what stops it, and what happens to it on a fire alarm?
- What sprinkler density and area were used, and from which test report?
- Where do the vent panels discharge?

**Edition notes**

- The 2021 fire code gave a single sprinkler criterion of 0.3 gpm/ft² over the fire area or 2,500 ft², with other densities by approval (IFC-2021 §1207.5.5); the 2024 text ties it to group size.
- NFPA 855-2026 section numbers for spacing, suppression and explosion control need checking in the standard (NFPA 855-2026 Ch. 9 ⚑).

### BESS commissioning, detection and emergency response

A BESS may not go into service until it has been commissioned to an approved plan and the report is in the fire code official's hands. The safety systems are the part the commissioning engineer owns: prove each layer alone, then prove them together.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| When commissioning is required | new ESS, and existing ESS that was retrofitted, replaced or returned to service after decommissioning | IFC-2024 §1207.2.1 |
| Commissioning plan approval | approved before commissioning starts | IFC-2024 §1207.2.1 |
| Commissioning and decommissioning plans | submitted with the construction permit documents | IFC-2024 §1207.1.5 |
| Initial acceptance test | proper operation to the manufacturer's instructions and the plan, before final approval | IFC-2024 §1207.2.1.1 |
| Commissioning report | to the fire code official before final inspection, and kept on site | IFC-2024 §1207.2.1.2 |
| Operation and maintenance manual | to the owner and the operator before the ESS operates, with a copy kept on site | IFC-2024 §1207.2.2 |
| Ongoing inspection and testing of monitoring and protection systems | to the manufacturer's instructions and the manual, with records kept in the manual | IFC-2024 §1207.2.2.1 |
| Decommissioning | notify the code official first, then follow the decommissioning plan | IFC-2024 §1207.2.3 |
| Gas detection activation level | exhaust starts when flammable gas exceeds 25% LFL | IFC-2024 §1207.6.1.2.4 |
| Exhaust run-on | until the gas is below 25% LFL | IFC-2024 §1207.6.1.2.4 |
| Standby power for gas detection | 2 h | IFC-2024 §1207.6.1.2.4 |
| Standby power for mechanical exhaust | 2 h | IFC-2024 §1207.6.1.2.1 |
| Exhaust ventilation supervision | supervising station, or audible and visible signal at a constantly attended location | IFC-2024 §1207.6.1.2.3 |
| Gas detection inspection and test | at least annually | IFC-2024 §916.11 |
| Fire mitigation personnel after a damaging event, where the official requires them | dispatched within 15 minutes, staying until the damaged equipment is removed or the hazard is declared over | IFC-2024 §1207.1.8.1 |
| Entry signs | at every ESS room or area door and on outdoor cabinets and walk-in units | IFC-2024 §1207.4.8 |

Where the exhaust and gas detection rows apply: they are the fire code's exhaust ventilation rules, and the code requires exhaust ventilation for lead-acid, nickel-based and flow batteries, not for lithium-ion (IFC-2024 Table 1207.6). For lithium-ion the code requires explosion control instead, so a gas-detection-started exhaust is design-dependent: it is there when the explosion control method is deflagration prevention, or when the hazard mitigation analysis or the product listing calls for it, and it may be absent when the design relies on deflagration venting. Check the design basis first; where a lithium-ion BESS has the exhaust, test it to the setpoints, run-on and standby times in its approved design.

**What the commissioning plan must contain** (IFC-2024 §1207.2.1)

1. A narrative of each commissioning phase and who does it.
2. The list of equipment, controls and safety devices to be tested, with the tests and functions.
3. Test conditions that represent normal operation.
4. The owner's project requirements and the basis of design.
5. Verification that the installation matches the approved plans and specifications.
6. Integrated testing of all fire and safety systems.
7. Testing of required thermal management, ventilation and exhaust systems.
8. Preparation and delivery of operation and maintenance documentation.
9. Training of operating and maintenance staff.
10. The requirements for keeping performance at design intent during operation.
11. The qualified people who will service, maintain and decommission the system and respond to incidents, with evidence the service is contracted.
12. A decommissioning plan covering both an intact system and one damaged by fire or another event.

**How it's tested**

1. Confirm prerequisites: UL 9540 listing matched to the nameplate, approved commissioning plan, fire alarm and suppression systems already accepted on their own, permits open.
2. Walk the installation against the approved drawings: group spacing, wall clearances, rated enclosure and penetrations, vent panel discharge, signs, no combustible storage.
3. Notify the supervising station, the owner's operations desk and the AHJ; put the affected signals in test and bypass only the outputs the script says to bypass.
4. Have the manufacturer's technician simulate management system faults (over-temperature, over-voltage, loss of communication); confirm contactors open and each alarm arrives at the monitoring point with the right label.
5. Apply calibration gas to every gas sensor; record the reading, the alarm setpoint, and the time for the exhaust to start.
6. Measure exhaust airflow against the design rate and confirm make-up air opens.
7. Remove gas and confirm the exhaust keeps running until the reading is below 25% LFL.
8. Fail the gas detection controller and then a fan; confirm trouble and supervisory signals at the supervising station or the attended location.
9. Drop normal power; confirm gas detection and exhaust carry on for the test and that the standby source is sized for 2 h.
10. Test each smoke or radiant-energy detector; confirm the fire alarm, the supervising station signal and the designed ESS shutdown.
11. Test suppression interlocks: waterflow or release signal, ESS shutdown, damper and HVAC action, with the release circuit disabled and tagged where a special system is fitted.
12. Run the integrated scenario: gas, then smoke, then waterflow, on normal power and again on standby power.
13. Restore: remove jumpers and bypasses, reset panels, re-enable releasing circuits, take signals out of test, confirm normal with the supervising station.
14. Record every result against its acceptance value, log deficiencies, and issue the commissioning report.

**Walk me through it**

1. I start with paper: the listing, the fire test report, the hazard mitigation analysis and the approved commissioning plan, because they tell me which safety systems the design depends on.
2. I walk the installation against the approved drawings: spacing, rated construction, vent discharge, signs and housekeeping.
3. I confirm the fire alarm and suppression systems were accepted on their own before I test them together.
4. I notify the supervising station, operations and the AHJ, and I bypass only what the script calls for.
5. I test the first layer, the battery management system: simulated cell faults must isolate the affected strings and report to the monitoring point.
6. I test the second layer, gas detection: calibration gas on every sensor, alarm at the setpoint, and, where the design has an exhaust, exhaust starting at or before 25% LFL and staying on until the gas clears.
7. I prove the supervision: a sensor fault, a fan failure and a power loss each produce a signal somewhere a person will see it.
8. I prove standby power carries detection and exhaust.
9. I test the third layer, fire detection: alarm, off-site signal, and the designed shutdown.
10. I test the last layer, suppression: waterflow or release signals and their interlocks, without discharging.
11. I run the layers in order as one scenario, on normal and on standby power, and I watch that the exhaust is not shut down by the fire alarm.
12. I restore everything to normal and confirm it with the supervising station.
13. I close with the report, the operation and maintenance manual, staff training, and the emergency response and decommissioning plans, and the system does not go into service until the fire code official has the report.

**Emergency response and decommissioning**

- A fire safety and evacuation plan is part of the permit documents (IFC-2024 §1207.1.5).
- NFPA 855 calls for an emergency response plan and for training of facility staff; brief the responding fire department on it before energization (NFPA 855-2026 Ch. 4 ⚑).
- The plan should say what responders see at the annunciator, where the disconnects are, that a damaged battery can reignite hours or days later, and who the 24-hour technical contact is.
- Signs name the technology, warn of energized circuits, carry a no-water warning where the technology is water-reactive, and give current contact details for service and fire mitigation personnel (IFC-2024 §1207.4.8).
- Replacement is treated as a new installation, and the old system is decommissioned to the plan (IFC-2024 §1207.3.8).

**What goes wrong**

- The commissioning plan is the manufacturer's start-up checklist and covers none of the building-side safety systems.
- Gas sensors are bump-tested with the wrong gas or with no record of the reading.
- Management system alarms reach only the manufacturer's cloud portal and nobody on site.
- The contact numbers on the signs are the installer's, who leaves at turnover.
- The exhaust fan is on normal power only.
- Staff training is a sign-in sheet with no content, and the fire department has never seen the site.

**Judgment calls**

- If the contractor says the manufacturer already commissioned it, that covers the product; the fire code plan also requires integrated testing of all fire and safety systems (IFC-2024 §1207.2.1).
- If a test fails again after a fix, stop the sequence and find the cause; a layered defense is only credited when every layer passes in the same run.
- If the AHJ wants to witness only the fire alarm, still run and record the full matrix; the report must cover the initial acceptance test (IFC-2024 §1207.2.1.2).

**Ask on site**

- Who approved the commissioning plan, and when?
- Where do management system alarms annunciate at 3 a.m.?
- Who is the contracted service agency and the incident contact?
- Has the fire department walked the site and received the emergency response plan?

**Edition notes**

- NFPA 855 has its own chapters for commissioning, operation and maintenance, and decommissioning; confirm their numbers and any report content beyond the fire code's in the 2026 edition (NFPA 855-2026 Ch. 6 to Ch. 8 ⚑).

### Battery rooms: ventilation, spill control and signage

UPS battery rooms with lead-acid or nickel-cadmium cells give off hydrogen on charge and, if vented (flooded), hold free electrolyte. The room's job is to keep hydrogen well below its flammable limit, contain acid, and tell responders what is inside.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Ventilation design option 1 | hold flammable gas to 25% LFL of the room volume at worst-case simultaneous charging at the maximum rate | IFC-2024 §1207.6.1.1 |
| Ventilation design option 2 | mechanical exhaust of at least 1 cfm/ft² of floor area, continuous or started by gas detection | IFC-2024 §1207.6.1.2 |
| Hydrogen lower flammable limit | 4% by volume, so 25% LFL is 1% by volume | general property |
| Mechanical code pointer for battery ventilation | sends battery rooms and battery cabinets to the fire code's exhaust ventilation rules | IMC-2024 §502.4, §502.5 |
| Exhaust ventilation applies to | lead-acid, nickel-based and flow batteries; not lithium-ion | IFC-2024 Table 1207.6 |
| Spill control applies to | vented (flooded) lead-acid and nickel-cadmium | IFC-2024 Table 1207.6 |
| Spill control capacity | a spill from the single largest battery or vessel, kept out of adjoining rooms | IFC-2024 §1207.6.2.1 |
| Neutralization | able to bring the spill from the largest battery to pH 5.0 to 9.0 | IFC-2024 §1207.6.2.2 |
| Safety caps on vented batteries | flame-arresting | IFC-2024 §1207.6.4 |
| Thermal runaway protection | required for valve-regulated lead-acid; not required for vented types | IFC-2024 Table 1207.6 |
| Room separation | 2 h from the rest of the building, though ESS may share a room with the equipment it supports | IFC-2024 §1207.4.3, §1207.7.4 |
| Cabinets in occupied work centers | locked, noncombustible, within 10 ft of the equipment served | IFC-2024 §1207.4.10 |
| Combustibles in occupied work centers | at least 3 ft from ESS cabinets | IFC-2024 §1207.4.6 |

**Relief for listed lead-acid UPS**

- A lead-acid UPS listed to UL 1778 and used for standby power needs no UL 9540 listing (IFC-2024 §1207.3.1).
- If it also takes up no more than 10% of the floor area of its story, it is exempt from the 50 kWh grouping and 3 ft spacing (IFC-2024 §1207.5.1).
- On the same 10% condition it is exempt from the ESS-specific suppression requirement (IFC-2024 §1207.5.5).
- Housed in a single cabinet in a single fire area, it is exempt from explosion control (IFC-2024 §1207.6.3).
- None of these exemptions removes ventilation, signage or the building's general sprinkler requirement.

**How it's tested**

1. Confirm the hydrogen calculation: cell count, charge current and room volume, against the 25% LFL limit.
2. Measure exhaust airflow and compare with the design rate or 1 cfm/ft².
3. Check the exhaust pickup is at the high point of the room, since hydrogen rises, and that no ceiling pocket is left unswept.
4. Fail the fan; confirm the supervisory signal at the supervising station or attended location (IFC-2024 §1207.6.1.2.3).
5. Where ventilation is started by detection, apply hydrogen calibration gas and confirm the fan starts and runs on.
6. Check spill containment is continuous and sized for the largest cell, and that the neutralizing material is present and in date.
7. Check signs on every door, the eyewash where the project requires one, and that the room holds no stored combustibles.

**What goes wrong**

- The exhaust grille is at low level, or a dropped beam traps a hydrogen pocket above it.
- The room is ventilated only by recirculating cooling units with no outside-air exhaust.
- Ventilation is interlocked to stop on fire alarm with no thought for hydrogen during the following recharge.
- Spill barriers stop at a door threshold, or cable penetrations pass through the containment floor.
- Signs say only "battery room" and omit the technology and the energized-circuit warning (IFC-2024 §1207.4.8).
- Lead-acid cells are swapped for lithium-ion in the same room with no re-review: that is a different technology with different rules.

**FM Global**

- Lead-acid and nickel-cadmium batteries belong in a room of at least 1 h fire rating (FM DS 5-28 (Oct 2025) §2.2.4).
- Ventilation is designed to keep hydrogen below 1% of room volume during simultaneous boost charging, by continuous exhaust of at least 1 cfm/ft² with pickup at roof level or by an IEEE 1635 design (FM DS 5-28 (Oct 2025) §2.3.2.3).
- Hydrogen detection at roof level, or a ventilation-failure monitor, alarms at a constantly attended location, with the hydrogen alarm set below 1% (FM DS 5-28 (Oct 2025) §2.3.2.4).
- Battery rooms are kept as near 77°F as possible (FM DS 5-28 (Oct 2025) §2.3.2.1).
- Data center UPS battery rooms get HVAC separate from the equipment areas and a room temperature alarm to a constantly attended location (FM DS 5-28 (Oct 2025) §2.3.2.1.1).
- Where flooded batteries are on an upper floor, floor penetrations within 10 ft of the rack are sealed (FM DS 5-28 (Oct 2025) §2.2.5).
- Absorbent acid pillows are not accepted as permanent spill protection unless the local authority requires them (FM DS 5-28 (Oct 2025) §2.3.3.1).
- Non-lithium battery rooms get sprinklers designed as an HC-2 occupancy with quick-response sprinklers; clean agent is supplementary only (FM DS 5-28 (Oct 2025) §2.4.2).
- Lithium-ion batteries are sent to the lithium-ion data sheet for detection, ventilation and fire protection (FM DS 5-28 (Oct 2025) §2.3.2.5, §2.4.1).

**Ask on site**

- Are the cells vented or valve-regulated, and what is the total kWh?
- Is ventilation continuous or detection-started, and where does its failure alarm go?
- Is the UPS listed to UL 1778, and does the room stay under 10% of the floor area?

**Edition notes**

- Fire codes before 2021 expressed the hydrogen limit as 1.0% of room volume; the current wording is 25% LFL, which is the same number for hydrogen (IFC-2018 Ch. 12 ⚑).
- UPS and battery signals to the fire alarm, and battery disconnection on EPO, are in *UPS and battery interfaces with fire protection* in Emergency power and electrical interfaces.

### Gas detection: hydrogen, carbon monoxide and off-gas

Gas detection is the early layer: it sees a problem before smoke detection does and starts ventilation while the gas is still below its flammable limit. Its value depends entirely on the right sensor, in the right place, calibrated with the right gas.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Flammable gas alarm threshold | a concentration above 25% LFL | IFC-2024 §916.8 |
| Nonflammable gas alarm threshold | above one-half of IDLH unless the requiring section says otherwise | IFC-2024 §916.8 |
| Gas alarm signals | audible and visible, distinct from fire alarm and carbon monoxide alarm signals | IFC-2024 §916.8 |
| Sampling | continuous, with immediate analysis | IFC-2024 §916.7 |
| Sensor location | approved locations where leaking gas is expected to collect | IFC-2024 §916.6 |
| Power | permanently connected, or cord connected to an unswitched receptacle with the plug restrained | IFC-2024 §916.4 |
| On loss of power | standby or emergency power, or a trouble signal at an approved location | IFC-2024 §916.5 |
| Connection to the fire alarm system | only where approved and done to the fire alarm manufacturer's instructions | IFC-2024 §916.10 |
| Signs | beside the alarm devices, explaining the signal and what to do | IFC-2024 §916.9 |
| Inspection and testing | at least annually | IFC-2024 §916.11 |
| Calibration | confirmed at installation, then at the sensor manufacturer's frequency | IFC-2024 §916.11 |
| Hydrogen lower flammable limit | 4% by volume (25% LFL = 1% = 10,000 ppm) | general property |
| Carbon monoxide lower flammable limit | 12.5% by volume | general property |

**Which gas, which sensor**

- Hydrogen comes from lead-acid and nickel-cadmium cells on charge; it is far lighter than air, so sensors go at the highest point and in ceiling pockets.
- Lithium-ion vent gas is a mixture: hydrogen, carbon monoxide, carbon dioxide, hydrocarbons and electrolyte solvent vapor, with toxic products such as hydrogen fluoride.
- Off-gas (electrolyte vapor) detection senses solvent vapor at very low levels when a cell first vents, typically minutes before thermal runaway, and is used to isolate the rack early.
- Off-gas detection is an early warning, not a substitute for the 25% LFL flammable gas detection that drives the exhaust.
- Carbon monoxide is both a marker of a failing lithium-ion cell and a toxic gas; a CO sensor set for life safety in ppm is not measuring flammability.
- Catalytic bead sensors read most flammable gases but need oxygen and are poisoned by silicones and some cleaning products.
- Infrared flammable-gas sensors do not see hydrogen at all.
- Electrochemical cells (hydrogen, carbon monoxide) have a limited life and drift, which is why the calibration record matters.
- Two alarm stages are usual design practice (for example a warning near 10% LFL and action at 25% LFL), but only the 25% LFL action is the code value.

**How it's tested**

1. Check each sensor's gas type, range and location against the design and the hazard (high for hydrogen, near the likely release for vent gas).
2. Confirm the controller's setpoints and output programming against the sequence of operation.
3. Apply certified calibration gas of the target gas at a known concentration; record the reading and the response time.
4. Confirm each stage's outputs: local horn and strobe, exhaust start, shutdown or isolation, remote signal.
5. Remove gas; confirm latching or auto-reset behavior matches the design.
6. Disconnect a sensor and drop controller power; confirm trouble signals arrive where a person will see them.
7. Record sensor serial numbers, calibration gas lot and expiry, readings and the next calibration due date.

**What goes wrong**

- A general-purpose flammable gas sensor calibrated on methane is used for hydrogen with no correction factor.
- An infrared sensor is specified for a lead-acid battery room.
- Sensors are at breathing height in a hydrogen room, or behind a rack where air does not move.
- The contractor "tests" by pressing the controller's test button, which proves the relay and nothing about the sensor.
- Calibration gas is out of date, or the cylinder concentration is below the alarm setpoint.
- Gas alarm uses the fire alarm horn pattern, so occupants cannot tell them apart (IFC-2024 §916.8).
- The detection system is wired to a fire alarm input with no approval and reports as a fire alarm (IFC-2024 §916.10).

**Judgment calls**

- If the contractor says it passed on the test button, it has not been tested: gas on the sensor is the test.
- A gas alarm normally reports as a supervisory or dedicated gas signal, not as a fire alarm; agree the signal type with the AHJ and the fire alarm designer before programming (see *Signals, supervising stations and transmission* in Fire alarm and communications).
- If a sensor fails calibration twice, replace it; do not widen the acceptance band.

**Ask on site**

- What gas is each sensor calibrated for, and when is calibration next due?
- What does each alarm stage do, and where does the trouble signal go?
- Who holds the calibration gas and the records after turnover?

**FM Global**

- For lead-acid and nickel-cadmium rooms, the hydrogen alarm is set below 1% and reports to a constantly attended location (FM DS 5-28 (Oct 2025) §2.3.2.4).
- FM's lithium-ion guidance treats off-gas detection as a useful early warning that does not replace sprinklers or explosion protection (FM DS 5-33 ⚑).

### Refrigerant detection and machinery rooms

A chiller plant holding more refrigerant than the code allows in an ordinary space must be in a machinery room with detection, alarms and emergency ventilation. The newer mildly flammable (A2L) refrigerants add ignition-source and response-time rules.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| When a machinery room is required | refrigerant in an independent circuit exceeds the mechanical code's quantity limit for that refrigerant | IMC-2024 §1104.2 |
| Small equipment exempt from a machinery room | listed equipment with not more than 6.6 lb of refrigerant | IMC-2024 §1104.2 |
| Refrigerant detector | required in machinery rooms, with audible and visible alarm | IFC-2024 §608.9 |
| Detector location | where leaked refrigerant is expected to collect | IFC-2024 §608.9.1 |
| Alarm setpoint | the lesser of the refrigerant's occupational exposure value (TLV-TWA) and 25% LFL | IFC-2024 §608.9.1 |
| Alarm devices | inside the room and outside each entrance, plus a signal to an approved location | IFC-2024 §608.9.1 |
| Automatic equipment shutdown | at the detector's upper detection limit or 25% LFL, whichever is lower | IFC-2024 §608.9.1 |
| Mechanical code pointer | machinery room detectors follow the fire code's refrigerant detection sections | IMC-2024 §1105.3 |
| Normal ventilation when occupied | the larger of 0.5 cfm/ft² (or 20 cfm per person) and the flow that limits temperature rise to 18°F | IMC-2024 §1105.6.3.1 |
| Emergency ventilation rate | Q = 100 × √G, with Q in cfm and G the lb of refrigerant in the largest system | IMC-2024 §1105.6.3.2 |
| Emergency ventilation trigger | actuation of the refrigerant detector | IMC-2024 §1105.6.3.2 |
| Exhaust discharge | at least 20 ft from a property line or building opening | IMC-2024 §1105.6.1 |
| Fuel-burning appliances drawing room air | not allowed in the machinery room | IMC-2024 §1105.5 |
| Exits | two where the room is larger than 1,000 ft² | IMC-2024 §1105.9 |
| Emergency shutoff outside the door, in rooms for flammable refrigerant groups | break-glass or tamper-resistant, off-only, for compressors, refrigerant pumps and normally closed automatic valves | IMC-2024 §1106.5.1 |
| Ventilation switch outside the door, in rooms for flammable refrigerant groups | break-glass or tamper-resistant, on-only | IMC-2024 §1106.5.2 |
| Electrical classification for A2, A3, B2 and B3 refrigerants | Class I, Division 2 | IMC-2024 §1106.3 |
| A2L and B2L rooms: hot surfaces and open flames | none permanently installed above 1,290°F | IMC-2024 §1106.4.1 |
| A2L and B2L detector, lower level (at or below the exposure limit) | respond within 300 s; ventilation level 1; trouble alarm; automatic reset | IMC-2024 Table 1106.4.2 |
| A2L and B2L detector, upper level (at or below the refrigerant concentration limit) | respond within 15 s; ventilation level 2; emergency alarm; manual reset | IMC-2024 Table 1106.4.2 |
| A2L and B2L machinery room ventilation | to ASHRAE 15 | IMC-2024 §1106.4.3 |
| Periodic testing of detection, alarms and emergency ventilation | to the manufacturer's instructions and as the fire code official requires | IFC-2024 §608.7.1 |
| Emergency signs (NFPA 704) | systems with more than 220 lb of Group A1 or 30 lb of any other group | IFC-2024 §608.8 |

The detector table names ASHRAE 15 ventilation levels 1 and 2 but does not give their airflow rates. The response times, alarm types and resets in the two detector rows are the mechanical code's own; what level 1 and level 2 ventilation deliver is set in ASHRAE 15 (ASHRAE 15-2024 Ch. 8 ⚑).

**Worked example**

- A chiller holding 1,600 lb of refrigerant needs emergency exhaust of 100 × √1,600 = 100 × 40 = 4,000 cfm.

**How it's tested**

1. Confirm the refrigerant, its safety group and the charge of the largest system from the chiller nameplates.
2. Check detector type against the refrigerant, and location low or high by the refrigerant's density relative to air and the room's air paths.
3. Apply calibration gas; record the reading at alarm and compare with the setpoint.
4. Confirm horns and strobes inside the room and outside each entrance, and the signal to the monitoring location.
5. Confirm the detector starts emergency ventilation; measure the airflow against the calculated rate and confirm make-up air.
6. For A2L rooms, time the response at each level against the 300 s and 15 s limits and confirm the reset behavior.
7. Raise the gas level or simulate the upper limit; confirm compressors and refrigerant pumps stop.
8. Where the room has them, operate the off-only emergency shutoff and the on-only ventilation switch outside the door.
9. Restore, reset, and record setpoints, airflow, response times and calibration data.

**What goes wrong**

- The detector is at the ceiling for a refrigerant heavier than air, or beside the supply air diffuser.
- A chiller was changed to an A2L refrigerant late in design, and the room still has the A1 detector, setpoints and non-classified ventilation.
- The emergency fan is the same fan as normal ventilation with no second speed, and cannot reach the emergency rate.
- The alarm is only inside the room, so the first warning is after someone has opened the door.
- The emergency ventilation switch can turn the fan off as well as on.
- The fire alarm's general fan shutdown stops the refrigerant exhaust.

**Judgment calls**

- A refrigerant alarm is not a fire alarm; it normally reports as a supervisory or separate signal, and the response is to stay out, not to evacuate the building.
- If the AHJ and the designer differ on the setpoint, the lower of the exposure limit and 25% LFL is the code answer for non-ammonia refrigerants (IFC-2024 §608.9.1).
- ASHRAE 15-2024 is the referenced standard for non-ammonia systems; where it is stricter than the mechanical code on detector placement or ventilation, the project normally follows it (ASHRAE 15-2024 Ch. 8 ⚑).

**Ask on site**

- What refrigerant and safety group is in each chiller, and what is the largest charge?
- What is the calculated emergency exhaust rate, and which fan delivers it?
- Where does the refrigerant alarm report?

**Edition notes**

- The A2L and B2L provisions, with the two-level detector response table, also appear in the fire code (IFC-2024 §608.18.2); earlier editions that predate A2L equipment do not carry them (IMC-2021 Ch. 11 ⚑).

### Generator fuel storage and day tanks

Diesel for standby generators is the largest fire load on most data center sites. Commissioning proves the fuel is contained, the tank cannot be overfilled, a leak is seen, and the generators have the fuel quantity their class requires.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Fuel oil inside an unsprinklered building, aggregate | 660 gal | IFC-2024 §605.4.2.2 |
| Fuel oil inside a sprinklered building in listed secondary containment tanks (UL 142) | 1,320 gal | IFC-2024 §605.4.2.2 |
| Fuel oil inside a sprinklered building in protected tanks (UL 2085) | 3,000 gal | IFC-2024 §605.4.2.2 |
| Monitoring of secondary containment for the two larger limits | visual or automatic | IFC-2024 §605.4.2.2 |
| What these tanks may feed | fuel-burning equipment, generators and fire pumps, through closed piping | IFC-2024 §605.4.2.3 |
| Hazardous-materials quantity and control area rules | do not count tanks that comply with these limits | IFC-2024 §605.4.2.4 |
| Room separation for fuel oil tanks serving engines | 1 h fire barriers with 1 h opening protectives | IFC-2024 §605.4.2.6 |
| Spill containment for tanks without integral secondary containment | sized for the largest tank, for tanks over 60 gal or 1,000 gal aggregate | IFC-2024 §605.4.2.7 |
| Tanks in basements | not more than two stories below grade plane | IFC-2024 §605.4.2.8 |
| Outside above-ground fuel oil without additional protection | 660 gal | IFC-2024 §605.4.1 |
| Protected tank maximum fill | 95% of capacity | IFC-2024 §5704.2.9.7.5 |
| Overfill alarm to the person filling | at 90% of capacity | IFC-2024 §5704.2.9.7.5 |
| Automatic fill shutoff | at 95% of capacity | IFC-2024 §5704.2.9.7.5 |
| Overfill prevention for Class I, II and IIIA liquid tanks (diesel is Class II) | required, with an exception for outside above-ground tanks of 1,320 gal or less | IFC-2024 §5704.2.7.5.8 |
| Diking or drainage control around tanks | required, except for listed secondary containment tanks | IFC-2024 §5704.2.10 |
| Hazard placard (NFPA 704) | permanently installed tanks over 100 gal | IFC-2024 §5704.2.3.2 |
| Leaks | reported immediately to the fire department and the fire code official | IFC-2024 §5704.2.7.10 |
| Minimum run time for code-required emergency and standby power | 2 h without refueling unless the code says otherwise | IFC-2024 §1203.1.5 |
| Federal spill plan threshold | more than 1,320 gal aggregate above-ground oil storage, counting containers of 55 gal and larger | 40 CFR §112.1(d)(2)(ii) |
| Spill plan certification | licensed professional engineer, unless the facility qualifies to self-certify | 40 CFR §112.3(d) |
| Spill plan review | at least every 5 years | 40 CFR §112.5(b) |
| Spill plan inspection and test records | kept 3 years | 40 CFR §112.7(e) |
| Oil-handling staff briefing | at least once a year | 40 CFR §112.7(f)(3) |
| Bulk tank secondary containment | the largest single container plus freeboard for precipitation | 40 CFR §112.8(c)(2) |
| Tank integrity testing or inspection | on a regular schedule and after material repairs | 40 CFR §112.8(c)(6) |
| Liquid level sensing devices | tested regularly | 40 CFR §112.8(c)(8) |

**Fuel quantity tie-in**

- NFPA 110's Class is the hours the system must run at full load without refueling; the fuel system is sized to it with a margin (NFPA 110-2025 Ch. 5 ⚑).
- The main tank is sized above the Class quantity, commonly quoted as 133% of the low-fuel quantity (NFPA 110-2025 Ch. 5 ⚑).
- NFPA 37 limits fuel inside a structure outside a dedicated tank room to 660 gal, and calls for a rated room above that (NFPA 37-2024 Ch. 6 ⚑).
- Tank construction, venting and containment details come from NFPA 30 and the tank's listing.
- Generator sizing, class and periodic testing are in *Emergency power supply systems: level, type and class* and *Generator acceptance and periodic testing* in Emergency power and electrical interfaces; fire pump diesel tanks are in *Diesel drivers: fuel, batteries, cooling and run timers* in Fire pumps and water tanks.

**Cause and effect**

This is a typical day tank sequence; the project's sequence governs.

| Input | Outputs |
| --- | --- |
| Day tank level at pump-start | Lead transfer pump runs; supply valve opens |
| Day tank level at pump-stop | Pump stops; supply valve closes |
| Day tank high level | Alarm at the generator panel and the building management system |
| Day tank critical high level | Pump locked out; supply valve closed; alarm; overflow returns to the main tank |
| Day tank low level | Alarm; standby pump starts |
| Day tank critical low level | Alarm; generator low-fuel shutdown where the design calls for it |
| Leak in the day tank rupture basin or in double-wall pipe | Pump locked out; supply valve closed; alarm |
| Main tank interstitial leak | Alarm |
| Main tank low fuel | Alarm at the generator annunciator and the monitoring system |
| Main tank 90% during a delivery | Audible and visible alarm at the fill point |
| Main tank 95% during a delivery | Fill shut off automatically |
| Emergency fuel stop at the engine room | Transfer pumps stop; supply valves close |

**How it's tested**

1. Confirm tank listings, labels, emergency vents, placards and the fill-point sign with the filling procedure.
2. Confirm piping pressure test records and that double-wall pipe drains to a monitored sump.
3. Simulate each level switch in turn, by lifting the float or with the tank's test rod, and check every output in the matrix.
4. Put water or test fluid on each leak sensor; confirm pump lockout, valve closure and alarm.
5. Prove the overflow path by running the pump with the stop switch bypassed under supervision, only where the script and the designer allow it.
6. Fail the lead pump; confirm the standby pump takes over.
7. Fail normal power; confirm the transfer pumps and controls run from the generator-backed source.
8. Operate the emergency fuel stop.
9. Check the main tank overfill alarm and shutoff with the fuel supplier during first fill.
10. Record fuel quantity against the required run time, and take the baseline fuel quality sample.

**What goes wrong**

- Transfer pumps are fed from a panel that is not on generator power, so day tanks run dry during the outage they exist for.
- The return line is smaller than the supply line, so a stuck-on pump overflows the day tank.
- The rupture basin leak switch alarms but does not stop the pump.
- A fire-rated room is breached by unsealed fuel pipe sleeves.
- The overfill alarm cannot be heard at the truck fill point.
- Usable fuel is less than the tank's nameplate volume once the pickup height and the low-fuel alarm level are taken out.
- No fuel maintenance plan: stored diesel degrades and grows water and sludge, and NFPA 110 calls for periodic fuel quality testing (NFPA 110-2025 Ch. 8 ⚑).

**Judgment calls**

- When the fire code quantity, NFPA 37 and the insurer differ on how much fuel may be inside the building, the strictest adopted requirement wins; settle it at design review, not at turnover.
- If the contractor says the level switches were tested at the factory, test them again in place; the wiring and the outputs are site work.
- An environmental spill plan is the owner's document, but the commissioning record of containment, level alarms and leak detection is its evidence.

**Ask on site**

- What run time is required, and what is the usable fuel volume?
- What powers the transfer pumps and their controls?
- Where do fuel alarms annunciate, and who responds?
- Is the site over the federal spill-plan threshold, and who holds the plan?

### Lithium-ion protection under FM Global

FM-insured data centers follow FM's property loss prevention data sheets where they go further than the codes. For lithium-ion that means more separation, sprinklers as the base protection, and less credit for gaseous agents. ⚑ Confirm every value below in the current data sheet; revisions have been frequent.

**Which data sheet**

- Lithium-ion energy storage, including lithium-ion used for standby power, is covered by the lithium-ion energy storage data sheet (FM DS 5-33 ⚑).
- The DC battery systems data sheet covers lead-acid and nickel-cadmium, and sends lithium-ion detection, ventilation and fire protection to that lithium-ion data sheet (FM DS 5-28 (Oct 2025) §2.3.2.5, §2.4.1).
- The data center data sheet covers the facility as a whole, including UPS and battery rooms (FM DS 5-32 ⚑).
- A publicly confirmed revision of the lithium-ion data sheet is the April 2020 interim revision; later revisions exist and may change the numbers below (FM DS 5-33 ⚑).

**What FM asks for**

| Item | FM position | Citation |
| --- | --- | --- |
| Preferred location | outdoors in dedicated enclosures, away from important buildings; next a dedicated building; last a cut-off room inside a building | FM DS 5-33 ⚑ |
| Separation of outdoor enclosures from buildings and from each other | about 20 ft where both are noncombustible, more for combustible exposures, less with a rated thermal barrier | FM DS 5-33 ⚑ |
| Indoor room | fire-rated cut-off room, accessible for firefighting | FM DS 5-33 ⚑ |
| Base protection | automatic sprinklers | FM DS 5-33 ⚑ |
| Sprinkler design without product-specific test data | 0.3 gpm/ft² over 2,500 ft² | FM DS 5-33 ⚑ |
| Rack-to-rack and rack-to-combustibles spacing | fixed minimum distances that differ by cell chemistry unless large-scale test data supports less | FM DS 5-33 ⚑ |
| Gaseous and aerosol agents | not accepted as the only protection, because they do not cool cells or stop runaway and reignition | FM DS 5-33 ⚑ |
| Detection | smoke detection, with battery management monitoring and off-gas or thermal runaway detection as early warning | FM DS 5-33 ⚑ |
| Explosion hazard | ventilation or damage-limiting construction where gas can collect | FM DS 5-33 ⚑ |
| Maximum ambient temperature for lithium-ion | not where more than 158°F is expected | FM DS 5-28 (Oct 2025) §2.3.2.1 |
| Training and planning | staff trained on runaway, fire and explosion hazards, and an emergency response plan for fire and runaway incidents | FM DS 5-28 (Oct 2025) §2.6.2 |
| After a fire | extended monitoring for reignition before the area is released | FM DS 5-33 ⚑ |

**Containers versus rooms**

- An outdoor container limits the loss to that container if the separation holds; FM's question is what the container exposes and what exposes it.
- A room inside the data center puts the battery fire next to the equipment it supports, so FM looks for a rated cut-off room, sprinklers, separate HVAC and limits on how much sits in one room. ⚑
- Smoke and corrosive gas damage to IT equipment is a large part of the loss, which is why separate air handling for battery rooms matters to an insurer (FM DS 5-28 (Oct 2025) §2.3.2.1.1).

**Clean agent in lithium-ion UPS rooms**

- The 2026 revision of the data center data sheet reportedly advises against relying on clean agent for larger rack-mounted lithium-ion units and looks to sprinklers (FM DS 5-32 ⚑).
- For non-lithium batteries FM already treats clean agent as supplementary to sprinklers (FM DS 5-28 (Oct 2025) §2.4.2).
- The fire code reaches a similar place by a different route: a gaseous system in place of sprinklers needs large-scale fire test support (IFC-2024 §1207.5.5).

**What goes wrong**

- The design meets the fire code's 3 ft and 10 ft distances, and the insurer's plan review asks for more after the pads are poured. ⚑
- A lithium-ion UPS room is protected by clean agent only, on a project the insurer reviews to FM data sheets. ⚑
- The FM plan review was done on the lead-acid option, and the batteries were later changed to lithium-ion.
- FM recommendations sit in a review letter that never reached the commissioning issues log.

**Judgment calls**

- FM data sheets are not code; they bind through the insurance relationship and the owner's requirements. Where the owner's project requirements name FM, treat the data sheet as the acceptance standard.
- When FM and the AHJ differ, both must be satisfied; the stricter value normally meets both, and the owner decides any exception with the insurer in writing.
- If the contractor says the product is "FM compliant", ask for the FM plan review letter for this project, not a product brochure.

**Ask on site**

- Has the insurer's engineer reviewed the battery layout and protection, and where is the letter?
- Which revision of each FM data sheet is the review based on?
- Are open FM recommendations tracked in the issues log?

See *FM Global: approvals, data sheets, plan review and witness tests* in Cx process and integrated testing for how FM reviews work, and *Gaseous systems under FM Global* in Gaseous, mist and aspirating detection for clean agent under FM.

### To verify: Energy storage and hazards

- [ ] Section numbers for large-scale fire testing, and whether it is required for all installations — NFPA 855-2026 Ch. 4 and Ch. 9 (section not confirmed; 2026 changes known only from secondary articles)
- [ ] Hazard mitigation analysis as the default, and its section — NFPA 855-2026 §4.4 (section number taken from a published engineering article, not from the standard)
- [ ] Whether the maximum-stored-energy table was removed, and current spacing, suppression and explosion control sections — NFPA 855-2026 Ch. 9 (section not confirmed; edition difference from 2023)
- [ ] Whether deflagration venting to NFPA 68 is still accepted as a primary explosion control method — NFPA 855-2026 Ch. 9 (reported change, not confirmed)
- [ ] Emergency response plan, staff training and fire department familiarization requirements — NFPA 855-2026 Ch. 4 (section not confirmed)
- [ ] Commissioning plan, commissioning report, operation and maintenance, and decommissioning chapter numbers and any content beyond the fire code's list — NFPA 855-2026 Ch. 6 to Ch. 8 (section not confirmed)
- [ ] 6th-edition details: testing continues to an installation-level large-scale fire test with pass and fail criteria even when earlier criteria are met, vent gas deliberately ignited, fire and explosion hazards evaluated separately, unit-level test kept mainly for residential, effective date 1 January 2027 — UL 9540A-2026 (taken from the publisher's summary article, not the standard; confirm in the standard's scope, test sequence and performance criteria sections)
- [ ] That a product meeting the 5th-edition unit-level performance criteria could stop without an installation-level test, what those criteria are, and whether 5th-edition unit-level reports are still accepted by most jurisdictions — UL 9540A-2025 unit-level performance criteria (values not confirmed, so none printed); acceptance is the AHJ's to confirm
- [ ] Hydrogen limit wording of 1.0% of room volume and the section number in the older code — IFC-2018 Ch. 12 (section not confirmed)
- [ ] What ventilation levels 1 and 2 are (airflow rates), how they relate to the detector setpoints, and machinery room detector location and alarm setpoint relative to the occupational exposure limit — ASHRAE 15-2024 Ch. 8 (section not confirmed. The mechanical code table that names the levels, with its 300 s and 15 s response times, alarm types and resets, is confirmed; only the ASHRAE 15 content behind it is open)
- [ ] Whether A2L and B2L machinery room provisions appear in the 2021 mechanical code — IMC-2021 Ch. 11 (edition difference not confirmed)
- [ ] Fuel tank sizing against Class, the 133% figure and the low-fuel alarm — NFPA 110-2025 Ch. 5 (section and value not confirmed)
- [ ] Fuel quality testing frequency and method — NFPA 110-2025 Ch. 8 (section not confirmed)
- [ ] The 660 gal limit inside structures and the fire rating of fuel tank rooms above it — NFPA 37-2024 Ch. 6 (section and rating values not confirmed)
- [ ] Current revision date, and every value in the FM table: location preference, 20 ft enclosure separation, 0.3 gpm/ft² over 2,500 ft², rack spacing by chemistry, gaseous agent position, detection, explosion protection, post-fire monitoring — FM DS 5-33 (no section or revision confirmed; only the April 2020 interim revision is publicly confirmed). The same open points sit behind the lines that say FM wants more separation than the fire code, a rated cut-off room with limits on quantity, and no clean-agent-only protection
- [ ] Off-gas detection as early warning that does not replace sprinklers or explosion protection — FM DS 5-33 (section not confirmed)
- [ ] Scope for UPS and battery rooms, and the reported 2026 advice against relying on clean agent for larger rack-mounted lithium-ion units — FM DS 5-32 (2026 revision month and section not confirmed)

## Data-center electrical, mechanical and controls

Electrical, mechanical and controls commissioning proves the IT load stays powered and cooled through every failure the design says it can ride through.

On a data center project the fire and life safety (FLS) commissioning engineer works inside a much larger electrical and mechanical commissioning program: the same halls, the same schedule and the same integrated tests. You will not commission switchgear or chillers, but you must read their scripts, speak their vocabulary (N+1, static bypass, CRAH, point-to-point, IST) and see where their tests touch yours. The interfaces are few, and they matter: fire alarm and EPO actions on power and cooling; UPS, battery and generator rooms; air handling that a fire signal must stop or must leave running; the monitoring systems that display fire alarm signals; and the load-bank and integrated tests that heat, dust and power-cycle halls whose detection and suppression must already work. The code-driven electrical interfaces (emergency and standby power, transfer switches, the utility-failure test, EPO, UPS and battery rooms) are in Emergency power and electrical interfaces; duct detectors and dampers in Smoke control, HVAC and passive protection; containment and raised floors in Pre-action and the data hall; the commissioning levels and integrated testing in Cx process and integrated testing. Most numbers in this area are typical design values, not requirements: the project's BOD and sequences of operation govern.

### Electrical distribution: switchgear, UPS, redundancy and load banks

Data center power design has one aim: no single failure, and no planned maintenance, interrupts the IT load. Know where fire alarm power, EPO and the life safety branches sit in the path (see *Emergency, legally required and optional standby systems* and *EPO and IT equipment power-down*).

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Double conversion (online) UPS | Rectifier and inverter carry the load continuously; on utility failure the battery feeds the DC bus and the output never transfers; class VFI | IEC 62040-3 classes |
| Line-interactive UPS | The utility feeds the load through voltage correction; the inverter takes over on failure; class VI | IEC 62040-3 classes |
| Standby (offline) UPS | The utility feeds the load; switches to the inverter on failure; class VFD; rare for data center load | IEC 62040-3 classes |
| IT power supply tolerance | Rides through a complete loss of voltage lasting up to 20 ms | ITI (CBEMA) curve, written for 120 V, 60 Hz |
| STS transfer time | Usually under 4 ms | Typical; the maker's data governs |
| ATS mechanism transfer time | Roughly 50 to 200 ms once the other source is available | Typical; the maker's data governs |
| Battery autonomy | A design choice, commonly 5 to 15 min at full load | Typical, not a code requirement |
| Flywheel ride-through | Commonly about 15 s at full load: enough for a generator start, no margin for a failed one | Typical; designs vary |
| Concurrently maintainable | Any component or path can be removed for planned work without shutting down the IT load | Uptime Institute Tier III |
| Fault tolerant | An unplanned failure of any one component or path does not affect the IT load; systems physically separated; continuous cooling | Uptime Institute Tier IV |

**The power path, utility to rack**

1. The utility feeds a substation that steps down to medium voltage (MV); MV switchgear distributes to the buildings or blocks.
2. MV/LV transformers feed low-voltage switchgear (commonly 480 V in North America), often main-tie-main so either source can feed both buses.
3. Generators connect through paralleling switchgear (sets synchronized onto one bus) or one set per block through a breaker or transfer switch (see *Transfer switches, transfer times and load shed*).
4. The UPS feeds a UPS output switchboard, the critical bus.
5. PDUs carry it into the hall; a transformer-type PDU steps 480 V down to 208Y/120 V, while 415Y/240 V designs skip that step.
6. Remote power panels (RPPs), or overhead busway with plug-in tap-off units, feed rack power strips, and dual-corded IT equipment takes an A and a B source.

**UPS paths and stored energy**

- **Static bypass** is the UPS's internal, automatic solid-state switch: on an inverter fault or overload it moves the load to the bypass source without a break (when in sync), leaving it on raw, unprotected power.
- **Maintenance bypass** is an external, manual breaker path around the whole UPS so it can be isolated for work; key interlocks normally let it close only with the UPS already on static bypass.
- Many double conversion UPSs offer a high-efficiency mode that runs the load on bypass and transfers on a disturbance; the design says whether it may be used.
- Batteries are valve-regulated lead-acid or lithium-ion (which brings the rules in *BESS fire, explosion and deflagration protection*); flywheels store energy in a spinning rotor.

**Redundancy, worked for a 1,000 kW IT load on 500 kW UPS modules**

| Scheme | Modules | Installed | Normal load per module | Survives |
| --- | --- | --- | --- | --- |
| N | 2 | 1,000 kW | 500 kW (100%) | Nothing |
| N+1 | 3 in one parallel system | 1,500 kW | 333 kW (67%) | One module failed or out for maintenance |
| 2N | 4: systems A and B of 2 each | 2,000 kW | 250 kW (50%), load shared by dual cords | A whole system or path |
| 2(N+1) | 6: systems A and B of 3 each | 3,000 kW | 167 kW (33%) | A whole system plus a module |
| Distributed redundant, three to make two | 3 systems of one module each | 1,500 kW | 333 kW (67%) | Any one system; the other two then run at 100% |

- 2N+1 means 2N plus one spare module (5 here) to some and 2(N+1) to others; block redundant means distributed redundant to some and an unloaded reserve system that catches a failed block to others. Ask which the BOD means.
- Concurrently maintainable is not fault tolerant: a failure during planned maintenance can still drop load.

**ATS versus STS**

| | ATS | STS |
| --- | --- | --- |
| What switches | Contacts moved by a motor or solenoid | Thyristors, no moving contacts |
| Between | Utility and generator, upstream of the UPS | Two live sources, usually two UPS outputs, downstream of the UPS, for single-corded loads |
| Speed | 50 to 200 ms once the alternate is ready; on a utility failure the load first waits for the generator | Under 4 ms, inside IT ride-through |

Open, closed and delayed transition are explained in *Transfer switches, transfer times and load shed*. The UPS hides open-transition bumps from the IT load; mechanical loads and FLS panels see every one.

**Load banks**

- A resistive load bank draws only real power (unity power factor). It fully loads a generator's engine but not its alternator: a set rated at 0.8 power factor reaches its kW rating at about 80% of rated current.
- A resistive-reactive load bank adds inductive load, typically to 0.8 lagging (0.75 kvar per kW), so the alternator and breakers see full rated kVA (for what NFPA 110 accepts on site, see *Generator acceptance and periodic testing*).
- In halls, rack-mounted load banks (shaped like servers, blowing front to back) or floor-standing heat-load units load the power path and heat the room for the cooling tests.

**What goes wrong**

- Maintenance bypass operated out of sequence drops the load; every bypass operation runs from a step-by-step MOP.
- An N+1 system loaded beyond N modules has no redundancy left; check load against the redundant rating, not the installed one.
- Fire alarm power, EPO control power or a pre-action compressor sits on a board that a maintenance scenario opens (see *The utility-failure integrated test*).

### Cooling: CRAH, CRAC, chillers, economizers and liquid cooling

A hall at full load heats up quickly once its cooling stops, so the matrix must say exactly which units stop on which signal and which keep running.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| Recommended IT inlet air, classes A1 to A4 | 18 to 27°C (64.4 to 80.6°F) dry bulb | ASHRAE TC 9.9 thermal guidelines, 5th edition (2021), Table 2.1 |
| Recommended humidity | Dew point −9 to 15°C (15.8 to 59°F) and not over 70% RH, or 50% RH unless silver and copper corrosion coupons stay under set limits | Thermal guidelines, Table 2.1 |
| Allowable dry bulb | A1 15 to 32°C (59 to 89.6°F); A2 10 to 35°C (50 to 95°F); A3 5 to 40°C (41 to 104°F); A4 5 to 45°C (41 to 113°F) | Thermal guidelines, Table 2.1 |
| What allowable means | IT makers test that equipment works there: function, not reliability; facilities are designed and run for the recommended range | Thermal guidelines reference card |
| High-density class H1 | Recommended 18 to 22°C (64.4 to 71.6°F); allowable 15 to 25°C (59 to 77°F) | Thermal guidelines, Table 2.2 |
| Temperature change limit, IT other than tape | Not over 20°C (36°F) in an hour, nor 5°C (9°F) in any 15 min | Thermal guidelines, notes to Table 2.1 |
| Liquid-cooling classes | W17, W27, W32, W40 and W45, named for the maximum facility supply water temperature in °C; W+ above 45°C (113°F); 2°C (35.6°F) minimum for all | Thermal guidelines, Table 3.1 |
| Temperature rise across a server | About 10°F to more than 40°F, by type and loading | Typical |
| Contained hot-aisle return air | Often 85°F or higher; can exceed 100°F | Typical |
| Chiller restart after power returns | A conventional restart can take 10 min or more to reach setpoint; rapid-restart features cut it to under about 3 min | Typical |

These values are from the 5th edition ⚑; the 4th (2015) capped recommended humidity at 60% RH and had no class H1.

**Units and plant**

- A CRAH (computer room air handler) is a chilled-water coil with fans, no compressor. A CRAC (computer room air conditioner) has its own compressor and refrigerant circuit (direct expansion, DX) and an air-, water- or glycol-cooled condenser; its refrigerant brings the rules in *Refrigerant detection and machinery rooms*.
- Fan walls are fan and coil arrays in a gallery beside the hall; in-row units sit between racks.
- Air-cooled chillers reject heat through their own coils and fans; water-cooled chillers through condenser water and cooling towers. Chillers, pumps and towers are typically N+1.
- Chillers stop on a power interruption. Pumps and CRAH fans on UPS, often with a chilled water storage tank, bridge the restart; the utility-failure test proves the hall holds temperature.

**Economizers**

- Airside: outdoor air enters the hall when cool and dry enough, with filtration and a dew point lockout; indirect units exchange heat with outdoor air without letting it in.
- Waterside: a heat exchanger lets cooling tower water cool the chilled water ahead of the chillers, which can be bypassed in cool weather.
- Airside economizers can draw wildfire smoke or generator exhaust into the hall, where aspirating detection sees it; ask what closes the outdoor air dampers, and whether they bound a clean agent enclosure (see *Enclosure integrity (door fan) testing*).

**Containment and delta-T**

- Hot aisle containment encloses the rack exhaust, cold aisle containment the supply; both stop mixing and raise return temperature and delta-T. A low delta-T usually means bypass air through gaps and missing blanking panels.
- Containment is a sprinkler obstruction and moves smoke to the return path (see *Hot and cold aisle containment, obstructions and cable trays*).

**Liquid cooling**

- A coolant distribution unit (CDU), a pump and heat-exchanger set, separates the facility water system (FWS) from the technology cooling system (TCS): the closed loop from the CDU to the IT equipment.
- Direct-to-chip cold plates replace processor heat sinks; most installations are hybrid, the rest of the heat going to air. Rear-door heat exchangers are passive (server fans move the air) or active.
- Immersion puts electronics in a dielectric fluid, single-phase (pumped) or two-phase (boiling and condensing). Ask whether the fire protection design accounted for the fluid.
- Leak detection (sensing cable or spot sensors under CDUs, manifolds and joints; drip pans with sensors and piped drains where piping crosses equipment) alarms to the BMS. It is not fire protection and must not be wired into a pre-action release (see *Preventing false trips and accidental water delivery*).

**What fire and life safety shuts down or keeps running, and why**

| Input | Cooling response (typical; the approved matrix governs) | Where the rule is |
| --- | --- | --- |
| Duct smoke detector on a unit serving more than its own room | That unit stops or goes to smoke control mode; its smoke dampers close | *Duct smoke detectors and HVAC shutdown* |
| Area detection in a hall whose units recirculate only within it | Often designed to keep running, or to stop by zone on a confirmed alarm | The exceptions in *Duct smoke detectors and HVAC shutdown*; the BOD |
| Clean agent pre-discharge | Units serving the room stop and dampers close to hold concentration, unless the design counted them running | *Clean agent acceptance testing* |
| EPO operated | Dedicated HVAC stops; dampers close | *EPO and IT equipment power-down* |
| Alarm in a UPS or battery room | As designed; stopping cooling can overheat the UPS | *UPS and battery interfaces with fire protection* |

- Units recirculating only within the hall do not carry smoke elsewhere, and stopping them turns a small fire into a thermal shutdown of the IT load; the price is smoke mixed through the IT equipment, which the insurer may not accept. The designer, owner, insurer and AHJ decide; the BOD and matrix record it.
- Test both halves: units that must stop do so at the final device; units that must keep running are not stopped by a general alarm or shared relay.

**What goes wrong**

- The matrix says "HVAC shutdown" without naming units, and one detector stops every CRAH in the hall.

### Controls and monitoring: BMS, EPMS, point-to-point checks and trends

Two monitoring systems watch a data center: the building management system (BMS) for mechanical plant and the room environment, and the electrical power monitoring system (EPMS) for the power path. They are how operators see the building, how commissioning records test data, and often where people first see a fire alarm signal. Neither is a life safety system.

**Key facts**

| Fact | Value | Citation |
| --- | --- | --- |
| BMS (also building automation system) | Monitors and controls CRAHs, chillers, pumps, valves, air handlers, temperature, humidity and leak detection; sequences run in controllers at the equipment | General industry usage |
| EPMS | Monitors switchgear, breakers, meters, UPS, generators, transfer switches, PDUs and batteries; power quality, waveform capture and sequence-of-events records; little or no control | General industry usage |
| BACnet | Open building automation protocol, published as ASHRAE Standard 135; runs over IP or serial links | ASHRAE 135 |
| Modbus | Simple register-based protocol, serial or TCP; common on meters, UPS, generators and gateways | General industry usage |
| SNMP | Network management protocol; common on UPS network cards, rack power strips and CDUs | General industry usage |
| BACnet command priority | 16 levels: 1 manual life safety, 2 automatic life safety, 16 lowest; with every level empty, the point takes its relinquish default | ASHRAE 135, command prioritization |
| Analog scaling | A 4 to 20 mA transmitter ranged 0 to 100 psi reads 50 psi at 12 mA | Arithmetic |
| Sequence-of-events time stamps | Millisecond resolution from a GPS-referenced clock | Typical for an EPMS |

**Point-to-point checkout**

1. Start from the approved point list: tag, description, type, range, units, alarm limits, priority and trend.
2. At the field device, confirm the right device is in the right place, labelled to match the drawings.
3. Create the condition at the device, not at the controller: warm or cool a sensor, open a contact, inject a calibrated signal.
4. At the controller, check the value, the engineering units and the scaling against a calibrated reference, and the sense of each binary point (what open and closed mean).
5. For outputs, command from the graphic and watch the device move: the valve strokes, the damper drives, the fan starts and its status returns.
6. At the graphic, check the equipment, label and units, and that the value updates.
7. Trip each alarm limit: the alarm arrives with the right text, priority, delay and routing, and clears.
8. Confirm the trend is set up and the time stamp is right.
9. For the EPMS, add breaker open, closed and tripped status, current and voltage transformer ratios, and meter readings against a handheld meter.
10. Record each point as passed, failed or deferred.

**Trends and alarms**

- Set trends before each functional test at intervals that catch the event, seconds rather than the 15-minute logging typical in operation, and confirm there is storage for the whole test.
- Synchronize the clocks of the BMS, EPMS, fire alarm and generator controls to one source before an IST; reconciling event logs (see *The utility-failure integrated test*) fails when clocks differ by minutes.
- Alarm management: priorities that mean something, routing to whoever must act, delays that suppress nuisance alarms, and a plan for the alarm flood an IST produces.

**How the BMS and EPMS see the fire alarm system**

- Monitor points: fire alarm relay contacts (common alarm, supervisory, trouble) wired to BMS inputs. Simple and robust, but coarse.
- Gateways: an interface at the fire alarm control unit publishes point status to the BMS over BACnet or Modbus. Set it up read-only, so nothing in the BMS can acknowledge, silence, reset or disable fire alarm points.
- Either way, the fire alarm control unit, its annunciators and the supervising station path remain the required displays and signal paths (see *Signals, supervising stations and transmission*); the BMS screen is a convenience.

**Life safety must not depend on the BMS**

- Required fire safety functions should run from the fire alarm system's own interface relays to the final device (see *Fire safety functions: elevator recall, shunt trip, door release*).
- Smoke control run through a building automation platform needs equipment listed for smoke control (see *Smoke control systems and acceptance testing*).
- The fire alarm code lets a fire alarm system share equipment with non-fire systems only where they cannot interfere with its operation; confirm the rule and its section in the adopted NFPA 72. ⚑
- A BMS writing at BACnet's life safety priorities is still not a listed fire alarm or smoke control system.
- Where a design routes a required output through the BMS, ask the engineer of record for the basis, and test it with the BMS in its worst state.

**What the FLS engineer checks at the interfaces**

- Every fire alarm point shown on the BMS or EPMS: right label, right state, read-only.
- Every fire alarm output to mechanical or electrical equipment works with the BMS server off, a controller offline and the unit in hand.
- After reset, the BMS does not restart a unit the fire alarm is holding off, and what restarts automatically matches the sequence.
- Fire pump, generator and pre-action compressor signals that must reach the fire alarm panel do, not only the BMS (see *Electric and diesel controllers and their signals*).
- Leak, temperature and power alarms are not routed to the fire alarm as fire signals.

**What goes wrong**

- A gateway mapped from an old program: BMS labels name rooms that were renumbered.
- Points checked only at the graphic, so a transmitter scaled 0 to 50 psi on a 0 to 100 psi loop reads half the true value.
- Trends at 15-minute intervals during an IST: the event is invisible.

### Electrical and mechanical Cx levels, load-bank and integrated test scripts

Electrical and mechanical teams use the same five levels as FLS (see *Commissioning levels L1–L5 and who does what*), with more equipment, more load and more risk at each step. The FLS engineer's job at these levels is to know what is coming into the halls, have fire protection ready for it, and witness the interfaces.

**What each level means for electrical and mechanical**

| Level | Electrical | Mechanical and controls | FLS engineer's interest |
| --- | --- | --- | --- |
| L1 | Factory witness tests: switchgear, UPS on load bank, generators, transformers | Chiller performance runs in a test cell; CRAH, CDU and fan wall run tests; control panels | Releasing panel and aspirating detector factory tests run in parallel |
| L2 | Delivery inspection, storage (batteries kept charged), installation against submittals | Equipment set and piped, sensors where drawn, maintenance clearances | Clearances to sprinklers and detectors; cable tray and busway as obstructions |
| L3 | Manufacturer start-up; acceptance testing to ANSI/NETA ATS; energization | Flushing, pressure testing, water treatment, start-up, test and balance, point-to-point | Protection in service in energized rooms; fire alarm points mapped to the BMS |
| L4 | UPS on load bank, battery discharge, bypass transfers; generator block load; switchgear transfer schemes | Staging, failover and restart sequences; CRAH and CDU failures; alarms and trends | EPO, fan shutdowns, dampers, power to FLS equipment |
| L5 | Integrated systems test (IST) | Integrated systems test (IST) | FLS fully in service; fire scenarios run under real heat load |

- ANSI/NETA ATS (current edition 2025) lists the field tests and inspections that show electrical equipment is ready for first energization. Typical tests are insulation resistance, contact resistance, primary injection of breaker trip units, protective relay tests, transformer turns ratio, cable tests and infrared scans under load. An independent testing firm performs them; energization then changes who may enter the room.

**Heat-load test sequence**

1. Prerequisites: L3 and L4 signed for the power path and cooling; the FLS entry criteria below met; the hall cleaned; load banks inspected and run outside the hall first.
2. Place load banks to the design layout: kW per rack, airflow front to back, containment closed, blanking panels in.
3. Route temporary cables clear of exits, egress paths and fire doors.
4. Notify operations, the fire alarm contractor, and the supervising station where detection is affected.
5. Step the load (for example 25, 50, 75 and 100% of design), holding each step until temperatures settle.
6. Record UPS and PDU loading, infrared scans, cooling unit outputs and rack inlet temperatures against the project criterion.
7. Run the failure and maintenance scenarios at load; then ramp down, restore every impairment and remove the load banks.

New load-bank elements give off smoke and odour when first heated, and their fans lift construction dust; aspirating and spot detectors will see both. Plan this with the fire alarm contractor under the impairment procedure, never by quietly disabling detection: pre-run the banks outside, clean the hall, decide zone by zone whether detection stays live (with operators ready to investigate) or is impaired with a fire watch, and decide explicitly what happens to releasing circuits, because a detector that counts toward a clean agent or pre-action release can discharge agent. Keep load-bank exhaust away from sprinklers and heat detectors.

**Failure-mode and maintenance-mode tests**

| Test | How | Passes when |
| --- | --- | --- |
| Pull a UPS module | Switch it off at load | N+1: the rest carry the load without going to bypass |
| Open a breaker | Open the A-side breaker under a MOP | B side carries dual-corded load; STS transfers single-corded load |
| Fail a CRAH | Open its disconnect | Others ramp up; inlet temperatures stay in range and within the change limit |
| Fail a chiller or pump | Trip it | The standby starts; supply temperature recovers |
| Utility failure | Open the utility breakers at design load | UPS carries, generators transfer, cooling restarts, temperatures hold |
| Lose a controller or the BMS server | Disconnect it | Equipment keeps running or goes to its fail-safe position |

During each, the FLS observer confirms no false alarm or release, no loss of FLS power, and no damper or door changing state unexpectedly.

**MOPs, SOPs and EOPs**

| Document | What it is | Example |
| --- | --- | --- |
| MOP (method of procedure) | Step-by-step script for one planned change to live equipment, with prerequisites, hold points, checks and back-out steps, approved before work | Placing a UPS in maintenance bypass |
| SOP (standard operating procedure) | A routine operation done the same way every time | Monthly generator run |
| EOP (emergency operating procedure) | The response to a failure or alarm | Utility failure with one generator failing to start |

On a live site every test step that touches operating equipment runs under an approved MOP, including FLS tests that stop fans or remove power.

**FLS before heat load and IST**

- Fire alarm accepted and monitored; hall detection commissioned, with aspirating transport times proven; sprinklers or pre-action in service and supervised; clean agent armed; exits, exit signs and emergency lighting complete.
- Anything not complete is covered by an impairment the coordinator has approved, with compensating measures, before the test starts (see *Impairments, fire watch and system shutdowns*). Make this an entry criterion in the Cx plan.

**What goes wrong**

- Burn-off smoke on the first heat-load morning puts a hall into alarm; nobody had told the supervising station.
- Detection is left disabled for a week of heat-load tests with no impairment record.
- A CRAH failure test pushes hot-aisle temperatures toward heat detector and sprinkler ratings (see *Hot and cold aisle containment, obstructions and cable trays*).

### To verify: Data-center electrical, mechanical and controls

- [ ] That the 5th edition (2021) is still the current edition of the ASHRAE thermal guidelines and that its recommended and allowable ranges, class H1 and the liquid-cooling W classes are unchanged — ASHRAE TC 9.9, Thermal Guidelines for Data Processing Environments, Tables 2.1, 2.2 and 3.1 (checked against ASHRAE's 2021 reference card; a later edition not checked)
- [ ] The fire alarm code's rule on sharing equipment with non-fire systems (combination systems and ancillary functions) and its section number — NFPA 72, 2025, Ch. 23 (section not confirmed)
