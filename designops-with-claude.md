# DesignOps with Claude — Proposed Workflow

A proposal for how our UX design team can use Claude (and especially **multi-agent flows**) to make our existing process faster and our deliverables stronger, without changing who owns what.

**Constraints we are designing around:**
- No direct user access — PMs gatekeep contact with controllers.
- Most of us are new to terminal/git — workflows must be 1-or-2-slash-command simple.
- Output must stay safety-conscious: ATC phraseology, redacted, no real callsigns.

---

## TL;DR

We keep all 9 stages of our current process. Claude slots **in between** stages as a parallel "panel of experts" — synthetic users, peer reviewers, edge-case hunters — so by the time we go to the PM, dev, or demo, the obvious issues are already gone. The biggest wins are:

1. **Stage 2** — synthetic controller panel triages our journey map so the questions we send up to the PM are sharper and fewer.
2. **Stage 4** — PM pre-mortem cuts the average 2 review cycles down to ~1.
3. **Stage 5** — auto-generated React storyboard + frame annotations means Figma becomes polish, not authoring.
4. **Stage 6 & 8** — edge-case swarm pre-empts dev rework; spec-adherence sentinel catches drift before demo.

---

## Current process

```mermaid
flowchart TD
    A[1 - Verbal brief from PM<br/>user, problem, existing workflow] --> B[2 - Designer builds journey map<br/>needs and pain points]
    B -.->|wants to validate<br/>blocked by PM| BX[(no user access)]
    B --> C[3 - Lofi wireframes + AC<br/>authored in PowerPoint]
    C --> D{4 - Review with PM, PO<br/>and peer designers}
    D -->|iterate ~2 cycles| C
    D -->|approved| E[5 - Hifi storyboard in Figma<br/>non-interactive, slow]
    E --> F{6 - Propose to devs<br/>edge cases surface}
    F -->|structural rework| C
    F -->|minor| E
    F --> G[7 - Handover spec to devs]
    G --> H{8 - Dev demo<br/>spec-adherence check}
    H -->|rework| G
    H --> I[9 - Ship]

    style BX fill:#ffe1e1,stroke:#c33
```

### Where it hurts today

| Stage | Pain | Cost |
|---|---|---|
| 2 | Can't validate journey map with real controllers | Carry assumptions through every later stage |
| 4 | PM/PO review usually takes 2 cycles | ~1 week lost per feature on rework |
| 5 | Building hifi storyboards in Figma frame-by-frame | The single biggest time sink |
| 6 | Edge cases (comms loss, degraded mode, shift change) surface in dev review | Forces structural rework — invalidates Stage 3-5 work |
| 8 | Spec adherence checked manually at demo | Late, expensive rework |

---

## Proposed process with Claude

Blue boxes are Claude steps. Everything else stays designer-owned.

```mermaid
flowchart TD
    A[1 - Verbal brief from PM] --> A1[[/spec - capture brief into spec.md skeleton]]
    A1 --> B[2 - Designer builds journey map]
    B --> B1[[Synthetic Controller Panel<br/>5 parallel personas critique the map]]
    B1 --> BQ[Designer picks top 3 questions<br/>to send up to PM for real users]
    BQ --> C[3 - Lofi wireframes + AC]
    C --> C1[[/critique - heuristic + a11y review]]
    C1 --> D1[[PM Pre-Mortem<br/>predict PM, PO, regulatory objections]]
    D1 --> D{4 - PM, PO and peer review}
    D -->|iterate ~1 cycle| C
    D -->|approved| E1[[Storyboard Forge<br/>React prototype + frame annotations]]
    E1 --> E[5 - Designer polishes hifi in Figma<br/>now polish, not authoring]
    E --> F1[[Edge-Case Swarm<br/>6 parallel lenses]]
    F1 --> F{6 - Propose to devs}
    F -->|minor| E
    F --> G[7 - Handover spec to devs]
    G --> H1[[Spec-Adherence Sentinel<br/>auto-diff build vs spec]]
    H1 --> H{8 - Dev demo review}
    H --> I[9 - Ship]
    I --> Z1[[Handover Briefer<br/>capture decisions and lessons]]

    style A1 fill:#e1f5ff,stroke:#0a7
    style B1 fill:#e1f5ff,stroke:#0a7
    style C1 fill:#e1f5ff,stroke:#0a7
    style D1 fill:#e1f5ff,stroke:#0a7
    style E1 fill:#e1f5ff,stroke:#0a7
    style F1 fill:#e1f5ff,stroke:#0a7
    style H1 fill:#e1f5ff,stroke:#0a7
    style Z1 fill:#e1f5ff,stroke:#0a7
```

---

## The multi-agent workflows

Each workflow runs **multiple Claude agents in parallel**, each with a different persona or review lens. Parallel matters: when agents run one after the other, later agents anchor on earlier outputs and the panel converges to one bland answer. Parallel agents disagree, and disagreement is where the value is.

### 1. Synthetic Controller Panel — Stage 2

**Closes the "no user access" gap as much as it can be closed.**

| Agent | Lens |
|---|---|
| Veteran approach controller | 15yr en-route, skeptical of new tools |
| Night-shift fatigued controller | 03:00 cognitive load, narrow scan |
| Trainee controller | 6 months in, asks "what does this mean?" |
| Supervisor | Watches 6 sectors, cares about handover + escalation |
| Ramp/ground coordinator | Outside the tower, comms-only, no radar |
| Skeptic moderator | Collates contradictions between personas |

All personas are grounded in `domain/personas.md` and `research/` — they cite the source doc behind every claim.

- **Input:** journey map (PNG/PDF) + feature one-liner
- **Output:** friction-point table per persona, ranked by safety impact, **plus the 3 contradictions between personas the designer cannot resolve alone**
- **What we do with it:** those 3 contradictions become the questions we hand to the PM to bring to real controllers. The PM is more likely to say yes when we ask for 10 minutes on 3 specific questions than when we ask for "user validation."

> ⚠️ This does **not** replace real users. It triages what we ask them so PM-bridged contact is high-yield.

---

### 2. PM Pre-Mortem — Stage 4

| Agent | Lens |
|---|---|
| PM persona | Schedule-driven, asks "what's the MVP cut?" |
| PO persona | Controller-advocate, asks "why not standard phraseology?" |
| Regulatory/safety lens | ICAO / CAAS gaps, audit-trail holes |
| Scope-creep auditor | Features that drifted from the brief |
| Peer-designer mimic | The kinds of comments our colleagues give in the review |

- **Input:** spec + flow + previous PM review notes (if any)
- **Output:** ranked list of likely objections with **pre-drafted designer responses**, plus a "kill these slides before the meeting" list
- **Target outcome:** average PM/PO cycles drops from 2 → 1

---

### 3. Storyboard Forge — Stage 5 (biggest time saver)

The replacement for hand-authoring Figma storyboards. Uses the existing `prototype-scaffold` skill.

| Agent | Lens |
|---|---|
| Frame writer | Generates each storyboard frame's state + caption using `design-system/tokens.md` |
| Voice/tone enforcer | Rewrites copy against `design-system/voice.md` |
| ATC phraseology checker | Validates callouts against `domain/glossary.md` |
| State-machine agent | Enumerates UI states: loading, error, degraded, offline, comms-lost |

- **Input:** spec + flow diagram
- **Output:** working React + Tailwind prototype in `prototypes/` **and** a frame-by-frame markdown storyboard the designer drops into Figma as annotation
- **Why this matters:** Figma becomes the polish layer, not the authoring layer. Designers work top-down (concept → polish) instead of bottom-up (frame-by-frame).

---

### 4. Edge-Case Swarm — Stage 6

Pre-empts the rework that happens when devs find structural problems.

| Agent | Lens |
|---|---|
| Edge-case hunter | Comms loss, radar dropout, dual-failure, shift change mid-incident |
| Adversarial controller | "What if I tap this twice?" "What if I'm wrong?" |
| Data-shape critic | What happens at 0, 1, N, 999 flights/alerts? |
| Latency/degraded-mode agent | 2s lag, stale data, partial sync |
| Accessibility audit | Uses `accessibility-audit` skill — WCAG 2.2 AA + control-room rules |
| Heuristic review | Uses `heuristic-review` skill — Nielsen 10 + ATC safety |

- **Input:** spec + prototype or hifi mockup
- **Output:** one `.story/issues/ISS-*.json` per finding, severity-tagged, **so the dev review starts from a pre-hardened spec**

---

### 5. Spec-Adherence Sentinel — Stage 8

| Agent | Lens |
|---|---|
| Spec diff agent | Compares built UI screenshots/Loom against spec frames |
| Token compliance | Colors/spacing/type against `design-system/tokens.md` |
| Copy fidelity | Labels/microcopy match spec verbatim |
| Interaction-state agent | Confirms enumerated states (from Storyboard Forge) shipped |
| Regression-risk | Flags dev deviations — and whether they are safer or riskier than spec |

- **Input:** spec folder + dev-build screenshots or Loom link
- **Output:** per-screen pass/fail, severity-ranked deviations, **pre-written "ship / fix / accept-and-document" recommendation** per finding

---

### 6. Handover Briefer — End of day

Lightweight, runs in parallel: decisions-log writer, open-questions extractor, blocker lister, next-designer onboarder.

- **Output:** a `.story/` handover the next designer reads in 2 minutes.

---

## What Claude does NOT replace

| Claude is **not** | We still need |
|---|---|
| A real user | PM-bridged controller contact, even if rare |
| A designer's eye | All polish, judgement calls, and final sign-off |
| A safety authority | Regulatory and SME sign-off on anything safety-critical |
| A peer designer | The cross-designer review meeting still happens — it's where calibration lives |

Claude's job is to make sure that when a human (PM, dev, peer designer, controller) does spend time on our work, they spend it on the parts that need their judgement — not on the parts a structured panel of agents could have caught.

---

## Where to start next week

Pick one workflow. **Recommended order, easiest → hardest:**

1. **`/critique` on the next lofi** before the PM meeting (5 minutes, already wired up).
2. **PM Pre-Mortem** on a feature already in the queue — measure if review cycles drop.
3. **Storyboard Forge** on one upcoming feature — measure hours saved vs. hand-authoring Figma.
4. **Synthetic Controller Panel** on the next journey map — bring the 3 contradictions to the PM and see if real-user time becomes easier to get.

Track the impact in `.story/lessons/` so we know what's working before scaling it across the team.
