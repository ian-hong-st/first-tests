// Fictional fixtures. Never replace with real callsigns or registrations.
// See domain/glossary.md "Callsign conventions" section.
import type { Status } from "../components/StatusBadge";

export interface AircraftFixture {
  callsign: string;
  status: Status;
  statusLabel: string;
}

export const aircraftFixtures: AircraftFixture[] = [
  { callsign: "OPS01", status: "normal",   statusLabel: "On approach" },
  { callsign: "OPS02", status: "advisory", statusLabel: "Holding short" },
  { callsign: "OPS03", status: "caution",  statusLabel: "Wake separation" },
  { callsign: "OPS04", status: "warning",  statusLabel: "Off route" },
  { callsign: "OPS05", status: "alert",    statusLabel: "Conflict" },
  { callsign: "OPS06", status: "lost",     statusLabel: "Comms lost" },
];
