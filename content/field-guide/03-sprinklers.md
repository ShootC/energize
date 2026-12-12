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
