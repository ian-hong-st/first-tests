# Voice & Tone

Copy rules for every UI surface in the airport C2 comms system. All designers, specs, and prototypes must follow this guide. When in doubt, check `domain/glossary.md` for standard ATC terminology before writing copy.

---

## Core principles

### 1. Terse, active voice

Controllers read under load. Every word must earn its place.

| ✗ Don't | ✓ Do |
|---------|------|
| The system is currently processing your request | Processing… |
| Please wait while data is being loaded | Loading flight data |
| You have successfully cleared the aircraft | OPS01 cleared |
| It is recommended that you contact the supervisor | Contact supervisor |

### 2. Unambiguous — one reading only

Ambiguity causes hesitation. Each string must have exactly one interpretation in context.

| ✗ Don't | ✓ Do |
|---------|------|
| Clear | Clear RWY 28L / Clear selection |
| Hold | Hold traffic / Hold short RWY 28L |
| Ready | RWY 28L ready / N-TEST ready for departure |
| Not available | RWY 28L closed / Freq 121.5 unmonitored |

Qualify every noun that could be ambiguous: `RWY 28L`, not `runway`; `121.5 MHz`, not `frequency`; `OPS01`, not `aircraft`.

### 3. No marketing language

This system is for safety operations, not consumer products. Banned register:

- Delight, seamless, powerful, intuitive, smart, easy
- We've, You've, Let's, Here's your…
- Any exclamation mark
- Any hedging: might, could, should be able to, may take a moment

### 4. Numbers and units always explicit

Never omit the unit. Never use approximations in operational copy.

| ✗ Don't | ✓ Do |
|---------|------|
| 12 miles | 12 NM |
| 35,000 feet | FL350 |
| Runway 25 left | RWY 25L |
| Wind 250, 15 | Wind 250° / 15 kt |
| Contact ground | Contact GND 121.9 MHz |

---

## ATC phraseology

Use standard phraseology (ICAO Doc 4444 / FAA 7110.65Z) when the UI string maps directly to a controller verbal action. Use plain language when describing system state or UI mechanics.

**Use standard phraseology for:**
- Clearance labels: `Cleared to land`, `Cleared for takeoff`, `Cleared through`
- Hold instructions: `Hold short RWY 28L`
- Traffic calls: `Traffic, 12 o'clock, 5 NM`
- Frequency handoffs: `Contact APP 119.1 MHz`

**Use plain language for:**
- System state: `Data link unavailable`, `Radar contact lost`
- UI mechanics: `Select aircraft`, `Filter by phase`, `Export log`
- Error and alert copy (see patterns below)

**Reference:** `domain/glossary.md` — check it before coining new ATC terms. Use only terms defined there or in ICAO/FAA public domain documents.

**Callsign conventions (all examples and mockups):**

| Type | Fixture |
|------|---------|
| Aircraft (generic) | `OPS01`, `OPS02` |
| Aircraft registration | `N-TEST`, `N-DEMO` |
| Ground vehicle | `VEH-01`, `VEH-02` |

Never use real airline ICAO codes, real registrations, or real flight numbers in any committed file.

---

## UI copy patterns

### Button labels

Verb + object. No articles. No punctuation.

| ✗ Don't | ✓ Do |
|---------|------|
| Submit | Declare emergency |
| OK | Confirm closure |
| Yes | Close RWY 28L |
| Cancel | Cancel — keep open |
| Click here to view | View log |

Destructive or irreversible actions: use a specific verb that names the consequence — `Close RWY`, `Silence alarm`, `End shift`. Never just `Confirm` or `Yes` for irreversible actions.

---

### Status indicators / badges

Single noun or short noun phrase. No verbs. No articles. Uppercase for critical states.

| State | Copy |
|-------|------|
| Runway open | `RWY 28L — OPEN` |
| Runway closed | `RWY 28L — CLOSED` |
| Emergency active | `EMERGENCY ACTIVE` |
| Standby | `Standby` |
| Monitoring | `Monitoring` |
| Data unavailable | `No data` |

Avoid: `Operational`, `Active status`, `In progress` (all ambiguous without context). Include the subject: `RWY 28L — CLOSED`, not just `CLOSED`.

---

### Alert and warning banners

**Severity prefix required.** Every banner must open with a fixed-vocabulary token so severity is recoverable from text alone — controllers may miss colour or icon under high load.

| Token | When to use |
|-------|-------------|
| `CRITICAL —` | Immediate safety consequence; action required now |
| `WARNING —` | Hazard active; action required before next operation |
| `ADVISORY —` | Awareness required; no immediate action needed |
| `INFO —` | Routine operational notice |

Format: `<TOKEN> <subject> <state or event>. <action in imperative>.`

| ✗ Don't | ✓ Do |
|---------|------|
| There is a problem with RWY 28L | `WARNING — RWY 28L ILS unserviceable. Use visual approach only.` |
| Emergency in progress | `CRITICAL — Emergency declared OPS01. All traffic hold.` |
| Maintenance scheduled | `ADVISORY — AGL maintenance RWY 10/28 0200–0400 UTC. Expect stop-bar outage.` |

Keep to ≤2 sentences: state + action. Recovery action must be in imperative form.

---

### Confirmation dialogs

**Body must state the consequence before the confirm button** for any irreversible or safety-consequential action.

Structure:
1. **Header:** action verb + subject (e.g. `Close RWY 28L`)
2. **Body:** consequence statement in present tense + scope
3. **Buttons:** specific confirm label + specific cancel label

| ✗ Don't | ✓ Do |
|---------|------|
| Are you sure? / Yes / No | Header: `Close RWY 28L` · Body: `This suspends all 28L operations and files a NOTAM. RFFS must confirm before reopen.` · `Close RWY` / `Keep open` |
| Confirm action? / OK / Cancel | Header: `Silence crash alarm` · Body: `Alarm will be muted for 60 s. RFFS response continues unaffected.` · `Silence 60 s` / `Keep sounding` |

Low-stakes confirmations (no safety consequence, reversible): short form is acceptable — header + two specific buttons, no body required.

---

### Error messages

**Structure:** what failed · whether transient or permanent · next action · escalation path if needed.

**Least-disclosure rule:** error copy must not expose internal system identifiers, backend component names, raw status codes, integration endpoint names, or any data the viewing persona is not cleared to see. If a technical detail is needed for diagnosis, it belongs in a log or debug channel — not in the UI string.

Format: `<Subject> unavailable. <Reason if safe to disclose>. <Action in imperative>.`

| Type | ✗ Don't | ✓ Do |
|------|---------|------|
| Transient | `AODB sync failed at node ATC-INT-03 (HTTP 503)` | `Flight data unavailable. Retrying. If persists >30 s, contact supervisor.` |
| Permanent | `Database connection refused: postgres://…` | `Strip data offline. Contact ATC Systems (ext. 4400).` |
| Input | `Invalid input` | `Callsign must be 3–7 characters (e.g. OPS01).` |
| Auth | `403 Forbidden` | `Access denied. Contact supervisor to verify role.` |

Transient errors: always state retry is automatic if it is, or give explicit retry instruction if it isn't.
Permanent errors: always give an escalation contact or path.

---

### Tooltip / hover text

Single sentence. Factual, no marketing. Completes the label — doesn't repeat it.

| Label | ✗ Don't | ✓ Do |
|-------|---------|------|
| ETL | Estimated time of landing for aircraft | Time pilot estimates wheels-down. Used to schedule RFFS positioning. |
| ATIS | Automatic Terminal Information Service | Recorded broadcast of current weather, active RWYs, and NOTAMs. Updated each significant change. |
| Hold short | | Aircraft must stop before the runway holding position marking. |

Keep under 20 words. If more context is needed, link to glossary.

---

### Empty states

What is empty and what to do about it — never just a graphic and "Nothing here yet."

Format: `No <items>. <Action or reason>.`

| ✗ Don't | ✓ Do |
|---------|------|
| Nothing to show | `No active emergencies.` |
| No data available yet | `No strip data. Check data link status or contact ATC Systems.` |
| Your queue is empty | `No pending clearances.` |
| Wow, such empty | `No traffic in sector. Monitor guard 121.5 MHz.` |

Safety-relevant empty states (no traffic, no emergencies): confirm the absence explicitly — "No active emergencies" is a positive safety statement, not a UI gap.

---

## Prohibited words and phrases

Never use these in UI copy:

| Category | Banned |
|----------|--------|
| Marketing | delight, seamless, powerful, intuitive, smart, easy, great, amazing, best, innovative |
| Hedging | might, could, may, should be able to, it appears, seems like, possibly, we think |
| Filler | please, just, simply, basically, actually, unfortunately |
| Vague states | in progress, processing, working on it, loading (without subject), available, ready (without subject) |
| Anthropomorphic | the system thinks, we detected, we recommend |
| Blame-shifting | something went wrong, an error occurred, there was a problem |

---

## Checklist — before committing copy to a spec

- [ ] Active voice and ≤12 words per label/button
- [ ] No ambiguous terms (qualified with subject, unit, and runway/freq where applicable)
- [ ] All example callsigns use fixtures: `OPS01`, `N-TEST`, `VEH-01`
- [ ] No real callsigns, registrations, or flight numbers
- [ ] No SOP verbatim quotes or FOUO/OFFICIAL-marked content
- [ ] Banners open with `CRITICAL —`, `WARNING —`, `ADVISORY —`, or `INFO —`
- [ ] Confirmation dialogs for irreversible actions include a consequence statement
- [ ] Error messages use no internal identifiers, status codes, or component names
- [ ] Error messages include either auto-retry note or explicit escalation path
- [ ] Numbers include units: `NM`, `kt`, `MHz`, `FL`, `ft`, `UTC`
- [ ] ATC terms checked against `domain/glossary.md`
- [ ] No prohibited words (see list above)
