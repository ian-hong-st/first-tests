# design-system/

The design system rules for the airport C2 comms project. **All UI work must conform to these.** When critiquing or generating UI, cite specific files/sections here.

## Files

- `tokens.md` — colors, typography, spacing, motion (the only place these are defined)
- `components.md` — patterns and components, with usage rules
- `a11y-rules.md` — accessibility floor: contrast, redundant cues, target sizes, motion safety
- `voice.md` — copy rules (added when we get there)

## Hard rules (apply to all UI)

1. **Contrast minimum**: 7:1 for primary text, 4.5:1 for secondary (above WCAG AA because of variable control-room lighting).
2. **No color-only state.** Every status must also have an icon, position, or text label.
3. **Minimum interactive target**: 44×44 px (Apple) / 48×48 px (Material) — we use **48×48** as the floor.
4. **No modal alerts** for routine ops. Use inline, dismissible banners with clear recovery actions.
5. **Motion safety**: Respect `prefers-reduced-motion`. No flashing >3 Hz (seizure risk).
6. **Sound is supplementary, never primary.** Always pair audio cues with persistent visual state.

## When generating UI

- Pull color/spacing/type values from `tokens.md` by name — never hardcode hex/px in prototypes.
- Reference `a11y-rules.md` in every spec's "Constraints" section.
- For copy, follow voice rules in root `CLAUDE.md` ("Voice & tone for generated copy").
