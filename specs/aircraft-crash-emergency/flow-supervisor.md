---
spec: aircraft-crash-emergency
diagram: flow-supervisor
persona: P3 — Supervisor / Watch Manager
status: Draft — source research files absent; gaps flagged for validation
last-updated: 2026-05-25
basis: Public-domain — ICAO Doc 4444 Ch.15 (Alerting Service), ICAO Annex 13, FAA Order 7110.65 Ch.10
---

# Supervisor Flow — Aircraft Crash Emergency

**Persona:** P3 Supervisor / Watch Manager (`domain/personas.md`)  
**Trigger:** Any credible report of aircraft crash on or near airport movement area.  
**Criticality:** Safety-critical. Every node is time-sensitive.  
**Scope:** From initial alert receipt through documentation close and investigator handoff.

> **Source gap:** `research/role-supervisor-crash.md` and `research/aircraft-crash-sop.md` do not yet exist.
> This diagram is derived from public-domain procedures only. Numbered gap annotations below identify every
> step that requires validation against local SOP before the spec is marked Approved.

---

## Flow

```mermaid
flowchart TD
    %% ① NOTIFICATION  ② ESCALATION DECISION
    A(["Alert received"]) --> B["Verify: a/c type · RWY / location · POB"]
    B --> C{"Crash confirmed?"}
    C -->|"No — precautionary"| D["Declare INCERFA<br/>Monitor freq · await update"]
    C -->|"Yes"| E["Declare DETRESFA<br/>Activate airport emergency plan"]
    D --> F{"Situation escalates?"}
    F -->|"Yes"| E
    F -->|"No"| SD(["Stand down — proceed to DOC"])

    %% ③ IMMEDIATE ACTIONS — parallel
    subgraph IMM ["③ IMMEDIATE — run in parallel"]
        G["Dispatch RFFS<br/>a/c type · RWY · POB estimate"]
        H["Close affected RWY<br/>Issue NOTAM"]
        I["Notify APP / adjacent sectors<br/>Hold or divert all inbounds"]
    end

    E --> G & H & I

    I --> J{"Off-airport?"}
    J -->|"Yes"| K["Notify police / SAR<br/>Provide last known position"]
    J -->|"No"| L["Confirm RFFS access route to scene"]

    %% ④ STAFF MANAGEMENT
    subgraph STAFF ["④ STAFF MANAGEMENT"]
        M["Assign dedicated crash comms controller"]
        N["Clear primary freq<br/>Restrict non-essential calls"]
        O{"Other a/c at immediate risk?"}
        P["Broadcast traffic info to affected a/c"]
        Q["Maintain normal service — other sectors"]
        R["Relieve active-sector controllers<br/>reduce cognitive load"]
        S["Brief relief: full situation handoff"]
        T{"Shift &lt; 2 hr remaining?"}
        U["Call in reserve staff"]
        V["Continue with current crew"]
        M --> N --> O
        O -->|"Yes"| P --> R
        O -->|"No"| Q --> R
        R --> S --> T
        T -->|"Yes"| U
        T -->|"No"| V
    end

    G & H & K & L --> M

    %% ⑤ COORDINATION — ongoing
    subgraph COORD ["⑤ COORDINATION — ongoing"]
        W["Liaise: airline ops / handling agent<br/>POB · cargo manifest"]
        X["Liaise: airport authority / security"]
        Y["Liaise: medical / hospital<br/>if mass casualty suspected"]
        W --> X --> Y
    end

    U & V --> W

    %% ⑥ DOCUMENTATION & CLOSE
    subgraph DOC ["⑥ DOCUMENTATION & CLOSE"]
        Z["Preserve ATC recordings<br/>Flag tapes · CPDLC / ACARS logs"]
        AA["Event log: time-stamp all actions · calls · decisions"]
        AB{"RWY clearance confirmed?"}
        AC["Maintain NOTAM · update RFFS / ops"]
        AD["Re-open RWY<br/>Coordinate APP traffic resumption"]
        AE["Hand off to accident investigator<br/>AIB / ICAO equivalent"]
        AF["Staff welfare check<br/>CISM referral if required"]
        AG(["Case closed"])
        Z --> AA --> AB
        AB -->|"No"| AC --> AB
        AB -->|"Yes"| AD --> AE --> AF --> AG
    end

    Y --> Z
    SD --> Z
```

---

## Gap annotations

Steps where the public-domain basis is uncertain or where local SOP is expected to override.
Validate each row against `research/role-supervisor-crash.md` and `research/aircraft-crash-sop.md`
before promoting this diagram to **Approved**.

| # | Node | What is assumed | Risk if assumption is wrong |
|---|------|-----------------|-----------------------------|
| G1 | **Verify (B)** | POB comes from airline ops or handling agent; may not be available at time of crash | Wrong POB passed to RFFS affects casualty planning |
| G2 | **INCERFA / DETRESFA threshold (C)** | Follows ICAO Doc 4444 Ch.15 definitions; local SOP may set a lower or higher bar for immediate DETRESFA | Under- or over-escalation |
| G3 | **Parallel notification sequence (E → G / H / I)** | RFFS, NOTAM, and APP notification are simultaneous; local SOP may mandate strict sequence with time limits (e.g., RFFS within 60 s) | Compliance / audit exposure |
| G4 | **Off-airport notification chain (K)** | Supervisor calls police / SAR directly; local SOP may require ARFF Chief or Airport Emergency Coordinator as intermediary | Wrong contact chain; delayed SAR response |
| G5 | **Crash comms controller assignment (M)** | Supervisor can pull any available controller; union rules or certification requirements may constrain who can be assigned | Under-qualified controller on crash freq |
| G6 | **Shift threshold for reserve call-in (T)** | "< 2 hr remaining" is assumed; local SOP may use a different trigger (hours, headcount, or role-specific) | Understaffing during extended incident |
| G7 | **Recording preservation steps (Z)** | System-level steps for flagging / locking tapes and CPDLC logs are jurisdiction-specific (AAIB / NTSB / ICAO Annex 13 Art. 5.12) | Chain-of-custody failure; investigation impact |
| G8 | **RWY reopening authority (AB → AD)** | Supervisor authorizes reopening; may require RFFS Chief, airport authority, or both | Premature reopening is a safety hazard |
| G9 | **Investigator handoff (AE)** | "AIB / ICAO equivalent" is a placeholder; correct body depends on jurisdiction (AAIB, NTSB, TSIB, etc.) and event classification | Wrong body contacted; delays formal investigation |
| G10 | **CISM referral (AF)** | Referral is supervisor-initiated; may be mandatory, voluntary, or require HR / medical authority approval | Staff welfare / duty-of-care exposure |
| G11 | **Media / public comms** | Not modeled; assumed handled by airport authority | Unsanctioned comms if supervisor is contacted directly on operational freq |

---

## Next steps

1. Create `research/role-supervisor-crash.md` (synthesis from supervisor interviews) and
   `research/aircraft-crash-sop.md` (redacted SOP analysis) — both currently absent.
2. Walk each G1–G11 gap against those documents; update nodes or add decision branches as needed.
3. Cross-check labels against `domain/glossary.md` for consistent terminology.
4. Once gaps resolved, update `status:` to `In review` and link from the feature spec.
