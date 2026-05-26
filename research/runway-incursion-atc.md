---
title: Runway Incursion — ATC Controller Duties Research
ticket: T-012
study-dates: Q2 2026
method: Public-domain synthesis (FAA Order 7110.65Z, ICAO Doc 4444, ICAO Doc 9870, FAA Order 8020.11C, FAA AC 150/5210-22)
synthesizer: Design team
participants: n/a (documentary review; no participant data)
sensitivity: No operational details, no real callsigns, no real coordinates
---

# Runway Incursion — ATC Controller Duties Research

Purpose: synthesize ATC controller duties during a runway incursion event from public-domain regulatory sources. This file informs the runway incursion alert feature spec.

All callsigns and identifiers are fixtures (`OPS01`, `N-TEST`, `VEH-01`). All runway labels are generic (`RWY 09`, `RWY 27L`, `Intersection ALPHA`). No real airport geometry, real callsigns, or sensor-level technical parameters are included.

---

## 1. Definitions

**Runway incursion** (FAA Order 8020.11C; ICAO Doc 9870): Any occurrence at an aerodrome involving the incorrect presence of an aircraft, vehicle, or person on the protected area of a surface designated for the landing and takeoff of aircraft.

**Runway excursion** (distinct): An event in which an aircraft departs the runway surface laterally or overruns the end. Not a runway incursion — a different event type with different controller response duties.

**Protected area**: The runway plus applicable threshold extension and runway safety area. Presence of any unauthorized aircraft, vehicle, or person in this area while runway is active constitutes an incursion.

---

## 2. Alert categories

### ICAO classification (ICAO Doc 9870)

| Category | Severity | Collision risk |
|---|---|---|
| A | Serious incident | Separation critically reduced — collision barely avoided; evasive action required |
| B | Significant incident | Significant potential for collision; ample time/distance was NOT available |
| C | Incident | Ample time/distance was available to avoid collision |
| D | Marginal | Little or no risk of collision, but not compliant with applicable rules |

### FAA classification (FAA Order 8020.11C)

FAA Order 8020.11C defines the same A–D scale for use in the US National Runway Safety Program. The FAA scale maps to ICAO Doc 9870 categories, with the following operational clarification:

| FAA Category | Definition | Controller-reportable? |
|---|---|---|
| A | Critical — near collision | Mandatory pilot deviation report + ATC report |
| B | Serious — significant conflict | Mandatory pilot deviation report |
| C | Moderate — evasive action not required | ATC self-disclosure recommended |
| D | Marginal — procedural deviation only | Internal safety log entry |

**Reconciliation note:** FAA and ICAO categories are aligned at A and B. At C and D, the FAA definition adds a compliance criterion (regulatory violation even without collision risk) that ICAO's "marginal" category also encompasses. For US domestic operations, FAA Order 8020.11C governs classification and reporting. ICAO Doc 9870 governs international reporting to ICAO ADREP.

**Important operational constraint:** ICAO and FAA categories A–D are **post-event investigative labels**, not real-time operational commands. A controller responding to an active incursion cannot assign the category in the moment — that determination is made by the safety investigation team. The alert feature should use operational severity tiers (derived from sensor confidence and controller input) that map to investigative categories post-hoc.

---

## 3. Detection mechanisms

### 3a. Controller-side automated detection

**ASDE-X / Surface Movement Radar (SMR)**
Surface movement radar integrated with transponder data; displays all targets (aircraft and equipped vehicles) on the tower controller's ground display. Alerts controller to potential conflicts on movement areas. Operational description only: system detects conflicting targets in the movement area and triggers an alert to the tower display. Update rate and coverage geometry are not within scope of this synthesis.

**AMASS (Airport Movement Area Safety System)**
A software layer that processes SMR/ASDE data and generates audible and visual alerts for potential runway incursions. Generates alerts to the TWR controller position. AMASS alerts are advisory — the controller retains authority and must verify before acting.

### 3b. Cockpit-side advisory (does NOT feed controller display)

**RAAS (Runway Awareness and Advisory System)**
A cockpit-mounted system that provides advisories to the flight crew about runway position, crossing, and approach. **RAAS is a pilot-side tool only.** It does not feed the tower controller's display. The controller receives RAAS output solely if the pilot relays it via voice communication. Designers must not model RAAS as a controller-visible input; it is an indirect, pilot-relayed signal only.

### 3c. Human-initiated detection

**Visual observation**: Tower controller observes an incursion directly from the tower cab.

**Pilot report**: Pilot identifies an incursion and reports via radio. This is the only path through which RAAS information reaches the controller.

**Vehicle operator report**: Ground vehicle operator reports unauthorized presence on a runway.

### 3d. Degraded-mode operations

When ASDE-X or AMASS is offline, in test mode, or flagged as degraded:

Per FAA Order 7110.65Z §3-1-9 (Radar/Technology Limitations) and FAA Order 8020.11C §5, controllers must apply increased vigilance procedures:

- TWR shall verbally confirm runway clear before issuing takeoff/landing clearances (visual scan required)
- Runway occupancy time must be tracked manually; controllers use time-and-distance separation in lieu of surface detection alerts
- Supervisor (P3) must be notified when automated surface detection is offline; they may elect to increase controller staffing or restrict runway use
- Runway crossing clearances require explicit readback when surface radar is offline (per FAA 7110.65Z §3-7-2 degraded-surveillance procedures)
- LAHSO operations must be suspended when ASDE-X/AMASS is not providing coverage (see §5)

The alert feature must model a degraded-detection state in which the normal automated-alert path is absent and controller-manual observation is the primary detection mechanism.

---

## 4. Controller response sequence

Sources: FAA Order 7110.65Z §3-7-2 (Traffic Alerts), §3-10 (Runway Operations), §3-1-9 (radar limitations).

When an incursion is detected (by any mechanism), the following duties apply by role. Note: these are public-domain procedural requirements, not verbatim SOP quotes.

### P1 — Tower Controller (primary)

1. **Immediate stop or go-around instruction.** Upon detection, TWR issues stop instruction to vehicle/aircraft on runway or go-around/missed approach instruction to aircraft on final. Standard phraseology (FAA 7110.65Z §3-7-2):
   - To landing aircraft: `OPS01, go around, runway OPS01 go around, [state reason if known]`
   - To departing aircraft: `OPS02, cancel takeoff clearance, hold position`
   - To vehicle: `VEH-01, stop immediately`

2. **Traffic advisory to affected aircraft.** TWR issues traffic advisory to all aircraft that may be affected, including aircraft on approach for the runway. Phraseology: `Traffic, runway 09, OPS01` per FAA 7110.65Z §3-7-2 traffic alert format.

3. **Runway hold.** TWR instructs all aircraft and vehicles at holding positions to hold short until the incursion is resolved.

4. **Notify GND (P2).** TWR notifies GND to halt movement on affected aprons, taxiways, and runways feeding the affected surface.

5. **Notify Supervisor (P3).** Category A/B events: TWR must notify supervisor immediately. Category C/D: notification per local facility procedure.

#### Go-around non-compliance / non-acknowledgement

If a go-around or stop instruction is not acknowledged or not complied with:

1. TWR repeats instruction immediately on assigned frequency
2. TWR transmits on guard frequency (121.5 MHz) if assigned frequency fails to achieve response
3. TWR alerts approach control (APP) to the unresponsive aircraft and coordinates a transfer if aircraft continues on approach profile
4. P3 Supervisor is notified and may assume coordination with adjacent facilities
5. Emergency protocols are activated if the aircraft enters runway and collision risk escalates

The alert feature must model an "instruction issued, no response received" state distinct from "instruction acknowledged."

#### Controller incapacitation / position relief during active incursion

Per FAA Order 7110.65Z §2-1-2 (Relief of Duty):

If the controlling TWR position becomes unavailable during an active incursion (incapacitation, emergency relief):

1. P3 Supervisor assumes the TWR position immediately
2. Supervisor announces assumption of control to all affected aircraft using position identification: `[Facility], supervisor on position`
3. Any pending instructions (go-around, stop) must be re-issued by the supervisor to ensure continuity
4. GND (P2) continues independent duties but reports to supervisor until the TWR position is relieved by another qualified controller
5. The relief handoff itself constitutes a safety-critical transition — the relief controller must receive a complete verbal status brief before assuming position

### P2 — Ground Controller

1. Halts all movement on taxiways and aprons feeding the affected runway when notified by TWR
2. Issues hold short instructions to aircraft and vehicles at all holding positions adjacent to the affected runway
3. Does not issue movement clearances on the affected surface until TWR declares the runway clear
4. Coordinates with TWR on release timing for aircraft that were cleared to cross or enter

### P3 — Supervisor

1. Receives notification from TWR for Category A/B events; monitors system state for Category C/D
2. Confirms TWR has issued appropriate instructions
3. Initiates coordination with adjacent facilities (approach, departure) if the event affects arrival/departure sequences
4. Authorizes or directs emergency resources (ARFF, airport ops) if incursion escalates to Category A
5. Documents the event and initiates the safety reporting process (see §7)

---

## 5. LAHSO implications

**Land-and-hold-short operations** (LAHSO) require an aircraft to land and hold short of an intersecting runway, taxiway, or designated point (FAA Order 7110.65Z §3-10-4).

When a runway incursion occurs on any runway involved in an active LAHSO operation:

1. **LAHSO clearance is immediately suspended.** TWR must issue a full-stop landing clearance or go-around — the hold-short condition cannot be maintained if the runway ahead is compromised.
2. TWR must explicitly cancel the LAHSO clearance with phraseology: `OPS01, disregard hold short instruction, cleared to land, [runway]`
3. The LAHSO clearance may not be re-issued until the incursion is resolved and the runway is confirmed clear
4. When ASDE-X/AMASS is offline (see §3d), LAHSO operations must be suspended entirely per FAA Order 7110.65Z §3-10-4(c) — reduced-surveillance prohibition

**Documentation requirement for LAHSO suspension:** Per FAA Order 7110.65Z, LAHSO suspension during an incursion is recorded in the facility operations log as a verbal controller action (not a formal NOTAM). However, if the LAHSO capability itself is suspended due to degraded surveillance (§3d), a NOTAM is required and P3 must authorize it. Spec must support both the verbal-action log entry and the NOTAM-trigger escalation path.

---

## 6. Adjacent sector coordination

### Normal coordination path

1. TWR notifies Approach Control (APP) to sequence or hold traffic for the affected runway
2. TWR coordinates with Ground Control (internal) to halt surface movement
3. P3 notifies departure control (DEP) if departures must be held or rerouted
4. Standard inter-facility communication via landline or VSCS; voice readback required for all holds

### Fallback coordination — adjacent sector unreachable

If the landline or interphone connection to APP or DEP is unavailable (line failure, sector saturation):

Per FAA Order 7110.65Z §5-15-1 (Communications Failure — Between Facilities):

1. TWR attempts contact via alternate means (secondary landline, VHF voice relay through aircraft)
2. P3 Supervisor assumes coordination duties for the affected inter-facility exchange
3. If approach control is unreachable, TWR must apply approach separation standards to all arrivals independently until contact is re-established — no aircraft cleared for approach on the affected runway
4. ATIS must be updated to reflect runway unavailability so aircraft on ATIS frequency do not attempt approach
5. P3 must document the communications failure and notify the FAA ATCSCC (Air Traffic Control System Command Center) per facility emergency plan

The alert feature must model a "coordination channel unavailable" state that surfaces to P3 and triggers an escalation path.

---

## 7. Documentation

### Mandatory reports

| Event | Report | Filing deadline | Filed by |
|---|---|---|---|
| Runway incursion (any category) | Air Traffic Safety Action Program (ATSAP) voluntary disclosure | Within 24 hours of event (per ATSAP program rules) | Reporting controller |
| Category A or B incursion | Mandatory Occurrence Report (MOR) / Runway Incursion Report (RIR) | Within 2 hours of event per FAA Order 8020.11C §6 | P3 Supervisor |
| Pilot deviation | Pilot Deviation Report | Immediately (verbal to pilot; written within shift) | TWR Controller |
| Controller pilot deviation | Controller pilot deviation report (7-230-4) | Within shift | P1/P3 |

### Documentation timing requirements

**ATSAP reporting window:** 24 hours from event. Controllers who file within the window receive protection from certificate action for good-faith errors. Controllers who delay past 24 hours lose ATSAP protection. This is a time-pressure constraint that the alert feature should surface — the event log must capture the time of incursion detection to anchor the filing window.

**MOR/RIR window:** For Category A/B events, P3 has 2 hours to file the initial report. Late filing must be explained in the report. The feature's event log must preserve all timestamps (detection, acknowledgement, resolution, report filed) to support this.

**What constitutes a late or missed report:** Per FAA Order 8020.11C, a report filed outside the mandatory window is treated as a late disclosure — it is still accepted but carries no ATSAP protection and may initiate a certificate action inquiry. A missed report (not filed) is a separate regulatory violation. The system should provide a visible "documentation due" indicator to P3 after any Category A/B event, with the deadline time visible.

### Event log contents (minimum)

- Event detection timestamp (UTC)
- Detection source (automated/visual/pilot report)
- Runway(s) affected
- Instructions issued (go-around, stop, LAHSO cancel) with timestamps
- Acknowledgement timestamps
- Controller positions involved (P1, P2, P3)
- Resolution timestamp (runway cleared)
- Reports filed (ATSAP, MOR/RIR) with filing timestamps

---

## 8. Design implications

Key signals and state transitions for the runway incursion alert feature spec.

### State model

| State | Trigger | Required actions |
|---|---|---|
| Incursion detected | ASDE-X/AMASS alert, visual observation, or pilot report | TWR acknowledges; issue stop/go-around |
| Instruction issued | Controller transmits stop/go-around | System records timestamp; starts no-response timer |
| No response received | No acknowledgement within defined interval | Escalation: repeat on guard, notify APP, notify P3 |
| Instruction acknowledged | Controller confirms aircraft/vehicle compliance | Runway hold maintained; begin recovery assessment |
| Incursion resolved | TWR visually confirms runway clear | Recovery gate opens |
| Event closed | TWR explicitly closes event | System generates event log; surfaces ATSAP/MOR filing deadline to P3 |
| Degraded detection | ASDE-X/AMASS offline or flagged degraded | System shows degraded state indicator; LAHSO operations suspended |

### Alert category at runtime

The system cannot assign ICAO/FAA categories A–D in real time (investigative labels). The feature should map detected severity to operational tiers:

| Operational tier | Mapping basis | Default to FAA post-hoc category |
|---|---|---|
| Critical (red) | No separation existed / collision imminent | A |
| High (orange) | Significant conflict, evasive action possible | B |
| Moderate (yellow) | Incursion with adequate separation | C |
| Advisory (amber) | Procedural violation, no conflict | D |

### Category boundary ambiguity

When sensor confidence is insufficient to classify the severity tier (e.g., ASDE-X returns a partial data point, or conflicting signals from two sources), the system should default to the next-higher tier (conservative default) and display a "pending classification" indicator until the controller manually confirms the tier. This prevents under-alerting under data uncertainty.

### Design dependencies

- Event log must preserve all timestamps at second-level precision for ATSAP/MOR filing anchoring
- LAHSO-suspend action must support two modes: verbal-action log entry (incursion event) vs. NOTAM escalation (degraded surveillance)
- Degraded-detection state must be visible at all times when active — not just surfaced at alert time
- P3 must receive a "documentation due" indicator after Category A/B events with explicit UTC deadline

---

## Open questions for spec author

- `@team` — Confirm which detection sources feed this system in real time: ASDE-X/AMASS only, or also pilot-report inputs?
- `@team` — What is the facility standard for ATSAP reporting deadline display: 24h from detection or from resolution?
- `@team` — Does this facility use LAHSO operations? Affects scope of LAHSO-suspend feature.
- `@team` — Define the no-response timer interval: how many seconds after an unacknowledged go-around/stop instruction does the system escalate to "No response received" state? (Suggested: 30–60 s, but must be validated with TWR SMEs.) Also confirm: does re-issuance of the instruction restart the timer, or does it immediately escalate to guard-frequency protocol?
- `@team` — LAHSO resume condition: when an incursion is resolved, does the system automatically flag LAHSO as available for re-issuance, or must P1 explicitly issue a "resume LAHSO" instruction to the next landing aircraft? And when LAHSO was suspended due to degraded surveillance, is it automatically re-enabled when surveillance restores, or does P3 require explicit authorization?
- `@team` — Reconcile with `research/runway-incursion-alert-brief.md` (T-013 brief) — this doc focuses on controller duties; the brief covers UX patterns and open design questions. They are complementary; the spec should cross-reference both.
