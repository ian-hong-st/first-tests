---
title: Runway Incursion Alert — UX Research Brief
ticket: T-013
study-dates: Q2 2026
method: Public-domain synthesis (ICAO Doc 4444, ICAO Doc 9870, ICAO Annex 2, FAA Order 7110.65, CAST/ICAO CWRM)
synthesizer: Design team
participants: n/a (documentary review; no participant data)
sensitivity: No operational details, no real callsigns, no real coordinates
---

# Runway Incursion Alert — UX Research Brief

Purpose: ground the spec author in public-domain runway incursion standards and existing design system constraints so that T-013 decisions are evidence-based, not assumption-based.

This brief is **not** the spec. It feeds the spec at `specs/runway-incursion-alert/spec.md`.

All callsigns and identifiers are fixtures (`OPS01`, `N-TEST`, `VEH-01`). All timing values marked `(typical)` unless a source mandates the value.

---

## 1. What the project already knows

The following material from this repo is directly relevant to T-013:

| Source | Relevant content |
|---|---|
| `domain/glossary.md` | TCAS, TWR, GND, Movement Area, Stop Bar, SQUAWK — all relevant to incursion context |
| `domain/personas.md` | P1 (TWR), P2 (GND) are primary users; P3 (Supervisor) is a secondary recipient of escalated alerts |
| `design-system/a11y-rules.md` | Redundant-cue rule, contrast floors, audio-supplementary rule, no-modal-blocker rule |
| `design-system/components.md` | `AlertBanner` (severity stack, re-assert on persist), `ControllerActionButton` (56px, imperative verb, press-and-hold for destructive), `StatusBadge` (color+icon+label) |
| `design-system/tokens.md` | `status.alert` (#D9251E), `status.warning` (#E36B1F), `status.caution` (#D9A21E) map directly to ICAO severity tiers |
| `research/aircraft-crash-sop.md` | Phase model (Local Standby → Full Emergency → Aircraft Accident) establishes a precedent for one-way escalation — runway incursion alert states should follow the same pattern |

Key design precedents set by the crash emergency work:
- Phase states are **one-way escalations** during the event; downgrade only after formal clearance
- TWR owns initial declaration; P3 is notified and escalates
- All parties must share a **common phase state** — not separate views per role

---

## 2. ICAO runway incursion categories

Source: ICAO Doc 9870 (Manual on the Prevention of Runway Incursions) and ICAO Annex 2.

A **runway incursion** is any occurrence at an aerodrome involving the incorrect presence of an aircraft, vehicle, or person on the protected area of a surface designated for the landing and takeoff of aircraft.

ICAO classifies incursions into four severity categories:

### Category A — Serious incident
Separation was critically reduced. Collision was barely avoided. Immediate emergency evasive action was required by at least one aircraft.

**UX implication:** Highest urgency. Must interrupt in progress workflows. Alert must persist until explicitly acknowledged by TWR. Audio mandatory (cannot be pre-muted). Re-asserts if dismissed without formal acknowledgement.

### Category B — Significant incident
Significant potential for collision. May have required evasive action. Ample time and/or distance was NOT available.

**UX implication:** High urgency — one tier below A. TWR must acknowledge. Should appear in alert tray and push to P3 simultaneously. Banner re-asserts on 60s cycle if unacknowledged (per `AlertBanner` rules).

### Category C — Incident
Ample time and/or distance was available to avoid a collision.

**UX implication:** Warning-tier (orange `status.warning`). Does not interrupt workflow. Should appear in alert tray and be logged. Acknowledgement required but not time-critical.

### Category D — Marginal
Little or no risk of collision but not compliant with applicable regulations and requirements.

**UX implication:** Caution-tier (amber `status.caution`). Informational. Advisory alert only. Logs for supervisor review. No audio by default.

### Summary mapping to design tokens

| ICAO Category | Severity tier | Token | Audio default |
|---|---|---|---|
| A | Alert | `status.alert` | On, cannot pre-mute |
| B | Warning | `status.warning` | On, can mute per-session |
| C | Caution | `status.caution` | Off by default |
| D | Advisory | `status.advisory` | Off |

> ICAO categories are assigned **post-event** by the safety investigation team, not in real time. The system cannot know the ICAO category at time of alert — it must map detected severity (from ATC/SMR sensor data or controller input) to the closest tier. Spec must clarify the detection input and how category mapping is decided. See §4 open questions.

---

## 3. Controller workflow: detection to recovery

Based on public-domain ICAO Doc 4444 Ch. 7 and CAST/ICAO CWRM (Runway Safety Guidance):

### Detection phase
- Detection can be: (a) automatic — Surface Movement Radar (SMR) or RWSL system trigger; (b) visual — controller observes; (c) reported — pilot or vehicle operator calls in.
- System must handle all three sources and indicate source to controller (so they know whether to trust the sensor or seek visual confirmation).

### Alert phase (TWR primary)
1. Alert presented to TWR (P1) — occupies primary attention area
2. TWR assesses — manual confirmation step if source is automatic (controller is still the authority)
3. TWR issues stop/go-around instruction to affected aircraft/vehicle
4. TWR notifies GND (P2) to hold all movement on affected surfaces
5. System records timestamp of TWR acknowledgement

### Coordination handoff
- If incursion escalates or involves vehicles, GND (P2) takes joint ownership
- Supervisor (P3) is notified of Category A/B; their view shows aggregate state
- Coordination handoff should mirror the crash SOP model: explicit "transfer responsibility" action, not implicit

### Recovery phase
- Runway declared clear by TWR after visual confirmation and/or ARFF clearance (for Category A)
- Stop bars extinguished (AGL Tech P4 may be required if failure caused the incursion)
- NOTAM issued if runway was operationally affected — P3 initiates via NOF
- System returns to normal state only after TWR explicitly closes the event
- Event log preserved for safety investigation (ICAO category assigned later)

---

## 4. Key design questions (open for spec author)

These are unanswered by public-domain research and need SME input or design decisions:

1. **Detection input source** — Does this system receive real-time SMR/RWSL feed, or is detection always controller-initiated? The answer changes the alert trigger model fundamentally.

2. **ICAO category at runtime** — System cannot assign ICAO category in real time (it's a post-event label). What severity tier does the system emit at alert time — a calculated risk level, or a controller-declared level? Who sets it?

3. **False-alarm rate and cry-wolf effect** — High SMR false-positive rates are a documented safety risk (controllers habituate and begin dismissing alerts). Does the spec need a false-alarm-dismissal flow that doesn't look identical to a real acknowledgement?

4. **Multi-runway airports** — Can multiple incursion alerts fire simultaneously on different runways? The spec needs to define how the alert tray handles concurrent alerts without hiding the older one.

5. **Handoff to GND** — Is the coordination handoff from TWR to GND a system action, a manual action, or both? Should both positions show the same alert state, or different role-specific views?

6. **Recovery gate criteria** — What conditions must be met before the system allows TWR to close the event? (Cf. crash SOP: runway reopen required ARFF clearance + TDZ light serviceability.) Does runway incursion have equivalent formal criteria?

7. **Stop bar integration** — If AGL stop bars were a factor, does the system surface stop bar status during the event? Relevant for P4 involvement.

8. **Event log access** — Who can access the event log post-incident? Safety investigation teams need it; is that an in-system or out-of-system handoff?

---

## 5. Recommended UI patterns

Based on existing design system + domain knowledge:

### Alert presentation (Category A/B)
Use `AlertBanner` stacked by severity (already defined in `components.md`).
- Category A banner: `status.alert` color, unique icon (⚠ + runway symbol), text `RUNWAY INCURSION — [RWY ID]`
- Category B: same pattern, `status.warning` color
- Both must re-assert after 60s if unacknowledged (per `AlertBanner` re-assert rule)
- Audio: alerting tone paired with banner; never as sole cue

### Acknowledgement action
Use `ControllerActionButton` (56px, imperative label: `ACKNOWLEDGE`).
- For Category A: require press-and-hold (300ms) to confirm — same pattern as destructive actions, to prevent accidental dismissal under stress
- After acknowledgement: banner persists in a "acknowledged, not resolved" state (different visual treatment — e.g. dim border, clock showing time since acknowledge)

### Status display during event
- Affected runway shown in a persistent status panel with `StatusBadge` (color + icon + label: `INCURSION`)
- Shows: affected runway ID, detection source, time elapsed since detection, TWR acknowledgement status, GND notification status
- P3 view: same data, read-only, with escalation button

### Coordination display
- Explicit "NOTIFY GND" action for TWR — not automatic, since TWR is the authority
- GND position shows a secondary banner: `HOLD — INCURSION ON [RWY ID]` in `status.warning`
- Both positions see the same event clock

### Recovery
- `CLEAR EVENT` button only becomes enabled when TWR confirms runway clear (checkbox or acknowledgement gate)
- Closing the event generates a system log entry with timestamp, category tier used, and all acknowledgement events
- State returns to `status.normal` for that runway only after explicit close

---

## 6. Constraints and risks

### Safety constraints
- **No auto-dismiss.** Category A/B alerts must require explicit controller action. Never time-out and self-clear.
- **No modal blockers.** Incursion alert must not block the primary radar/traffic display. Use persistent banner, not overlay.
- **Controller is authority.** System presents; controller decides. No automatic instructions to aircraft.

### Accessibility constraints (from `a11y-rules.md`)
- Redundant cues required: color + icon + text on every alert state
- Audio supplementary only — visual state must be fully parseable silently
- No flashing element > 3 Hz on the alert indicator (seizure risk)
- Target size ≥ 56px for ACKNOWLEDGE button (primary action)
- `aria-live="assertive"` on Category A/B alert banners; `aria-live="polite"` for C/D

### Fatigue/human factors risks
- **Cry-wolf habituation** — if false-alarm rate is high, controllers will begin ignoring alerts. Spec should address source credibility display and false-alarm flow.
- **Overnight shift degradation** — alert contrast must not be affected by the auto-dim setting (per `a11y-rules.md`: "Critical alerts maintain full contrast regardless of dimming")
- **Concurrent alert overload** — multiple simultaneous alerts from different sources are a known ATC stressor. Alert tray ordering and visual grouping are critical.

### Domain constraints
- ICAO category A–D are **investigative labels**, not operational commands. The system should not label an in-progress event with an ICAO category — it should use operational severity tiers that map to ICAO post-hoc.
- TWR retains authority over runway state at all times. System state must follow TWR declaration, not override it.

---

## 7. Suggested next steps for spec author

1. Resolve open question #1 (detection source) with the engineering/data team before writing the trigger model
2. Confirm with TWR SME whether press-and-hold acknowledgement is acceptable under workload conditions, or if a quicker gesture is needed
3. Run `heuristic-review` skill on the spec draft before marking ready
4. Cross-reference with crash SOP spec (T-009/T-010 area) — phase model and recovery gate patterns should be consistent
