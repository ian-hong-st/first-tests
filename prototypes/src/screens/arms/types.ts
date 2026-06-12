// ARMS — shared types for the Airport Incident C3 console.
export interface Pt {
  x: number;
  y: number;
}

export type Severity = "critical" | "high" | "medium" | "low";
export type IncidentType = "emergency" | "pavement" | "security";
export type IncidentStatus =
  | "reported"
  | "triaged"
  | "assigned"
  | "active"
  | "resolved";
export type TeamKind = "arff" | "maint" | "security" | "ops";
export type TeamStatus = "available" | "enroute" | "onscene" | "busy";
export type RunwayState = "open" | "partial" | "closed";

export interface LogEntry {
  t: string;
  who: string;
  text: string;
}

export interface Incident {
  id: string;
  type: IncidentType;
  severity: Severity;
  status: IncidentStatus;
  title: string;
  desc: string;
  pos: Pt;
  asset: string;
  reportedBy: string;
  role: string;
  reportedAt: string;
  assigned: string | null;
  flight: string | null;
  log: LogEntry[];
}

export interface Team {
  id: string;
  callsign: string;
  kind: TeamKind;
  label: string;
  base: string;
  status: TeamStatus;
  pos: Pt;
}

export interface Flight {
  id: string;
  type: "ARR" | "DEP";
  from?: string;
  to?: string;
  sched: string;
  est: string;
  rwy: string;
  status: "diverting" | "delayed" | "holding" | "ontime";
  gate: string;
}

export interface Role {
  id: string;
  name: string;
  title: string;
  scope: string;
  teams: TeamKind[];
  operator: string;
  initials: string;
}

export interface Metar {
  raw: string;
  wind: string;
  vis: string;
  clouds: string;
  temp: string;
  dewpoint: string;
  qnh: string;
  trend: string;
  rvr: string;
  condition: string;
}

export interface Runway {
  id: string;
  name: string;
  center: Pt;
  length: number;
  width: number;
  corners: Pt[];
  end05: Pt;
  end23: Pt;
}

export interface Geo {
  world: { w: number; h: number };
  angleDeg: number;
  D: Pt;
  P: Pt;
  rwyS: Runway;
  rwyN: Runway;
  txS_inner: Pt[];
  txN_inner: Pt[];
  crossTx: Pt[][];
  apron: Pt[];
  t1: Pt[];
  t2: Pt[];
  t3: Pt[];
  cargo: Pt[];
  stands: Pt[][];
  boundary: Pt[];
  water: Pt[];
  roads: Pt[][];
  ptsStr: (pts: Pt[]) => string;
  pt: {
    rwyS_05: Pt;
    rwyS_23: Pt;
    rwyN_05: Pt;
    rwyN_23: Pt;
    apronCenter: Pt;
    t1c: Pt;
    t2c: Pt;
  };
}

export type RunwayStatus = Record<string, RunwayState>;

export interface Tweaks {
  accent: "cyan" | "amber" | "green" | "violet";
  popupStyle: "floating" | "docked";
  density: "comfortable" | "compact";
  showGrid: boolean;
  showLabels: boolean;
  markerLabels: boolean;
}
