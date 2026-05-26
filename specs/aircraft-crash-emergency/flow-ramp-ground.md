# User Flow — Ramp/Ground Coordinator: Aircraft Crash Emergency

**Status:** Draft
**Owner:** —
**Last updated:** 2026-05-25
**Primary user:** Ramp/Ground Coordinator (airside ops; distinct from ATC P2 Ground Controller)
**Criticality:** Safety-critical

> **Source note:** Derived from public-domain procedure knowledge (ICAO Doc 9137 Airport Services Manual Part 1 — Rescue and Fire Fighting; standard aerodrome emergency plan structure). Not yet reconciled with project research. Update when `research/role-ramp-ground-crash.md` and `research/aircraft-crash-sop.md` are committed.

---

## Flow

```mermaid
flowchart TD
    A([CRASH ALERT RECEIVED]) --> B{Alert source}
    B -->|ATC GND/TWR broadcast| C[Confirm crash location with ATC GND]
    B -->|Airport EOC notification| C
    B -->|Airline / handler report| C

    C --> D{Movement area affected?}

    D -->|Yes| E[Issue GROUND STOP — all ramp / apron movements]
    D -->|No — off-airport or remote stand| F[Standby — monitor ATC; await route clearance request]

    E --> G[Halt all pushbacks, tows, and fuel ops]
    G --> H[Account for all GSE and vehicles on apron]
    H --> I[Notify handling agents at all affected stands]
    F --> I

    I --> J[Identify ARFF access route to crash site]
    J --> K[Clear obstructions on ARFF route — move GSE and parked equipment]
    K --> L[Confirm route clear with ARFF / Airport Ops]

    L --> M[Coordinate with ATC GND: request movement clearances for emergency vehicles]
    M --> N[Open gate / barrier access for emergency vehicles]

    N --> O[Brief airline duty managers: stand closures and arrival diversions]
    O --> P[Report ramp status to Airport EOC]

    P --> Q{Incident still active?}
    Q -->|Yes — updates required| P
    Q -->|No — all-clear from Incident Commander| R

    R([STAND-DOWN AUTHORISED]) --> S[Assess apron: GSE status, damage, FOD]
    S --> T[Request FOD sweep — coordinate AMO entry with ATC GND]

    T --> U{FOD sweep clear?}
    U -->|No — hazard found| V[Report hazard to ATC GND and Airport Ops]
    V --> T
    U -->|Yes| W[Resume ramp ops — sequence with ATC GND]

    W --> X[Brief handling agents: reopening order and stand priorities]
    X --> Y[Document incident timeline for Airport report]
    Y --> Z([RAMP OPS NORMAL])
```

---

## Key coordination interfaces

| Phase | Coordinator contacts | Channel |
|---|---|---|
| Alert receipt | ATC GND, Airport EOC | Ops radio / phone |
| Ground stop | Handling agents, airline duty managers | Ramp radio / ops phone |
| Route clearance | ARFF, ATC GND | Ops radio |
| Active incident | Airport EOC, airline duty managers | Ops phone / EOC net |
| Stand-down | Incident Commander, ATC GND | Ops radio / EOC net |
| FOD sweep | AMO (P5), ATC GND | Ground frequency |
| Reopening | ATC GND, handling agents | Ramp radio / ops phone |

---

## Open questions

- `@team` — Does this airport use a dedicated Apron Control frequency, or does ramp coordinator route all comms through ATC GND? Affects alert-receipt and route-clearance steps.
- `@team` — Confirm authority boundary: who issues the ramp ground stop — coordinator autonomously, or only on instruction from ATC / EOC?
- `@team` — Reconcile with `research/role-ramp-ground-crash.md` once available. Flag any steps not observed in field research.
