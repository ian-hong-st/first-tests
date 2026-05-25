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

## P4 — Airfield Ground Lighting Technician (AGL Tech)

**Role:** Maintains and repairs airfield ground lighting (AGL) systems — runway edge lights, taxiway lighting, approach lighting, stop bars, and PAPI units.
**Shift:** Primarily scheduled maintenance windows (late-night to pre-dawn) to minimise traffic impact. On-call 24/7 for emergency light outages.
**Primary tasks:** Scheduled lamp inspection and replacement; fault diagnosis and repair; submitting NOTAMs for planned outages; coordinating movement area entry and exit with tower; confirming system operational status before runway reopening.
**Communication with tower:** Must obtain clearance before entering any active movement area. Reports unserviceable lights and estimated repair duration. Calls "clear of runway" on task completion. Uses ground frequency or a designated airfield ops frequency.
**Key stressors:** Working in darkness immediately adjacent to active runways; hearing protection worn at all times limits situational awareness; tight maintenance windows before first departure; pressure to vacate rapidly if traffic schedule changes.
**Accessibility considerations:**
- Vehicle-mounted radio — system display must remain legible through windshield and under work-light spillover.
- Comms are primarily voice; UI must surface tower clearances and hold instructions visually without requiring attention away from the airfield.
- Gloves worn in field — touchscreen interaction not reliable; prefer large tap targets or hardware controls.

## P5 — Airfield Maintenance Operative (AMO)

**Role:** Conducts routine airfield inspections, FOD checks, pavement surveys, and general-purpose maintenance on the movement area. Operates sweepers, line-marking equipment, and bird/wildlife dispersal vehicles.
**Shift:** Mandatory pre-ops inspection before first departure (typically 05:00–06:00 local). Otherwise day-weighted with on-call availability for reactive runway closures (FOD, bird strike, fluid spill).
**Primary tasks:** Pre-departure FOD walks and vehicle sweeps; pavement and surface condition reporting; wildlife hazard management; coordinating movement area entry/exit with tower; acting as second safety vehicle during AGL lighting maintenance on active runways.
**Communication with tower:** Same clearance procedures as P4. Typically calls on ground frequency for movement area entry; may also hold an airport ops radio channel simultaneously. Reports hazards (FOD, standing water, excursion debris, wildlife) to tower in real time.
**Key stressors:** Pre-ops time pressure to clear all runways before the first departure; working across all weather; monitoring two radio channels (ops + GND) concurrently; rapid handoff when runway must reopen.
**Accessibility considerations:**
- Operates in highly variable outdoor light — pre-dawn darkness, direct sunrise glare, fog, rain.
- Gloves and PPE standard — same touchscreen limitations as P4.
- Often multi-tasking (driving + radio + hazard observation) — UI must minimise interaction steps for status updates.

---

## Cross-cutting design implications

- **Redundant cues** — Every critical state change must be conveyed by at least two of: color, shape/icon, position, motion, text label.
- **Glanceability** — Information density is high; primary state must be readable in <500ms from 1m+ distance.
- **No modal blockers** — Controllers cannot be blocked by a dialog. Errors and confirmations must be inline, dismissible, and recoverable.
- **Fatigue-tolerant** — Avoid fine pointer targets (<40px) and dense visual hierarchies during overnight shifts.
- **Vehicle user context** — P4 and P5 interact via vehicle-mounted terminals or handheld devices. Assume gloves, variable outdoor lighting, and split attention (driving + radio). Minimum tap target 56px; prefer voice-confirmable actions; critical tower clearances must be visually prominent without requiring acknowledgement interaction.
