---
name: heuristic-review
description: Use this skill to review a UX spec, screen, or flow against Nielsen's 10 heuristics plus C2/ATC-specific safety checks. Trigger when the user asks for a critique, heuristic review, design audit, or "what's wrong with this." Outputs ranked findings with severity.
---

# heuristic-review

Run a structured heuristic + C2-safety review against a design artifact.

## When to use

- User says "critique X" / "review X" / "heuristic review on X"
- User invokes `/critique <file>`
- After drafting a spec, before marking it ready

## Inputs

A file path (spec, mockup description, or component) — or pasted content.

## How to run

1. **Read the target file.** Also read these references if not yet in context:
   - `design-system/a11y-rules.md`
   - `design-system/components.md`
   - `domain/personas.md`
   - `CLAUDE.md` (voice rules)

2. **Apply Nielsen's 10 heuristics** to the target:
   1. Visibility of system status
   2. Match between system and real world (use `domain/glossary.md` to check terminology)
   3. User control and freedom
   4. Consistency and standards (against `design-system/components.md`)
   5. Error prevention
   6. Recognition rather than recall
   7. Flexibility and efficiency of use
   8. Aesthetic and minimalist design
   9. Help users recognize, diagnose, recover from errors
   10. Help and documentation

3. **Apply C2/ATC-specific safety heuristics** on top:
   - **Situational awareness preservation** — Does the design support the controller's overall picture or fragment it?
   - **Alarm hierarchy** — Are alerts ranked unambiguously by severity? Does any UI element compete with critical alerts?
   - **Recoverability from error** — Can the controller undo or correct without losing other context?
   - **Glanceability** — Can primary state be read in <500ms from 1m+?
   - **Fatigue tolerance** — Does this work at 04:00 with dimmed displays?
   - **No-modal rule** — Are there any modal blockers? (Forbidden per `design-system/CLAUDE.md`.)
   - **Redundant cues** — Every state has ≥2 channels (color + icon + position + label)?

4. **Produce output** in this structure:

   ```
   ## Heuristic review: <file>

   ### What works (2-3 bullets)
   - ...

   ### Findings (ranked by severity)
   | Severity | Finding | Heuristic/Rule | Cite |
   |---|---|---|---|
   | Critical | ... | ... | a11y-rules.md:contrast |

   Severity scale: Critical (safety risk) → High (workflow blocker) → Medium (friction) → Low (polish)

   ### Top 3 suggestions
   1. ... (motivated by ...)
   2. ...
   3. ...
   ```

5. **Always cite** the design-system file/section that motivates each finding. Findings without a cite are not allowed — they're just opinions.

## Constraints

- Don't invent operational details. If you'd need to know something domain-specific to judge, ask the user.
- Cap output at ~400 words. Controllers (and designers) don't read long critiques.
- If the file references a real callsign, flag that as a sensitivity issue, not a design issue.
