# ATC Glossary

Project glossary for our airport C2 comms system. Add new entries in alphabetical order. Each entry: term, expansion, definition, optional cross-references.

Only **public-domain** terminology. Do not add internal SOP-specific terms here.

---

**ACARS** (Aircraft Communications Addressing and Reporting System) — Digital datalink system for short messages between aircraft and ground stations. See: CPDLC.

**AIP** (Aeronautical Information Publication) — Official publication containing aeronautical info essential to air navigation, issued by each state's civil aviation authority.

**APP / APPROACH** — Approach control facility; manages aircraft transitioning between en-route airspace and the terminal area.

**ATIS** (Automatic Terminal Information Service) — Continuous broadcast of recorded non-control info at busier airports (weather, active runways, NOTAMs).

**CPDLC** (Controller-Pilot Data Link Communications) — Text-based controller-pilot messaging, supplements voice radio. See: ACARS.

**FL** (Flight Level) — Altitude expressed in hundreds of feet above 1013.25 hPa standard pressure. `FL350` = 35,000 ft.

**GND / GROUND** — Ground control; manages aircraft and vehicle movement on taxiways and non-active runways.

**ILS** (Instrument Landing System) — Precision approach aid providing lateral (localizer) and vertical (glideslope) guidance.

**METAR** (Meteorological Aerodrome Report) — Standardized hourly weather observation report from an airport.

**NOTAM** (Notice to Air Missions) — Time-critical notice about hazards, status changes, or other operational info.

**PIREP** (Pilot Report) — Pilot-submitted weather observation, used by controllers to brief other aircraft.

**RWY** (Runway) — Designated rectangular surface for landing/takeoff. Numbered by magnetic heading (e.g. `RWY 25L` = ~250°, left of parallel pair).

**SID** (Standard Instrument Departure) — Published departure route from a specific airport/runway.

**SQUAWK** — Transponder code (4-digit octal) assigned by ATC for radar identification. Code `7500` = hijack, `7600` = comms failure, `7700` = emergency.

**STAR** (Standard Terminal Arrival Route) — Published arrival route into a specific airport.

**TCAS** (Traffic Collision Avoidance System) — Onboard system that detects nearby aircraft via transponder and issues Resolution Advisories (RAs) to avoid collisions. RA compliance is mandatory and overrides ATC instructions.

**TWR / TOWER** — Tower control; manages aircraft on active runways and within the immediate vicinity of the airport.

**WAKE TURBULENCE** — Vortices trailing aircraft, hazardous to following aircraft. Separation minima depend on aircraft weight categories (Super/Heavy/Medium/Light).

---

## Callsign conventions used in this project

For all examples, mockups, fixtures, and prototypes, use these **fictional** callsigns:

- `OPS01`, `OPS02`, ... — generic operational fixtures
- `N-TEST`, `N-DEMO` — generic aircraft registrations
- Avoid real airline ICAO codes (UAL, BAW, SIA, etc.) in committed files

If real callsigns appear in interview transcripts or screenshots, **redact before committing**.
