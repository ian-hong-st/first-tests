# SOP Viewer

**Status:** Draft
**Owner:** IH
**Last updated:** 2026-05-26

## Problem

During emergencies, TWR and GND controllers must locate and read the correct Standard Operating Procedure under high cognitive load and time pressure. Searching through unstructured file shares or paper binders while managing active traffic is a known failure mode. This feature provides a role-filtered, keyboard-searchable SOP panel that overlays the map without removing spatial awareness.

Primary personas affected: P1 (Tower Controller) and P2 (Ground Controller) — `domain/personas.md`.

## Users & context

- **Primary users:** P1 (TWR Controller), P2 (GND Controller)
- **Secondary:** P3 (Supervisor) — may open panel to verify procedure being followed
- **Trigger:** Emergency declaration, runway incursion, unusual occurrence, or proactive pre-clearance check
- **Frequency:** Low per shift (~1–3 times); criticality spikes sharply during the event
- **Criticality:** Safety-critical

## Goals

- Open the SOP panel in ≤2 interactions from any operational screen state.
- Show only SOPs applicable to the controller's current position (TWR or GND) by default.
- Find a specific SOP by title keyword in ≤5 seconds.
- Read full document content without losing live map view.
- Navigate the document entirely by keyboard — no mouse required during an emergency.

## Non-goals

- Editing or annotating SOP content (see `specs/sop-management/`).
- Accessing SOPs from other positions (e.g., GND viewing TWR-only SOPs) — deferred pending SME input; see Open questions.
- Real-time SOP updates mid-session — SOPs update on next page load.
- Offline SOP access (out of scope v1).

## User flow

See `flow.md` for the full diagram.

**Opening and searching the SOP list:**

1. **[Default]** — Controller sees map view; SOP tab visible in top nav.
2. **[Action]** — Controller clicks `SOP` tab or presses keyboard shortcut (TBD — see Open questions).
3. **[Response]** — SOP panel slides in from the right (360 px wide, `motion.default` 200ms); map remains live behind panel.
4. **[State]** — Panel shows role-filtered SOP list with search field at top, sorted newest-first by version date.
5. **[Action]** — Controller types a keyword in the search field, or presses `Ctrl+F` which intercepts the browser shortcut and focuses the panel search field.
6. **[Response]** — List filters in real-time; matching title text highlighted.

**Opening a document:**

7. **[Action]** — Controller presses `Enter` (first result) or clicks/taps an SOP title.
8. **[Response]** — Document view replaces list inside the panel; breadcrumb `← [SOP title]` at top.
9. **[State]** — Document renders as structured HTML (extracted from PDF on upload). Sections and headings are keyboard-navigable via `Tab` and heading jump shortcuts.
10. **[Action]** — Controller presses `Ctrl+F` within the document view — native browser find-in-page activates on rendered HTML.

**Closing:**

11. **[Action]** — `Escape` from document → returns to SOP list. `Escape` from list → closes panel.
12. **[Response]** — Panel closes at `motion.default` 200ms; map returns to full focus.

## UI behavior

**Panel:**
- Right-side overlay. Does not reflow the map region — slides over it. Map interactions remain live.
- Width: 360 px. `surface.1` background.
- Focus trap while open: `Tab` cycles within panel only. `Escape` exits one level per press.
- Panel header: `SOPs` (`type.heading`), close button (`×`) at right, `target.min` 48×48 px.

**SOP list:**
- Each row: SOP title (`type.body`), version date below (`type.label`, `text.secondary`), role badge (StatusBadge: `TWR`, `GND`, or `ALL`).
- Row height: 56 px minimum (`target.default`).
- Role badge uses color token + text label — never color alone (`a11y-rules.md: redundant cues`).
- Sort: newest version date first. No user-controlled sort in v1.
- Filter button (`Filter by role`) — opens a small dropdown; options: `TWR`, `GND`, `ALL`. Defaults to current controller position.

**Search field:**
- Positioned at top of panel, full panel width.
- `Ctrl+F` when panel is open intercepts browser find and focuses this field.
- Real-time filter — no submit required. Clears with `Escape` (one press clears field; second press closes panel).
- Matched characters in titles are highlighted using `status.advisory` background, not color alone — underline also applied.

**Document view:**
- Renders extracted HTML, not a raw PDF embed. Preserves heading hierarchy (`h1`, `h2`, `h3`) from source.
- Sections are collapsible by heading (click or `Enter` on focused heading).
- `Ctrl+F` activates native browser find-in-page on the HTML content.
- Fallback (unextracted / scanned PDF): inline `ADVISORY` banner + browser PDF viewer. Keyboard search limited — controller is informed.
- `Download PDF` link available at top of document view for reference.

**States and transitions:**

| State | Trigger | UI response |
|---|---|---|
| Panel closed | Default | — |
| Panel open — list | SOP tab clicked | Panel slides in, list populated |
| List loading | First open / refresh | `Loading SOPs…` text in panel |
| List empty | No SOPs for role | `No SOPs for this position.` |
| Search active — results | Typing in search | List filters in real-time |
| Search active — no results | No title match | `No SOPs match "[term]". Clear search.` |
| Document loading | SOP title clicked | `Loading [SOP title]…` text |
| Document ready | Load complete | HTML renders with breadcrumb |
| Document — unextracted PDF | Fallback condition | `ADVISORY` banner + PDF viewer |
| Load error | Network/server failure | `SOP unavailable. Contact supervisor.` |

## Keyboard

| Key | Context | Action |
|---|---|---|
| Assigned shortcut (TBD) | Any screen | Open/focus SOP panel |
| `Ctrl+F` | Panel open, list view | Focus panel search field (intercepts browser find) |
| `Escape` (×1) | Search field active | Clears search text |
| `Escape` (×1) | List focused, no search text | Closes panel |
| `Escape` (×1) | Document view | Returns to SOP list |
| `Escape` (×1) | List view | Closes panel |
| `Enter` | Search field | Opens first result |
| `Tab` / `Shift+Tab` | Panel open | Cycles focus within panel only |
| `Ctrl+F` | Document view | Activates browser find-in-page |

## Copy

| Context | String |
|---|---|
| Panel heading | `SOPs` |
| Search field placeholder | `Search SOPs` |
| Filter button | `Filter by role` |
| Filter options | `TWR` / `GND` / `ALL` |
| Back breadcrumb | `← [SOP title]` |
| Download link | `Download PDF` |
| List loading | `Loading SOPs…` |
| Document loading | `Loading [SOP title]…` |
| Empty list | `No SOPs for this position.` |
| Empty search | `No SOPs match "[term]". Clear search.` |
| Load error | `SOP unavailable. Contact supervisor.` |
| Unextracted PDF advisory | `ADVISORY — Text extract unavailable. PDF view only — keyboard search limited.` |

## Constraints

- **No modal blocks** — panel is dismissible at all times (`Escape`). Map is never fully occluded. (`domain/personas.md: Cross-cutting — no modal blockers`)
- **Redundant cues** — role badges and search highlights use color + text label, never color alone. (`design-system/a11y-rules.md: redundant cues`)
- **Target sizing** — SOP list rows ≥ 56 px tall; all interactive elements ≥ 48×48 px. (`design-system/a11y-rules.md: target sizing`, `design-system/tokens.md: target.min`)
- **Focus visibility** — visible focus ring on every interactive element within panel. (`design-system/a11y-rules.md: focus visibility`)
- **Document accessibility** — HTML rendering mandatory; raw PDF-only rendering does not meet `a11y-rules.md: keyboard`. Fallback PDF view is acceptable only when extraction fails, and must be accompanied by the `ADVISORY` banner.
- **Fatigue tolerance** — panel uses `surface.1` (dark), not white. No fine targets. (`design-system/a11y-rules.md: fatigue tolerance`)
- **Terminology** — SOP titles must use terms from `domain/glossary.md` or fully spelled-out phrases. Abbreviations like `A/C` or `AMA` must be expanded or defined in the glossary before use in titles.

## Open questions

- `@IH + TWR SME` — Should GND controllers see TWR SOPs (and vice versa) if they explicitly filter to that role? Or is cross-role access blocked entirely?
- `@IH + PM` — What is the keyboard shortcut to open the SOP panel? Must be checked for conflicts with existing C2 system shortcuts.
- `@IH` — Should the 3 most recently viewed SOPs be pinned at top of the list? Potential cognitive aid for recurring emergency types.
- `@Engineering` — Is PDF text extraction server-side (on upload) or client-side (on view)? Server-side is preferred for consistency and performance.
- `@PM + Legal` — Regulatory requirement to confirm which SOP version was read during an incident? If yes, access logs are required.

## Self-review

*(Run `/critique specs/sop-viewer/spec.md` before marking In Review.)*

## Decisions

**HTML rendering instead of raw PDF embed**
Rationale: Raw PDF in panel was identified as a Critical accessibility risk — no keyboard navigation, white background causes glare in dimmed control rooms, and Ctrl+F does not work reliably across browsers in embedded PDFs. SOPs are uploaded as PDFs (source format preserved for download), but the system extracts and renders structured HTML for viewing. Meets `design-system/a11y-rules.md: keyboard` and `fatigue tolerance`.

**`Ctrl+F` intercepts to panel search (list view) or native find (document view)**
Rationale: Controllers expect `Ctrl+F` to mean "search." In the list context, browser find would locate text anywhere on the page — not useful. Intercepting it to the SOP search field matches the mental model and reduces interaction steps during emergencies.

**Overlay panel rather than dedicated page**
Rationale: Removing the map to show SOPs would eliminate spatial awareness at the exact moment it is most needed. The overlay keeps the map live and acknowledges that controllers may need to cross-reference both simultaneously.
