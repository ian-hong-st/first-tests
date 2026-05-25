---
study: ATC Role — Aircraft Crash Emergency
method: Desk research (public-domain sources)
sources: FAA Order 7110.65Z; ICAO Doc 4444 (PANS-ATM) §15; ICAO Doc 9137 Pt 1 (Airport Services Manual — Rescue & Fire Fighting); ICAO Annex 11; FAA AC 150/5200-31C (Airport Emergency Plan)
synthesizer: Claude Code (desk research, 2026-05-25)
sensitivity: Public domain only — no SOPs, no real callsigns, no real coordinates
---

# ATC Role During an Aircraft Crash Emergency

Authoritative reference for the design team. Captures duties, decision points, and standard phraseology for an Air Traffic Controller managing an aircraft crash emergency. All callsigns are project fixtures.

---

## 1. Triggering conditions

An emergency may be pilot-declared or ATC-detected. Either condition starts the same duty chain.

| Trigger | Signal | ATC action |
|---|---|---|
| Pilot declares MAYDAY | Radio call or SQUAWK 7700 | Accept declaration, begin emergency duties immediately |
| Pilot declares PAN PAN | Radio call | Same duties but urgency rather than distress category |
| ATC observes loss of radio + SQUAWK 7700 | Radar/transponder | Treat as emergency; attempt radio contact first |
| ATC observes no radio + SQUAWK 7600 | Transponder | Comms failure procedures (7110.65 §10-4); emergency may be co-occurring |
| Aircraft deviates from clearance without response | Radar observation | Attempt contact; if no response in (typical) 30 s, declare emergency on behalf of pilot |
| Visual cue from tower cab (smoke, fire, structural) | Direct observation | Declare emergency, notify ARFF immediately |

**ATC may declare an emergency on behalf of a flight** when circumstances clearly indicate one exists and the pilot has not declared. FAA 7110.65Z §10-2-1.

---

## 2. Initial declaration and notification sequence

### 2.1 Acknowledge / initiate the emergency

Controller duty: confirm the emergency category, aircraft type, persons on board (POB), and fuel load. If pilot is able to transmit:

> **OPS01:** "N-TEST, say souls on board and fuel remaining."
> **N-TEST:** "N-TEST, 6 souls, 2 hours fuel."

If pilot is unable to transmit, pass best-known figures to emergency services.

### 2.2 Squawk assignment / confirmation

Emergency squawk 7700 is retained unless radar identification is unambiguous on another code. Do not reassign without reason.

> "N-TEST, squawk seven thousand seven hundred, ident."

### 2.3 Notify ARFF (Aircraft Rescue and Fire Fighting)

**Immediate.** Use dedicated crash/emergency telephone hotline (direct line to ARFF station) — do not use voice radio for this initial call.

Minimum information passed (mnemonic **ATIS-F**):

- **A**ircraft type — e.g., `medium twin turboprop`
- **T**ailnumber/callsign — `N-TEST`
- **I**ntention / incident type — `engine fire, intending emergency landing RWY 25L`
- **S**ouls on board — `6`
- **F**uel on board — `2 hours` (converts to approx. volume on their end)

> "ARFF, Tower OPS01 — emergency, N-TEST, medium twin, 6 souls, 2 hours fuel, engine fire, intending landing RWY 25L, 3 minutes out."

Follow-up calls update ARFF as situation develops. ARFF positions vehicles; controller coordinates their movement area access with ground.

### 2.4 Notify the supervisor / Watch Manager

Concurrent with ARFF call. Supervisor (P3) assumes coordination of non-radio parties (airport ops, police, medical, airline ops) and activates the Airport Emergency Plan (AEP).

> "Supervisor, emergency declared — N-TEST, engine fire, 3 min to RWY 25L."

### 2.5 Notify adjacent facilities

- **Approach (APP):** If the aircraft is still on approach frequency, APP initiates handoff to Tower. If already on Tower, APP is notified so they can hold or divert their traffic feeding the affected runway.
- **Ground (GND):** Alert to clear the runway and hold all movement area traffic.
- **Area Control Centre (ACC/Center):** Notify if flight originated in their airspace or if the event will cause sector-level flow impact.

Notification may be by direct telephone (hotline) or intercom depending on facility layout.

---

## 3. Airspace and runway management

### 3.1 Clear the active runway

Ground controller clears the runway of all aircraft and vehicles. Tower issues hold-short instructions to any aircraft on final or rolling:

> "OPS02, hold position, emergency in progress."
> "OPS02, cancel takeoff clearance, emergency in progress, hold position."

If aircraft is already rolling and cannot stop:

> "OPS02, stop immediately if able, emergency vehicle entering runway."

### 3.2 Crash/distress traffic broadcast

When an emergency involves potential runway incursion or affects multiple frequencies, issue a broadcast on all affected frequencies and guard (121.5 MHz monitored as secondary):

> "All stations [facility name], distress traffic in progress." *(repeated once)*

This alerts all aircraft on frequency to standby and not transmit non-emergency communications.

After the emergency is resolved or controlled:

> "All stations [facility name], distress traffic ended." *(repeated once)*

### 3.3 Hold and divert inbound traffic

**Holding:** Issue holding clearance to aircraft on approach or in the terminal area that cannot be sequenced away from the affected runway.

> "N-DEMO, enter holding, [published hold fix or ATC-issued fix], expect further clearance in [time] minutes, due emergency in progress."

**Divert:** If the primary runway will be unavailable for extended period, coordinate alternates:

> "N-DEMO, divert to [alternate airport], [squawk code], contact [facility] on [frequency]. Emergency in progress at destination."

Use SQUAWK 0000 (or locally-assigned code) only if necessary; preserve 7700 for the emergency aircraft.

### 3.4 Open an alternate runway

Coordinate with Ground and AGL (P4) to verify the alternate runway's lighting and stop bars are serviceable. AGL tech enters movement area under ground clearance only. Tower verifies PAPI configuration for alternate runway before using it.

---

## 4. Coordination — role-by-role

### Tower (TWR — P1)

Primary controller for the emergency. Owns:
- Direct comms with N-TEST on guard or assigned frequency
- ARFF notification and crash phone
- Runway clearance
- Distress traffic broadcast
- Direct observation from cab

Decision points:
- **Which runway?** — confirm N-TEST's capability (e.g., gear-up landing = foam runway may be preferred by ARFF; accept pilot's preference unless safety requires override)
- **Wind direction** — may recommend alternate runway heading if crosswind on declared runway is limiting
- **PAPI/ILS** — confirm ILS/PAPI is live for the runway; alert approach if glideslope is unmonitored

### Approach (APP)

Owns:
- Sequencing of inbound traffic away from the affected runway
- Holding stacks if multiple aircraft need to wait
- Handoff of N-TEST to Tower (if not already on TWR frequency)

Phraseology — Approach handing off to Tower:

> "N-TEST, contact [Tower callsign] on [frequency], emergency acknowledged, they are expecting you."

If N-TEST cannot change frequency (partial comms failure), APP coordinates via landline and monitors guard.

### Ground (GND — P2)

Owns:
- Movement area clearance (all aircraft and vehicles hold)
- ARFF vehicle routing from station to position
- AGL tech (P4) and AMO (P5) entry/exit coordination

Ground issues ARFF a clearance just as with any vehicle:

> "VEH-01, ARFF, cross RWY 07, hold short RWY 25L, report in position."

Ground keeps a log of all vehicles on the movement area during the emergency.

### Supervisor / Watch Manager (P3)

Owns:
- Activating the Airport Emergency Plan
- Coordinating non-ATC parties: police, medical, airline duty manager, airport operations
- Staffing relief for controllers under high load
- Media / public affairs liaison (keeps controllers off that task)
- Declaring Airport Emergency (if airport authority threshold is met)

P3 does not transmit on ATC frequencies during the emergency unless taking over a position.

---

## 5. Communication with emergency services

Emergency services (fire, police, medical) do not communicate directly with ATC on standard ATC frequencies. Coordination is through:

1. **Crash phone / hotline** — direct ring-down to ARFF station; primary channel for initial and update calls
2. **Airport ops frequency** — ARFF vehicles and airport police may monitor a shared ops channel; GND may relay on this
3. **Landline / intercom** — Supervisor (P3) calls emergency coordination centre or EOC
4. **VHF Guard 121.5 MHz** — monitored as backup; not used for primary coordination

ARFF position confirmation call (from ARFF to ATC):

> "Tower, VEH-01 ARFF, in position, holding short RWY 25L threshold."

ATC acknowledgement:

> "VEH-01, Tower, roger, standby for landing."

When N-TEST touches down (or crashes):

> "VEH-01, Tower, aircraft down, RWY 25L, cleared to proceed."

---

## 6. Handoffs and frequency management

### If N-TEST loses radio contact

- Continue transmitting in the blind on last known frequency and guard
- Use squawk codes for yes/no confirmation: instruct N-TEST to squawk ident for "yes"
- Coordinate with Approach/Radar to track via transponder
- Notify ARFF of comms failure — ARFF positioning is now based on radar estimate, not pilot report

### Frequency priority during the emergency

| Priority | Traffic type | Action |
|---|---|---|
| 1 | N-TEST (emergency aircraft) | Maintain continuous monitoring; interrupt any other transmission |
| 2 | ARFF / VEH-01 | Respond within seconds; critical for timing |
| 3 | OPS02 (aircraft in immediate conflict) | Resolve conflict first, then hold |
| 4 | All other inbound / outbound | Hold, divert, or delay — acknowledge with distress traffic broadcast |

### Handoff from Approach to Tower

Standard handoff; Approach alerts Tower by crash phone or intercom, then transmits:

> "N-TEST, [Tower callsign], [frequency], they're expecting you."

Tower confirms:

> "N-TEST, [Tower callsign], [facility name] Tower, runway [RWY 25L], wind [direction/speed], cleared to land, emergency equipment standing by."

The phrase **"emergency equipment standing by"** is standard phraseology (ICAO Doc 4444 §12.3.1.2) and informs the crew that ARFF is positioned without adding alarm.

---

## 7. After the aircraft is on the ground

### 7.1 Immediate post-crash actions

- Confirm ARFF access — clear path from hold point to aircraft location
- Declare RWY 25L closed — notify APP and ACC/Center, issue NOTAM via supervisor
- Initiate movement area protection — all vehicles and aircraft hold until ARFF gives all-clear
- Begin logging: exact time of emergency declaration, time on ground, time of ARFF engagement (required for incident report)

### 7.2 Runway reopening

Controller does **not** reopen the runway. Sequence:
1. ARFF all-clear given to Supervisor (P3)
2. P3 authorises Airport Operations to inspect surface
3. AMO (P5) performs FOD walk and structural inspection
4. AGL Tech (P4) verifies lighting and stop bars
5. Supervisor issues clearance to Tower to resume operations
6. Tower NOTAMs cancelled (via NOTAM office, not directly by controller)

### 7.3 Controller relief and debrief

High-stress events trigger mandatory controller relief at the next practicable moment per local SOPs. Supervisor arranges relief; debriefed controller completes written statement within (typically) 2 hours.

---

## 8. Phraseology reference (quick lookup)

| Situation | Standard phraseology |
|---|---|
| Emergency aircraft landing clearance | `"N-TEST, [TWR callsign], RWY 25L, wind 250 degrees 12 knots, cleared to land, emergency equipment standing by."` |
| Distress traffic broadcast | `"All stations [facility], distress traffic in progress."` |
| Distress traffic ended | `"All stations [facility], distress traffic ended."` |
| Holding inbound aircraft | `"N-DEMO, hold [fix/pattern], expect further clearance [time], emergency in progress."` |
| Cancelling takeoff | `"OPS02, cancel takeoff clearance, emergency in progress, hold position."` |
| ARFF position confirmation | `"VEH-01, ARFF in position, holding short RWY 25L."` |
| Cleared ARFF to aircraft | `"VEH-01, aircraft down RWY 25L, cleared to proceed."` |
| ATC-declared emergency | `"N-TEST, ATC declaring emergency on your behalf, confirm souls on board and fuel."` |
| Requesting souls/fuel | `"N-TEST, say souls on board and fuel remaining."` |
| Squawk confirmation | `"N-TEST, squawk seven thousand seven hundred, ident."` |

---

## 9. Key decision points (design implications)

These are moments where the controller must act fast and where system support matters most. Flagged for the UI/comms design work.

| # | Decision point | Time pressure | Error if wrong |
|---|---|---|---|
| D1 | Which runway to assign | High (aircraft inbound) | Wrong headwind, wrong ARFF positioning |
| D2 | When to broadcast distress traffic | High | Other aircraft transmit over emergency; runway incursion |
| D3 | Which aircraft to hold vs. divert | Medium (minutes) | Stack conflict, fuel emergency for diverted aircraft |
| D4 | ARFF routing through movement area | High | Vehicle incursion on active runway |
| D5 | Comms failure — in-the-blind vs. squawk dialogue | High | Lost aircraft position; wrong ARFF timing |
| D6 | Runway reopening authorisation | Low (post-event) | Debris / damaged surface causes second incident |

---

## 10. Sources (public domain)

- **FAA Order 7110.65Z** — Air Traffic Control, Chapter 10 (Emergencies) and Chapter 3 (Radar). Public domain.
- **ICAO Doc 4444 PANS-ATM** — Chapter 15 (Abnormal/Emergency Situations). ICAO, public reference.
- **ICAO Annex 11** — Air Traffic Services. Standards for emergency notification.
- **ICAO Doc 9137 Part 1** — Airport Services Manual, Rescue and Fire Fighting. Defines ARFF coordination.
- **FAA AC 150/5200-31C** — Airport Emergency Plan. Defines AEP activation chain and coordination roles.

All phraseology is adapted from the above public sources. No internal SOPs included.
