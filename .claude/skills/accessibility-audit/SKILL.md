---
name: accessibility-audit
description: Use this skill to audit a UX artifact against WCAG 2.2 AA plus our control-room-specific accessibility rules (variable lighting, colorblind incidence, fatigue tolerance, redundant cues). Trigger on "a11y check", "accessibility audit", or before a spec is marked ready.
---

# accessibility-audit

Audit a design artifact against `design-system/a11y-rules.md` and WCAG 2.2 AA.

## When to use

- User says "a11y check", "accessibility audit"
- Before a spec moves from Draft to In-review
- As part of `/critique` (this skill is called by `heuristic-review`)

## Inputs

A file path or pasted spec/mockup description.

## How to run

1. **Read** `design-system/a11y-rules.md` and the target file.

2. **Check against this list.** Output a PASS / FAIL / N/A for each:

   ### Contrast
   - [ ] Primary text ≥ 7:1 against background?
   - [ ] Secondary text ≥ 4.5:1?
   - [ ] UI components (borders, focus, icons) ≥ 3:1?
   - [ ] Status colors remain distinguishable when desaturated 60%?

   ### Redundant cues (the C2 hard rule)
   - [ ] Every state uses ≥ 2 of: color, icon, position, label?
   - [ ] Nothing relies on color alone?

   ### Audio
   - [ ] Is the system comprehensible with audio fully muted?
   - [ ] Every audio cue paired with persistent visual indicator?

   ### Motion
   - [ ] Honors `prefers-reduced-motion`?
   - [ ] No flashing > 3 Hz?
   - [ ] No motion-only signals?

   ### Target sizing
   - [ ] All interactive targets ≥ 48×48 px?
   - [ ] Primary actions ≥ 56×56 px?

   ### Focus & keyboard
   - [ ] Visible focus ring on every interactive element, ≥ 3:1?
   - [ ] All actions reachable by keyboard?
   - [ ] Focus order matches visual reading order?

   ### Screen reader
   - [ ] Status badges have `aria-label`?
   - [ ] Status changes use `aria-live` with appropriate politeness?
   - [ ] Decorative icons marked `aria-hidden`?

   ### Fatigue tolerance
   - [ ] Works under dimmed (50 lux) overnight conditions?
   - [ ] Critical alerts maintain contrast during auto-dim?

3. **Output:**
   ```
   ## Accessibility audit: <file>

   Score: <pass>/<total checks applicable>

   ### Fails
   - <check>: <why> → fix: <how>

   ### N/A (not applicable to this artifact)
   - <check>: <why>
   ```

## Constraints

- A spec/mockup that doesn't specify a check is a FAIL with fix "specify this in the spec," not N/A.
- If the artifact is code, you may run it / inspect it — but don't claim a check passes without verification.
- Cite `a11y-rules.md` section for every fail.
