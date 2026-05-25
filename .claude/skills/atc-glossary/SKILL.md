---
name: atc-glossary
description: Use this skill to look up ATC terminology, expand acronyms, validate phraseology, or add new terms to the project glossary. Trigger when the user asks about an ATC acronym, references unfamiliar phraseology, or invokes /glossary.
---

# atc-glossary

Project-aware ATC terminology lookup and validation.

## When to use

- User asks "what does X mean?" about an ATC term
- User invokes `/glossary <term>`
- Reviewing a spec — to validate that terminology used matches our glossary
- Drafting controller-facing copy — to sanity-check phraseology

## How to run

### Lookup mode

1. **Read** `domain/glossary.md`.
2. Search for the term (case-insensitive, allow partial matches on the expansion).
3. **If found:** output the term, expansion, definition, cross-references, citing the line in `domain/glossary.md`.
4. **If not found:** output the standard ICAO/FAA definition from your training data, prefixed with **"Not in project glossary — generic ATC definition:"**, and offer to add it. Do not invent project-specific meaning.

### Validation mode

When checking a spec or copy for terminology:

1. Extract all acronyms (`[A-Z]{3,}`) and aviation-specific terms from the input.
2. For each, check it against `domain/glossary.md`.
3. Output a table:

   | Term | In glossary? | Used correctly? | Notes |
   |---|---|---|---|

4. Flag any term that's:
   - **Missing from glossary** but used in a committed file
   - **Used inconsistently** with its glossary definition
   - **Real-looking callsign** matching airline ICAO prefixes (UAL, BAW, SIA, etc.) — flag as a **sensitivity issue**, not a terminology one

### Add mode

When the user wants to add a new term:

1. Confirm the term, expansion, and source (must be public — ICAO, FAA, EUROCONTROL docs).
2. Insert in alphabetical position in `domain/glossary.md`.
3. Follow the existing format: `**TERM** (expansion) — definition. See: cross-refs.`
4. Do not add internal-only or restricted terminology.

## Constraints

- Lookup answers must cite `domain/glossary.md:line` when the term is in the file.
- Don't paraphrase regulations from memory — link out to the public source instead.
- If a user pastes a snippet that contains a real callsign, flag the sensitivity issue and refuse to add it as a glossary entry.
