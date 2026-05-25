# research/

Synthesized research outputs only. **Already redacted** before committing.

## What goes here

- Synthesis docs (themes, insights, frameworks)
- Anonymized quote banks (no names, no identifiable role + airport pairings)
- Journey maps and service blueprints
- Persona drafts (final personas move to `domain/personas.md`)

## What does NOT go here

- Raw interview audio or transcripts (keep in `restricted/`)
- Recruitment screeners with PII
- Email threads
- Anything that could re-identify a participant when combined

## Redaction checklist (apply before committing)

- [ ] Names removed (use `P1`, `P2`, ...)
- [ ] Specific airport names removed unless airport is the published study site
- [ ] Specific dates → quarter/year only
- [ ] Real callsigns/registrations replaced with fixtures
- [ ] No quotes that include identifying context (a one-of-a-kind incident, etc.)

## Filing

- One file per study: `2026-Q1-tower-shift-handoff-study.md`
- Frontmatter at top: study dates (quarter), participants count, method, synthesizer

## When to ask Claude

- Reformat a Notion dump into the synthesis template → `/spec` works, or run `spec-draft` skill
- Cross-reference a finding against existing personas in `domain/personas.md`
- Generate a quote bank from raw notes you paste in (do NOT commit the raw notes)
