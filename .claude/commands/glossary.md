---
description: Look up an ATC term in the project glossary
argument-hint: <term or acronym>
---

Look up the term **$ARGUMENTS** in our project glossary at `domain/glossary.md`.

Steps:
1. First, check `domain/glossary.md` for an exact or close match.
2. If found, output: the term, its expansion (if acronym), our project-specific definition, and any cross-references.
3. If not found in our glossary, give the standard ICAO/FAA definition from public sources, clearly labeled as **"Not in project glossary — generic ATC definition:"**, then suggest we add it to `domain/glossary.md`.
4. Do not invent project-specific meaning that isn't in the file.

Keep the answer under 150 words. Cite the file and line you pulled from.
