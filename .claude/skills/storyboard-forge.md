---
name: storyboard-forge
description: Stage 5 multi-agent workflow. Takes an approved spec + flow diagram and produces (1) a frame-by-frame storyboard annotation doc for Figma and (2) a static React + Tailwind prototype showing every UI state. Replaces manual Figma storyboard authoring.
---

# Storyboard Forge

## Purpose

Convert an approved lofi spec into two ready-to-use outputs:
1. `specs/<feature>/storyboard.md` — frame table the designer annotates Figma from
2. `prototypes/src/screens/<Name>.tsx` — static React screen showing every state

Figma becomes the polish layer, not the authoring layer.

## When to use

After Step 4 (PM/PO approval of lofi). Before Step 6 (dev review).

## Inputs

Tell Claude:
- Path to `specs/<feature>/spec.md`
- Path to `specs/<feature>/flow.md`
- The React screen name (PascalCase, e.g. `SOPViewer`)

## What Claude does

Runs 3 agents in parallel, then synthesizes their output into the two deliverables.

---

### Agent 1 — Frame Writer

**Job:** Read the spec and flow, produce an exhaustive frame inventory.

**Prompt template:**
> You are the Frame Writer for the Storyboard Forge. Read `[spec path]` and `[flow path]`. For every distinct UI state, produce: Frame ID (prefix-NN), State name, Trigger, Elements on screen, Primary focus element, Figma annotation (1 sentence), Transition out. Cover all happy path, loading, error, empty, and edge-case frames mentioned in the spec. Output as a markdown table. Flag any state you cannot determine from the spec.

**Output feeds:** storyboard.md frame table + React component state list

---

### Agent 2 — Voice/Tone Enforcer + ATC Phraseology Checker

**Job:** Audit every copy string against `design-system/voice.md` and `domain/glossary.md`.

**Prompt template:**
> You are the Voice/Tone Enforcer and ATC Phraseology Checker. Read the Copy section of `[spec path]`, then `design-system/voice.md` and `domain/glossary.md`. For each copy string: check active voice, ≤12 words for buttons/labels, no prohibited words, banner format, error format, ATC abbreviations defined. Flag violations with the corrected string. Then output a single clean copy table (Context | Final string) incorporating all corrections. Flag terms missing from glossary.md.

**Output feeds:** corrected copy strings used in React prototype and storyboard annotations

---

### Agent 3 — State Machine Enumerator

**Job:** Map all states and transitions, flag spec gaps.

**Prompt template:**
> You are the State Machine Agent. Read `[spec path]` and `[flow path]`. List every UI state. Map all valid transitions (From → To | On event). Then identify gaps: states in spec text but not flow diagram (or vice versa); states in neither but needed (auth denied, session expiry, concurrent users, slow network, empty-after-delete, data integrity edge cases). For each gap: name, description, recommended handling.

**Output feeds:** gap section appended to storyboard.md; additional edge-case frames in React prototype

---

## Synthesis — what Claude writes after agents return

1. **`specs/<feature>/storyboard.md`**
   - Frame table from Agent 1 (all frames with Figma annotations)
   - Corrected copy from Agent 2 (inline in table)
   - Gap analysis from Agent 3 (separate section at bottom)

2. **`prototypes/src/screens/<Name>.tsx`**
   - One `<Frame>` section per frame
   - Uses corrected copy strings from Agent 2
   - Covers all states including gaps flagged by Agent 3
   - Follows codebase conventions: token class names from `tailwind.config.js`, Lucide icons, TypeScript interfaces, no real data (fixtures from `src/fixtures/`)

3. **`prototypes/src/fixtures/<feature>.ts`** (if needed)
   - Fictional fixture data per `domain/glossary.md` callsign conventions

4. **Update `prototypes/src/App.tsx`** — add screen to the switcher nav

5. **Glossary additions** — any terms Agent 2 flags as missing from `domain/glossary.md`

---

## Conventions

- Frame IDs: 2-letter prefix + zero-padded number (SV-01, SM-02, etc.)
- Frame prefix comes from the feature abbreviation — agree with team before running
- Each React frame: fixed-height container (320–400px), frame label + state name above, Figma annotation below in `text-text-secondary italic`
- Never hardcode hex in prototype — pull from Tailwind token classes
- Use `sopFixtures`, `aircraftFixtures`, etc. — never real callsigns or real SOP content
- Redundant cues on all status elements: color + label, never color alone

## Gap handling

Gaps from Agent 3 are:
1. Logged in the storyboard.md gap section with recommended handling
2. Turned into placeholder frames in the React prototype (frame shown with "[Gap] — not yet specced" annotation style)
3. Added to the spec's Open questions section with `@IH — from Storyboard Forge gap analysis`

## Running time

Approximately 2–4 minutes for a mid-complexity feature (10–15 frames). Larger features with many error states may take longer.

## Example invocation

> Use the storyboard-forge skill on specs/sop-viewer/spec.md and specs/sop-viewer/flow.md. Screen name: SOPViewer.
