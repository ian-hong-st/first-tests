---
feature: Aircraft Crash Emergency — ATC User Flow
role: Tower Controller (P1)
sources: research/role-atc-crash.md; research/aircraft-crash-sop.md
refs: FAA 7110.65Z §10; ICAO Doc 4444 §15; ICAO Doc 9137 Pt 1 & Pt 7; ICAO Annex 14 Vol 1 §9.2
updated: 2026-05-26
sensitivity: Public domain only — no real callsigns, no real coordinates
---

# ATC User Flow — Aircraft Crash Emergency

Flow covers Tower Controller (P1) from trigger through end states.
Labels are terse by design. See research docs for phraseology and decision detail.

Emergency phases follow ICAO Doc 9137 Pt 7:
**Local Standby** → **Full Emergency** → **Aircraft Accident** (one-way escalation during event).

---

```mermaid
flowchart TD

    %% ── TRIGGERS ──────────────────────────────────────────────────────
    T1([MAYDAY / PAN PAN received])
    T2([SQUAWK 7700 detected on radar])
    T3([Comms loss + no response 30 s])
    T4([Visual: smoke / fire / structural from cab])
    T5([Ground report: accident already occurred])

    %% ── D0: Prior declaration? ────────────────────────────────────────
    T1 & T2 & T3 --> D0
    T4 & T5 --> DACC

    D0{Emergency declared by pilot?}
    D0 -- Yes --> DPHASE
    D0 -- No  --> A0[ATC declares emergency on behalf of flight 7110.65Z §10-2-1]
    A0 --> DPHASE

    %% ── PHASE DECLARATION ─────────────────────────────────────────────
    DPHASE{Assess emergency phase}
    DPHASE -- Defect reported, accident unlikely --> PH1[PHASE: LOCAL STANDBY RFFS stands by threshold]
    DPHASE -- MAYDAY or hazardous defect --> PH2[PHASE: FULL EMERGENCY All RFFS deployed to RWY]
    DACC([Ground accident observed]) --> PH3[PHASE: AIRCRAFT ACCIDENT Crash alarm activated immediately]

    PH1 --> INIT
    PH2 --> INIT
    PH3 --> INIT_ACC

    %% ── INITIAL ACTIONS (in-flight path) ──────────────────────────────
    INIT[Confirm: aircraft type, POB, fuel — ATIS-F Pass ETL to RFFS]

    INIT --> PAR1

    subgraph PAR1 [Parallel — immediate]
        direction LR
        B1[Crash alarm → RFFS hotline: type / souls / fuel / phase / ETL]
        B2[Notify P3 Supervisor 'emergency declared' phase + RWY]
        B3[Distress traffic broadcast 'All stations… distress traffic in progress']
    end

    PAR1 --> D1

    %% ── INITIAL ACTIONS (ground accident path) ────────────────────────
    INIT_ACC[Crash alarm immediately Freeze all ground movement Advise all airborne: hold/divert]
    INIT_ACC --> PAR2

    subgraph PAR2 [Parallel — immediate]
        direction LR
        C1[Crash alarm → RFFS 'Accident occurred, RWY [XX]']
        C2[Notify P3 activate AEP]
        C3[Distress traffic broadcast]
    end

    PAR2 --> POST_LAND

    %% ── P3 NOTIFICATION CHAIN ─────────────────────────────────────────
    B2 -.->|P3 activates| AOC_CHAIN
    C2 -.->|P3 activates| AOC_CHAIN

    subgraph AOC_CHAIN [P3 activates — parallel to TWR actions]
        direction TB
        N1[P3 → AOC dedicated emergency line]
        N2[AOC activates AEP: medical / police / airport authority duty officer]
        N3[AOC opens emergency log]
        N1 --> N2 --> N3
    end

    %% ── COMMS CHECK ───────────────────────────────────────────────────
    D1{Radio comms with aircraft?}
    D1 -- Yes --> E1[Confirm squawk 7700 request souls + fuel]
    D1 -- No  --> E2[Transmit in-the-blind guard 121.5 + last freq Use squawk ident Y/N]
    E1 & E2 --> D2

    %% ── RUNWAY SELECTION ──────────────────────────────────────────────
    D2{Runway selection}
    D2 -- Pilot preference / windcheck OK --> D3
    D2 -- Wind/RFFS: alternate RWY --> F1[Coordinate alternate RWY with GND + AGL P4 verify PAPI/ILS live]
    F1 --> D3

    %% ── RUNWAY CLEAR? ─────────────────────────────────────────────────
    D3{RWY clear?}
    D3 -- No --> F2[GND clears RWY: hold-short / cancel T/O clearances]
    F2 --> D3
    D3 -- Yes --> G1

    %% ── APPROACH SEQUENCING ───────────────────────────────────────────
    G1[Notify APP + ACC/Center hold or divert inbounds request NOTAM for RWY closure]

    G1 --> D4

    D4{Inbound traffic conflict?}
    D4 -- Hold --> G2[Issue holding clearance pass ETL for delay estimate]
    D4 -- Divert --> G3[Coordinate alternate arrival pass squawk + freq]
    D4 -- Clear --> H1
    G2 & G3 --> H1

    %% ── RFFS POSITIONING ──────────────────────────────────────────────
    H1[RFFS vehicles: route via GND RFFS 3-min clock running receive 'in position' call]

    H1 --> H2[Issue landing clearance 'RWY [XX], wind XXX/XX, cleared to land, emergency equipment standing by']

    H2 --> D5

    %% ── AIRCRAFT ON GROUND ────────────────────────────────────────────
    D5{Aircraft status}
    D5 -- Normal/controlled landing --> I1[Clear RFFS to aircraft 'aircraft down RWY [XX], cleared to proceed']
    D5 -- Crash / off-RWY --> I2[Clear RFFS to crash site Protect movement area All traffic hold PHASE → AIRCRAFT ACCIDENT]
    D5 -- Go-around / abort --> J1[Re-sequence: reissue or coordinate divert]
    J1 --> D2

    I1 & I2 --> POST_LAND

    %% ── POST-LANDING ──────────────────────────────────────────────────
    POST_LAND[Declare RWY closed Notify APP + ACC/Center Update ATIS: 'RWY [XX] closed, emergency in progress']

    POST_LAND --> LOG[Log: emergency time / ground time / RFFS engagement time]

    LOG --> SPLIT

    SPLIT --> M1[Controller relief arranged by P3 written statement ≤2 h]
    SPLIT --> REOPEN

    %% ── TWR AUTHORITY HANDOFF ─────────────────────────────────────────
    I2 -.->|RFFS on scene — TWR retains airspace| SPLIT

    %% ── 5-STEP REOPEN GATE ────────────────────────────────────────────
    subgraph REOPEN [RWY reopen — sequential gate, P3 owns]
        direction TB
        R1["Step 1 — RFFS commander: scene clear, casualties evacuated, fire suppressed / no risk"]
        R2["Step 2 — P5 AMO: FOD walk, surface inspection, pavement + contamination check"]
        R3["Step 3 — P4 AGL Tech: edge / threshold / TDZ lights, stop bars, PAPI serviceable"]
        R4["Step 4 — P3 collects written confirmation: RFFS ✓  P5 ✓  P4 ✓ Authorises AOC to cancel NOTAMs"]
        R5["Step 5 — TWR receives AOC confirmation Reopens RWY"]
        R1 --> R2 --> R3 --> R4 --> R5
    end

    R5 --> END1[Broadcast: 'distress traffic ended' Release holds in sequence]
    END1 --> ATIS_UPDATE[Update ATIS — trailing action after TWR confirms open]
    ATIS_UPDATE --> END_OPS([End: normal ops resumed])

    M1 --> END_DEBRIEF([End: controller debrief])

    %% ── NOTE: AAIB/NTSB HOLD ──────────────────────────────────────────
    R1 -.->|Investigation hold: AAIB/NTSB may delay| R2

    %% ── COMMS PRIORITY (maintained throughout) ───────────────────────
    subgraph PRIO [TWR comms priority — throughout]
        direction TB
        PR1["1 — Emergency aircraft"]
        PR2["2 — RFFS / VEH-01"]
        PR3["3 — Conflicting traffic"]
        PR4["4 — All other traffic"]
    end

    %% ── STYLING ───────────────────────────────────────────────────────
    classDef trigger   fill:#1a1a2e,stroke:#4a9ede,color:#e0e0e0
    classDef phase_ls  fill:#2d2d00,stroke:#c8b400,color:#f5f5e0
    classDef phase_fe  fill:#2d1200,stroke:#f07800,color:#f5e8e0
    classDef phase_acc fill:#2d0000,stroke:#e03030,color:#ffe0e0
    classDef decision  fill:#1a1a1a,stroke:#f0a500,color:#f5f5f5
    classDef action    fill:#0d2b1a,stroke:#3dba6f,color:#e0e0e0
    classDef parallel  fill:#0a1f2e,stroke:#4a9ede,color:#ddeeff
    classDef reopen    fill:#1a0d2e,stroke:#9b59b6,color:#ede0ff
    classDef end_      fill:#0f1f0f,stroke:#3dba6f,color:#c0ffc0
    classDef comms     fill:#1a1a1a,stroke:#555,color:#aaa

    class T1,T2,T3,T4,T5,DACC trigger
    class PH1 phase_ls
    class PH2 phase_fe
    class PH3,I2 phase_acc
    class D0,DPHASE,D1,D2,D3,D4,D5 decision
    class A0,INIT,INIT_ACC,E1,E2,F1,F2,G1,G2,G3,H1,H2,I1,J1,POST_LAND,LOG,SPLIT,END1,ATIS_UPDATE,M1 action
    class B1,B2,B3,C1,C2,C3 parallel
    class R1,R2,R3,R4,R5 reopen
    class END_OPS,END_DEBRIEF end_
    class PR1,PR2,PR3,PR4 comms
```

---

## Emergency phases (ICAO Doc 9137 Pt 7)

| Phase | Condition | RFFS posture |
|-------|-----------|--------------|
| Local Standby | Defect reported; accident unlikely | Stands by at threshold |
| Full Emergency | MAYDAY or hazardous defect; accident probable | All resources deployed to RWY |
| Aircraft Accident | Accident has occurred | RFFS on scene; commander owns crash site |

Phase transitions are **one-way** during the event. Downgrade requires RFFS commander + AOC confirmation.

---

## Key decision points (cross-ref research/role-atc-crash.md §9)

| ID | Decision | Phase | Time pressure |
|----|----------|-------|---------------|
| D0 | Pilot-declared or ATC-declared? | Trigger | Immediate |
| DPHASE | Which emergency phase? | Trigger | Immediate |
| D1 | Radio comms intact? | Initial | Immediate |
| D2 | Which runway? | Initial | High |
| D3 | Runway clear? | Initial | High |
| D4 | Hold or divert inbounds? | Approach | Medium |
| D5 | Aircraft status on ground? | Landing | Immediate |
| REOPEN | All 5 sign-offs received? | Post-event | Low |

---

## Command authority split (post-RFFS arrival)

| Domain | Authority | Channel |
|--------|-----------|---------|
| Airspace + movement area traffic | TWR / GND / P3 | ATC radio frequencies |
| Crash site ground operations | RFFS commander | Crash/fire radio net + AOC |

TWR retains airspace authority throughout. RFFS commander owns the crash site. P3 is the coordination bridge.

---

## RWY reopen gate — all 5 must be logged before TWR can reopen

1. RFFS commander — scene clear
2. P5 AMO — FOD walk complete, surface clear
3. P4 AGL Tech — all lighting serviceable
4. P3 Supervisor — written confirmation from steps 1–3; authorises AOC to cancel NOTAMs
5. TWR — receives AOC confirmation; reopens RWY; ATIS update last

---

## End states

| State | Condition |
|-------|-----------|
| Normal ops resumed | All 5 reopen steps complete; ATIS updated |
| Extended closure | AAIB/NTSB site hold or unresolved AGL fault — P3 owns |
| Controller debrief | Mandatory after any emergency; written statement ≤2 h |

---

## Roles referenced

| ID | Role |
|----|------|
| P1 | Tower Controller (this flow's actor) |
| P2 | Ground Controller |
| P3 | Supervisor / Watch Manager |
| P4 | AGL Technician |
| P5 | AMO — Aircraft Maintenance Officer |
| AOC | Airport Operations Centre |
| RFFS | Rescue and Fire Fighting Service |
