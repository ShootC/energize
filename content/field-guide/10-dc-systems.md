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
