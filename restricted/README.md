# restricted/ — sensitive working area

**This folder is gitignored.** Files placed here stay on your laptop only and never push to the remote.

## What goes here

- Raw interview audio/transcripts (before redaction)
- Real callsigns, registrations, or operational data you're working with temporarily
- Screenshots of live systems (for reference only — don't put final mockups here)
- Internal SOPs, security plans, classification-marked docs
- Anything you're not yet sure is safe to commit

## Workflow

1. Drop the sensitive file here.
2. Ask Claude to summarize/redact/extract only the public, non-sensitive parts.
3. Save the redacted output in the appropriate committed folder (`domain/`, `research/`, `specs/`).
4. The original stays here, never committed.

## If you accidentally committed sensitive content

Stop. Don't push. Tell the team lead immediately. We may need to rewrite git history.

Prevention: the pre-commit hook in `.claude/settings.json` scans for common patterns (classification markers, real-looking callsigns) — but it doesn't catch everything. Human review is required.
