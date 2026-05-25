---
name: prototype-scaffold
description: Use this skill to generate a React + Tailwind prototype starter from a feature spec. Reads tokens from the design system and produces a component aligned with our patterns. Trigger when the user wants to prototype a spec or asks for "a starter for X".
---

# prototype-scaffold

Generate a React + TypeScript + Tailwind prototype component for a feature.

## When to use

- User says "prototype this spec" / "make a starter for X"
- After a spec has been drafted and is ready for visual exploration
- Building a stakeholder demo screen

## How to run

1. **Read inputs:**
   - The target spec file (`specs/<feature>/spec.md`)
   - `design-system/tokens.md` — for color/spacing/typography tokens
   - `design-system/components.md` — for existing components to reuse
   - `prototypes/CLAUDE.md` — for project conventions
   - `prototypes/tailwind.config.js` — to confirm available token classes

2. **Check the spec's "UI behavior" section** to identify:
   - Which design-system components are referenced
   - State transitions and conditional rendering
   - Keyboard shortcuts
   - Copy strings

3. **Decide where the file goes:**
   - Screen-level: `prototypes/src/screens/<feature-name>.tsx`
   - Component-level: `prototypes/src/components/<ComponentName>.tsx` (must correspond to an entry in `design-system/components.md`)

4. **Generate the component** following these rules:
   - **TypeScript with explicit prop types** — no `any`
   - **Tailwind classes only** — use token-backed classes (`bg-status-alert`, `text-primary`) from the project config. If a needed token doesn't have a class, **stop and add it to `tokens.md` first**.
   - **Use fixtures, never real data** — import from `src/fixtures/`. Generate the fixture file if it doesn't exist, using callsigns like `OPS01`, `OPS02`.
   - **Apply the a11y rules:**
     - Every status has color + icon + label (use lucide-react icons)
     - Interactive targets ≥ 48px (`min-h-12 min-w-12`) or ≥ 56px for primary (`min-h-14 min-w-14`)
     - Visible focus rings (`focus-visible:ring-2 focus-visible:ring-offset-2`)
     - Semantic HTML (`<button>`, not `<div onClick>`)
     - `aria-label` on icon-only buttons
     - `aria-live` on live status regions
   - **No modal dialogs** (forbidden). Use inline banners.
   - **Honor `prefers-reduced-motion`** via Tailwind's `motion-reduce:` variants

5. **Add a comment block at the top** linking back to the spec:
   ```tsx
   // Prototype for: specs/<feature>/spec.md
   // Status: starter — not production code
   ```

6. **Write the file** and report:
   - Path written
   - Tokens consumed
   - Any tokens or components missing that need to be added before this prototype is complete

## Constraints

- Do not fetch from real APIs in the prototype. All data is static/fixture.
- Do not commit any image of a real system to `prototypes/public/`.
- If you need a component that's not in `design-system/components.md`, propose adding it there *first*, then implement.
- One file per screen — don't auto-generate multiple files in one pass.
