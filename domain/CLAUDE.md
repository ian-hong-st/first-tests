# domain/ — ATC knowledge base

This folder is the **source of truth for ATC domain knowledge** in this project. When Claude answers ATC questions, it should pull from here first, then fall back to public references (ICAO/FAA).

## What goes here

- `glossary.md` — acronyms, callsign conventions, project-specific definitions
- `personas.md` — controller and supervisor roles (no real names)
- `procedures/` — public-domain workflow descriptions (ground, tower, approach, center)
- `regulations/` — public references only (ICAO Doc 4444 excerpts, FAA Order 7110.65 references) — link, don't paste

## What does NOT go here

- Internal SOPs or restricted procedures
- Anything bearing a sensitivity or classification marker
- Real airport operational geometry, real callsigns, real coordinates
- Anything that could appear in a regulator's audit and embarrass the client

If you have material that's borderline, put it in `restricted/` (gitignored) and ask Claude to summarize the *public* aspects only.

## Style

- Glossary entries: `**TERM** (expansion) — definition. *Notes.* See: cross-refs.`
- Persona entries: role, primary tasks, key stressors, accessibility needs (lighting, fatigue, colorblind incidence)
- Procedure entries: numbered steps, no real timing data, label any assumed values as `(typical)`

## When to update

- Adding a term: add to `glossary.md` in alphabetical order
- Adding a persona: add to `personas.md`; if the persona is a composite of real interviews, note that and redact source IDs
- Adding a procedure: keep it short; link out to the public reg, don't paraphrase it in full
