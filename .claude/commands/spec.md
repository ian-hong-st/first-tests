---
description: Draft a feature spec from rough notes
argument-hint: <feature-name>
---

Draft a spec for the feature **$ARGUMENTS** using the template at `specs/_template/spec.md`.

Steps:
1. Read `specs/_template/spec.md` to understand the structure.
2. Read `CLAUDE.md` (voice/tone) and `design-system/a11y-rules.md` (constraints).
3. Ask me to paste in the rough notes/voice memo/Notion dump for this feature.
4. Once I provide notes, produce a draft spec at `specs/$ARGUMENTS/spec.md`:
   - Fill every section of the template
   - Use our voice (terse, unambiguous, active)
   - Flag any controller-facing copy with `[copy]` so I can review it
   - Note any open questions in a `## Open questions` section
5. Do NOT invent operational details. If something isn't in my notes, mark it as `TBD — needs input`.
6. Run the heuristic-review skill on the draft and append its output to a `## Self-review` section.

Before writing, confirm the feature name with me if it could be ambiguous.
