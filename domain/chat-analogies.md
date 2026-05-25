# Chat Analogies — Declassified Vocabulary for Claude Conversations

When you need to describe a sensitive operational concept in a chat with Claude, use the analog below instead of the real term. Claude will understand what you mean, and nothing sensitive lands in the conversation log.

This is **not** a classification guide. It's a translation layer for design discussions. The mappings are loose-by-design — close enough to explain UX problems, not close enough to reconstruct anything operational.

---

## How to use it

1. Find the concept you want to describe in the left column.
2. Use the **analog phrase** in the right column when chatting with Claude.
3. If your concept isn't in the table, drop it in `restricted/` and ask a teammate to help add a mapping.

Example:
> Instead of: *"The ATIS broadcast includes the [REDACTED] security hold frequency"*
> Say: *"The automated status board includes a note from the locked-room channel"*

---

## Facility & physical zones

| Real concept | Analog phrase |
|---|---|
| Specific runway identifier (e.g. RWY 25L) | "the main active lane" / "the secondary lane" |
| Airside / sterile area | "inside the locked floor" |
| Ramp / apron | "the loading dock" |
| Tower cab | "the observation booth" |
| TRACON / approach control floor | "the lower operations floor" |
| Center / en-route facility | "the regional hub" |
| Gate hold area | "the staging queue" |
| Deicing pad | "the pre-clearance bay" |
| Military-use sector | "the restricted wing" |

---

## Communication channels

| Real concept | Analog phrase |
|---|---|
| Specific VHF/UHF frequency | "the assigned channel" |
| Guard frequency (121.5 / 243.0) | "the emergency broadcast channel" |
| Interphone / landline | "the internal phone line" |
| CPDLC session | "the text-message thread" |
| Hotline to adjacent sector | "the direct line next door" |
| Classified comms circuit | "the locked-room channel" |
| Recorded line | "the logged channel" |
| Pilot-controller voice | "the live voice channel" |

---

## Operational states & conditions

| Real concept | Analog phrase |
|---|---|
| Ground stop | "a full intake hold" |
| Flow control program (GDP / AFP) | "a metered intake program" |
| Alert 1 / Alert 2 / Alert 3 | "yellow status" / "amber status" / "red status" |
| ESCAT (Emergency Security Control of Air Traffic) | "the emergency network lockdown" |
| NOTAM-driven closure | "a posted closure notice" |
| IMC / IFR conditions | "low-visibility mode" |
| VMC / VFR conditions | "clear-visibility mode" |
| Capacity reduction event | "a throughput constraint" |
| Off-nominal / contingency operation | "fallback mode" |

---

## Personnel & access levels

| Real concept | Analog phrase |
|---|---|
| Controller-in-charge (CIC) | "the shift lead" |
| Traffic management unit (TMU) | "the flow-planning team" |
| Watch supervisor | "the floor supervisor" |
| Military liaison officer | "the restricted-wing rep" |
| Security coordinator | "the access coordinator" |
| Credentialed airside worker | "a locked-floor badge holder" |
| SIDA badge holder | "a full-access badge holder" |

---

## Data & documents

| Real concept | Analog phrase |
|---|---|
| Internal SOP / LOA | "the internal playbook" |
| FOUO / Sensitive material | "restricted-folder material" |
| Live strip / flight progress strip | "the active work ticket" |
| Flight plan data | "the job order" |
| Radar track | "the live dot" |
| ACARS message | "the automated status ping" |
| ATIS recording | "the automated status board" |

---

## Events & incidents

| Real concept | Analog phrase |
|---|---|
| Runway incursion | "an unauthorized entry to the active lane" |
| Bird strike | "a foreign-object impact event" |
| Security threat / suspicious aircraft | "a flagged-account event" |
| Aircraft in distress (MAYDAY) | "a critical-failure call" |
| Comm loss (7600 squawk) | "a dropped-connection event" |
| Unlawful interference (7500 squawk) | "a hostile-takeover event" |
| Runway excursion | "an out-of-bounds departure" |
| Wake turbulence event | "a downstream turbulence event" |

---

## When no analog fits

If you're stuck, describe the **UX problem** rather than the concept. Claude doesn't need the operational detail to help with a layout or flow question.

> Good: *"A user needs to quickly confirm a handoff to the next zone before a tight deadline — what's the best way to show urgency without triggering alert fatigue?"*
>
> Not needed: *"When GND passes [specific callsign] to TWR during a [specific procedure]…"*

Save anything that requires the real terminology in `restricted/` and work from there offline.
