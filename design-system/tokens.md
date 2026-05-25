# Design Tokens

Single source of truth for visual values. Prototypes consume these by name (not raw values). Update here, then update Tailwind config.

## Color — status palette

Designed for control-room lighting (200–400 lux ambient, occasional dimming to 50 lux overnight). All status colors have a paired icon — see `a11y-rules.md`.

| Token | Hex | Use |
|---|---|---|
| `status.normal` | `#1F8A3B` | Normal/OK state |
| `status.advisory` | `#1E6FD9` | Informational, no action required |
| `status.caution` | `#D9A21E` | Caution — operator attention needed |
| `status.warning` | `#E36B1F` | Warning — action recommended |
| `status.alert` | `#D9251E` | Alert — immediate action required |
| `status.lost` | `#7A4DD9` | Comms/data loss / stale |

## Color — neutrals

| Token | Hex | Use |
|---|---|---|
| `surface.0` | `#0F1115` | Primary background (dark mode default) |
| `surface.1` | `#171A21` | Card / panel |
| `surface.2` | `#1F232C` | Elevated panel |
| `text.primary` | `#F2F4F8` | Primary text (≥7:1 on surface.0) |
| `text.secondary` | `#A8B0BD` | Secondary text |
| `text.disabled` | `#5C6370` | Disabled / inactive |

## Typography

| Token | Family | Size / Line |
|---|---|---|
| `font.mono` | "JetBrains Mono", monospace | Used for callsigns, codes, numeric data |
| `font.sans` | "Inter", system-ui | Used for prose, labels |
| `type.callsign` | mono | 16/20, tracking 0.02em |
| `type.body` | sans | 14/20 |
| `type.label` | sans | 12/16, uppercase, tracking 0.05em |
| `type.heading` | sans | 18/24, weight 600 |

## Spacing (4px base)

`space.1` = 4px · `space.2` = 8px · `space.3` = 12px · `space.4` = 16px · `space.6` = 24px · `space.8` = 32px

## Sizing — interactive

| Token | Value |
|---|---|
| `target.min` | 48px (hard floor) |
| `target.default` | 56px |
| `target.dense` | 48px (for high-density panels only) |

## Motion

| Token | Value |
|---|---|
| `motion.fast` | 120ms |
| `motion.default` | 200ms |
| `motion.emphasized` | 320ms |
| `motion.easing` | cubic-bezier(0.2, 0.0, 0.0, 1.0) |

Honor `prefers-reduced-motion`: collapse all durations to 0ms.
