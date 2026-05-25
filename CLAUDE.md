# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this project is

A shared design knowledge repo for an **airport control & command (C2) communications system**. The end users of the system are air traffic controllers, supervisors, and ramp/ground coordinators working in 24/7 operations rooms.

This repo is **the design team's shared brain**. It holds the design system, domain knowledge (ATC), feature specs, research synthesis, and lightweight React + Tailwind prototypes. Production code lives elsewhere — there are no developers in this repo.

## Who works here

UX designers only. Most teammates are **new to git and the terminal** — keep instructions simple, prefer slash commands over raw prompts, and never assume CLI fluency.

## Where things live

| Folder | What's in it |
|---|---|
| `domain/` | ATC glossary, personas, public procedures/regulations |
| `design-system/` | Tokens, components, accessibility rules, voice/tone |
| `specs/` | One folder per feature: spec, flow, decisions |
| `research/` | Synthesis docs (redacted) |
| `prototypes/` | React + Vite + Tailwind prototypes |
| `restricted/` | **Gitignored.** Personal scratch area for sensitive material |
| `.claude/skills/` | Reusable workflows (heuristic review, spec draft, etc.) |
| `.claude/commands/` | Slash commands (`/glossary`, `/spec`, `/critique`) |

Each folder has its own `CLAUDE.md` with folder-specific rules — read those before working in that area.

## Voice & tone for generated copy

This system is for safety-critical 24/7 ops. When generating UI copy, error messages, labels, or docs:
- **Terse, unambiguous, active voice.** Controllers read fast under load.
- **No marketing language.** No "delight," no hedging.
- **Standard ATC phraseology** where applicable — check `domain/glossary.md` first.
- **Numbers and units always explicit.** `12 NM`, `FL350`, `RWY 25L`, never just `12` or `35,000`.

## Sensitivity rules — read this

The domain is **restricted/regulated**. Default assumption: nothing in this repo gets pushed to public remotes.

**Never commit:**
- Real callsigns, aircraft registrations, or flight numbers (use fixtures: `OPS01`, `N-TEST`)
- Real lat/long coordinates or operational geometry
- Screenshots of live systems (mockups only)
- Internal SOPs, security plans, or classification-marked content (`FOUO`, `OFFICIAL`, etc.)
- Interview audio/transcripts with identifying info (redact first)

**Use `restricted/`** for any temporarily-sensitive working files. It's gitignored.

**If unsure → ask before writing.** The pre-commit hook catches obvious patterns but not everything.

## How to ask Claude for things

Designers should prefer the slash commands rather than typing long prompts:
- `/glossary <term>` — look up an ATC term
- `/spec <feature-name>` — draft a spec from notes
- `/critique <file-path>` — heuristic + a11y critique

For richer workflows, ask Claude to use a skill by name (e.g. "use the heuristic-review skill on …").

## Conventions

- Specs follow the template in `specs/_template/spec.md`
- All design system rules are in `design-system/` — cite them when reviewing
- Prototypes use the tokens defined in `design-system/tokens.md`
