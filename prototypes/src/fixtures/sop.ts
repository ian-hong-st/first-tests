// Fictional SOP fixture data.
// Titles are generic descriptors — not real SOPs, not classified content.
// See domain/glossary.md "Callsign conventions" for fixture naming rules.

export type SOPRole = "TWR" | "GND" | "ALL";

export interface SOPFixture {
  id: string;
  title: string;
  roles: SOPRole[];
  versionDate: string;
  uploadedBy: string;
  sizeMB: number;
  extracted: boolean; // true = HTML render available; false = PDF viewer fallback
}

export const sopFixtures: SOPFixture[] = [
  {
    id: "sop-001",
    title: "Aircraft emergency procedures",
    roles: ["ALL"],
    versionDate: "Jun 2005",
    uploadedBy: "Supervisor",
    sizeMB: 1.2,
    extracted: true,
  },
  {
    id: "sop-002",
    title: "Runway incursion response",
    roles: ["TWR"],
    versionDate: "May 2024",
    uploadedBy: "Supervisor",
    sizeMB: 0.8,
    extracted: true,
  },
  {
    id: "sop-003",
    title: "Runway incursion response",
    roles: ["TWR"],
    versionDate: "Apr 2023",
    uploadedBy: "Supervisor",
    sizeMB: 0.8,
    extracted: false,
  },
  {
    id: "sop-004",
    title: "Taxiway incursion procedures",
    roles: ["GND"],
    versionDate: "Apr 2024",
    uploadedBy: "Supervisor",
    sizeMB: 0.6,
    extracted: true,
  },
];
