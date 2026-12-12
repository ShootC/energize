## Domain 6 — Conducting Existing Building Commissioning

**Weight:** 23% of the exam, 28 questions.

Tasks (questions): A. Analyze facility documents, e.g. utility bills, current facility requirements (2) · B. Establish the scope of project (3) · C. Facilitate current facility requirements (2) · D. Prepare EBCx plan (2) · E. Conduct site investigation activities (3) · F. Conduct system testing (4) · G. Recommend corrective measures and improvements (3) · H. Oversee implementation of corrective measures and improvements (2) · I. Conduct performance verification (3) · J. Prepare EBCx reports (2) · K. Conduct training (2).

Existing building commissioning (EBCx) is a systematic process for investigating, analyzing and optimizing how an existing building's systems perform, mainly by finding and fixing operational problems. It is measured against the *current facility requirements* (CFR), not against the original design. The tasks in this domain follow one project from start to finish. Public guides describe the same work as four steps: **planning** (tasks A to D), **investigation** (E, F, G), **implementation** (H, I) and **hand-off** (J, K). ASHRAE's existing-building documents are Guideline 0.2-2015 (the process), Guideline 1.2-2019 (HVAC&R technical requirements) and Standard 230-2022 (minimum requirements); their own phase names are flagged below ⚑.

Three kinds of EBCx are worth keeping apart:

| Kind | Building | Typical use |
| --- | --- | --- |
| Retro-commissioning | Never commissioned | Older building, costly to run, many problems |
| Re-commissioning | Commissioned before | Restore or retune after drift or a change of use |
| Ongoing commissioning | Either | Continuous; keeps the gains (Domain 7) |

### 6A. Analyze facility documents

**What it is**

The first look at the building on paper: collecting what records exist, reading them, and using energy data to judge how the building is doing before anyone opens a panel.

**Who and when**

Planning step, before or at the start of the contract. The owner and facility staff supply the documents. The commissioning provider (CxP) requests, reviews and analyzes them.

**Inputs and outputs**

- Inputs: utility bills, interval meter data if any, record (as-built) drawings, control drawings and sequences of operation, test and balance reports, O&M manuals, equipment lists, maintenance logs and work orders, comfort complaint logs, service contracts, earlier commissioning reports and energy audits, and the CFR or original owner's project requirements (OPR) if one exists.
- Outputs: a benchmark of energy use, a first list of likely problems and questions, and a list of missing or out-of-date documents.

**How it's done**

1. Send a document request list early; record what is missing.
2. Gather at least 12 consecutive months of bills for every fuel; 24 to 36 months is better because it shows trends and odd years.
3. Convert every fuel to one unit and total it. 1 kWh = 3.412 kBtu; 1 therm = 100 kBtu.
4. Calculate the *energy use intensity* (EUI): annual energy divided by gross floor area, usually in kBtu per square foot per year.
5. Benchmark the EUI against the building's own past years, against similar buildings in the owner's portfolio, and against national peers.
6. Plot monthly use against weather and look at the shape: summer and winter peaks, a high year-round base, or use that does not follow weather at all.
7. If interval data exists, look at daily load profiles. High use at night or on weekends suggests equipment running when the building is empty.

**Key facts**

| Fact | Value |
| --- | --- |
| EUI | Annual energy ÷ gross floor area (kBtu/ft²·yr) |
| Minimum billing history | 12 consecutive months |
| ENERGY STAR score | 1 to 100; 50 is median performance |
| Score that may qualify for certification | 75 or higher |
| Energy basis of the score | Source energy, adjusted for weather and use |

**Watch for**

- Benchmarking tells you *whether* a building probably has opportunity. It does not tell you *where*; that takes the investigation.
- Site energy is what the meters at the building show. Source energy adds the losses in generating and delivering it. Compare like with like.
- A wrong floor area gives a wrong EUI. Confirm the area before trusting the number.
- Estimated meter readings and billing periods of different lengths distort monthly comparisons.
- Missing or outdated documents are a finding in themselves, and re-creating them (for example the sequences of operation) may need to be added to the scope.
- An energy audit and EBCx are different. An audit mainly identifies and prices retrofit projects; EBCx finds and fixes how existing systems operate.

**Example**

A 100,000 ft² office used 1,500,000 kWh and 20,000 therms last year. Electricity is 1,500,000 × 3.412 = 5,118,000 kBtu; gas is 20,000 × 100 = 2,000,000 kBtu; the total is 7,118,000 kBtu, so the site EUI is about 71 kBtu/ft²·yr. The gas use is nearly flat all year, which points to reheat or simultaneous heating and cooling: a question to carry into the investigation.

### 6B. Establish the scope of project

**What it is**

Agreeing with the owner what the EBCx project is for, which buildings and systems it covers, how deep it goes, and who does what.

**Who and when**

Planning step. The owner sets the objectives and the budget and decides the scope. The CxP advises, screens the building and writes the scope down. Facility staff say what is realistic.

**Inputs and outputs**

- Inputs: the document review and benchmark from 6A, the owner's goals, known complaints and problems, planned capital work, staff capability, budget.
- Outputs: a written scope: objectives, systems included and excluded, the depth of investigation, deliverables, the CxP's role in each step, who implements the measures, how savings will be verified, and the project team.

**How it's done**

1. Ask why the owner wants the project: lower energy cost, fewer comfort complaints, indoor air quality, reliability, a rating or a regulation.
2. Screen the building. Good candidates have a working building automation system (BAS), equipment with useful life left, high energy use or many complaints, and operators and managers who support the work.
3. Check for planned changes. A building about to get a major renovation or new central plant is a poor candidate now; commission the new work instead.
4. Choose the kind of project: retro-commissioning for a building never commissioned, re-commissioning for one that was.
5. Pick the systems, usually the ones that use the most energy or cause the most complaints, and say how many of the repeated units (such as terminal units) will be sampled.
6. Define the CxP's role after the investigation: only recommending, or also overseeing implementation, verifying results and training.
7. Name the team: owner's representative, facility manager, building operators, CxP, and the controls and service contractors.

**Watch for**

- The owner defines the scope and budget; the CxP recommends. Standard 230-2022 is described by ASHRAE as setting minimum requirements while letting the owner define the scope of work and budget.
- EBCx is not a substitute for major repair or replacement. Worn-out equipment belongs in the capital plan.
- A scope that ends at the investigation report often produces a list that nobody implements. Agree at the start how measures will be funded and who will carry them out.
- The building operators must be on the team from the first day. They hold the history, and they keep or lose the savings afterwards.
- Do not confuse the scope (what and how much) with the CFR (what the building must do) or the EBCx plan (how the process will run).

**Example**

A hospital owner asks for retro-commissioning of the whole campus on a small budget. The CxP recommends starting with the two buildings that have the highest EUI and the most complaints, limiting the scope to air handlers, the chilled-water plant and the BAS, sampling terminal units, and including implementation oversight and verification so the findings are acted on. The owner decides.

### 6C. Facilitate current facility requirements

**What it is**

The CFR is the existing-building counterpart of the OPR: a written statement of what the owner and occupants need from the building *now* and how it is expected to be used and operated, with measurable criteria. Some public guides call it the owner's operating requirements.

**Who and when**

Planning step, before the investigation. The CxP facilitates and drafts; the owner provides the content, settles conflicts and approves it. Facility staff, occupants' representatives and the energy manager take part.

**Inputs and outputs**

- Inputs: the original OPR and basis of design if they exist, lease requirements, interviews and workshops with the owner, operators and occupants, the scope.
- Output: the CFR. Typical contents: operating hours and occupancy by area; temperature and humidity requirements in occupied and unoccupied modes; ventilation, pressurization and filtration needs; lighting needs; requirements for special-use areas such as labs, operating rooms and data rooms; energy and cost goals and benchmarks; O&M and training expectations; and measurable success criteria.

**How it's done**

1. Start from the old OPR if there is one; if not, build the CFR from interviews.
2. Ask how each area is used today, not how it was designed to be used.
3. Turn general wishes into measurable criteria, for example a temperature range and schedule instead of "comfortable".
4. Put conflicting requests in front of the owner to decide.
5. Get the owner's approval, then keep the CFR current when needs change.

**Watch for**

- EBCx findings are judged against the CFR. A system that matches the original design can still fail the CFR if the use of the space has changed.
- The owner owns and approves the CFR. The CxP facilitates; it does not decide what the owner needs.
- The CFR is not the basis of design (the designers' record of how they met the requirements), not the sequences of operation (how the controls achieve them) and not the EBCx plan.
- A change to the CFR during the project is the owner's decision and is written into the document, not just agreed in a meeting.
- If no CFR exists, writing one comes before the investigation, because without it there is no yardstick for judging whether a condition is a problem.

**Example**

In a school, an air handler runs from 5 a.m. to 10 p.m. to match the original design schedule. Interviews show the wing is now used only from 7 a.m. to 4 p.m. The CxP records the current hours in the CFR, the owner approves them, and the long schedule becomes a finding with a low-cost fix.

### 6D. Prepare EBCx plan

**What it is**

The document that says how this EBCx project will be run: the process, the people, the schedule and the deliverables. It is the existing-building version of the commissioning plan.

**Who and when**

The CxP writes it in the planning step, after the scope and CFR are set, and the owner accepts it. It is presented at the kick-off meeting and updated as the project moves through its steps.

**Inputs and outputs**

- Inputs: scope, CFR, document review, team list.
- Output: the EBCx plan. Typical contents: objectives and scope; a reference to the CFR; systems included; team members, roles and responsibilities; communication and reporting lines; the activities of each step; the investigation methods (documents, interviews, trending, data loggers, functional tests); how findings are logged, presented and approved; the schedule and milestones; deliverables; and rules for access, safety and working in an occupied building.

**How it's done**

1. Draft the plan from the scope.
2. Review it with the owner and facility staff; agree who may operate equipment and when tests can run.
3. Hold a kick-off meeting to walk the team through roles and schedule.
4. Update the plan at the end of each step: after the investigation, add the implementation and verification approach for the selected measures.

**Watch for**

- The plan describes the *process*. What the building must achieve is in the CFR; what was found is in the findings log; results are in the report.
- It is a living document. A plan written once and never updated is a common wrong answer.
- In new construction, contractors are bound to commissioning duties by the commissioning specifications. In an existing building there is often no such contract language, so the plan and the owner's agreements with service contractors have to make responsibilities clear.
- The plan should say how changes are approved. Operators and the CxP should not make changes to a live building without the agreed approval.
- Diagnostic monitoring and test plans are detailed during the investigation; the EBCx plan sets out the approach.

**Example**

A lab owner wants testing to start next week. The CxP first issues the EBCx plan and holds the kick-off meeting, because the plan sets who approves tests in occupied lab space, who operates the equipment, and how findings will be reported. Testing without it risks an unplanned disturbance to research.

### 6E. Conduct site investigation activities

**What it is**

Finding out how the building actually operates today, and why, by looking, asking and measuring. It is the start of the investigation step.

**Who and when**

The CxP leads. Building operators walk the building with the CxP, answer questions and set up trends. The controls contractor may help with the BAS.

**Inputs and outputs**

- Inputs: CFR, EBCx plan, documents and benchmark from 6A.
- Outputs: site assessment notes, a diagnostic monitoring plan, trend and logger data, and the first entries in the findings log (also called the master list of findings).

**How it's done**

1. Interview the operators and the facility manager: how they run the plant, known problems, complaints, workarounds, and what has been overridden and why.
2. Walk through the building and the mechanical rooms. Compare what is installed with the drawings; note equipment condition, disabled or bypassed devices, dampers and valves stuck or in hand, and control panels in manual.
3. Review the BAS: schedules, setpoints, overrides, alarms, and whether sensors read sensibly.
4. Check the calibration of the sensors that the conclusions will depend on, such as outdoor, mixed, supply and return air temperatures. Mixed air is a blend of outdoor and return air, so its temperature should fall between the two; a reading outside that range points first to a faulty sensor.
5. Write a diagnostic monitoring plan: the points, the sampling interval, and a duration long enough to show occupied and unoccupied hours, weekdays and a weekend.
6. Collect data. Use BAS trends where the points exist and can be trusted; use portable data loggers where there is no BAS point, or to check the BAS.
7. Analyze the data against the CFR and the sequences, and log each finding.

**Watch for**

- Observe and record the *as-found* condition before changing anything. If savings will be verified later, the baseline data has to be collected before the fix.
- Operators are the best source of information. Ask what they have overridden and why; an override is usually a symptom of a problem that was never solved.
- Trending and loggers are *passive*: they watch normal operation. Functional testing (6F) is *active*: it makes the system respond. Monitoring usually comes first and tells you what to test.
- A short spot measurement shows one moment; a trend shows behavior over time and catches problems at night and on weekends.
- A BAS value is only as good as its sensor. Calibrate or check before drawing conclusions.
- Obvious simple repairs found on the walk-through may be made right away if the owner has agreed, but they are still logged as findings.

**Example**

Trends in an office building show the supply fan of one air handler at full speed at 2 a.m. The operator explains that the unit was put in hand two winters ago after a freeze alarm. The CxP logs the override as a finding and the freeze-protection problem as its likely root cause, and adds a test of that sequence to the test plan.

### 6F. Conduct system testing

**What it is**

Functional testing of existing systems: deliberately putting equipment and controls through their modes to see whether they respond as the sequences and the CFR require, and to confirm or explain what the monitoring showed.

**Who and when**

Investigation step, after the site assessment and first monitoring. The CxP writes the test procedures and directs and documents the tests. Facility operators or the controls contractor operate the equipment and the BAS. The owner approves the timing. Tests are repeated after implementation (6I).

**Inputs and outputs**

- Inputs: sequences of operation (or the intended operation recorded in the CFR), monitoring results, findings so far, the EBCx plan's rules for testing.
- Outputs: a test plan, written test procedures with the as-found results recorded, and new or confirmed entries in the findings log.

**How it's done**

1. Choose what to test from the monitoring results and the systems in scope; test a sample of repeated units and widen it if the sample shows problems.
2. Write a procedure for each test: purpose, prerequisites, the steps, the expected response, acceptance criteria, and how to return the system to normal.
3. Check the sensors and actuators the test relies on before the test.
4. Agree the time with the owner and operators and tell the affected occupants.
5. Run the test. Change a setpoint, schedule or input, or simulate a condition, and watch the response at the BAS and at the equipment.
6. Record what happened, including failures, exactly as found.
7. Return everything to normal: release every override, restore setpoints and schedules, and confirm with the operator.
8. Log each failure as a finding with its likely cause.

**Key facts**

| Method | What it is | Best for |
| --- | --- | --- |
| Passive testing (monitoring) | Watching normal operation through trends and loggers | Schedules, resets, behavior over days |
| Active testing | Manipulating the system and observing the response | Modes that seldom occur: safeties, staging, economizer changeover, power failure |
| Sampling | Testing a share of identical units | Terminal units and other repeated equipment |

**Watch for**

- In new construction a failed test goes back to the contractor to correct under the contract. In an existing building a failed test is a *finding*: it goes on the findings log with a recommended measure, and the owner decides whether to fund the fix.
- The CxP directs and witnesses; those who normally operate the equipment operate it. This keeps responsibility for the plant where it belongs.
- Simulating a condition (for example overriding a sensor value to imitate a hot day) lets a seasonal mode be tested out of season, but every simulated value must be released afterwards. A forgotten override is a new problem created by the CxP.
- Testing is done in an occupied, working building. In a hospital, lab or data center, tests that could interrupt service need the owner's written approval, a step-by-step procedure, a way to back out, and often an off-hours window.
- Test the sensor before trusting the test. A sequence that "fails" because of a miscalibrated sensor has a different fix from one that is programmed wrong.
- Record the as-found result before any adjustment, even when the fix is easy, so there is a baseline and a record.
- A test confirms that a function works at one time. Trends after the test confirm it keeps working.

**Example**

Monitoring at a data center office wing suggests the air-side economizer never opens. The CxP writes a procedure, gets the owner's approval for a morning window, and has the operator override the outdoor air temperature input to a mild value. The dampers stay at minimum. The as-found result is recorded, the override is released, and the finding is logged; a later look shows a failed damper actuator.

### 6G. Recommend corrective measures and improvements

**What it is**

Turning findings into recommendations the owner can decide on: what is wrong, what to do about it, what it costs, what it saves, and in what order.

**Who and when**

End of the investigation step. The CxP diagnoses, estimates and recommends. The owner selects the measures to implement. Facility staff and contractors help with costs and practicality.

**Inputs and outputs**

- Inputs: findings from the document review, site assessment, monitoring and testing; the CFR; utility rates.
- Outputs: the findings log (master list of findings) and an investigation report or summary, presented at a findings meeting. For each finding: the system, a description of the problem and its root cause, the recommended measure, estimated implementation cost, estimated annual energy and cost savings, simple payback, other benefits (comfort, reliability, equipment life), priority, and status.

**How it's done**

1. Diagnose the root cause, not the symptom.
2. Sort findings into low-cost and no-cost operational measures and capital measures.
3. Estimate savings with stated assumptions; account for measures that affect each other so savings are not counted twice.
4. Estimate costs with input from those who would do the work.
5. Calculate simple payback: implementation cost divided by annual cost savings.
6. Rank the measures against the CFR and the owner's objectives, not on payback alone.
7. Present the list; the owner selects.

**Key facts**

| Item | Fact |
| --- | --- |
| Simple payback | Implementation cost ÷ annual cost savings (years) |
| Typical EBCx measures | Low-cost and no-cost operational fixes |
| Typical EBCx payback reported in federal guidance | Usually under 2 years |
| Median existing-building payback in a 2020 national study | About 1.7 years in the published study; an energy-department summary of the same research gives 2.2 |

Typical low-cost measures: correcting equipment schedules, restoring setback and reset strategies, releasing overrides, calibrating sensors, repairing dampers and economizers, fixing equipment staging, and eliminating simultaneous heating and cooling.

**Watch for**

- The CxP recommends; the owner decides. A CxP who implements changes before the owner selects them has overstepped.
- EBCx concentrates on operational measures. Capital projects found along the way (a chiller at the end of its life) are recorded and referred to the owner's capital plan or an energy audit, not dropped and not forced into the EBCx budget.
- Findings that save no energy still belong on the list if they affect the CFR: comfort, ventilation, safety, reliability.
- Fixing a symptom (resetting an alarm, re-releasing an override) without the root cause means the problem returns.
- Adding up savings measure by measure overstates the total when measures interact.
- The findings log is the record of every finding and its status. Meeting minutes are not a substitute.

**Example**

Scheduling the air handlers of a school to match occupancy would cost $2,000 in controls programming and save $8,000 a year: a simple payback of 0.25 year. Replacing the 30-year-old boiler would cost $150,000 and save $10,000 a year: 15 years. The CxP recommends the schedule change for immediate implementation and lists the boiler as a capital measure for the owner's long-term plan.

### 6H. Oversee implementation of corrective measures and improvements

**What it is**

Seeing that the measures the owner selected are carried out correctly and completely. This is the implementation step.

**Who and when**

After the owner selects measures. In-house staff, the controls contractor and service contractors do the work under the owner's direction and contracts. The CxP plans, coordinates, reviews and checks; it does not normally install or program.

**Inputs and outputs**

- Inputs: the selected measures from the findings log, the CFR, the updated EBCx plan.
- Outputs: an implementation plan (for each measure: the work described clearly enough to price and build, who does it, the schedule, and the acceptance criteria), updated findings log, and updated building documentation.

**How it's done**

1. Write the implementation plan and scopes of work with the owner.
2. Review what the contractors propose, especially changed control sequences, before the work is done.
3. Coordinate timing with the operators and occupants.
4. Check each completed measure: inspect it, and retest or trend it.
5. Update the status of every finding: implemented, deferred or declined, with the reason.
6. See that the documentation is updated: sequences of operation, setpoint and schedule lists, control drawings, a backup of the BAS programming, and the CFR if the owner changed a requirement.

**Watch for**

- "Implemented" is not "verified". A measure is closed on the log only after the CxP has confirmed it works.
- The CxP has no contract with the contractors. Direction and payment go through the owner; the CxP reports and recommends.
- A fix that the operators do not understand or agree with gets undone. Keep them involved while the work is done.
- Measures the owner defers are kept on the log and carried into the final report, not deleted.
- If a fix cannot meet the CFR, the choice between more work and changing the requirement is the owner's.
- Undocumented changes are lost the next time the controller is reloaded or the staff changes.

**Example**

The controls contractor reports that a static-pressure reset has been programmed on all air handlers at an office tower. The CxP does not close the finding on that report. It reviews the new sequence, trends duct static pressure and damper positions for a week, finds two units where the reset is disabled, reports this to the owner, and closes the finding only after a second trend shows all units resetting.

### 6I. Conduct performance verification

**What it is**

Confirming two things after implementation: that each measure works as intended, and that the project produced the improvement expected, including the energy savings.

**Who and when**

Implementation step and after. The CxP plans and leads verification; operators provide trends and meter data. The method is chosen during planning and the baseline is collected before implementation.

**Inputs and outputs**

- Inputs: baseline data (bills, trends, logger data, as-found test results), the selected measures and their estimated savings, post-implementation data.
- Outputs: retest and trend results for each measure, verified or updated savings, and remaining issues.

**How it's done**

1. Operational verification: repeat the functional tests that failed and trend the same points as before, for a comparable period.
2. Compare before and after for each measure against its acceptance criteria and the CFR.
3. Savings verification (measurement and verification, M&V): savings cannot be metered directly, because they are energy that was *not* used. They are the baseline energy minus the energy after implementation, adjusted so both are on the same conditions.
4. Adjust for weather. In plain terms: use the baseline period to work out how energy use depends on outdoor temperature (often through heating and cooling degree days), then ask what the building would have used in this year's weather if nothing had been changed, and compare that with what it actually used.
5. Adjust for other changes, such as different occupancy or added equipment.
6. Report verified savings beside the estimates and explain differences.

**Key facts**

| M&V option | Boundary | How savings are found |
| --- | --- | --- |
| A | One measure or system (retrofit isolation) | Measure the key parameter; estimate the rest |
| B | One measure or system (retrofit isolation) | Measure all parameters |
| C | Whole facility | Analyze utility or whole-building meter data |
| D | Whole facility or part | Calibrated computer simulation |

Savings = baseline energy − reporting-period energy ± adjustments. Routine adjustments cover expected variables such as weather; non-routine adjustments cover unexpected changes such as added floor area or a change of use. Federal M&V guidance treats Option C as workable when expected savings are more than about 10% to 15% of the energy on the meter being analyzed.

**Watch for**

- Comparing this year's bills with last year's without adjusting for weather is the classic wrong answer. A mild winter can look like savings.
- Baseline data must be gathered *before* the measures go in. After implementation it cannot be recreated.
- Many EBCx measures save only a few percent each. On a whole-building meter such savings are lost in normal variation, so measure-level methods (Options A and B, or before-and-after trends) are usually a better fit.
- Verifying that a measure operates correctly is not the same as verifying its savings; a project normally needs both.
- Verification is not a one-time event if savings are to last. It leads into ongoing commissioning (Domain 7).
- ASHRAE Guideline 14 is ASHRAE's document on measuring energy and demand savings; the four options come from the International Performance Measurement and Verification Protocol.

**Example**

After scheduling changes at a lab support building, the gas bill for the first winter is 5% higher than the year before. The winter was much colder. The CxP adjusts the baseline to the colder weather using heating degree days and finds the building used 12% less gas than it would have without the changes.

### 6J. Prepare EBCx reports

**What it is**

Writing down what was done, what was found, what was changed and what remains, so the owner has a record and the operators have a reference.

**Who and when**

The CxP writes the reports; the owner receives and accepts them. An investigation report or findings summary closes the investigation step. The final EBCx report is a hand-off deliverable, after implementation and verification.

**Inputs and outputs**

- Inputs: CFR, EBCx plan, findings log, monitoring and test records, implementation records, verification results, training records.
- Output, the final EBCx report. Typical contents: an executive summary; objectives and scope; the CFR or a reference to it; a description of the building and the systems covered; the process followed; the complete findings log with the final status of every finding (implemented, deferred, declined); for implemented measures, what was changed and the before-and-after evidence; costs and estimated or verified savings; open issues and recommended capital measures; updated documentation such as sequences of operation; a record of training; and recommendations for keeping the benefits, including a plan for ongoing commissioning.

**How it's done**

1. Keep the findings log and records current during the project so the report is assembled, not reconstructed.
2. Write the executive summary for the owner's decision makers: results, cost, savings, what is left to do.
3. Put supporting detail (test forms, trend plots, calculations) in appendices.
4. Review the draft with the owner and facility staff; issue the final.
5. Update or create the systems manual so the new operating information is where operators will look for it.

**Watch for**

- Deferred and declined measures and open issues stay in the report. A report that lists only successes hides what the owner still has to decide.
- The investigation report recommends; the final report records what was actually done and the results. Do not confuse the two.
- The report is a record of the project. The *systems manual* is the operating reference for the building; the *O&M manuals* are the manufacturers' and contractors' equipment information. Updated sequences and setpoints belong in the systems manual as well as in the report.
- The report should include how to keep the savings: what to track, how often, and who is responsible.
- The CFR is updated to match what the owner approved during the project and is handed over with the report.

**Example**

At the end of an office retro-commissioning project, 18 of 25 findings were implemented, 4 were deferred to next year's budget and 3 were declined. The final report lists all 25 with their status and reasons, shows before-and-after trends for the 18, and recommends quarterly review of five tracked indicators.

### 6K. Conduct training

**What it is**

Making sure the people who run the building understand what was changed, why, and how to keep it working. Training is part of hand-off and is one of the main ways savings are made to last.

**Who and when**

The CxP plans and often delivers training, with the controls contractor and others who did the work. The audience is the building operators, including other shifts, the facility manager, and sometimes occupants' representatives. Informal training happens throughout the project when operators take part; formal sessions come at hand-off.

**Inputs and outputs**

- Inputs: findings log, implemented measures, updated sequences and systems manual, the CFR, an assessment of what the staff already know.
- Outputs: a training plan (audience, objectives, topics, method, instructor, schedule), the sessions themselves, training materials, attendance records, and where possible a recording for future staff.

**How it's done**

1. Ask what the operators need: their experience with the BAS and the changed systems.
2. Set learning objectives tied to the changes and the CFR.
3. Teach on the building's own systems and BAS screens, not only in a classroom.
4. Cover what each change was, the reason for it, how to tell that it is still working, and what to do instead of overriding it.
5. Show how to use trends and the tracking tools for the indicators the report recommends.
6. Record attendance and keep the materials with the systems manual.
7. Check that it worked: have operators demonstrate a task, and follow up later.

**Watch for**

- Savings from EBCx fade when operators do not know why a change was made and override it at the first complaint. Explaining the reason matters as much as the procedure.
- Training only the day shift, or only the facility manager, leaves the people who respond to night calls untrained.
- Handing over the report is not training.
- Staff change. Recorded sessions and written materials let new operators be trained later.
- Involving operators in the investigation and testing is itself training, and builds acceptance of the results.
- Training is documented in the final report; missing documentation is a gap in the hand-off.

**Example**

Three months after a hospital project, the CxP's follow-up trends show a supply-air temperature reset disabled on two air handlers. A night-shift operator, who missed the training, turned it off after a cold complaint. The right response is to train the missed shift on why the reset exists and how to handle complaints, restore the reset, and add the point to the indicators being tracked.

### To verify: Domain 6

- [ ] ⚑ The phase names used in ASHRAE Guideline 0.2-2015 and Standard 230-2022 for the EBCx process (public guides use planning, investigation, implementation and hand-off; a trade-press description of Guideline 0.2 lists planning, assessing, investigating, implementing, verifying and documenting). The ASHRAE text was not available to check.
