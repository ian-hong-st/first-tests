# SOP Management — User Flow

## Main flow

```mermaid
flowchart TD
    A[Supervisor at main C2 screen] --> B[Click Manage SOPs in top nav]
    B --> C[SOP Library — full-page view<br/>Table: title, roles, version date,<br/>uploaded by, size]

    C --> D{Supervisor action}

    D -->|Search by title| E[Table filters in real-time]
    E --> D

    D -->|Filter by role — TWR or GND| F[Table shows matching role only]
    F --> D

    D -->|Click SOP title| G[Document preview opens<br/>same HTML viewer as SOP Viewer]
    G -->|Close| C

    D -->|Upload SOP| H[Upload form opens<br/>modal overlay on library page]
    D -->|Delete icon on row| M[Confirm dialog opens]
```

## Upload flow

```mermaid
flowchart TD
    H[Upload form open] --> I{Select file}
    I -->|Invalid type| J[Error: PDF required. Select a .pdf file.]
    J --> I
    I -->|Valid PDF| K[File accepted<br/>Form fields unlocked]

    K --> L[Fill in:<br/>Title required<br/>Applicable to TWR or GND or both<br/>Replaces optional]
    L --> N{Validate}
    N -->|Missing title| O[Error: Title required.]
    N -->|No role selected| P[Error: Select at least one role.]
    O --> L
    P --> L

    N -->|Valid| Q[Upload SOP button enabled]
    Q -->|Cancel| R[Form closes — no upload]
    R --> C[SOP Library]
    Q -->|Upload SOP| S[Uploading…]

    S -->|Success| T[Modal closes<br/>New SOP at top of list<br/>Toast: SOP uploaded. Controllers can access immediately.]
    S -->|Network error| U[Error: SOP upload failed. Check connection and retry.]
    U --> Q
    T --> C
```

## Delete flow

```mermaid
flowchart TD
    M[Confirm dialog<br/>Header: Delete SOP title<br/>Body: Controllers lose access immediately. This cannot be undone.] --> N{Supervisor choice}

    N -->|Keep SOP — default focus| O[Dialog closes — no change]
    N -->|Delete SOP| P[Deleting…<br/>Row shows spinner]
    O --> C[SOP Library]

    P -->|Success| Q[SOP removed from table<br/>Toast: SOP title deleted.]
    P -->|Failure| R[Toast: Delete failed. Try again or contact ATC Systems ext. 4400.]
    Q --> C
    R --> C
```

## Role filtering and search

```mermaid
flowchart LR
    A[Library — all SOPs] -->|Filter: TWR| B[TWR SOPs only]
    A -->|Filter: GND| C[GND SOPs only]
    A -->|Filter: All| A
    B -->|Search by title| D[Filtered + matched results]
    C -->|Search by title| D
    A -->|Search by title| D
    D -->|Clear search| A
```
