# SOP Viewer — User Flow

## Main flow

```mermaid
flowchart TD
    A[Map view — default state] --> B{Open SOP panel}
    B -->|Click SOP tab| C
    B -->|Keyboard shortcut TBD| C
    C[SOP panel slides in from right<br/>Map remains live behind panel<br/>Role-filtered list loads]

    C --> D{Controller action}

    D -->|Type in search field| E[List filters in real-time<br/>Matching text highlighted]
    D -->|Press Ctrl+F| F[Panel search field receives focus<br/>Browser find intercepted]
    F --> E

    E --> G{Results?}
    G -->|No match| H[No SOPs match term — Clear search]
    H -->|Clear / Escape| E
    G -->|Match found| I[Controller selects SOP]
    D -->|Scroll and click| I

    I --> J{PDF text extracted?}
    J -->|Yes| K[Document renders as HTML<br/>Heading hierarchy preserved<br/>Sections keyboard-navigable]
    J -->|No — scanned PDF| L[ADVISORY banner shown<br/>Browser PDF viewer fallback<br/>Keyboard search limited]

    K --> M{Controller action in document}
    L --> M

    M -->|Ctrl+F| N[Native browser find activates<br/>Highlights matches in HTML]
    N --> M
    M -->|Download PDF| O[Original PDF downloaded]
    O --> M

    M -->|Escape| P[Return to SOP list]
    P -->|Escape| Q[Panel closes<br/>Map returns to full focus]
    D -->|Escape| Q
```

## Edge: load failure

```mermaid
flowchart TD
    A[SOP selected] --> B[Loading SOP title…]
    B -->|Success| C[Document view]
    B -->|Network or server failure| D[SOP unavailable. Contact supervisor.]
    D -->|Escape| E[Return to SOP list]
```

## Keyboard navigation summary

```mermaid
flowchart LR
    A[Panel closed] -->|Shortcut TBD| B[List view]
    B -->|Ctrl+F| C[Search field focused]
    C -->|Escape ×1| D[Clears search text]
    D -->|Escape ×1| B
    B -->|Escape| A
    B -->|Enter or click| E[Document view]
    E -->|Escape| B
    E -->|Ctrl+F| F[Browser find in HTML]
    F -->|Escape| E
```
