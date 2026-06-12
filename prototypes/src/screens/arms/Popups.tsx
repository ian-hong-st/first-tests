// ============================================================
// ARMS — Popup windows (incident, report, team, asset, flights)
// + role login. Content components; positioning handled by Console.
// Ported from popups.jsx.
// ============================================================
import { createElement, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Icon } from "./icons";
import {
  KIND_COLOR,
  KIND_LABEL,
  REC_KINDS,
  SEV_COLOR,
  STATUS_LABEL,
  TYPE_ICON,
  TYPE_LABEL,
} from "./constants";
import type {
  Flight,
  Geo,
  Incident,
  IncidentStatus,
  IncidentType,
  Role,
  RunwayStatus,
  Severity,
  Team,
} from "./types";

export interface Actions {
  triage: (id: string, sev: Severity, advanceStatus: boolean) => void;
  assign: (id: string, teamId: string, instr: string, eta: number) => void;
  advance: (id: string, to: IncidentStatus) => void;
  setRunway: (rwy: string, st: "open" | "partial" | "closed") => void;
  openIncident: (id: string) => void;
}

export interface FrameProps {
  onClose: () => void;
  onHeaderMouseDown?: (e: React.MouseEvent) => void;
  docked: boolean;
  dragging?: boolean;
  style?: CSSProperties;
  className?: string;
}

function SevBadge({ s }: { s: Severity }) {
  return <span className={"badge-sev " + s}>{s}</span>;
}
function StatusTag({ s }: { s: IncidentStatus }) {
  return (
    <span className={"status-tag " + s}>
      <span className="sdot" />
      {STATUS_LABEL[s]}
    </span>
  );
}
export { StatusTag };

interface PopupFrameProps extends FrameProps {
  pid?: string;
  title: ReactNode;
  sev?: Severity;
  tag?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}

function PopupFrame({
  pid,
  title,
  sev,
  tag,
  onClose,
  onHeaderMouseDown,
  docked,
  dragging,
  children,
  footer,
  style,
  className,
}: PopupFrameProps) {
  const Ico = Icon;
  return (
    <div
      className={
        "popup " +
        (docked ? "docked " : "floating ") +
        (dragging ? "dragging " : "") +
        (sev ? "sev-" + sev + " " : "") +
        (className || "")
      }
      style={style}
      onMouseDown={(e) => e.stopPropagation()}
      onWheel={(e) => e.stopPropagation()}
    >
      <div className="accent-edge" />
      <div
        className={"pop-head " + (docked ? "nodrag" : "")}
        onMouseDown={docked ? undefined : onHeaderMouseDown}
      >
        {tag}
        {pid && <span className="pid">{pid}</span>}
        <span className="ptitle">{title}</span>
        {!docked && <span className="dragdots">⠿</span>}
        <button className="pop-x" onClick={onClose}>
          <Ico.close />
        </button>
      </div>
      <div className="pop-body">{children}</div>
      {footer && <div className="pop-foot">{footer}</div>}
    </div>
  );
}

/* ---------------- INCIDENT POPUP ---------------- */
export function IncidentPopup({
  inc,
  teams,
  actions,
  frameProps,
}: {
  inc: Incident;
  role: Role;
  teams: Team[];
  actions: Actions;
  frameProps: FrameProps;
}) {
  const Ico = Icon;
  const [drawer, setDrawer] = useState<"assign" | null>(null);
  const [pickTeam, setPickTeam] = useState<string | null>(null);
  const [instr, setInstr] = useState("");
  const [eta, setEta] = useState(6);
  const drawerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (drawer === "assign" && drawerRef.current) {
      requestAnimationFrame(() => {
        const el = drawerRef.current;
        if (!el) return;
        const body = el.closest(".pop-body") as HTMLElement | null;
        if (!body) return;
        const top =
          el.getBoundingClientRect().top - body.getBoundingClientRect().top + body.scrollTop - 12;
        body.scrollTo({ top, behavior: "smooth" });
      });
    }
  }, [drawer]);
  const live = inc.status !== "resolved";
  const assignedTeam = inc.assigned ? teams.find((t) => t.id === inc.assigned) : null;
  const rec = REC_KINDS[inc.type] || [];
  const eligible = teams.filter((t) => rec.includes(t.kind));

  const doDispatch = () => {
    if (!pickTeam) return;
    actions.assign(inc.id, pickTeam, instr || "Proceed to location and report on arrival.", eta);
    setDrawer(null);
    setPickTeam(null);
    setInstr("");
  };

  const footer = (
    <>
      {inc.status === "reported" && (
        <button className="btn primary" onClick={() => actions.triage(inc.id, inc.severity, true)}>
          <Ico.check />
          Acknowledge & Triage
        </button>
      )}
      {(inc.status === "triaged" || inc.status === "assigned") && inc.assigned && (
        <button className="btn primary" onClick={() => actions.advance(inc.id, "active")}>
          <Ico.play />
          Mark In-Progress
        </button>
      )}
      {inc.status === "triaged" && !inc.assigned && (
        <button className="btn" onClick={() => setDrawer("assign")}>
          <Ico.teams />
          Assign Tasking
        </button>
      )}
      {inc.status === "active" && (
        <button className="btn ok" onClick={() => actions.advance(inc.id, "resolved")}>
          <Ico.check />
          Resolve Incident
        </button>
      )}
      {inc.status === "resolved" && (
        <button className="btn" onClick={() => actions.advance(inc.id, "active")}>
          Reopen
        </button>
      )}
    </>
  );

  return (
    <PopupFrame
      {...frameProps}
      pid={inc.id}
      title={inc.title}
      sev={inc.severity}
      tag={
        <span
          className="badge-sev-ico"
          style={{ color: SEV_COLOR[inc.severity], display: "grid", placeItems: "center" }}
        >
          {createElement(Icon[TYPE_ICON[inc.type]], { style: { width: 18, height: 18 } })}
        </span>
      }
      footer={footer}
    >
      <div className="chip-row">
        <StatusTag s={inc.status} />
        <SevBadge s={inc.severity} />
        <span className="status-tag">{TYPE_LABEL[inc.type]}</span>
      </div>

      <div className="kv-grid">
        <div className="kv">
          <span className="k">Location / Asset</span>
          <span className="v">{inc.asset}</span>
        </div>
        <div className="kv">
          <span className="k">Reported</span>
          <span className="v">
            {inc.reportedAt} · {inc.reportedBy}
          </span>
        </div>
        {inc.flight && (
          <div className="kv">
            <span className="k">Linked Flight</span>
            <span className="v" style={{ color: "var(--accent)" }}>
              {inc.flight}
            </span>
          </div>
        )}
        <div className="kv">
          <span className="k">Tasked Unit</span>
          <span className="v">{assignedTeam ? assignedTeam.callsign : "— unassigned"}</span>
        </div>
      </div>

      <p className="pop-desc">{inc.desc}</p>

      {/* DISPOSITION */}
      {live && (
        <>
          <div className="sect-label">Disposition · Severity</div>
          <div className="seg sev">
            {(["critical", "high", "medium", "low"] as Severity[]).map((s) => (
              <button
                key={s}
                className={inc.severity === s ? "on " + s : ""}
                onClick={() => actions.triage(inc.id, s, false)}
              >
                {s.toUpperCase()}
              </button>
            ))}
          </div>
        </>
      )}

      {/* TASKING */}
      <div className="sect-label">Tasking</div>
      {assignedTeam ? (
        <div className="team-row on" style={{ cursor: "default" }}>
          <div
            className="team-ico"
            style={{ ["--mk" as string]: KIND_COLOR[assignedTeam.kind], borderColor: KIND_COLOR[assignedTeam.kind] }}
          >
            {createElement(Icon[assignedTeam.kind], { style: { color: KIND_COLOR[assignedTeam.kind] } })}
          </div>
          <div className="team-info">
            <b>{assignedTeam.callsign}</b>
            <span>{assignedTeam.label}</span>
          </div>
          <span className={"team-avail " + assignedTeam.status}>{assignedTeam.status}</span>
        </div>
      ) : drawer !== "assign" && live ? (
        <button className="btn" style={{ width: "100%" }} onClick={() => setDrawer("assign")}>
          <Ico.teams />
          Assign Tasking
        </button>
      ) : null}

      {assignedTeam && live && drawer !== "assign" && (
        <button className="btn sm" style={{ marginTop: 8 }} onClick={() => setDrawer("assign")}>
          Reassign
        </button>
      )}

      {drawer === "assign" && (
        <div ref={drawerRef} style={{ marginTop: 10, borderTop: "1px dashed var(--line-2)", paddingTop: 12 }}>
          <div className="field">
            <label>Eligible units · {TYPE_LABEL[inc.type]}</label>
            <div className="team-pick">
              {eligible.map((t) => {
                const dis = t.status === "busy";
                return (
                  <div
                    key={t.id}
                    className={"team-row " + (pickTeam === t.id ? "on " : "") + (dis ? "dis" : "")}
                    onClick={() => !dis && setPickTeam(t.id)}
                    style={{ ["--mk" as string]: KIND_COLOR[t.kind] }}
                  >
                    <div className="team-ico" style={{ borderColor: KIND_COLOR[t.kind] }}>
                      {createElement(Icon[t.kind], { style: { color: KIND_COLOR[t.kind] } })}
                    </div>
                    <div className="team-info">
                      <b>{t.callsign}</b>
                      <span>
                        {t.label} · {t.base}
                      </span>
                    </div>
                    <span className={"team-avail " + t.status}>{t.status}</span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="field">
            <label>Tasking instructions</label>
            <textarea
              className="textarea"
              value={instr}
              placeholder="e.g. Proceed to RWY 05R abeam N5. Inspect, collect FOD, report runway state."
              onChange={(e) => setInstr(e.target.value)}
            />
          </div>
          <div className="field">
            <label>Response ETA</label>
            <div className="eta-step">
              <button onClick={() => setEta((v) => Math.max(1, v - 1))}>−</button>
              <span className="val">{eta} MIN</span>
              <button onClick={() => setEta((v) => v + 1)}>+</button>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button className="btn primary" disabled={!pickTeam} onClick={doDispatch}>
              <Ico.radio />
              Dispatch Tasking
            </button>
            <button
              className="btn sm"
              onClick={() => {
                setDrawer(null);
                setPickTeam(null);
              }}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* ACTIVITY */}
      <div className="sect-label">Activity Log</div>
      <div className="timeline">
        {inc.log
          .slice()
          .reverse()
          .map((l, i) => (
            <div className="tl-item" key={i}>
              <div className="tl-dot" />
              <div className="tl-body">
                <div className="tl-meta">
                  <b>{l.who}</b>
                  <span>{l.t}</span>
                </div>
                <div className="tl-text">{l.text}</div>
              </div>
            </div>
          ))}
      </div>
    </PopupFrame>
  );
}

/* ---------------- REPORT FORM ---------------- */
export interface ReportDraft {
  world: { x: number; y: number };
  grid: string;
  asset?: string;
}
export interface ReportFormResult {
  type: IncidentType;
  severity: Severity;
  title: string;
  desc: string;
  asset: string;
}

export function ReportForm({
  draft,
  role,
  onSubmit,
  onCancel,
  frameProps,
}: {
  draft: ReportDraft;
  role: Role;
  onSubmit: (form: ReportFormResult) => void;
  onCancel: () => void;
  frameProps: FrameProps;
}) {
  const Ico = Icon;
  const [type, setType] = useState<IncidentType>(
    role.scope !== "all" && ["emergency", "pavement", "security"].includes(role.scope)
      ? (role.scope as IncidentType)
      : "emergency",
  );
  const [sev, setSev] = useState<Severity>("high");
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [asset, setAsset] = useState(draft.asset || "");
  const types: [IncidentType, string][] = [
    ["emergency", "AIRFIELD EMG"],
    ["pavement", "PAVEMENT"],
    ["security", "SECURITY"],
  ];

  return (
    <PopupFrame
      {...frameProps}
      pid="NEW"
      title="Report Incident"
      sev={sev}
      tag={
        <span style={{ color: "var(--accent)", display: "grid", placeItems: "center" }}>
          <Ico.alert style={{ width: 18, height: 18 }} />
        </span>
      }
      footer={
        <>
          <button
            className="btn primary"
            disabled={!title.trim()}
            onClick={() => onSubmit({ type, severity: sev, title, desc, asset })}
          >
            <Ico.plus />
            Create Incident
          </button>
          <button className="btn sm" onClick={onCancel}>
            Cancel
          </button>
        </>
      }
    >
      <div className="kv" style={{ marginBottom: 12 }}>
        <span className="k">Map Position (captured)</span>
        <span style={{ fontFamily: "var(--mono)", fontSize: 12, color: "var(--accent)" }}>
          {draft.grid} · {asset || "open airfield"}
        </span>
      </div>
      <div className="field">
        <label>Incident category</label>
        <div className="type-pick">
          {types.map(([k, l]) => (
            <div key={k} className={"type-opt " + (type === k ? "on" : "")} onClick={() => setType(k)}>
              {createElement(Icon[TYPE_ICON[k]])}
              <span>{l}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="field">
        <label>Severity</label>
        <div className="seg sev">
          {(["critical", "high", "medium", "low"] as Severity[]).map((s) => (
            <button key={s} className={sev === s ? "on " + s : ""} onClick={() => setSev(s)}>
              {s.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
      <div className="field">
        <label>Title / summary</label>
        <input
          className="input"
          value={title}
          placeholder="Short summary…"
          onChange={(e) => setTitle(e.target.value)}
          autoFocus
        />
      </div>
      <div className="field">
        <label>Affected asset (optional)</label>
        <input
          className="input"
          value={asset}
          placeholder="e.g. RWY 05R/23L, TWY N3, Gate C7"
          onChange={(e) => setAsset(e.target.value)}
        />
      </div>
      <div className="field">
        <label>Details</label>
        <textarea
          className="textarea"
          value={desc}
          placeholder="What happened, observations, immediate actions taken…"
          onChange={(e) => setDesc(e.target.value)}
        />
      </div>
    </PopupFrame>
  );
}

/* ---------------- TEAM POPUP ---------------- */
export function TeamPopup({
  team,
  incidents,
  frameProps,
}: {
  team: Team;
  incidents: Incident[];
  frameProps: FrameProps;
}) {
  const task = incidents.find((i) => i.assigned === team.id && i.status !== "resolved");
  return (
    <PopupFrame
      {...frameProps}
      pid={team.id}
      title={team.callsign}
      tag={
        <span className="team-ico" style={{ width: 26, height: 26, borderColor: KIND_COLOR[team.kind] }}>
          {createElement(Icon[team.kind], { style: { color: KIND_COLOR[team.kind], width: 15, height: 15 } })}
        </span>
      }
    >
      <div className="chip-row">
        <span className={"team-avail " + team.status}>{team.status.toUpperCase()}</span>
        <span className="status-tag">{KIND_LABEL[team.kind]}</span>
      </div>
      <div className="kv-grid">
        <div className="kv">
          <span className="k">Unit Type</span>
          <span className="v">{team.label}</span>
        </div>
        <div className="kv">
          <span className="k">Home Base</span>
          <span className="v">{team.base}</span>
        </div>
      </div>
      <div className="sect-label">Current Tasking</div>
      {task ? (
        <div className="team-row on" style={{ cursor: "default" }}>
          <span className="badge-sev-ico" style={{ color: SEV_COLOR[task.severity] }}>
            {createElement(Icon[TYPE_ICON[task.type]], { style: { width: 16, height: 16 } })}
          </span>
          <div className="team-info">
            <b style={{ fontSize: 13 }}>{task.id}</b>
            <span>{task.title}</span>
          </div>
        </div>
      ) : (
        <p className="pop-desc">No active tasking. Unit available for dispatch.</p>
      )}
    </PopupFrame>
  );
}

/* ---------------- ASSET (runway / terminal) POPUP ---------------- */
interface AssetInfo {
  id: string;
  name: string;
  len: string;
  surf: string;
  isRwy: boolean;
}

export function AssetPopup({
  assetKey,
  runwayStatus,
  incidents,
  actions,
  frameProps,
}: {
  assetKey: string;
  geo: Geo;
  runwayStatus: RunwayStatus;
  incidents: Incident[];
  actions: Actions;
  frameProps: FrameProps;
}) {
  const Ico = Icon;
  const map: Record<string, AssetInfo> = {
    rwyS: { id: "05R/23L", name: "Runway 05R/23L", len: "3,800 m × 60 m", surf: "Grooved asphalt · PCN 80/F/A/W/T", isRwy: true },
    rwyN: { id: "05L/23R", name: "Runway 05L/23R", len: "3,660 m × 60 m", surf: "Grooved asphalt · PCN 75/F/A/W/T", isRwy: true },
    apron: { id: "APRON", name: "Central Apron", len: "Stands A/B/C", surf: "Reinforced concrete", isRwy: false },
    t1: { id: "T1", name: "Terminal 1", len: "Gates A2–A9", surf: "Pax terminal", isRwy: false },
    t2: { id: "T2", name: "Terminal 2", len: "Gates C1–C10 / D", surf: "Pax terminal", isRwy: false },
  };
  const a = map[assetKey] || map.rwyS;
  const st = a.isRwy ? runwayStatus[a.id] : "open";
  const related = incidents.filter((i) => i.asset && i.asset.includes(a.id) && i.status !== "resolved");
  const stColor = st === "open" ? "var(--ok)" : st === "closed" ? "var(--crit)" : "var(--med)";
  return (
    <PopupFrame
      {...frameProps}
      pid={a.id}
      title={a.name}
      tag={
        <span style={{ color: "var(--accent)", display: "grid", placeItems: "center" }}>
          <Ico.target style={{ width: 18, height: 18 }} />
        </span>
      }
      footer={
        a.isRwy ? (
          <>
            <button className={"btn " + (st === "open" ? "" : "ok")} onClick={() => actions.setRunway(a.id, "open")}>
              Open
            </button>
            <button className="btn" onClick={() => actions.setRunway(a.id, "partial")}>
              Restrict
            </button>
            <button className="btn danger" onClick={() => actions.setRunway(a.id, "closed")}>
              Close
            </button>
          </>
        ) : null
      }
    >
      {a.isRwy && (
        <div className="chip-row">
          <span
            className={"rwy-pill " + st}
            style={{ flexDirection: "row", alignItems: "center", gap: 8, padding: "5px 11px" }}
          >
            <span className="led" style={{ width: 7, height: 7, background: "currentColor", color: stColor }} />
            <span className="st" style={{ margin: 0, color: stColor }}>
              {st.toUpperCase()}
            </span>
          </span>
        </div>
      )}
      <div className="kv-grid">
        <div className="kv">
          <span className="k">Designation</span>
          <span className="v">{a.id}</span>
        </div>
        <div className="kv">
          <span className="k">Dimensions</span>
          <span className="v">{a.len}</span>
        </div>
        <div className="kv" style={{ gridColumn: "1 / -1" }}>
          <span className="k">Surface / Detail</span>
          <span className="v">{a.surf}</span>
        </div>
      </div>
      <div className="sect-label">Active Incidents on Asset</div>
      {related.length ? (
        related.map((i) => (
          <div
            key={i.id}
            className="team-row"
            style={{ cursor: "default", marginBottom: 6 }}
            onClick={() => actions.openIncident(i.id)}
          >
            <span style={{ color: SEV_COLOR[i.severity] }}>
              {createElement(Icon[TYPE_ICON[i.type]], { style: { width: 16, height: 16 } })}
            </span>
            <div className="team-info">
              <b style={{ fontSize: 13 }}>{i.id}</b>
              <span>{i.title}</span>
            </div>
            <Ico.arrowRight style={{ width: 14, color: "var(--txt-3)" }} />
          </div>
        ))
      ) : (
        <p className="pop-desc">No active incidents on this asset.</p>
      )}
    </PopupFrame>
  );
}

/* ---------------- FLIGHT IMPACT POPUP ---------------- */
export function FlightPopup({ flights, frameProps }: { flights: Flight[]; frameProps: FrameProps }) {
  return (
    <PopupFrame {...frameProps} pid="OPS" title="Departure / Arrival Impact" style={{ ...frameProps.style, width: 440 }}>
      <table className="flt-table">
        <thead>
          <tr>
            <th>FLT</th>
            <th>DIR</th>
            <th>RTE</th>
            <th>SCHED</th>
            <th>EST</th>
            <th>RWY</th>
            <th>STATUS</th>
          </tr>
        </thead>
        <tbody>
          {flights.map((f) => (
            <tr key={f.id}>
              <td className="flt-id">{f.id}</td>
              <td className={f.type === "ARR" ? "dir-arr" : "dir-dep"}>{f.type}</td>
              <td>{f.from || f.to}</td>
              <td>{f.sched}</td>
              <td style={{ color: f.est !== f.sched ? "var(--high)" : "var(--txt-2)" }}>{f.est}</td>
              <td>{f.rwy}</td>
              <td>
                <span className={"flt-st " + f.status}>{f.status.toUpperCase()}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </PopupFrame>
  );
}

/* ---------------- LOGIN ---------------- */
export function Login({ roles, onPick }: { roles: Role[]; onPick: (r: Role) => void }) {
  const Ico = Icon;
  const roleIco: Record<string, keyof typeof Icon> = {
    duty: "tower",
    security: "security",
    maint: "maint",
    atc: "radio",
  };
  return (
    <div className="login">
      <div className="login-grid" />
      <div className="login-card brk">
        <div className="login-brand">
          <div className="lg">
            <Ico.tower style={{ color: "var(--accent)" }} />
          </div>
          <div>
            <h1>ARMS</h1>
            <p>AIRPORT RESOURCE MANAGEMENT · INCIDENT C3</p>
          </div>
          <div
            style={{
              marginLeft: "auto",
              textAlign: "right",
              fontFamily: "var(--mono)",
              fontSize: 11,
              color: "var(--txt-3)",
              letterSpacing: 1,
            }}
          >
            <div style={{ color: "var(--accent)" }}>RCTP · TPE</div>
            <div>TAOYUAN INTL</div>
          </div>
        </div>
        <div className="login-sub">SELECT OPERATING ROLE</div>
        <div className="role-grid">
          {roles.map((r) => (
            <div key={r.id} className="role-card" onClick={() => onPick(r)}>
              <div className="rc-ico">{createElement(Icon[roleIco[r.id]] || Icon.target)}</div>
              <div>
                <b>{r.name}</b>
                <span>{r.title.toUpperCase()}</span>
                <div className="op">
                  {r.operator} · {r.initials}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="login-foot">
          <span>SYSTEM NOMINAL · 4 ROLES ONLINE</span>
          <span>v3.2 · SOC / AOCC</span>
        </div>
      </div>
    </div>
  );
}
