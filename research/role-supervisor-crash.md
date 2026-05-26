---
study-type: domain-knowledge synthesis
scope: Supervisor / Watch Manager duties — aircraft crash emergency
method: Synthesis from public-domain regulations (ICAO Annex 11, ICAO Doc 9137, ICAO Doc 4444, FAA Order JO 7110.65W, ICAO Annex 13)
quarter: 2026-Q2
synthesizer: Claude Code (claude-sonnet-4-6)
status: draft — pending SME review
---

# Role Study: Supervisor / Watch Manager — Aircraft Crash Emergency

Companion to persona **P3** (`domain/personas.md`). Covers the decision points and duties that fall exclusively to the Supervisor role during and after an aircraft crash on or near the movement area.

> **Scope boundary:** This doc covers the ATC Supervisor's role only. Airport Emergency Coordinator (AEC), RFFS, police, and airline crash coordinator duties are referenced where they interface with ATC, not described in full.

---

## 1. Emergency Classification — First Decision Point

The Supervisor's first and most consequential decision is **which emergency category applies**, because this determines which notification chains fire and at what speed.

| Category | Trigger | ATC action |
|---|---|---|
| **Local Standby** | Aircraft reports defect but no confirmed crash risk | RFFS on standby; no airport closure |
| **Full Emergency** | Aircraft declares emergency (MAYDAY); crash not confirmed | RFFS deploy to runway threshold; airport authority notified |
| **Aircraft Accident** | Confirmed crash on or off airport | Full AEP activation; airport closure likely |
| **Accident off airport** | Crash outside airport boundary | Coordinate with civil authorities; airport may remain open |

**ICAO reference:** ICAO Doc 9137 Part 7 (Airport Emergency Planning), Section 2 — Emergency categories and activation levels.

If classification is ambiguous (e.g., aircraft stops responding but no visual confirmation), the Supervisor defaults to the **higher category** until downgraded. Under-calling the emergency has been a causal factor in accident investigations (ICAO CAST/ISASI precedents).

---

## 2. Immediate Supervisory Notifications (0–5 min)

These must occur in parallel, not sequentially. In most ANSPs, the Supervisor holds a **crash phone / direct hotline** to the Airport Emergency Coordinator that triggers cascade notifications automatically.

### Supervisor's direct notification list

| Recipient | Method | Note |
|---|---|---|
| **RFFS / ARFF** | Direct hotline or tower crash phone | Often initiated by TWR Controller simultaneously; Supervisor confirms |
| **Airport Emergency Coordinator (AEC)** | Crash phone / dedicated line | AEC activates the Airport Emergency Plan (AEP) |
| **Adjacent ATC units (APP, ACC)** | Landline / inter-unit coordination line | Stop traffic; hold inbounds; re-route departures |
| **ANSP Duty Manager / Area Manager** | Phone | First call in ANSP management chain |
| **Police** | Emergency line or AEP cascade | Often handled by AEC; Supervisor may initiate direct if no AEC contact |
| **Airline Operations Centre (AOC)** | Published AOC emergency number | For the airline of the accident aircraft only |
| **ATIS** | Update or suspend broadcast | Notify pilots of airport status; do not include accident detail |

**What NOT to say on any external channel:** Aircraft registration, flight number, number of casualties, or cause speculation. Factual status only: `"Aircraft accident, [RWY XX] closed, AEP activated."`

### ANSP internal escalation (first 15 min)

```
TWR/GND Controller
       ↓ (immediate verbal)
Supervisor / Watch Manager          ← this document's scope
       ↓
ANSP Duty Manager / Shift Controller-in-Charge
       ↓
ANSP Regional / Area Manager
       ↓
ANSP Safety / Occurrence Manager
       ↓
Civil Aviation Authority (CAA / FAA / CASA etc.) — mandatory occurrence report
       ↓
National Accident Investigation Board (AIB / AAIB / NTSB equivalent)
```

Most ANSPs require the Supervisor to make the first call to the Duty Manager **within 5 minutes** of confirmed accident. The Duty Manager escalates upward; the Supervisor does not need to call every level simultaneously.

---

## 3. Ongoing Coordination — Airport Authority and Emergency Services

Once the AEP is active, the Supervisor's coordination role shifts from notification to **operational interface**: keeping ATC integrated with the response while maintaining safe handling of all other traffic.

### Runway and airspace decisions

- **Runway closure:** Formally declared by the Supervisor (tower) and issued as a NOTAM by the Airport Authority or ANSP publications office. The Supervisor initiates the request; NOTAM issuance is not solely the Supervisor's action.
- **Airspace restriction:** Supervisor coordinates with APP/ACC to implement holding, diversions, or a temporary restricted area (TRA) over the accident site if required for emergency aircraft operations (e.g., medical helicopters).
- **Other runways:** If alternate runways remain operational, Supervisor determines whether continued operations are compatible with emergency vehicle access and sight lines. This is a joint call with the AEC.

### Emergency services interface

- RFFS is autonomous once deployed — the Supervisor does not direct firefighting. The interface is **movement area access**: RFFS vehicles need runway/taxiway crossing clearances; the Supervisor ensures the active controller continues to issue these safely.
- Police cordoning: Airport authority leads; Supervisor provides location data (crash site relative to runway geometry, taxiway identifiers) using fixture-safe terms, not live callsigns.
- Medical evacuation helicopters: If a landing area must be designated, Supervisor coordinates with APP and issues clearances. The accident site itself is not typically usable as an LZ — a remote parking area or declared LZ is pre-designated in the AEP.

### Liaison to Emergency Coordination Centre (ECC)

Many airports activate a physical ECC (or Emergency Operations Centre). The Supervisor may need to **dispatch a controller liaison** to the ECC to provide real-time ATC status. This person must be:
- Not the controller currently working any active frequency
- Briefed on what ATC can/cannot disclose
- Equipped with a radio to maintain back-channel contact with the tower

---

## 4. Staff Relief and Rostering During Prolonged Events

### Immediate relief (first 30 min)

Controllers working the affected frequency at the time of the accident must be relieved **at the earliest safe opportunity** — not immediately if that would disrupt a critical phase of ongoing traffic handling, but within 30 minutes as a target. Regulatory basis: ICAO Doc 4444 and most national ANSP fatigue rules recognize that trauma exposure impairs ongoing performance.

**Relief sequence:**
1. Supervisor assesses whether traffic allows safe handover.
2. A qualified relief controller takes the position.
3. Affected controller is stood down — not reassigned to other positions during the same event.
4. Affected controller's details are logged (name, position, time of relief) for investigation purposes.

The Supervisor should not attempt to cover a position themselves during an active emergency — their coordination role requires full attention.

### Watch handover during a prolonged event

If the event spans a shift boundary:
- Outgoing Supervisor prepares a written event summary covering: accident status, positions affected, notifications made, recordings preserved, staff relieved, agencies contacted.
- Incoming Supervisor receives a formal briefing — verbal handover alone is insufficient during an active occurrence investigation.
- The tower log is the authoritative record; verbal briefing supplements, does not replace it.
- ANSP Duty Manager is notified of each handover during the event; they maintain oversight continuity.

### Fatigue and welfare

- Regulatory rest minima still apply. Controllers who were directly involved cannot be held on-duty indefinitely.
- **CISM (Critical Incident Stress Management):** The Supervisor is typically responsible for initiating a CISM referral for all staff who were on duty. In most ANSPs, this is a mandatory step, not optional. The Supervisor notifies the ANSP Duty Manager, who activates the CISM team.
- **Peer support:** Some ANSPs have a dedicated peer support program separate from CISM. The Supervisor should activate both if available.
- Keep a log of who was on duty, at which position, for what duration — investigators will require this.

---

## 5. Documentation and Reporting Obligations

This is the area where Supervisors most commonly face process failures under investigation pressure. The standard applies even when operational demands are high.

### Contemporaneous tower log

The Supervisor must ensure (and personally contribute to) the **tower log** capturing:
- Time of first notification from controller
- Exact wording of emergency declaration (if from pilot) or first observation
- Each external notification made (recipient, time, method)
- Runway closures and times
- Traffic diversions initiated
- Staff reliefs (who, what position, what time)
- Any deviations from standard procedure, with reason

Log entries must be made in real time, not reconstructed afterward. Reconstruction is permissible only for filling gaps, and must be clearly labeled as reconstructed.

### Recording preservation

ATC voice recordings, radar data, and data link records must be **immediately preserved**. In most systems this means:

1. Supervisor instructs the technical/systems team to flag the relevant time window for preservation.
2. Normal overwrite schedules (typically 30 days rolling) must be suspended for flagged recordings.
3. No playback of recordings for any purpose other than operational necessity until investigators have taken custody.

**ICAO Annex 13 requirement:** Recordings must be preserved for a minimum of 60 days after an accident, and indefinitely once an investigation is opened. Destruction of recordings constitutes obstruction in most jurisdictions.

### Mandatory occurrence reporting timelines

| Report | Recipient | Typical timeline |
|---|---|---|
| Initial occurrence notification | ANSP Duty Manager | Within 5 min of confirmed accident |
| ANSP internal occurrence report | ANSP Safety / SMS team | Within 2 hours (typical national requirement) |
| Mandatory occurrence report (MOR) | Civil Aviation Authority | Within 72 hours (EU/ICAO); within 2 hours for accidents with fatalities in some jurisdictions |
| Preliminary factual report | Accident Investigation Board | As requested — investigators take the lead |

The Supervisor drafts or contributes to the ANSP internal occurrence report. They are not the primary author of the MOR (typically the ANSP Safety Manager), but must provide the factual record.

### What the Supervisor writes — and what they do not

The Supervisor's written record covers **observable facts and actions taken**. It does not include:
- Cause speculation ("I think the aircraft stalled because…")
- Assessment of pilot competence
- Any statement that could constitute an admission of ATC error (refer to ANSP legal counsel for any such questions)
- Personally identifying information about crew members (use fixture terms: `pilot-in-command`, `first officer`)

---

## 6. Summary Decision Map

```
CRASH CONFIRMED
       │
       ▼
[1] Classify emergency — Full Emergency or Aircraft Accident?
       │
       ▼
[2] Notify RFFS, AEC, adjacent ATC, ANSP Duty Manager (parallel, < 5 min)
       │
       ▼
[3] Close affected runway — coordinate NOTAM with airport authority
       │
       ▼
[4] Assess other traffic — hold, divert, or continue on alternate RWY?
       │
       ▼
[5] Relieve affected controllers (< 30 min)
       │
       ▼
[6] Preserve recordings — notify technical team immediately
       │
       ▼
[7] Dispatch ECC liaison if ECC activated
       │
       ▼
[8] Maintain tower log — contemporaneous, factual
       │
       ▼
[9] Initiate CISM referral for affected staff
       │
       ▼
[10] Prepare shift handover brief if event spans watch boundary
       │
       ▼
[11] Contribute to ANSP occurrence report (within 2 hr)
```

---

## Cross-references

- Persona P3 (Supervisor/Watch Manager): `domain/personas.md`
- AEP terminology: `domain/glossary.md` — add `AEP`, `RFFS`, `ECC`, `CISM` if not present
- ICAO Doc 9137 Part 7 — Airport Emergency Planning (public document, link don't paste)
- ICAO Annex 13 — Aircraft Accident and Incident Investigation
- FAA Order JO 7110.65W, Chapter 10 — Emergencies
- FAA Order JO 7210.3 — Facility Administration, Chapter 2 — Occurrence Reporting

---

## Open questions for SME review

- [ ] Does the local AEP assign the NOTAM issuance role to ATC or the Airport Authority? (varies by country and airport)
- [ ] What is the exact MOR timeline required by the relevant CAA for this jurisdiction?
- [ ] Is there a designated ECC at this airport, and does it require a controller liaison position?
- [ ] Which CISM framework is in use — ICISF-based or internal ANSP program?
- [ ] Does the ANSP require the Supervisor to provide a personal written statement separate from the tower log?
