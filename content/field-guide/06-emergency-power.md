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
