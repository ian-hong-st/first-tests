---
feature: Aircraft Crash Emergency — ATC User Flow
role: Tower Controller (P1)
source: research/role-atc-crash.md
refs: FAA 7110.65Z §10; ICAO Doc 4444 §15; ICAO Doc 9137 Pt 1
created: 2026-05-25
sensitivity: Public domain only — no real callsigns, no real coordinates
---

# ATC User Flow — Aircraft Crash Emergency

Flow covers Tower Controller (P1) from trigger through handoff/end states.
Labels are terse by design; see research doc for phraseology and decision detail.

---

```mermaid
flowchart TD

    %% ── TRIGGERS ──────────────────────────────────────────────────────
    T1([MAYDAY / PAN PAN received])
    T2([SQUAWK 7700 detected])
    T3([Loss of comms + no response 30 s])
    T4([Visual: smoke / fire / structural])

    T1 & T2 & T3 & T4 --> D0

    %% ── D0: Already declared? ─────────────────────────────────────────
    D0{Emergency\ndeclared\nby pilot?}
    D0 -- Yes --> A1
    D0 -- No  --> A0[ATC declares emergency\non behalf of flight\n7110.65Z §10-2-1]
    A0 --> A1

    %% ── PHASE 1: INITIAL ACTIONS (parallel) ───────────────────────────
    A1[Confirm: aircraft type,\nPOB, fuel — ATIS-F]

    A1 --> PAR1

    subgraph PAR1 [Immediate parallel actions]
        direction LR
        B1[Notify ARFF\ncrash phone — ATIS-F]
        B2[Notify Supervisor P3\n'emergency declared']
        B3[Broadcast distress traffic\n'All stations… distress\ntraffic in progress']
    end

    PAR1 --> D1

    %% ── D1: Comms intact? ─────────────────────────────────────────────
    D1{Radio comms\nwith aircraft?}
    D1 -- Yes --> C1[Confirm squawk 7700\nrequest souls + fuel]
    D1 -- No  --> C2[Transmit in-the-blind\nguard 121.5 + last freq\nuse squawk ident for Y/N]
    C1 & C2 --> D2

    %% ── D2: Runway assigned ───────────────────────────────────────────
    D2{Runway\nselection}
    D2 -- Pilot preference\nwindcheck OK --> D3
    D2 -- Wind / ARFF\nrequires alternate --> E1[Coordinate alternate RWY\nwith GND + AGL P4\nverify PAPI/ILS live]
    E1 --> D3

    %% ── D3: Runway clear? ─────────────────────────────────────────────
    D3{RWY clear?}
    D3 -- No --> E2[GND clears RWY:\nhold-short / cancel T/O\nclearances]
    E2 --> D3
    D3 -- Yes --> F1

    %% ── PHASE 2: APPROACH + SEQUENCING ────────────────────────────────
    F1[Notify APP + ACC/Center\nhold / divert inbounds]

    F1 --> D4

    D4{Inbound traffic\nconflict?}
    D4 -- Hold --> G1[Issue holding clearance\nto affected traffic]
    D4 -- Divert --> G2[Coordinate alternate\narrival; pass squawk + freq]
    D4 -- Clear --> H1
    G1 & G2 --> H1

    %% ── PHASE 3: FINAL APPROACH ───────────────────────────────────────
    H1[ARFF: coordinate\nvehicle routing via GND\nreceive 'in position' call]

    H1 --> H2[Issue landing clearance\n'RWY 25L, wind XXX/XX,\ncleared to land,\nemergency equipment\nstanding by']

    H2 --> D5

    %% ── D5: Aircraft on ground? ───────────────────────────────────────
    D5{Aircraft\nstatus on ground}
    D5 -- Normal landing --> I1[Clear ARFF to aircraft\n'aircraft down RWY 25L,\ncleared to proceed']
    D5 -- Crash / off-RWY --> I2[Clear ARFF to crash site\nprotect movement area\nall traffic hold]
    D5 -- Go-around / abort --> J1[Re-sequence:\nreissue clearance or\ncoordinate divert]
    J1 --> D2

    %% ── PHASE 4: POST-LANDING ─────────────────────────────────────────
    I1 & I2 --> K1

    K1[Declare RWY closed\nnotify APP + ACC/Center\nNOTAM via Supervisor]

    K1 --> K2[Log: emergency time,\nground time, ARFF\nengagement time]

    K2 --> D6

    %% ── D6: All-clear received? ───────────────────────────────────────
    D6{ARFF all-clear\nreceived?}
    D6 -- No --> K3[Maintain movement area\nprotection\nhold all traffic]
    K3 --> D6
    D6 -- Yes --> L1

    %% ── PHASE 5: RECOVERY ─────────────────────────────────────────────
    L1[P3 authorises airport ops\nAMO P5 FOD walk\nAGL P4 lighting check]

    L1 --> L2[Broadcast distress\ntraffic ended\n'All stations…']

    L2 --> L3[Resume operations\nNOTAM cancelled\nby Supervisor]

    L3 --> END1([Handoff: normal ops])

    K2 --> M1[Controller relief\narranged by P3\nwritten statement ≤2 h]
    M1 --> END2([Handoff: debrief])

    %% ── COMMS SIDEBAR ─────────────────────────────────────────────────
    subgraph COMMS [Comms priority — maintained throughout]
        direction TB
        P1_["1 — Emergency aircraft"]
        P2_["2 — ARFF / VEH-01"]
        P3_["3 — Conflicting traffic"]
        P4_["4 — All other traffic"]
    end

    %% ── STYLING ───────────────────────────────────────────────────────
    classDef trigger  fill:#1a1a2e,stroke:#4a9ede,color:#e0e0e0
    classDef decision fill:#2d1b00,stroke:#f0a500,color:#f5f5f5
    classDef action   fill:#0d2b1a,stroke:#3dba6f,color:#e0e0e0
    classDef end_     fill:#1a0d2e,stroke:#9b59b6,color:#e0e0e0
    classDef comms    fill:#1a1a1a,stroke:#666,color:#aaa

    class T1,T2,T3,T4 trigger
    class D0,D1,D2,D3,D4,D5,D6 decision
    class A0,A1,B1,B2,B3,C1,C2,E1,E2,F1,G1,G2,H1,H2,I1,I2,J1,K1,K2,K3,L1,L2,L3,M1 action
    class END1,END2 end_
    class P1_,P2_,P3_,P4_ comms
```

---

## Key decision points (cross-ref research/role-atc-crash.md §9)

| ID | Decision | Phase | Time pressure |
|----|----------|-------|---------------|
| D0 | Emergency declared by pilot? | Trigger | Immediate |
| D1 | Radio comms intact? | Initial | Immediate |
| D2 | Which runway? | Initial | High |
| D3 | Runway clear? | Initial | High |
| D4 | Hold or divert inbounds? | Approach | Medium |
| D5 | Aircraft status on ground? | Landing | Immediate |
| D6 | ARFF all-clear received? | Post-landing | Low |

## End states

| State | Condition |
|-------|-----------|
| Normal ops resumed | RWY cleared, NOTAM cancelled, traffic restored |
| Extended closure | Structural damage or investigation hold — P3 owns |
| Controller debrief | Mandatory after any emergency event |

## Roles referenced

| ID | Role |
|----|------|
| P1 | Tower Controller (this flow's actor) |
| P2 | Ground Controller |
| P3 | Supervisor / Watch Manager |
| P4 | AGL Technician |
| P5 | AMO — Aircraft Maintenance Officer |
