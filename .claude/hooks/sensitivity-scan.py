#!/usr/bin/env python3
"""PreToolUse hook: scan Write/Edit content for sensitive patterns.

Exempts meta-docs (CLAUDE.md, README.md, SKILL.md, settings, hooks themselves,
and anything under restricted/) so policy docs can name the patterns.
"""
import sys
import json
import re

EXEMPT_BASENAMES = {
    "CLAUDE.md",
    "README.md",
    "SKILL.md",
    ".gitignore",
    "settings.json",
    "settings.local.json",
    "sensitivity-scan.py",
}

# Patterns are split with brackets so this file itself doesn't trip the regex.
CLASSIFICATION_RE = re.compile(
    r"\b(" + "F" + "OUO|" + "C" + "LASSIFIED|" + "S" + "ECRET|NOFORN)\b"
)
CALLSIGN_RE = re.compile(
    r"\b(UAL|DAL|AAL|SWA|JBU|BAW|SIA|CPA|AFR|DLH|KLM|UAE|QFA)\d{2,4}\b"
)

def main() -> None:
    try:
        payload = json.load(sys.stdin)
    except Exception:
        print("{}")
        return

    tool_input = payload.get("tool_input", {}) or {}
    path = tool_input.get("file_path", "") or ""
    content = (tool_input.get("content") or "") + (tool_input.get("new_string") or "")

    basename = path.rsplit("/", 1)[-1]
    if basename in EXEMPT_BASENAMES or "/restricted/" in path or "/.claude/hooks/" in path:
        print("{}")
        return

    if CLASSIFICATION_RE.search(content):
        print(json.dumps({
            "decision": "block",
            "reason": "Possible classification marker detected. Move sensitive content to restricted/ (gitignored)."
        }))
        return

    if CALLSIGN_RE.search(content):
        print(json.dumps({
            "decision": "ask",
            "reason": "This looks like a real airline callsign. Use OPS01/OPS02 fixtures instead. Continue?"
        }))
        return

    print("{}")

if __name__ == "__main__":
    main()
