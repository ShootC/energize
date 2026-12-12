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

A matrix reads across: one input per row, and every output it must (and must not) cause. This is a typical data hall pattern for a card writer to learn the shape; the project's approved matrix always governs.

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
