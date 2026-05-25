# Airport C2 Comms — Design Repo

This is the design team's shared workspace. It holds our ATC domain knowledge, design system, feature specs, research, and React prototypes — all in one place so Claude Code can help with any of them without us re-explaining context every session.

## One-time setup

1. Install Claude Code (see https://claude.com/claude-code for install instructions).
2. Clone this repo: `git clone <repo-url>` (ask a teammate for the URL).
3. Open the repo folder in your terminal: `cd clod`.
4. Run `claude` — you're in.

If you're new to the terminal, that's fine. The three commands below are 90% of what you'll do.

## The three things you'll do most

| You want to… | Type this |
|---|---|
| Look up an ATC term | `/glossary TCAS` |
| Draft a spec from rough notes | `/spec runway-incursion-alert` |
| Get a critique of a spec or screen | `/critique specs/foo/spec.md` |

You can also just talk to Claude in plain English — the slash commands are shortcuts.

## Discussing sensitive concepts with Claude

You can talk to Claude about any operational concept — but use the analog vocabulary in [`domain/chat-analogies.md`](domain/chat-analogies.md) when the real term is restricted or internal. The file maps real airport/ATC concepts (facility zones, comms channels, incident types, personnel roles) to plain-language stand-ins that Claude will understand without anything sensitive appearing in the conversation log.

If a concept isn't in the table, describe the **UX problem** instead of the operational detail — Claude usually doesn't need the specific term to help with a design question.

## What NOT to put in this repo

This is a restricted/regulated project. Before you paste anything from Notion, email, or an interview, check that it doesn't contain:

- Real callsigns or flight numbers (`UAL237`, `SQ891`) → use `OPS01`, `OPS02` instead
- Real coordinates or airport-specific operational geometry
- Screenshots of any live or production system
- Internal SOPs, security plans, classification markers (`FOUO`, `OFFICIAL`)
- Identifiable info from user interviews

**When in doubt:** save it in the `restricted/` folder — that folder is excluded from git and stays on your laptop only.

## Migrating a page from Notion

1. Copy the Notion page content.
2. Paste into the right folder (`specs/<feature>/`, `domain/`, `design-system/`, `research/`).
3. Ask Claude: *"reformat this to our spec template"* (or glossary entry, etc.).
4. Review and commit when it looks right.

## Folder map

- `domain/` — ATC glossary, personas, public references
- `design-system/` — tokens, components, accessibility rules, voice
- `specs/` — feature specs (one folder per feature)
- `research/` — synthesis docs (already redacted)
- `prototypes/` — React + Tailwind prototypes
- `restricted/` — your personal scratch for sensitive material (not committed)

## Getting help

Ask Claude. Seriously — it has the full context of this repo. If you'd type the question into Slack, type it into Claude first.
