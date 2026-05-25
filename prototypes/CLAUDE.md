# prototypes/

React + Vite + Tailwind prototypes. Used for stakeholder demos, interactive walkthroughs, and validating spec decisions before handoff.

## Stack

- React 18 + TypeScript
- Vite (dev + build)
- Tailwind CSS (consumes tokens from `design-system/tokens.md` via `tailwind.config.js`)

## Run

```bash
cd prototypes
npm install   # first time only
npm run dev   # opens at http://localhost:5173
```

## Conventions

- **No real data.** Use fixtures in `src/fixtures/` with callsigns from `domain/glossary.md`'s callsign conventions section (`OPS01`, `N-TEST`, etc.).
- **Tokens, not hex.** Pull from `tailwind.config.js` (which mirrors `../design-system/tokens.md`). If a token doesn't exist for what you need, add it to `tokens.md` *first*, then sync the Tailwind config.
- **One screen = one file** in `src/screens/<screen-name>.tsx`
- **Components in `src/components/`** must correspond 1:1 with entries in `../design-system/components.md`
- **No backend.** Prototypes are static or use mocked data.

## When generating prototype code

Use the `prototype-scaffold` skill. It reads the relevant spec, pulls tokens, and produces a starter component aligned with our patterns.

## What NOT to do here

- Don't fetch from real APIs (no live ATC data, no live weather)
- Don't include screenshots/images of production systems in `public/`
- Don't store credentials or tokens in code or env files
