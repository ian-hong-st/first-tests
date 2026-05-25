# Components

Catalog of component patterns. Each entry: purpose, when to use, when NOT to use, key rules. Expand this as the design system grows.

> Implementation lives in `prototypes/src/components/`. This file is the spec.

---

## StatusBadge

**Purpose:** Communicate the state of an entity (aircraft, runway, comms link).

**When to use:** Anywhere a state needs to be glanceable.

**When NOT to use:** For temporary feedback after an action — use `Toast` instead.

**Rules:**
- Always combines **color + icon + text label** (per `a11y-rules.md`: redundant cues)
- Color token from `tokens.md` status palette
- Minimum size: `target.dense` (48×48) if interactive

---

## AlertBanner

**Purpose:** Persistent, dismissible notification for state changes that require operator attention.

**When to use:** Comms loss, equipment degraded, weather watch issued, etc.

**When NOT to use:**
- For routine confirmations (use inline feedback)
- As a modal blocker (forbidden per `CLAUDE.md` hard rule)

**Rules:**
- Always paired with audio cue option (default on for alert/warning, off for advisory)
- Dismissible, but if state persists, banner re-asserts after 60s for warning/alert tiers
- Stacks vertically by severity (alert > warning > caution > advisory)

---

## CallsignChip

**Purpose:** Display a callsign or registration consistently.

**Rules:**
- Uses `font.mono` (`type.callsign`)
- Click/tap opens detail panel
- In prototypes: always populated from fixtures (never real callsigns)

---

## ControllerActionButton

**Purpose:** Primary action button for controller workflows.

**Rules:**
- Minimum 56×56 px (`target.default`)
- Action labels are verbs in imperative ("ACKNOWLEDGE", "TRANSFER", "HOLD")
- Destructive actions (cancel clearance, etc.) require confirm-by-press-and-hold (300ms), not modal
- Disabled state must still be readable (≥3:1 contrast)

---

## (Add new components below as designed)
