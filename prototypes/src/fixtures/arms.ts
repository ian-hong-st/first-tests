// ============================================================
// ARMS — seed data & airfield geometry (Taoyuan / RCTP)
// Ported from the Claude Design handoff bundle (data.jsx).
//
// ALL DATA IS MOCK / ILLUSTRATIVE. Per the repo sensitivity rules,
// realistic-looking flight numbers from the original mock have been
// replaced with fixture-style `OPS###` identifiers. Geometry, METAR
// and coordinates are fabricated (no real survey data).
// World coordinate space: 2600 x 1700 (px), airfield axis ~ -24deg.
// ============================================================
import type {
  Flight,
  Geo,
  Incident,
  Metar,
  Pt,
  Role,
  Runway,
  Team,
} from "../screens/arms/types";

// ---- vector helpers ----
const add = (a: Pt, b: Pt): Pt => ({ x: a.x + b.x, y: a.y + b.y });
const sub = (a: Pt, b: Pt): Pt => ({ x: a.x - b.x, y: a.y - b.y });
const mul = (v: Pt, s: number): Pt => ({ x: v.x * s, y: v.y * s });

const ANGLE = (-24 * Math.PI) / 180;
const D: Pt = { x: Math.cos(ANGLE), y: Math.sin(ANGLE) }; // along runway, toward NE
const P: Pt = { x: -D.y, y: D.x }; // perpendicular, points down-right (SE)
const nP = mul(P, -1); // up-left (NW)

// point on an axis: center + along*D + perp*P
const axp = (center: Pt, along: number, perp: number): Pt =>
  add(add(center, mul(D, along)), mul(P, perp));

// rotated rectangle (4 corners) given center, length(along), width(perp)
function rrect(center: Pt, length: number, width: number): Pt[] {
  const hl = length / 2,
    hw = width / 2;
  return [
    axp(center, -hl, -hw),
    axp(center, hl, -hw),
    axp(center, hl, hw),
    axp(center, -hl, hw),
  ];
}
const ptsStr = (pts: Pt[]): string =>
  pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");

// ---- airfield layout ----
const C_S: Pt = { x: 1320, y: 1030 }; // south runway center
const C_N: Pt = add(C_S, mul(nP, 430)); // north runway center (toward NW)
const L = 1740,
  W = 58;

const rwyS: Runway = {
  id: "05R/23L",
  name: "RWY 05R/23L",
  center: C_S,
  length: L,
  width: W,
  corners: rrect(C_S, L, W),
  end05: axp(C_S, -L / 2, 0),
  end23: axp(C_S, L / 2, 0),
};
const rwyN: Runway = {
  id: "05L/23R",
  name: "RWY 05L/23R",
  center: C_N,
  length: L - 130,
  width: W,
  corners: rrect(C_N, L - 130, W),
  end05: axp(C_N, -(L - 130) / 2, 0),
  end23: axp(C_N, (L - 130) / 2, 0),
};

// parallel taxiways (between & outboard)
const txS_inner: Pt[] = [axp(C_S, -L / 2 + 60, -110), axp(C_S, L / 2 - 60, -110)];
const txN_inner: Pt[] = [
  axp(C_N, -(L - 130) / 2 + 60, 120),
  axp(C_N, (L - 130) / 2 - 60, 120),
];
// rapid-exit / cross taxiways connecting runways to terminal apron
const crossTx: Pt[][] = [];
for (let i = -2; i <= 2; i++) {
  const along = i * 300;
  crossTx.push([axp(C_S, along, -110), axp(C_N, along, 120)]);
}

// terminal apron region (between the parallel taxiways, central)
const apronCenter = axp(C_S, 60, -255);
const apron = rrect(apronCenter, 760, 300);

// terminal buildings T1, T2 + satellite concourses
const t1 = rrect(axp(C_S, -180, -250), 230, 150);
const t2 = rrect(axp(C_S, 150, -250), 250, 160);
const t3 = rrect(axp(C_S, 430, -250), 150, 130); // under construction
// cargo apron toward 23 end
const cargo = rrect(axp(C_S, 560, -120), 240, 170);

// gate stands (small ticks along apron edge facing terminals)
const stands: Pt[][] = [];
for (let i = 0; i < 16; i++) {
  const along = -300 + i * 40;
  stands.push([axp(C_S, along, -120), axp(C_S, along, -150)]);
}

// airport boundary (loose polygon around everything)
const boundary: Pt[] = [
  axp(C_S, -L / 2 - 200, 240),
  axp(C_S, L / 2 + 220, 240),
  axp(C_S, L / 2 + 260, -160),
  axp(C_S, L / 2 + 120, -560),
  axp(C_S, -L / 2 - 120, -560),
  axp(C_S, -L / 2 - 240, -160),
];

// coastline / water in NW corner (Taiwan Strait)
const water: Pt[] = [
  { x: 0, y: 0 },
  { x: 920, y: 0 },
  { x: 760, y: 150 },
  { x: 540, y: 230 },
  { x: 360, y: 250 },
  { x: 150, y: 360 },
  { x: 0, y: 470 },
];

// roads (freeway approach) — a couple of polylines for texture
const roads: Pt[][] = [
  [
    { x: 2600, y: 1280 },
    { x: 1900, y: 1180 },
    { x: 1500, y: 980 },
    { x: 980, y: 760 },
    { x: 600, y: 700 },
    { x: 200, y: 760 },
  ],
  [
    { x: 2080, y: 1700 },
    { x: 2010, y: 1320 },
    { x: 1980, y: 1000 },
    { x: 2060, y: 640 },
    { x: 2200, y: 360 },
  ],
];

export const GEO: Geo = {
  world: { w: 2600, h: 1700 },
  angleDeg: -24,
  D,
  P,
  rwyS,
  rwyN,
  txS_inner,
  txN_inner,
  crossTx,
  apron,
  t1,
  t2,
  t3,
  cargo,
  stands,
  boundary,
  water,
  roads,
  ptsStr,
  pt: {
    rwyS_05: rwyS.end05,
    rwyS_23: rwyS.end23,
    rwyN_05: rwyN.end05,
    rwyN_23: rwyN.end23,
    apronCenter,
    t1c: axp(C_S, -180, -250),
    t2c: axp(C_S, 150, -250),
  },
};

// ---- METAR (fabricated, plausible for RCTP) ----
export const METAR: Metar = {
  raw: "RCTP 100830Z 06012KT 9000 FEW018 SCT030 BKN090 28/24 Q1008 NOSIG",
  wind: "060° / 12KT",
  vis: "9000 M",
  clouds: "SCT030 BKN090",
  temp: "28°C",
  dewpoint: "24°C",
  qnh: "Q1008",
  trend: "NOSIG",
  rvr: "P2000",
  condition: "VMC",
};

// ---- teams / assets ----
export const TEAMS: Team[] = [
  { id: "ARFF-1", callsign: "RESCUE 1", kind: "arff", label: "ARFF Crash Tender", base: "Fire Stn 1", status: "available", pos: axp(C_S, -560, -40) },
  { id: "ARFF-2", callsign: "RESCUE 2", kind: "arff", label: "ARFF Crash Tender", base: "Fire Stn 2", status: "available", pos: axp(C_S, 520, 40) },
  { id: "MX-1", callsign: "MAINT 1", kind: "maint", label: "Airfield Maint. Crew", base: "Ops Compound", status: "available", pos: axp(C_S, -120, 60) },
  { id: "MX-2", callsign: "MAINT 2", kind: "maint", label: "Pavement / Sweeper Unit", base: "Ops Compound", status: "available", pos: axp(C_S, 240, 70) },
  { id: "SEC-1", callsign: "PATROL 1", kind: "security", label: "Security Patrol", base: "Perimeter N", status: "available", pos: axp(C_N, -300, -180) },
  { id: "SEC-2", callsign: "PATROL 2", kind: "security", label: "Security Patrol", base: "T2 Landside", status: "available", pos: axp(C_S, 150, -360) },
  { id: "SEC-3", callsign: "K9 UNIT", kind: "security", label: "K9 / EOD Support", base: "SOC", status: "available", pos: axp(C_S, 360, -300) },
  { id: "OPS-1", callsign: "FOLLOWME 1", kind: "ops", label: "Airside Ops / Follow-Me", base: "Apron Ctrl", status: "available", pos: apronCenter },
];

// ---- flights (impact board) ----
// Fixture identifiers (OPS###) — not real flight numbers.
export const FLIGHTS: Flight[] = [
  { id: "OPS202", type: "ARR", from: "NRT", sched: "16:35", est: "16:52", rwy: "05R/23L", status: "diverting", gate: "A6" },
  { id: "OPS225", type: "DEP", to: "HKG", sched: "16:50", est: "17:25", rwy: "05R/23L", status: "delayed", gate: "C3" },
  { id: "OPS465", type: "ARR", from: "HKG", sched: "16:58", est: "17:10", rwy: "05L/23R", status: "holding", gate: "B8" },
  { id: "OPS742", type: "DEP", to: "KIX", sched: "17:05", est: "17:05", rwy: "05L/23R", status: "ontime", gate: "A2" },
  { id: "OPS115", type: "DEP", to: "BKK", sched: "17:15", est: "17:40", rwy: "05R/23L", status: "delayed", gate: "C7" },
  { id: "OPS105", type: "ARR", from: "LAX", sched: "17:20", est: "17:20", rwy: "05L/23R", status: "ontime", gate: "D4" },
];

// ---- seed incidents ----
// status lifecycle: reported -> triaged -> assigned -> active(in-progress) -> resolved
export const SEED_INCIDENTS: Incident[] = [
  {
    id: "INC-2041",
    type: "emergency",
    severity: "critical",
    status: "active",
    title: "Bird strike — engine ingestion on rollout",
    desc: "OPS202 (A330) reported multiple bird strikes on landing rollout RWY 05R. Suspected No.2 engine ingestion. Aircraft stopped abeam taxiway N5. Fuel/oil check requested. RWY 05R/23L CLOSED.",
    pos: axp(C_S, 240, 6),
    asset: "RWY 05R/23L",
    reportedBy: "TWR — Ground",
    role: "atc",
    reportedAt: "16:24Z",
    assigned: "ARFF-1",
    flight: "OPS202",
    log: [
      { t: "16:24Z", who: "TWR", text: "Pilot declared PAN-PAN. Bird strike on rollout. Stopped on runway." },
      { t: "16:25Z", who: "DUTY MGR", text: "Incident opened. RWY 05R/23L closed to traffic." },
      { t: "16:26Z", who: "DUTY MGR", text: "ARFF RESCUE 1 dispatched — standby + runway inspection." },
      { t: "16:31Z", who: "RESCUE 1", text: "On scene. No fire. Standing by for aircraft tow." },
    ],
  },
  {
    id: "INC-2042",
    type: "pavement",
    severity: "high",
    status: "assigned",
    title: "Surface spalling / FOD risk — Taxiway N3",
    desc: "Concrete spalling ~0.4m observed at Taxiway N3 junction during routine drive. Loose fragments = FOD risk. Recommend closing N3 and cold-patch repair.",
    pos: axp(C_S, -120, -110),
    asset: "TWY N3",
    reportedBy: "MAINT 2",
    role: "maint",
    reportedAt: "15:58Z",
    assigned: "MX-1",
    flight: null,
    log: [
      { t: "15:58Z", who: "MAINT 2", text: "Spalling reported with photos. FOD collected." },
      { t: "16:02Z", who: "DUTY MGR", text: "Triaged HIGH. TWY N3 restricted." },
      { t: "16:05Z", who: "DUTY MGR", text: "Tasking assigned to MAINT 1 — cold-patch repair." },
    ],
  },
  {
    id: "INC-2043",
    type: "security",
    severity: "high",
    status: "triaged",
    title: "Perimeter intrusion sensor — North fence Zone 4",
    desc: "Fiber-optic perimeter sensor triggered at North fence Zone 4. CCTV inconclusive (fog). Possible animal vs. intruder. Verification patrol required.",
    pos: axp(C_N, -520, -210),
    asset: "Perimeter Zone 4",
    reportedBy: "SOC — CCTV",
    role: "security",
    reportedAt: "16:18Z",
    assigned: null,
    flight: null,
    log: [
      { t: "16:18Z", who: "SOC", text: "PIDS alarm Zone 4. Camera 27 obscured by fog." },
      { t: "16:20Z", who: "DUTY MGR", text: "Triaged HIGH — verification required." },
    ],
  },
  {
    id: "INC-2044",
    type: "security",
    severity: "medium",
    status: "reported",
    title: "Unattended baggage — T2 Gate C7 holdroom",
    desc: "Unattended hard-shell suitcase reported by gate agent at T2 C7 holdroom for 12+ minutes. Owner paged, no response. Awaiting triage.",
    pos: axp(C_S, 150, -330),
    asset: "T2 / Gate C7",
    reportedBy: "Gate Agent",
    role: "security",
    reportedAt: "16:33Z",
    assigned: null,
    flight: "OPS115",
    log: [{ t: "16:33Z", who: "Gate C7", text: "Unattended bag reported. Area being monitored." }],
  },
  {
    id: "INC-2039",
    type: "emergency",
    severity: "low",
    status: "resolved",
    title: "FOD on apron stand A2 — metal fragment",
    desc: "Metal bracket fragment found on stand A2. Removed by ops. Stand swept and cleared.",
    pos: axp(C_S, -300, -150),
    asset: "Stand A2",
    reportedBy: "FOLLOWME 1",
    role: "ops",
    reportedAt: "15:40Z",
    assigned: "OPS-1",
    flight: null,
    log: [
      { t: "15:40Z", who: "FOLLOWME 1", text: "FOD spotted on A2." },
      { t: "15:44Z", who: "DUTY MGR", text: "Tasking assigned — sweep." },
      { t: "15:52Z", who: "FOLLOWME 1", text: "FOD removed. Stand cleared. Resolved." },
    ],
  },
];

// ---- roles ----
export const ROLES: Role[] = [
  { id: "duty", name: "Duty Manager", title: "Incident Commander", scope: "all", teams: ["arff", "maint", "security", "ops"], operator: "LIN, C.H.", initials: "CL" },
  { id: "security", name: "Security Ops", title: "Security Operations Center", scope: "security", teams: ["security"], operator: "WANG, Y.T.", initials: "YW" },
  { id: "maint", name: "Airfield Maint.", title: "Maintenance Manager", scope: "pavement", teams: ["maint", "ops"], operator: "CHEN, K.", initials: "KC" },
  { id: "atc", name: "ATC / Tower", title: "Tower Watch Supervisor", scope: "emergency", teams: ["arff", "ops"], operator: "HSU, M.J.", initials: "MH" },
];

export const helpers = { add, sub, mul, axp, ptsStr };
