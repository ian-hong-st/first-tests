# [Feature name]

**Status:** Draft / In review / Approved
**Owner:** [designer initials]
**Last updated:** YYYY-MM-DD

## Problem

One paragraph. What controller pain point or operational risk does this address? Cite the persona(s) from `domain/personas.md` who experience this.

## Users & context

- **Primary user:** [persona ID from `domain/personas.md`]
- **Trigger context:** When does this feature engage? (event, time-of-shift, traffic load)
- **Frequency:** How often per shift?
- **Criticality:** Routine / Important / Safety-critical

## Goals

3–5 bullets. What does this feature need to enable? Outcome-oriented, not feature-oriented.

## Non-goals

What this feature explicitly does NOT do. Prevents scope creep.

## User flow

Step-by-step. Use the format:

1. **[State]** — controller sees X
2. **[Action]** — controller does Y
3. **[Response]** — system responds with Z

Link to `flow.md` if a diagram exists.

## UI behavior

- Components used (reference `design-system/components.md`)
- State transitions
- Error/edge states
- Keyboard shortcuts

## Copy

All controller-facing strings. Format:

| Context | String |
|---|---|
| Button | `ACKNOWLEDGE` |
| Banner | `Comms link lost — switched to backup` |

Voice: terse, imperative, no marketing language.

## Constraints

Cite the relevant rules from `design-system/a11y-rules.md`. List any domain-specific constraints from `domain/`.

## Open questions

Things needing input from research, SMEs, or other designers. Tag with owner: `@JD — confirm with TWR SME`.

## Self-review

(Output of `heuristic-review` skill goes here before marking the spec ready.)

## Decisions

Link to `decisions.md` if it exists, or inline key decisions with their rationale here.
