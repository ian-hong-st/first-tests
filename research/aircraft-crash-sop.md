---
title: Aircraft Crash — Standard Operating Procedures (SOP) Reference
study-dates: Q2 2026
method: Public-domain synthesis (ICAO Doc 9137 Pt 7, ICAO Doc 4444 Ch 15, ICAO Annex 14 Vol 1, FAA AC 150/5200-31C)
synthesizer: Design team
participants: n/a (documentary review, no participant data)
sensitivity: No operational details, no real callsigns, no real coordinates
---

# Aircraft Crash — SOP Reference Synthesis

Purpose: ground the design team in the public-domain emergency-response workflow so that UI decisions (alert hierarchy, notification routing, phase-state display) are tied to real procedural reality rather than assumption.

All callsigns and identifiers are fixtures per project convention (`OPS01`, `N-TEST`). All timing values are marked `(typical)` unless the cited source specifies a mandatory value.

---

## 1. Emergency Phase Declarations

The airport emergency framework defines three escalating states. Phase labeling follows ICAO Doc 9137 Part 7. All parties — TWR, GND, Supervisor (P3), Airport Operations — must share a common understanding of which phase is active.

| Phase | Trigger condition | Typical initiator |
|---|---|---|
| **Local Standby** | Aircraft reports or is observed to have a defect (e.g. landing gear indication not confirmed, minor fuel issue). Accident unlikely but not excluded. | TWR or GND on pilot request or observation |
| **Full Emergency** | Defect known to make the landing hazardous, or pilot has declared MAYDAY. Accident considered probable. | TWR upon MAYDAY call or confirmed serious defect |
| **Aircraft Accident** | Accident has occurred on or near the movement area. | TWR on observation, or RFFS commander on arrival |

Phase transitions are **one-way escalations** during the event. Downgrading can only happen once the scene is formally cleared by the RFFS commander and confirmed by the Airport Operations Centre (AOC).

> **Squawk 7700** is the airborne distress code. Its appearance on radar is an early warning indicator for TWR; it does not automatically set the airport phase — the controller must assess and declare. See glossary: SQUAWK.

---

## 2. Initial Alert and Notification Chain

### 2a. In-flight emergency declared by pilot (MAYDAY)

```
Pilot (N-TEST): "MAYDAY MAYDAY MAYDAY — N-TEST, engine fire, request immediate return."

TWR (OPS01):   Acknowledges MAYDAY. Clears all traffic from affected RWY.
               Activates crash alarm / hotline to RFFS immediately.
               Advises Supervisor (P3) on intercom.

GND (OPS01):   Halts all movement area traffic. Holds vehicles clear of RWY.

P3 (Supervisor): Calls AOC on dedicated emergency line.
                 AOC activates Airport Emergency Plan (AEP).
                 AOC notifies: medical/ambulance services, police/security,
                 airport authority duty officer.

TWR:           Issues Local Standby or Full Emergency declaration to RFFS.
               Passes aircraft details: type, souls on board (if known),
               fuel state (if known), nature of emergency.
               Example: "N-TEST, type [CATEGORY], [X] souls, fuel state
               unknown, engine fire, inbound RWY [XX]."
```

**Key design implication:** TWR carries two simultaneous channels during this sequence — pilot comms and crash-alarm/RFFS hotline. Any C2 UI that triggers during an emergency must not interrupt or obscure the primary radio frequency display.

### 2b. Ground emergency or observed accident (no prior warning)

```
TWR or P5 (AMO / VEH-01): Observes fire or debris on RWY or nearby.
                           Reports immediately to TWR if not already known.

TWR (OPS01):   Declares Aircraft Accident immediately.
               Activates crash alarm.
               Advises all airborne traffic to hold / divert as applicable.
               Coordinates with GND to freeze all ground movement.

P3 (Supervisor): Same notification chain as 2a above.
```

---

## 3. RFFS / CFR Activation

RFFS (Rescue and Fire Fighting Service) — termed CFR (Crash/Fire/Rescue) in some national frameworks — is the primary emergency response unit.

### Dispatch

- Crash alarm from TWR triggers immediate RFFS dispatch. No secondary confirmation required.
- RFFS commander receives from TWR: aircraft type, RWY in use, nature of emergency, estimated time of landing (ETL) or "accident already occurred."
- TWR passes RFFS vehicle convoy a direct route via active surface (only path where normal movement area clearance protocols are waived during emergency).

### Response time standard (ICAO Annex 14 Vol 1, 9.2.34)

For aerodromes at full emergency or aircraft accident:

- RFFS must achieve initial foam application within **3 minutes** `(mandatory)` of the alarm to any point on the movement area usable as a runway.
- This drives the AOC decision to declare emergency phases early rather than waiting for certainty.

### RFFS on scene

- RFFS commander takes operational command of the crash site.
- TWR continues to manage airspace (diversions, holds) but has no command authority over ground emergency operations once RFFS is on scene.
- P3 (Supervisor) acts as the coordination bridge: RFFS commander ↔ AOC ↔ TWR.
- P4 (AGL Tech) may be requested to cut specific lighting circuits if RFFS needs power isolation in a runway zone — this is coordinated through TWR, not directly.
- P5 (AMO / VEH-01, VEH-02) holds at the runway threshold under TWR instruction; may be called forward by RFFS to assist with FOD or debris management once the fire is controlled.

---

## 4. ATC–Airport Operations Coordination During Event

The two command streams run in parallel and must not be confused:

| Stream | Authority | Communication channel |
|---|---|---|
| Airspace / movement area traffic | TWR / GND / P3 | Designated radio frequencies (tower, ground, ops) |
| Ground emergency scene | RFFS commander | Crash/fire radio net; direct to AOC |

**TWR responsibilities during event:**
- Issue holding instructions or diversions to all inbound/outbound traffic.
- Publish NOTAM (or request AOC to publish) closing affected RWY immediately.
- Maintain situational awareness of all active vehicles near the scene — GND holds all non-emergency vehicles.
- Keep ATIS updated with current RWY status (typical: "RWY [XX] closed, emergency in progress").

**AOC responsibilities during event:**
- Maintain the emergency log (time of alarm, resource dispatch times, phase changes, resource releases).
- Coordinate airline operations centres, handling agents, and ground-side stakeholders.
- Manage media/communications holding (no release without airport authority approval).

---

## 5. Post-Event: Runway Reopening Process

Runway reopening is a sequential, multi-party sign-off. No step can be skipped. TWR cannot reopen a RWY until all parties below have cleared.

```
Step 1 — RFFS commander declares scene clear.
         All casualties evacuated or confirmed; fire suppressed or no fire risk.
         Wreckage (if any) either removed or confirmed outside safety strip.

Step 2 — Airport Ops / P5 (AMO) conducts RWY inspection on foot or slow
         vehicle pass. Checks for:
           • Debris and FOD (fuel spills, aircraft parts, foam/retardant residue)
           • Pavement damage (cracks, depressions, surface contamination)
           • Lighting damage (reports any unserviceable fittings to P4)

Step 3 — P4 (AGL Tech) confirms all AGL systems operational on the
         affected RWY:
           • Edge lights, threshold lights, touchdown zone lights
           • Stop bars adjacent to the affected RWY
           • PAPI units (if approach path was affected)
         Faults → P4 issues estimated repair time to TWR and P3.
         No repair estimate possible → NOTAM remains; RWY stays closed.

Step 4 — P3 (Supervisor) receives written or logged confirmation from:
           ✓ RFFS commander (scene clear)
           ✓ P5 AMO (surface clear, FOD removed)
           ✓ P4 AGL Tech (all lighting serviceable)
         P3 authorises AOC to cancel emergency NOTAMs.

Step 5 — TWR receives AOC confirmation and reopens RWY.
         TWR updates ATIS. Holds are released in sequence.
         GND resumes normal movement area operations.
```

**Timing note:** Post-accident inspections may require AAIB/NTSB (national accident investigation body) access to the site before wreckage is moved. RFFS commander and AOC coordinate with investigators; this can hold Step 1 for an extended period. TWR must plan traffic for an indeterminate closure.

---

## 6. Terminology Gaps — Glossary Update Candidates

The following terms appear in this SOP and are not yet in `domain/glossary.md`. Recommend adding before this document is used to brief stakeholders:

| Term | Recommended glossary entry |
|---|---|
| **RFFS** | Rescue and Fire Fighting Service — the airfield fire and emergency response unit. ICAO Annex 14 sets the minimum RFFS category based on the longest aircraft regularly using the aerodrome. Also known as CFR (Crash/Fire/Rescue) in some national frameworks. |
| **MAYDAY** | International distress call, spoken three times (`MAYDAY MAYDAY MAYDAY`). Indicates grave and imminent danger requiring immediate assistance. Triggers Full Emergency declaration at the aerodrome. See: SQUAWK (7700). |
| **AEP** | Airport Emergency Plan — the airport authority's master document defining roles, resources, and procedures for all emergency categories. Required under ICAO Annex 14. |
| **AOC** (Airport) | Airport Operations Centre — the 24/7 coordination hub for ground-side airport operations; distinct from Airline Operations Control (same acronym, different entity). |
| **Local Standby** | Emergency phase: aircraft has reported a defect or difficulty; accident unlikely but not excluded. RFFS stands by at the runway threshold. (ICAO Doc 9137 Pt 7) |
| **Full Emergency** | Emergency phase: aircraft defect makes accident probable, or MAYDAY declared. All RFFS resources deployed to the runway. (ICAO Doc 9137 Pt 7) |
| **ETL** | Estimated Time of Landing — passed by TWR to RFFS when an emergency aircraft is inbound, enabling RFFS to position resources optimally. |

---

## 7. Design Implications for C2 UI

*(Non-normative — for design team use)*

1. **Phase state is shared ground truth.** The TWR display, GND display, and Supervisor (P3) console must show the same active emergency phase without requiring voice confirmation. A phase change by TWR should propagate automatically.

2. **Notification routing must respect role authority.** RFFS comms should not clutter the primary TWR frequency display. Design for separate notification lanes: ATC channel, crash/fire net, ops/AOC net.

3. **RWY closure state must persist until all five reopening sign-offs are logged.** The UI should enforce the sequential gate: reopening cannot be initiated until Steps 1–4 are checked off. P3 is the only role that can approve Step 4.

4. **FOD and AGL status surfaces prominently in Step 2 and Step 3.** P4 and P5 vehicle terminals (see personas.md) must be able to submit GO/NO-GO status with minimum interaction — one large button per check item. The P3 console aggregates these in real time.

5. **ATIS update is a trailing action, not a leading one.** Design the reopen flow so ATIS update is the last automated action after TWR confirms reopening — not triggered when the NOTAM is cancelled.

---

## References (public domain)

- ICAO Doc 9137 Part 7 — Airport Emergency Planning (4th edition)
- ICAO Annex 14 Volume I — Aerodrome Design and Operations (9th edition, §9.2 RFFS)
- ICAO Doc 4444 PANS-ATM — Chapter 15, Emergency Procedures
- FAA Advisory Circular 150/5200-31C — Airport Emergency Plan
- UK CAA CAP 168 — Licensing of Aerodromes, Chapter 8 (Emergency Planning)

---

*Redaction checklist (pre-commit):*
- [x] No real callsigns — fixtures only (`OPS01`, `N-TEST`, `VEH-01`, `VEH-02`)
- [x] No real coordinates or runway identifiers (placeholders used: `RWY [XX]`)
- [x] No quotes from real individuals
- [x] No internal SOPs or classification-marked content
- [x] Timing data sourced from public ICAO standards, clearly cited
