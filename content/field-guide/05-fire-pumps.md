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
