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
    B -->|ATC GND/TWR broadcast| C[Confirm crash location\nwith ATC GND]
    B -->|Airport EOC notification| C
    B -->|Airline / handler report| C

    C --> D{Movement area\naffected?}

    D -->|Yes| E[Issue GROUND STOP —\nall ramp / apron movements]
    D -->|No — off-airport or\nremote stand| F[Standby — monitor ATC;\nawait route clearance request]

    E --> G[Halt all pushbacks,\ntows, and fuel ops]
    G --> H[Account for all GSE\nand vehicles on apron]
    H --> I[Notify handling agents\nat all affected stands]
    F --> I

    I --> J[Identify ARFF access route\nto crash site]
    J --> K[Clear obstructions on\nARFF route — move GSE\nand parked equipment]
    K --> L[Confirm route clear\nwith ARFF / Airport Ops]

    L --> M[Coordinate with ATC GND:\nrequest movement clearances\nfor emergency vehicles]
    M --> N[Open gate / barrier access\nfor emergency vehicles]

    N --> O[Brief airline duty managers:\nstand closures and\narrival diversions]
    O --> P[Report ramp status\nto Airport EOC]

    P --> Q{Incident still active?}
    Q -->|Yes — updates required| P
    Q -->|No — all-clear from\nIncident Commander| R

    R([STAND-DOWN AUTHORISED]) --> S[Assess apron:\nGSE status, damage, FOD]
    S --> T[Request FOD sweep —\ncoordinate AMO entry\nwith ATC GND]

    T --> U{FOD sweep clear?}
    U -->|No — hazard found| V[Report hazard to\nATC GND and Airport Ops]
    V --> T
    U -->|Yes| W[Resume ramp ops —\nsequence with ATC GND]

    W --> X[Brief handling agents:\nreopening order and\nstand priorities]
    X --> Y[Document incident timeline\nfor Airport report]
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
