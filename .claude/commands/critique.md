---
description: Heuristic + accessibility critique of a spec or screen
argument-hint: <file-path>
---

Run a critique on **$ARGUMENTS**.

Steps:
1. Read the file at `$ARGUMENTS`.
2. Read `design-system/a11y-rules.md` and `domain/personas.md` (if it exists).
3. Use the `heuristic-review` and `accessibility-audit` skills.
4. Output in this exact structure, under 400 words total:

   ### What works
   2-3 bullets on the strongest design choices.

   ### Risks (ranked by severity)
   List usability/safety risks. For each: severity (Critical/High/Med/Low), the risk, and which heuristic or rule it violates.

   ### Suggestions
   Exactly 3 concrete, actionable changes. Cite the design-system rule or persona insight that motivates each.

5. **Always cite** the specific file and section/line you're referencing (e.g. `design-system/a11y-rules.md:contrast`).
6. If the file references controller workflows, sanity-check the terminology against `domain/glossary.md`.
