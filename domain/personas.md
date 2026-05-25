# Personas

Composite personas built from research. No real names or identifying details. Update as research evolves.

> Synthesis source documents live in `research/`. If an entry below is derived from a specific interview, do **not** put the source ID here — keep that linkage in your local notes only.

---

## P1 — Tower Controller (TWR)

**Role:** Manages aircraft on active runways and in the immediate airport vicinity.
**Shift:** Rotating 8–10 hr shifts, 24/7 coverage. Peak fatigue: 04:00–06:00.
**Primary tasks:** Issue takeoff/landing clearances, coordinate runway crossings, monitor wake separation.
**Key stressors:** Concurrent demands during peak hours; rapid context switching across multiple aircraft.
**Accessibility considerations:**
- Operates under variable lighting (daylight to night with dimmed controls)
- High auditory load — visual alerts must not depend on sound alone
- Color blindness incidence in ATC workforce is non-trivial → never use color alone to convey state

## P2 — Ground Controller (GND)

**Role:** Manages aircraft and vehicle movement on taxiways and non-active surfaces.
**Shift:** Same as TWR.
**Primary tasks:** Taxi clearances, gate/stand coordination, vehicle movement deconfliction.
**Key stressors:** High volume of short-duration coordination calls; many parties (pilots, ramp, ops vehicles).
**Accessibility considerations:** Same as TWR. Often paired in the same room — shared display luminance matters.

## P3 — Supervisor / Watch Manager

**Role:** Oversees the operations floor; handles escalations, staffing, and inter-agency coordination.
**Shift:** Day-weighted, but on-call 24/7.
**Primary tasks:** Monitor overall flow, approve non-standard requests, liaise with airport ops/security/emergency services.
**Key stressors:** Decision-making under ambiguity; accountability for whole-floor outcomes.
**Accessibility considerations:** Often standing/walking — UI must support glance-from-distance scanning of overall state.

---

## Cross-cutting design implications

- **Redundant cues** — Every critical state change must be conveyed by at least two of: color, shape/icon, position, motion, text label.
- **Glanceability** — Information density is high; primary state must be readable in <500ms from 1m+ distance.
- **No modal blockers** — Controllers cannot be blocked by a dialog. Errors and confirmations must be inline, dismissible, and recoverable.
- **Fatigue-tolerant** — Avoid fine pointer targets (<40px) and dense visual hierarchies during overnight shifts.
