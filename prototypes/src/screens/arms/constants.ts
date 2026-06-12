// ARMS — shared color/label maps used across markers, popups, topbar.
import type { IconName } from "./icons";
import type { IncidentStatus, IncidentType, Severity, TeamKind, TeamStatus } from "./types";

export const SEV_COLOR: Record<Severity, string> = {
  critical: "var(--crit)",
  high: "var(--high)",
  medium: "var(--med)",
  low: "var(--low)",
};

export const KIND_COLOR: Record<TeamKind, string> = {
  arff: "#ff5a4d",
  maint: "var(--high)",
  security: "var(--accent)",
  ops: "#9aa7b0",
};

export const KIND_LABEL: Record<TeamKind, string> = {
  arff: "ARFF",
  maint: "MAINT",
  security: "SECURITY",
  ops: "OPS",
};

export const STATUS_DOT: Record<TeamStatus, string> = {
  available: "var(--ok)",
  enroute: "var(--med)",
  onscene: "var(--accent)",
  busy: "var(--txt-3)",
};

export const TYPE_ICON: Record<IncidentType, IconName> = {
  emergency: "emergency",
  pavement: "pavement",
  security: "security",
};

export const STATUS_LABEL: Record<IncidentStatus, string> = {
  reported: "REPORTED",
  triaged: "TRIAGED",
  assigned: "ASSIGNED",
  active: "IN PROGRESS",
  resolved: "RESOLVED",
};

export const REC_KINDS: Record<IncidentType, TeamKind[]> = {
  emergency: ["arff", "ops"],
  pavement: ["maint", "ops"],
  security: ["security", "ops"],
};

export const TYPE_LABEL: Record<IncidentType, string> = {
  emergency: "AIRFIELD EMERGENCY",
  pavement: "PAVEMENT / SURFACE",
  security: "SECURITY",
};

export const ACCENTS: Record<string, Record<string, string>> = {
  cyan: { "--accent": "#2dd4ee", "--accent-dim": "#1b7e92", "--accent-glow": "rgba(45,212,238,0.55)" },
  amber: { "--accent": "#ffb02e", "--accent-dim": "#9c6512", "--accent-glow": "rgba(255,176,46,0.5)" },
  green: { "--accent": "#36e08a", "--accent-dim": "#1d7a4c", "--accent-glow": "rgba(54,224,138,0.5)" },
  violet: { "--accent": "#9d7bff", "--accent-dim": "#5b46a6", "--accent-glow": "rgba(157,123,255,0.5)" },
};
