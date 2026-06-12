// ============================================================
// ARMS — Top bar (clock, METAR, status rollup, role). Ported from topbar.jsx.
// ============================================================
import { useEffect, useState } from "react";
import { Icon } from "./icons";
import { SEV_COLOR } from "./constants";
import type { Incident, Metar, Role, RunwayStatus, Severity } from "./types";

function Clock() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(id);
  }, []);
  const utc = now.toISOString().slice(11, 19);
  const tpe = new Date(now.getTime() + (8 * 60 + now.getTimezoneOffset()) * 60000);
  const loc = tpe.toTimeString().slice(0, 8);
  return (
    <div className="clock">
      <div className="utc">
        {utc}
        <span style={{ fontSize: 11, color: "var(--txt-3)" }}> Z</span>
      </div>
      <div className="loc">TPE LOCAL {loc} · UTC+8</div>
    </div>
  );
}

function SevRollup({ incidents }: { incidents: Incident[] }) {
  const live = incidents.filter((i) => i.status !== "resolved");
  const counts: Record<Severity, number> = { critical: 0, high: 0, medium: 0, low: 0 };
  live.forEach((i) => (counts[i.severity] = (counts[i.severity] || 0) + 1));
  const order: [Severity, string][] = [
    ["critical", "CRIT"],
    ["high", "HIGH"],
    ["medium", "MED"],
    ["low", "LOW"],
  ];
  return (
    <div className="sev-rollup">
      {order.map(([k, l]) => (
        <div className="sev-count" key={k} title={k}>
          <span className="dot" style={{ background: SEV_COLOR[k] }} />
          <span className="n">{counts[k]}</span>
          <span className="l">{l}</span>
        </div>
      ))}
    </div>
  );
}

function RunwayPills({ runwayStatus }: { runwayStatus: RunwayStatus }) {
  return (
    <div className="rwy-pills">
      {Object.entries(runwayStatus).map(([id, st]) => (
        <div className={"rwy-pill " + st} key={id}>
          <span className="id">{id}</span>
          <span className="st">
            <span
              className="led"
              style={{ width: 6, height: 6, background: "currentColor", boxShadow: "0 0 6px currentColor" }}
            />
            {st.toUpperCase()}
          </span>
        </div>
      ))}
    </div>
  );
}

export function TopBar({
  role,
  incidents,
  runwayStatus,
  metar,
  onRoleClick,
  onShowFlights,
}: {
  role: Role;
  incidents: Incident[];
  runwayStatus: RunwayStatus;
  metar: Metar;
  onRoleClick: () => void;
  onShowFlights: () => void;
}) {
  const Tower = Icon.tower;
  const anyClosed = Object.values(runwayStatus).some((s) => s !== "open");
  return (
    <div className="topbar">
      <div className="tb-seg tb-brand">
        <div className="tb-logo brk">
          <Tower style={{ color: "var(--accent)" }} />
        </div>
        <div className="tb-title">
          <b>ARMS</b>
          <span>INCIDENT C3</span>
        </div>
      </div>

      <div className="tb-mid">
        <div className="tb-seg">
          <div className="tb-icao">
            RCTP<small>TPE · TAOYUAN INTL</small>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <span className={"led " + (anyClosed ? "amber" : "")} />
            <span
              style={{
                fontFamily: "var(--mono)",
                fontSize: 10,
                letterSpacing: 1,
                color: anyClosed ? "var(--med)" : "var(--ok)",
              }}
            >
              {anyClosed ? "DEGRADED" : "NOMINAL"}
            </span>
          </div>
        </div>

        <div className="tb-seg">
          <RunwayPills runwayStatus={runwayStatus} />
        </div>

        <div className="tb-seg sev-seg">
          <SevRollup incidents={incidents} />
        </div>
      </div>

      <div className="tb-seg metar-seg" onClick={onShowFlights} style={{ cursor: "pointer" }}>
        <div className="metar">
          <div className="raw">{metar.raw}</div>
          <div className="row">
            <span>
              WIND <b>{metar.wind}</b>
            </span>
            <span>
              VIS <b>{metar.vis}</b>
            </span>
            <span>
              <b>{metar.condition}</b>
            </span>
            <span>{metar.qnh}</span>
          </div>
        </div>
      </div>

      <div className="tb-seg">
        <Clock />
      </div>

      <div className="tb-seg">
        <div className="role-chip" onClick={onRoleClick} title="Switch role / sign out">
          <div className="role-ava">{role.initials}</div>
          <div className="role-meta">
            <b>{role.operator}</b>
            <span>{role.name.toUpperCase()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
