---
title: Ramp / Ground Coordinator — Aircraft Crash Emergency Duties
type: role-synthesis
scope: Emergency operations, ramp/ground coordination
method: Public-domain procedure synthesis (ICAO Annex 14, FAA AC 150/5200-31C, AEP frameworks)
date: 2026-Q2
synthesizer: Claude Code (claude-sonnet-4-6)
status: draft — pending SME review
---

# Ramp / Ground Coordinator — Aircraft Crash Emergency Duties

Synthesis of publicly documented duties and decision points for the ramp or ground coordinator role during an aircraft crash or major aircraft emergency. Intended audience: UX designers specifying C2 comms system screens and alert flows for this role.

All callsigns, vehicle IDs, and stand/gate references use project fixtures. No real airport names or operational geometry.

---

## Role context

The Ramp / Ground Coordinator (hereafter: **Ramp Coord**) sits between the ATC Ground Controller (P2) and the airline/handler operational staff on the apron. They hold a ramp frequency distinct from ATC ground frequency, though they may monitor both simultaneously. During normal operations they manage stand assignments, vehicle movements on the apron, and gate sequencing. During an aircraft emergency this role becomes the primary authority for everything **south of the hold-short line**.

They are not ARFF and not ATC. Their job is to clear the board so those two can work.

---

## Timeline of duties

### Phase 1 — Alert receipt and ground stop (0–2 min)

**Trigger:** Emergency declaration reaches Ramp Coord via any of:
- ATC Ground Controller broadcast (P2 calls "Ground Hold" on shared freq)
- Airport Operations Center / Supervisor (P3) direct call
- ARFF dispatch advisory
- Airline/handler station manager relaying a mayday

**Immediate actions (no decision gate — execute on any credible alert):**

1. Broadcast on ramp radio channel:
   > *"All stations, all stations — ramp ground stop, ramp ground stop. Stop all movement. Hold position. Acknowledge."*

2. Confirm with ATC Ground that a ground hold is in effect and request status:
   > *"Ground, [COORD-01], confirming ground hold — all ramp movement stopped, awaiting further."*

3. Start a mental (or logged) timer. Everything from here is time-stamped.

**Decision point 1 — Scope of the stop**

| Condition | Action |
|---|---|
| Emergency is on or near an active runway | Full ramp stop: all engines, all movement, all gates |
| Emergency is on a remote apron stand | Stop movement on that apron zone; adjacent zones continue under caution |
| Emergency aircraft is airborne / not yet landed | Stop movement; pre-position to clear ARFF corridor before landing |

---

### Phase 2 — Ramp isolation and accountability (2–8 min)

**Goal:** Know where every person and vehicle is. No surprises when ARFF rolls.

**Actions:**

1. **Vehicle accountability:** Call each vehicle on ramp freq by ID; log acknowledgement.
   > *"VEH-01, VEH-02, VEH-03 — confirm position and hold."*

2. **Personnel sweep:** Direct airline/handler supervisors to muster their teams at designated safe assembly points (outside the movement area or at gate entry points). This is not evacuation of the terminal — it is removal of personnel from the apron surface.

3. **Fueling abort:** Notify fueling supervisor to shut down active defueling/refueling operations on all stands. Aircraft connected to hydrant fueling require a physical disconnect before the aircraft can be moved. Flag any stands with incomplete disconnects — they constrain ARFF routing.

4. **Equipment clear-back:** Ground equipment (GPUs, stairs, catering lifts, baggage tugs) are to be pulled back to designated hardstands or equipment bays. Equipment left at a stand restricts vehicle access and visibility.

5. **Gate / stand status update:** Mark affected stands in the C2 system as CLOSED / EMERGENCY HOLD so inbound aircraft and pushback crews do not receive clearances there.

**Decision point 2 — Who has authority to move during the stop**

Only the Ramp Coord (with ATC Ground confirmation) may authorize any movement on the apron during a ground stop. No airline, handler, or fueler may self-authorize. Verbally confirm this over ramp freq.

---

### Phase 3 — ARFF corridor and emergency vehicle access (3–15 min, overlaps Phase 2)

ARFF vehicles operate under their own authority once the emergency is declared; the Ramp Coord's job is to ensure their path is physically clear, not to direct them.

**Actions:**

1. **Identify the ARFF route.** ARFF vehicles will take the shortest unobstructed path from the ARFF station to the incident. The Ramp Coord knows the current equipment positions on the apron; ARFF may not.

2. **Clear the corridor proactively.** Do not wait for ARFF to call and report a blocked path. Move equipment and vehicles out of the likely route before ARFF is rolling:
   > *"VEH-03 — clear Stand 7 taxilane immediately, move to east hardstand."*

3. **Coordinate gate / airbridge positions.** An extended jet bridge or airbridge arm can physically obstruct an ARFF access lane. Direct airline/handler staff to retract any bridges on stands adjacent to the ARFF route.

4. **Communicate confirmed route to ARFF IC.** Once the corridor is clear:
   > *"ARFF, [COORD-01] — Lane Echo between Stands 4 and 9 is clear. GPU at Stand 6 is retracted. Stand 7 taxilane is clear."*

5. **Hold all other traffic clear of the ARFF corridor** for the duration of active firefighting operations. Do not release until ARFF IC confirms stand-down.

**Decision point 3 — Aircraft blocking ARFF route**

If a parked aircraft (unoccupied, engines off) is obstructing the ARFF corridor, the Ramp Coord must weigh:
- Pushback takes 3–5 min minimum, requires tug crew, may conflict with fire suppression
- Leaving the aircraft in place forces ARFF to route around it (adds time)
- Default: report obstruction to ARFF IC and Ops Center immediately; let ARFF IC call it

Do not attempt to move an aircraft without: a tug crew confirmed in position, ATC ground clearance, and explicit agreement from ARFF IC that the delay is acceptable.

---

### Phase 4 — Airline and handler communications (ongoing from Phase 1)

The Ramp Coord is the bridge between the operational C2 layer (tower, ops, ARFF) and the commercial layer (airlines, ground handlers, fuelers, caterers).

**Notification sequence:**

| Recipient | Channel | Message |
|---|---|---|
| Airline station managers (all carriers on affected ramp zone) | Ramp radio or direct phone | Ground stop in effect, stand(s) affected, expected duration (if known) |
| Ground handling supervisor | Ramp radio | Personnel muster required, vehicle hold, equipment clear-back |
| Fueling supervisor | Direct phone / ramp radio | Abort all active fueling; report any incomplete disconnects |
| Catering / cargo supervisors | Direct phone | Stand-down, hold equipment at staging area |
| Airport Operations Center (P3) | Direct phone / C2 system | Status update: ramp stopped, ARFF corridor status, accountability status |

**Message discipline:** Keep ramp radio clear of non-essential traffic during active emergency. Compress status updates to: WHO — WHERE — STATUS.

> *"[COORD-01] to OPS01 — ramp stopped, all vehicles held, ARFF Lane Echo clear, 2 stands with fuel trucks still connected, awaiting disconnect."*

**Decision point 4 — Partial information**

Ramp Coord will often receive incomplete information in the first 2–5 minutes. Default behavior:
- **Stop first, clarify second.** A stopped ramp is never wrong during an active emergency.
- Do not delay the ground stop waiting for confirmation of severity.
- State uncertainty explicitly in comms: *"Stand by, awaiting ARFF status — ramp remains stopped."*
- Do not speculate on casualties or aircraft damage over ramp radio.

---

### Phase 5 — Sustained hold and recovery (15 min+)

**During the hold:**
- Maintain personnel accountability at muster points. Do not allow drift back to stands.
- Relay regular status updates to Ops Center / P3 (suggested: every 5 min or on any change).
- Receive and log all requests from airlines/handlers to move aircraft or equipment; queue for post-clearance release, do not approve during the hold.
- Monitor for secondary hazards: fuel spills, debris field expansion, weather changes affecting apron visibility.

**Return to operations:**
- Return-to-operations authority rests with: ARFF IC (fire/hazmat clear), Airport Ops (P3 or Ops Center), and ATC Ground (P2) jointly. Ramp Coord does not self-authorize ramp resumption.
- On receiving clearance, broadcast explicitly:
  > *"All stations — ramp ground stop is lifted. Resume normal operations. All movement requires standard coordination. [COORD-01] out."*
- Confirm stand statuses in the C2 system (re-open stands, remove EMERGENCY HOLD flags).
- Brief airline/handler supervisors on any stands that remain closed for investigation or ARFF standby.

---

## Summary of decision points

| # | Decision | Default | Escalate to |
|---|---|---|---|
| 1 | Scope of ground stop | Full stop for runway/ramp-adjacent incidents; zone stop for remote stands | Ops Center / P3 |
| 2 | Who can move during the stop | No one except Ramp Coord + ATC Ground authorization | ATC Ground (P2) |
| 3 | Aircraft blocking ARFF route | Report immediately; let ARFF IC decide on move vs. re-route | ARFF IC |
| 4 | Partial / conflicting information | Stop first, clarify second; never speculate on severity | Ops Center / P3 |
| 5 | Resuming operations | Never self-authorize; requires ARFF IC + Ops + ATC joint clearance | ARFF IC, P3, P2 |

---

## Key comms dependencies for C2 system design

1. **Ramp Coord needs simultaneous visibility of:**
   - ATC ground hold status (set/cleared)
   - ARFF unit status (en route / on scene / stand-down)
   - Per-stand status (occupied, equipment attached, ARFF route clear/blocked)
   - Personnel muster status per zone
   - Active fueling connections (safety risk if missed)

2. **Inbound flows the C2 system must surface to Ramp Coord:**
   - Emergency declaration (from ATC, ARFF, or Ops) with severity and location
   - ARFF route request or route confirmation
   - Stand-down / ramp resumption authorization (requires attribution — who cleared it)

3. **Outbound flows Ramp Coord needs to push:**
   - Ramp ground stop issued (timestamp, scope)
   - ARFF corridor status (clear / blocked, obstacle ID)
   - Accountability status (all vehicles/personnel held / outstanding units)
   - Escalation requests (e.g., aircraft blocking ARFF route)

4. **Latency sensitivity:** Stop broadcast and ARFF corridor status updates are time-critical (<30 s from event). Personnel accountability and airline notifications can tolerate 2–5 min.

---

## Fixture callsign reference for mockups

| Fixture | Represents |
|---|---|
| `COORD-01` | Ramp / Ground Coordinator |
| `OPS01` | Airport Operations Center / Supervisor (P3) |
| `VEH-01` … `VEH-05` | Ramp ground vehicles (tugs, fuel trucks, GPUs) |
| `N-TEST` | Emergency aircraft (fixture registration) |
| `GND` | ATC Ground Control frequency / position |
| `ARFF-1` | Lead ARFF vehicle / Incident Commander |

---

## Design implications for related specs

- **Alert priority:** Emergency declaration must interrupt any in-progress workflow on Ramp Coord's terminal — no modal that can be accidentally dismissed.
- **Stand status UI:** Need a fast way to mark a stand as EMERGENCY HOLD and visualize which stands have fuel connections attached.
- **Accountability widget:** A simple roll-call interface (vehicle IDs, tap to confirm held / unaccounted) would directly support Phase 2.
- **ARFF corridor overlay:** Visual overlay on the stand/apron layout showing the cleared vs. blocked lane status would reduce verbal coordination load.
- **Audit log:** All status changes and broadcasts must be auto-logged with timestamp and attributed to Ramp Coord for post-incident review.

---

*Cross-reference:* `domain/personas.md` (P2 Ground Controller, P3 Supervisor), `domain/glossary.md` (Movement Area, GND, ARFF, Stop Bar). Regulatory basis: ICAO Annex 14 Vol. I §9 (emergency planning), FAA AC 150/5200-31C (Airport Emergency Plan).
