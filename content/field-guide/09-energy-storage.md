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
