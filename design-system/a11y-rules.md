# Accessibility Rules

These are the floor, not the ceiling. Every spec and prototype must meet these; many features will need to exceed them.

## Contrast

- **Primary text on surface**: ≥ **7:1** (above WCAG AAA for variable lighting)
- **Secondary text**: ≥ **4.5:1**
- **UI components (borders, focus rings, icons)**: ≥ **3:1**
- **Status colors must remain distinguishable** when desaturated by 60% (simulates colorblind + dim conditions)

Tools: `tokens.md` values are pre-checked. If you add a new color, run a contrast check against `surface.0` and `surface.1`.

## Redundant cues (the C2 hard rule)

Every status, error, alert, or state change must convey meaning through **at least 2 of these 4 channels**:

1. Color
2. Icon / shape
3. Position (e.g. stacked-by-severity)
4. Text label

**Examples:**
- ✅ Red icon + "ALERT" label + persistent in alert tray → meaning carried by color, icon, label, position
- ❌ Red dot only → fails (color only)
- ❌ "!" icon only → fails (no label, ambiguous)

## Audio

- Audio is **supplementary**. The state must be fully comprehensible silently.
- Pair every distinct audio cue with a persistent visual indicator (banner, badge, or icon).
- Allow per-channel mute, but never mute critical-tier alerts by default.

## Motion

- Honor `prefers-reduced-motion`: animations collapse to 0ms.
- No flashing element > 3 Hz (seizure trigger).
- Don't use motion to convey critical info — pair with persistent visual state.

## Target sizing

- Minimum interactive target: **48×48 px**
- Recommended: **56×56 px** for primary actions
- Dense panels (radar overlays, sortable rows): may use 48×48 with explicit hover/focus expansion to 56×56

## Focus visibility

- Visible focus ring on **every** interactive element, ≥ 3:1 against background
- Focus order must follow visual reading order (test with Tab key)

## Keyboard

- All actions must be reachable by keyboard alone
- Use semantic HTML (`button`, `a`, `nav`) — never `div` with `onClick`
- Document keyboard shortcuts in each spec under a "Keyboard" section

## Screen reader

- Status badges must have `aria-label` or `aria-describedby` text — not just an icon
- Live status changes use `aria-live="polite"` for advisory, `aria-live="assertive"` for alerts
- Decorative icons use `aria-hidden="true"`

## Fatigue tolerance (overnight shifts)

- Avoid fine targets and dense hierarchies in primary workflows
- Auto-dim non-critical UI between 22:00–06:00 local (per controller preference)
- Critical alerts maintain full contrast regardless of dimming
