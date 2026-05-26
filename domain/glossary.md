# ATC Glossary

Project glossary for our airport C2 comms system. Add new entries in alphabetical order. Each entry: term, expansion, definition, optional cross-references.

Only **public-domain** terminology. Do not add internal SOP-specific terms here.

---

**ACARS** (Aircraft Communications Addressing and Reporting System) — Digital datalink system for short messages between aircraft and ground stations. See: CPDLC.

**AGL** (Airfield Ground Lighting) — The collective term for all ground-based lighting systems on an airport's movement area: runway edge/threshold/touchdown zone lights, taxiway centerline and edge lights, stop bars, and approach lighting. Maintained by AGL Technicians (P4). See: PAPI, Stop Bar.

**AIP** (Aeronautical Information Publication) — Official publication containing aeronautical info essential to air navigation, issued by each state's civil aviation authority.

**APP / APPROACH** — Approach control facility; manages aircraft transitioning between en-route airspace and the terminal area.

**ARFF** (Aircraft Rescue and Fire Fighting) — Airport emergency service responsible for responding to aircraft accidents and incidents on or near the movement area. During a runway closure, ARFF incident commander (IC) must clear the hot zone before reopen criteria can be met. See: Movement Area.

**ATIS** (Automatic Terminal Information Service) — Continuous broadcast of recorded non-control info at busier airports (weather, active runways, NOTAMs).

**CPDLC** (Controller-Pilot Data Link Communications) — Text-based controller-pilot messaging, supplements voice radio. See: ACARS.

**FL** (Flight Level) — Altitude expressed in hundreds of feet above 1013.25 hPa standard pressure. `FL350` = 35,000 ft.

**FOD** (Foreign Object Debris / Foreign Object Damage) — Any object on the movement area capable of damaging aircraft or engines. FOD sweeps are performed by AMOs (P5) before the first departure and after incidents. Controllers must be notified immediately of FOD on or near active surfaces.

**GND / GROUND** — Ground control; manages aircraft and vehicle movement on taxiways and non-active runways.

**HOT ZONE** — The area immediately surrounding an accident/incident site declared by ARFF. All non-emergency personnel and vehicles must stay clear. The hot zone is released by the ARFF IC; release is a prerequisite for runway reopen. See: ARFF, Movement Area.

**ILS** (Instrument Landing System) — Precision approach aid providing lateral (localizer) and vertical (glideslope) guidance.

**METAR** (Meteorological Aerodrome Report) — Standardized hourly weather observation report from an airport.

**LDA** (Landing Distance Available) — The length of runway declared available and suitable for the ground run of a landing aircraft. May be less than full runway length during partial closures. See: TORA.

**Movement Area** — The part of an aerodrome used for the surface movement of aircraft, comprising the maneuvering area (runways, taxiways) and aprons. All ground vehicle entry requires explicit ATC clearance. See: GND, TWR.

**NOF** (NOTAM Office) — The facility or unit responsible for receiving, processing, and distributing NOTAMs. During a runway closure, P3 (Supervisor) initiates NOTAM requests to the NOF. See: NOTAM.

**NOTAM** (Notice to Air Missions) — Time-critical notice about hazards, status changes, or other operational info. During a runway closure, an initial NOTAM must be filed within ~10 min of the closure declaration; a cancellation NOTAM is required on reopen. See: NOF.

**PAPI** (Precision Approach Path Indicator) — Four-light visual glideslope aid positioned beside the runway threshold. All-white = too high; all-red = too low; 2 white + 2 red = on glidepath. Maintained by AGL Technicians (P4). See: AGL.

**PIREP** (Pilot Report) — Pilot-submitted weather observation, used by controllers to brief other aircraft.

**RWY** (Runway) — Designated rectangular surface for landing/takeoff. Numbered by magnetic heading (e.g. `RWY 25L` = ~250°, left of parallel pair).

**SID** (Standard Instrument Departure) — Published departure route from a specific airport/runway.

**TDZ** (Touchdown Zone) — The first portion of the runway available for landing, where aircraft are expected to make first contact. TDZ lights confirm RWY usability after an incident; their serviceability is a reopen criterion. See: AGL, RWY.

**TORA** (Takeoff Run Available) — The length of runway declared available and suitable for the ground run of an aircraft taking off. May be reduced during partial closures. See: LDA.

**SQUAWK** — Transponder code (4-digit octal) assigned by ATC for radar identification. Code `7500` = hijack, `7600` = comms failure, `7700` = emergency.

**STAR** (Standard Terminal Arrival Route) — Published arrival route into a specific airport.

**Stop Bar** — Elevated in-pavement red lights across a taxiway or runway entrance, controlled by ATC. Illuminated = hold; extinguished = cleared to proceed. Stop bar status is a critical AGL system state monitored by both tower controllers and AGL Technicians (P4). See: AGL.

**TCAS** (Traffic Collision Avoidance System) — Onboard system that detects nearby aircraft via transponder and issues Resolution Advisories (RAs) to avoid collisions. RA compliance is mandatory and overrides ATC instructions.

**TWR / TOWER** — Tower control; manages aircraft on active runways and within the immediate vicinity of the airport.

**WAKE TURBULENCE** — Vortices trailing aircraft, hazardous to following aircraft. Separation minima depend on aircraft weight categories (Super/Heavy/Medium/Light).

---

## Callsign conventions used in this project

For all examples, mockups, fixtures, and prototypes, use these **fictional** callsigns:

- `OPS01`, `OPS02`, ... — generic operational fixtures
- `N-TEST`, `N-DEMO` — generic aircraft registrations
- `VEH-01`, `VEH-02`, ... — airfield ground vehicles (AGL Tech, AMO)
- Avoid real airline ICAO codes (UAL, BAW, SIA, etc.) in committed files

If real callsigns appear in interview transcripts or screenshots, **redact before committing**.
