---
name: spec-draft
description: Use this skill to transform rough notes, voice memos, Notion dumps, or interview snippets into a structured feature spec following the project template. Trigger when the user pastes raw notes and says "make this into a spec" or invokes /spec.
---

# spec-draft

Turn rough notes into a structured spec at `specs/<feature>/spec.md`.

## When to use

- User invokes `/spec <feature-name>`
- User pastes notes/voice-memo transcript and asks for a spec
- Migrating a Notion page into the repo

## How to run

1. **Read the template** at `specs/_template/spec.md`. The output must match its structure exactly.

2. **Read project context:** `CLAUDE.md` (voice rules), `design-system/a11y-rules.md` (constraints to cite), `domain/personas.md` (persona references), `domain/glossary.md` (terminology).

3. **Ask the user for the rough notes** if they haven't been provided. Acceptable forms:
   - Pasted text
   - Path to a file in `restricted/` (you may read it, but its content stays out of the committed spec unless redacted)
   - A description in their message

4. **Confirm the feature folder name** with the user (kebab-case). Default suggestion based on the notes.

5. **Draft the spec** by filling every section of the template:
   - **Problem** — Synthesize from notes. Cite the persona who feels this pain.
   - **Users & context** — Map to persona IDs in `domain/personas.md`. If a persona doesn't exist yet, flag it.
   - **Goals / Non-goals** — Extract from notes. Each goal is outcome-oriented (not feature-oriented).
   - **User flow** — Step-by-step in the `[State] / [Action] / [Response]` format. If the flow is unclear in the notes, write the steps you can infer and mark gaps with `TBD — needs input`.
   - **UI behavior** — Reference components from `design-system/components.md` by name. If a needed component doesn't exist, propose it and flag for addition.
   - **Copy** — Apply voice rules from root `CLAUDE.md`: terse, imperative, active. Tag each string `[copy]` for review.
   - **Constraints** — Always cite `design-system/a11y-rules.md`. Add domain constraints from `domain/`.
   - **Open questions** — Anything the notes don't answer. Tag with owner if known (`@user — confirm with SME`).
   - **Self-review** — Leave a placeholder, then run the `heuristic-review` skill on the draft and append its output here.

6. **Never invent operational details.** If a procedure, timing, or threshold isn't in the notes, write `TBD — needs input` and list it in Open Questions.

7. **Write the file** to `specs/<feature-name>/spec.md`. Create the folder if needed.

8. **After writing**, run `heuristic-review` on the new spec and append its output to the Self-review section.

## Output

Confirm to the user:
- File written
- Persona references used
- Open questions count
- Self-review summary (highest-severity finding only)
