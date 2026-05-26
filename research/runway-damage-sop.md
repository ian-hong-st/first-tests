---
study: Runway Damage Assessment & Closure SOP
method: Public-domain synthesis (ICAO Doc 9137, FAA Order 7110.65, AC 150/5200-18, AC 150/5370-2)
synthesizer: Claude Code (claude-sonnet-4-6)
date: 2026-Q2
status: DRAFT — for design reference only; not an operational SOP
sensitivity: Public domain sources only. No real airport geometry, coordinates, or internal SOPs.
---

# Runway Damage Assessment & Closure SOP

Design-reference synthesis of public-domain procedures. Use this to inform UI flows, alert states, and role choreography in the C2 comms system. All terminology cross-references `domain/glossary.md`.

---

## 1. Overview

When an aircraft incident or accident occurs on or near a RWY, the sequence from initial report to runway reopen involves at least four roles working in parallel across two radio domains. The critical path is:

```
Incident observed
    → TWR declares RWY unserviceable
    → Supervisor (P3) activates emergency coordination
    → AMO (P5) conducts damage assessment & FOD sweep
    → NOTAM issued
    → AGL Tech (P4) clears lighting/ILS if affected
    → Criteria met → TWR reopens
```

Time from closure to reopen ranges from ~20 min (minor FOD, clear surface) to indefinite (structural damage, investigation hold).

---

## 2. Who Declares the Runway Unserviceable

**Primary authority: Tower Controller (TWR, P1)**

- TWR declares a RWY closed immediately upon: pilot report of surface hazard, direct observation of excursion debris, fluid spill on movement area, or ARFF/emergency services entering the RWY environment.
- Declaration is unilateral — TWR does not need Supervisor approval to close.
- Phraseology (typical): `"RWY [designator] CLOSED. All [departure/arrival] traffic hold. [Callsign] go around / hold position."`
- TWR simultaneously notifies Ground (GND, P2) to halt all surface movement toward the affected RWY.

**Secondary trigger: Airport Operations / AMO (P5)**

- P5 observing a hazard from the movement area calls it on ground frequency.
- P1/TWR makes the official closure declaration based on P5's report.
- P5 does not self-declare a RWY closed.

**Supervisor (P3) role at declaration**

- P3 is notified immediately by P1. P3 does not initiate closure but assumes coordination authority from this point: notifying ARFF, airport ops, airline ops, and starting the NOTAM chain.
- P3 logs the time of closure declaration — this timestamp drives NOTAM start time.

---

## 3. NOTAM Issuance Process

A NOTAM is required for any RWY closure (full or partial) affecting published operations.

### 3.1 Trigger

- Closure declaration by TWR triggers NOTAM initiation.
- Responsibility: P3 (Supervisor) initiates; the actual filing is typically handled by the airport's NOF (NOTAM Office) or the AFIS/AIS unit depending on facility structure.

### 3.2 NOTAM content (public-domain minimum fields per ICAO Annex 15)

| Field | Content |
|---|---|
| Location | ICAO aerodrome designator |
| Subject | RWY (or TWY if partial closure affects taxiway) |
| Condition | CLSD (closed), or partial limits in feet/meters from threshold — no real coordinates |
| Start time | UTC of closure declaration (or estimated start for planned closures) |
| End time | ESTMD (estimated) if unknown; updated when reopen criteria met |
| Remarks | Brief reason: `ACFT INCDT`, `FOD RMVL`, `SFC DMG`, `INVSTGN IN PROG` |

### 3.3 NOTAM update cycle

- Initial NOTAM: within 10 min of closure (typical facility target).
- Updates: whenever estimated duration changes by >30 min, or when partial-to-full (or full-to-partial) closure status changes.
- Cancellation NOTAM: issued the moment TWR clears the RWY for resumption.

### 3.4 ATIS update

- P3 ensures ATIS is updated to include RWY closure on the next recording cycle — do not wait for ATIS auto-refresh.
- Phraseology: `"NOTICE: RWY [designator] CLOSED. NOTAM [number] ACTIVE."`

---

## 4. Damage Assessment & FOD Sweep Procedures

### 4.1 Entry clearance

- All vehicles entering the movement area require explicit ATC clearance (GND or TWR depending on surface). No exceptions.
- P5 (AMO) requests entry on ground frequency: `"Ground, VEH-01, request entry RWY [designator] for damage inspection."`
- TWR/GND confirms no conflicting traffic then issues: `"VEH-01, cleared RWY [designator] via [entry point]. Report clear."`
- P4 (AGL Tech) enters only if lighting/ILS check is required; coordinated separately on same frequency.

### 4.2 Surface inspection sequence (public-domain, typical)

1. **Initial drive-by** — P5 traverses full runway length at low speed, noting gross hazards (structural cracking, excursion debris, fluid spills, aircraft parts).
2. **Footwalk / detailed FOD sweep** — Second pass on foot or slow vehicle, systematic side-to-side pattern. Minimum: full length, full width to runway edge markers.
3. **Pavement condition assessment** — Visual check for: surface cracking or heaving, compacted deformation, FOD concentration zones, standing fluid (fuel, hydraulic fluid, retardant).
4. **Lighting check** — P4 or P5 confirms edge lights, threshold lights, TDZ lights are intact and not obstructed by debris.
5. **Documentation** — P5 photographs or sketches damage zones (no real coordinates; reference threshold end and distance from centerline in feet).

### 4.3 FOD removal

- Small FOD: collected by P5 team manually or with mechanical sweeper.
- Large debris (aircraft parts, blown tire): ARFF or specialist recovery — P5 coordinates hand-off.
- Fluid spill (fuel, oil): specialist spill response team; P5 confirms surface safe before FOD sweep can continue.
- P5 calls "FOD sweep complete, [condition summary]" to TWR before exiting.

### 4.4 Exit procedure

- P5 calls position clear: `"VEH-01, clear of RWY [designator]."`
- TWR acknowledges; surface returned to ATC control.
- GND may resume taxiway movements that were halted.

---

## 5. ATC–Airport Ops Coordination: Partial vs Full Closure

### 5.1 Full closure

- Entire RWY declared CLSD.
- All departures and arrivals on that designator halted.
- APP/APPROACH is notified by TWR to expect zero runway availability; must re-sequence inbound traffic to alternate RWY or hold.
- GND suspends all movement toward the RWY.
- NOTAM: `RWY [designator] CLSD`.

### 5.2 Partial closure (displaced threshold / shortened TORA/LDA)

- A defined portion of the RWY is unusable; remaining length may still be usable if it meets minima.
- **Decision authority:** P3 (Supervisor) in coordination with airport ops — they confirm available length meets the minimum for the aircraft mix expected.
- TWR issues restriction: `"RWY [designator], TORA/LDA [reduced distance]. Displaced threshold [distance] from original threshold."`
- NOTAM reflects partial closure limits.
- ATIS updated with reduced distances and displaced threshold information.
- Relevant performance criteria communicated to airline ops for weight/balance recalculation.

### 5.3 Coordination chain

```
TWR (P1) ←→ GND (P2)          [movement deconfliction, real-time]
TWR (P1) → Supervisor (P3)     [declaration + escalation]
P3 → Airport Operations        [NOTAMs, ARFF, airline ops notification]
P3 → APP / APPROACH            [traffic re-sequencing brief]
P3 ← AMO (P5)                  [damage report, sweep completion]
P3 ← AGL Tech (P4)             [lighting/ILS status confirmation]
P3 → TWR (P1)                  [reopen authorization]
```

All inter-agency comms during a closure incident are logged with timestamps. Voice loops are backed by text/datalink entries in the C2 system.

---

## 6. Criteria and Steps to Reopen

### 6.1 Minimum criteria (all must be met)

| # | Criterion | Confirmed by |
|---|---|---|
| 1 | Movement area clear of all personnel and vehicles | TWR visual + P5 verbal report |
| 2 | FOD sweep complete, no hazards remaining | P5 formal report to TWR |
| 3 | Surface structurally serviceable (no cracking/deformation posing risk) | P5 assessment; P3 accepts |
| 4 | All edge lights, threshold lights, TDZ lights serviceable | P4 confirmation |
| 5 | ILS localizer/glideslope (if ILS approaches planned) serviceable | P4 or ILS maintenance confirmation |
| 6 | ARFF / emergency services cleared the hot zone | ARFF IC confirmation to P3 |
| 7 | Any active investigation hold lifted | Accident investigation authority clearance to P3 |
| 8 | NOTAM cancellation queued | P3 / NOF ready to file |

> **Note:** Criteria 7 is the most common cause of extended closure. Runway may be structurally clear but held by safety investigators. P3 must not reopen against an investigation hold regardless of operational pressure.

### 6.2 Reopen authorization sequence

1. P5 calls FOD sweep complete and provides condition summary to TWR/P3.
2. P4 confirms AGL/ILS status (if applicable).
3. P3 receives all confirmations, checks investigation hold status, authorizes reopen.
4. P3 instructs P1/TWR: `"RWY [designator] serviceable, authorize reopening."`
5. TWR issues RWY available call internally and notifies APP: `"RWY [designator] available, resuming operations."`
6. NOF/P3 files NOTAM cancellation.
7. ATIS updated on next recording to remove closure advisory.
8. GND resumes normal movement toward RWY.

### 6.3 Partial-to-full restoration

- If initial reopen was partial, full restoration follows the same checklist applied to the remaining closed portion.
- Requires a second FOD sweep of the previously closed section.
- NOTAM updated (partial closure removed) before full operations resume.

---

## 7. Design Implications for the C2 System

These patterns should inform UI states and alert choreography:

| State | UI requirement |
|---|---|
| RWY declared CLSD | Immediate visual state change on movement area display. Redundant cue: color + icon + text label (not color alone — P1 may be colorblind). |
| FOD sweep in progress | Vehicle position visible on surface map; estimated sweep duration shown. P5 check-in points surfaced as timeline. |
| Awaiting investigation hold clearance | Distinct state from "operationally clear" — UI must not show RWY as ready-to-reopen while hold is active. |
| NOTAM queued but not yet filed | Warning indicator to P3; NOTAM filing is time-critical (10 min target). |
| Partial closure active | Movement area display shows available TORA/LDA numerically, not just a color zone. |
| Reopen criteria checklist | Checklist UI visible to P3; each criterion has explicit confirm/pending state. No auto-advance — each item requires human confirmation. |
| APP hold advisory | APP controller view must show RWY status and estimated reopen time without requiring inter-facility phone call. |

See `design-system/a11y-rules.md` and `domain/personas.md` for constraints on color, tap targets, and glanceability.

---

## 8. Glossary Terms Referenced

Cross-reference `domain/glossary.md` for full definitions:

- **FOD** — Foreign Object Debris/Damage; sweep procedures in §4
- **NOTAM** — Notice to Air Missions; issuance in §3
- **RWY** — Runway; designator conventions
- **TWR / GND / APP** — Tower, Ground, Approach control roles
- **ILS** — Instrument Landing System; servicability check in §6.1
- **ATIS** — Automatic Terminal Information Service; update steps in §3.4, §6.2
- **Movement Area** — ATC-controlled surface; entry clearance in §4.1
- **AGL** — Airfield Ground Lighting; P4 role in §4.2, §6.1
- **Stop Bar** — relevant to vehicle deconfliction during closure
- **METAR** — surface condition context (not directly in SOP flow but informs P5 assessment)

---

*Sources: ICAO Doc 9137 Part 1 (Airport Services Manual — Rescue and Fire Fighting), ICAO Annex 14 Vol I (Aerodrome Design and Operations), ICAO Annex 15 (Aeronautical Information Services), FAA Order 7110.65 (ATC), FAA AC 150/5200-18 (Airport Safety Self-Inspection), FAA AC 150/5370-2 (Operational Safety on Airports During Construction). All content is public domain. No internal SOPs reproduced.*
