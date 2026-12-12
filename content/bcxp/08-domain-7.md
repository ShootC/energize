## Domain 7 — Conducting Ongoing Commissioning

**Weight:** 7% of the exam, 8 questions.

Tasks (questions): A. Develop ongoing commissioning plan (1) · B. Evaluate building performance (2) · C. Develop recommended corrective actions or improvements (2) · D. Oversee implementation of corrective actions or improvements (1) · E. Provide ongoing commissioning report(s) (2).

Ongoing commissioning (OCx) continues the commissioning process through the life of the building, so that it keeps meeting the current facility requirements (CFR) as equipment ages, sensors drift, people change settings and the use of the space changes. Where a one-time project is an event, OCx is a routine. It normally starts at the hand-off of a new-construction or existing-building commissioning project and uses that project's results as its starting point. *Monitoring-based commissioning* (MBCx) is ongoing commissioning that centers on collecting and analyzing large amounts of building data continuously. The work is a loop with four steps: collect data and track performance, detect problems, diagnose them and identify solutions, then fix them and verify the result. These descriptions, the four-step loop and the definition of monitoring-based commissioning are general practice from public federal and national-laboratory guidance, and this guide stands behind them as such. What was not checked is ASHRAE's own definition of ongoing commissioning and what its documents require an ongoing commissioning plan and report to contain ⚑.

### 7A. Develop ongoing commissioning plan

**What it is**

The document that sets out how performance will be kept up after the project ends: what is tracked, with what, how often, by whom, and what happens when something drifts.

**Who and when**

The commissioning provider (CxP) usually drafts it with the energy manager and the building operators, at hand-off of the commissioning project or when an owner starts an ongoing program. The owner approves it and assigns the staff and budget. It is reviewed and updated as the building and its needs change.

**Inputs and outputs**

- Inputs: the CFR, the final commissioning report and findings log, the sequences of operation, the measures implemented, the meters and building automation system (BAS) points available, staff capability.
- Output: the OCx plan. Typical contents: goals and targets; a reference to the CFR; the systems covered, with priority to measures from the earlier project and systems that often have problems; the key performance indicators and analytics to track; the tools used; data and sensor calibration requirements; roles and responsibilities; how often data is reviewed and the team meets; how issues are logged, prioritized, approved and corrected; reporting; training; and a schedule and budget.

**How it's done**

1. Collect the building documentation and create or update the CFR.
2. Pick the high-priority systems.
3. Define what will be tracked and how to review it. One public template calls this part the monitoring action plan.
4. Specify or improve the tracking tools to suit what will be tracked, not the other way round.
5. Plan the training operators need to use the tools.
6. Assign responsibilities and set the review and reporting cycle.

**Watch for**

- The plan needs a named owner on the facility side and a budget. A plan with no one responsible is the usual reason savings fade.
- Choose the indicators first, then the software. Buying a tool and then deciding what to do with it is the wrong order.
- The OCx plan is not the preventive maintenance program. Maintenance keeps equipment in condition; OCx checks that systems still perform to the CFR.
- Normal operating ranges for each tracked system come from the CFR and the sequences of operation.

**Example**

At hand-off of a retro-commissioning project in an office tower, the CxP writes an OCx plan that tracks the eight implemented measures and whole-building energy, names the energy manager as responsible, and sets a monthly review meeting and a quarterly report.

### 7B. Evaluate building performance

**What it is**

Tracking how the building performs against its targets and the CFR, and detecting when it stops doing so.

**Who and when**

Continuously, by the building operators and energy manager, with the CxP reviewing at the intervals in the plan.

**Inputs and outputs**

- Inputs: utility bills, interval meter and submeter data, BAS trends and alarms, complaint and work-order records, the baseline and the CFR.
- Outputs: tracked indicators, detected anomalies and faults, entered in the issues log.

**How it's done**

1. Confirm the data can be trusted: calibrate critical sensors, check meters against utility bills, and look for gaps and mislabeled points.
2. Set a baseline for each indicator, commonly the previous 12 months or the period just after the commissioning project.
3. Track energy at the meter level and systems at the equipment level; the two answer different questions.
4. Compare with the baseline, the targets and the CFR, adjusting for weather where it matters.
5. Flag deviations and log them.

**Key facts**

| Tool | What it does | Limit |
| --- | --- | --- |
| Benchmarking | Compares energy use intensity with peers or with past years | Shows that there is a problem, not where |
| Utility bill analysis | Tracks monthly use and cost | Monthly data is slow and coarse |
| BAS trending and alarms | Shows how systems behave | Someone has to look, and know what to look for |
| Energy information system (EIS) | Stores, analyzes and displays meter and submeter data, usually at intervals such as 15 minutes; advanced versions compare use with a baseline model and alert on anomalies | Meter-level: shows when and how much, not which component |
| Fault detection and diagnostics (FDD) | Applies rules to BAS data automatically to detect faults and suggest causes | Needs good data and tuning; produces false alarms at first |

The 15-minute interval in the table and the 12-month baseline in step 2 are common examples, not rules: the ongoing commissioning plan sets the data interval and the baseline period for the building, and other choices (hourly data, a baseline taken just after the commissioning project) are equally valid.

Energy management and information system (EMIS) is the family name for these software tools; EIS and FDD are subsets of it. Typical key performance indicators (KPIs): energy use intensity, energy against the weather-adjusted baseline, night and weekend base load, peak demand, plant efficiency such as kW per ton, economizer operation, counts of hot and cold calls, and the number and age of open issues.

**Watch for**

- Energy tracking answers "am I using what I expected?"; system tracking answers "are the systems behaving as they should, and where is the problem?". A building needs both.
- An EIS works on meter data; FDD works on BAS data. Mixing them up is a common wrong answer.
- A KPI needs a target and a baseline to mean anything.
- Bad data produces false faults. Commission the monitoring system itself before trusting it.
- A stable energy total can hide two faults that cancel, or comfort that has been given up. Track the CFR items as well as energy.

**Example**

A university's EIS shows a classroom building's night base load rising from 40 kW to 65 kW over a month while daytime use is unchanged. The energy total has barely moved, but the indicator has. The energy manager logs it; BAS trends then show an air handler schedule overridden to run all night.

### 7C. Develop recommended corrective actions or improvements

**What it is**

Turning detected issues into diagnosed causes and prioritized recommendations.

**Who and when**

The CxP or energy manager with the operators, on the cycle in the plan, typically a regular team meeting. The owner or facility manager approves actions above agreed cost limits.

**Inputs and outputs**

- Inputs: the issues log, KPI and FDD results, BAS trends, field observations, the CFR.
- Outputs: for each issue, the root cause, the recommended action, its estimated cost and benefit, a priority, and the person responsible, recorded in the issues log.

**How it's done**

1. Screen the detected issues; set aside false alarms and tune the rule or threshold that caused them.
2. Investigate the root cause of the real ones through BAS trends, setpoints and programming, and by looking at the equipment.
3. Decide the kind of action: maintenance or repair, a setpoint change, a control sequence change, or a capital improvement.
4. Estimate cost and benefit and rank by impact (energy, comfort, risk, and effects on occupants and the CFR) against the cost to correct.
5. Route actions for approval; send approved ones into the work-order system.

**Watch for**

- Detection is not diagnosis. An FDD alert or a high meter reading says something is wrong; the recommendation has to rest on the cause.
- Most actions are operational and can be handled by staff under agreed cost limits. Capital improvements are identified and referred to the owner's capital planning; they may sit outside the OCx process.
- If an issue arises because the use of the space changed, the answer may be to update the CFR, which is the owner's decision, and then retune the system and the tracking to the new requirement.
- Too many low-value alerts make operators ignore all of them. Limiting rules to priority systems at first and tuning thresholds is part of the job.
- A repeated fault is a sign that an earlier fix treated the symptom.
- The issues log, not memory or meeting notes, is where every issue and its status is kept.

**Example**

An FDD tool at a hospital flags simultaneous heating and cooling at one air handler every morning. Trends and a look at the unit show a leaking chilled-water valve. The CxP recommends replacing the valve actuator as a maintenance action within the manager's approval limit, estimates the wasted energy, and logs it as high priority because it also affects supply air temperature control.

### 7D. Oversee implementation of corrective actions or improvements

**What it is**

Seeing that approved actions are carried out, work, are recorded, and stay in place.

**Who and when**

Operators and service contractors do the work through the owner's normal work-order process. The CxP or energy manager follows each action to closure.

**Inputs and outputs**

- Inputs: approved actions in the issues log and work-order system.
- Outputs: completed and verified actions, an updated issues log, updated building documentation, and updated tracking.

**How it's done**

1. Enter the approved action as a work order with a clear description and a due date.
2. Follow up at the team meeting until it is done.
3. Verify it: check the trend or indicator that showed the problem, and confirm the fix was done properly.
4. Update the tracking so that a relapse is caught automatically: add or adjust an FDD rule, an alarm or a KPI for that measure.
5. Update the documentation: sequences of operation, setpoint lists, record drawings, and the CFR if a requirement changed.
6. Close the issue in the log.

**Watch for**

- An issue is closed when the fix is verified, not when the work order is marked complete.
- Every fix should leave behind a way of detecting its failure. That is what makes the improvement persist.
- Changes that are not written into the building documentation are lost.
- The CxP oversees; direction to contractors comes from the owner or facility manager.
- After a fix that changes energy use on purpose, the baseline or target for the indicator may need resetting so the tracking stays meaningful.

**Example**

A work order to repair an economizer damper at a school is marked complete. Before closing the issue, the energy manager checks a week of mixed-air temperature trends, confirms the damper now modulates, and adds a rule that flags the damper if mixed-air temperature stops following outdoor conditions.

### 7E. Provide ongoing commissioning report(s)

**What it is**

Regular reports that tell the owner how the building is performing, what was found and fixed, what is still open and what needs a decision.

**Who and when**

The CxP or energy manager prepares them at the interval set in the OCx plan; quarterly is a common choice, with an annual summary. The audience is the owner and facility management, and the operating staff.

**Inputs and outputs**

- Inputs: KPI results, the issues log, work-order records, energy data, training records.
- Output: the OCx report. Typical contents: a short summary; KPI results against targets and the baseline for the period; energy use and savings, adjusted for weather where needed; issues found, corrected and verified in the period; open issues with their age, priority and the person responsible; recommendations that need the owner's approval or funding, including capital items; changes made to the CFR, sequences and other documentation; training held; and any changes proposed to the plan, the indicators or the tools.

**How it's done**

1. Keep the issues log and the documentation up to date through the period; a common practice is to update them on the same cycle as the report.
2. Report against the targets in the plan, in the same format each time so that trends are visible.
3. Put decisions needed from the owner near the front.
4. Use the annual report to review the program itself: whether the CFR, the targets and the tracked indicators are still right.

**Watch for**

- An OCx report is periodic and compares the building with its own targets over time. The final commissioning report of a project is issued once and records that project.
- Open and overdue issues are reported, not left out. Showing only savings hides the items that need a decision.
- A report is for decisions. Listing every alert the software produced is not a report.
- Savings reported should say how they were worked out and what they are compared with.
- The report is also the record that shows persistence: that earlier measures are still in place and still working.

**Example**

A quarterly report for a lab building shows energy 4% under the weather-adjusted baseline, 14 issues closed, and 6 open, including a failed heat-recovery loop that has been open for five months and needs capital funding. The report puts that item and the decision required on the first page.

### To verify: Domain 7

- [ ] ⚑ ASHRAE's own definition of ongoing commissioning and what Standard 202-2024, Guideline 0-2019 and Guideline 0.2-2015 require an ongoing commissioning plan and report to contain. The ASHRAE text was not available; this domain is written from public federal and national-laboratory guidance.
