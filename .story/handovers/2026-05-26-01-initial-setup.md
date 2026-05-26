# Initial Setup Handover — Airport C2 Comms Design Repo

**Date:** 2026-05-26
**Session type:** Storybloq project initialization

---

## What was done

Initialized storybloq for the Airport C2 Comms design repo (`clod`). The `.story/` scaffold existed but had no tickets. Analyzed the full repo, proposed a 5-phase roadmap, ran an independent review pass (which flagged 6 gaps), incorporated all findings, and created everything after user approval.

---

## Project profile

| Field | Value |
|---|---|
| Repo | Airport C2 Comms design repo (`clod`) |
| Purpose | Design team shared brain: ATC domain knowledge, design system, feature specs, React+Tailwind prototypes |
| End users | P1 Tower Controller, P2 Ground Controller, P3 Supervisor, P4 AGL Technician, P5 Airfield Maintenance Operative |
| Stack | Markdown + TypeScript (Vite + React + Tailwind prototypes) |
| Sensitivity | Restricted/regulated domain — nothing pushed to public remotes |

---

## Roadmap created

5 phases, 28 tickets total.

### Phase 1: Foundation — 8 complete, 1 remaining
- T-001 Workflow scaffolding ✓
- T-002 ATC glossary initial entries ✓
- T-003 Personas P1–P5 ✓
- T-004 Design tokens ✓
- T-005 Component patterns guide ✓
- T-006 Accessibility rules ✓
- T-007 Voice/tone guide ← **next open ticket in this phase**
- T-008 Crash emergency role research ✓
- T-009 Aircraft crash ATC flow diagram ✓

### Phase 2: Emergency Comms — 0 complete, 6 open
- T-010 Aircraft crash emergency spec (blocked by T-007, T-009)
- T-011 Critique: aircraft crash spec (blocked by T-010)
- T-012 Runway incursion research
- T-013 Runway incursion alert spec (blocked by T-012)
- T-014 Critique: runway incursion spec (blocked by T-013)

Note: T-008 and T-009 are in phase emergency-comms but marked complete.

### Phase 3: Routine Ops — 7 open
- T-015 Routine-ops desk research ← **first unblocked ticket**
- T-016 Tower shift handoff spec (blocked by T-015)
- T-017 Ground Controller (P2) workflow spec (blocked by T-015)
- T-018 Ground↔Tower coordination spec (blocked by T-016, T-017)
- T-019 Supervisor situational overview spec (blocked by T-015)
- T-020 Critique: supervisor overview spec (blocked by T-019)
- T-021 ATIS/NOTAM display spec (blocked by T-015)

### Phase 4: Ground Ops — 3 open
- T-022 Movement area clearance request spec (blocked by T-014)
- T-023 Hazard reporting flow spec
- T-024 Vehicle UI critique P4/P5 (blocked by T-022, T-023)

### Phase 5: Prototypes — 4 open
- T-025 Emergency comms prototype (blocked by T-011)
- T-026 Ground ops prototype (blocked by T-024)
- T-027 Supervisor dashboard prototype (blocked by T-020)
- T-028 ATIS/NOTAM prototype (blocked by T-021)

---

## Key decisions made during setup

- **Research-before-spec discipline:** Each spec phase has a preceding desk research ticket. Independent reviewer flagged this gap; enforced across all phases.
- **Voice guide gates first spec:** T-007 (voice/tone guide) must complete before T-010 (first spec). Prevents UI copy from being drafted without a voice standard.
- **P2 (Ground Controller) gets dedicated spec:** T-017 added after reviewer noted P2 had no standalone spec — only the GND/TWR coordination framing.
- **Per-spec critique tickets kept:** Reviewer suggested consolidating critique tickets; decision was to keep them discrete as explicit workflow gates.
- **ATIS/NOTAM gets a prototype:** T-028 added after reviewer flagged T-021 as orphaned with no downstream.
- **No GitHub import:** Sensitive domain — default assumption is no public remote.
- **Quality pipeline:** Minimal (no automated test suite for a design-only repo). Prototype builds use `npm run build` but no CI configured.

---

## What to do next

1. **T-007 — Voice/tone guide.** Only remaining blocker before spec drafting can begin. Create `design-system/voice.md` using the copy rules from root `CLAUDE.md` as a starting point.
2. **T-012 — Runway incursion research.** Unblocked and can run in parallel with T-007.
3. **T-015 — Routine-ops desk research.** Also unblocked; can start independently.
