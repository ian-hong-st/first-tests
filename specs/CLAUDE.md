# specs/

One folder per feature. The template in `_template/spec.md` is the canonical structure — use it for every new spec.

## Conventions

- Folder name: kebab-case, descriptive (`runway-incursion-alert`, not `feature-3`)
- Each folder contains:
  - `spec.md` — the spec (required)
  - `flow.md` — user flow diagram or step-by-step (optional)
  - `decisions.md` — design decisions log with rationale (optional but recommended)
- Link to prototypes by relative path: `../../prototypes/src/screens/<screen-name>.tsx`
- Reference design system rules with their file path: `design-system/a11y-rules.md`

## Writing a spec

Use the `/spec <feature-name>` command, or run the `spec-draft` skill.

Specs must include a **Self-review** section run by the `heuristic-review` skill before marking ready for review.

## Reviewing a spec

- Use `/critique specs/<feature>/spec.md`
- Or ask Claude to run `heuristic-review` and `accessibility-audit` skills against the file
