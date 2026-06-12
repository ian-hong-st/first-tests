// ============================================================
// ARMS — Airport Incident C3 (Taoyuan / RCTP)
// Map-first tactical command & control console. Ported from the
// Claude Design handoff bundle (app.jsx orchestrator).
//
// Flow: role login → map → progressive-disclosure popups →
// report → triage → assign tasking → mark in-progress → resolve.
// All data is mock / illustrative (see src/fixtures/arms.ts).
// ============================================================
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import "./arms/arms.css";
import { FLIGHTS, GEO, METAR, ROLES, SEED_INCIDENTS, TEAMS } from "../fixtures/arms";
import { Icon } from "./arms/icons";
import { ACCENTS, SEV_COLOR } from "./arms/constants";
import { MapStage } from "./arms/BaseMap";
import type { AssetKey, Transform } from "./arms/BaseMap";
import { IncidentMarker, TeamMarker } from "./arms/Markers";
import { TopBar } from "./arms/TopBar";
import { TweaksPanel } from "./arms/Tweaks";
import {
  AssetPopup,
  FlightPopup,
  IncidentPopup,
  Login,
  ReportForm,
  StatusTag,
  TeamPopup,
} from "./arms/Popups";
import type { Actions, FrameProps, ReportDraft, ReportFormResult } from "./arms/Popups";
import type { Incident, Pt, Role, RunwayStatus, Severity, Team, Tweaks } from "./arms/types";

const TWEAK_DEFAULTS: Tweaks = {
  accent: "cyan",
  popupStyle: "floating",
  density: "comfortable",
  showGrid: true,
  showLabels: true,
  markerLabels: true,
};

interface PopupDesc {
  key: string;
  kind: "incident" | "team" | "asset" | "flight" | "report";
  refId?: string;
  anchorWorld?: Pt;
  abs?: { x: number; y: number };
  off?: { dx: number; dy: number } | null;
  z: number;
  draft?: ReportDraft;
}

function nowZ() {
  const d = new Date();
  return d.toISOString().slice(11, 16) + "Z";
}
function pseudoGrid(w: Pt) {
  const G = GEO.world;
  const lat = (25.13 - (w.y / G.h) * 0.115).toFixed(3);
  const lon = (121.182 + (w.x / G.w) * 0.135).toFixed(3);
  return `${lat}°N ${lon}°E`;
}

export default function AirportIncidentC3() {
  const geo = GEO;

  const [t, setT] = useState<Tweaks>(TWEAK_DEFAULTS);
  const setTweak = useCallback(
    <K extends keyof Tweaks>(key: K, value: Tweaks[K]) => setT((prev) => ({ ...prev, [key]: value })),
    [],
  );

  const [screen, setScreen] = useState<"login" | "console">("login");
  const [role, setRole] = useState<Role>(ROLES[0]);

  const [incidents, setIncidents] = useState<Incident[]>(() =>
    SEED_INCIDENTS.map((i) => ({ ...i, log: i.log.map((l) => ({ ...l })) })),
  );
  const [teams, setTeams] = useState<Team[]>(() => TEAMS.map((x) => ({ ...x })));
  const [runwayStatus, setRunwayStatus] = useState<RunwayStatus>({ "05R/23L": "closed", "05L/23R": "open" });
  const flights = FLIGHTS;

  const [transform, setTransform] = useState<Transform>({ x: 0, y: 0, zoom: 0.55 });
  const [popups, setPopups] = useState<PopupDesc[]>([]);
  const [placing, setPlacing] = useState(false);
  const [queueOpen, setQueueOpen] = useState(false);
  const [qFilter, setQFilter] = useState<string>("active");
  const [layers, setLayers] = useState({ incidents: true, teams: true });
  const [flash, setFlash] = useState<string | null>(null);

  const bodyRef = useRef<HTMLDivElement>(null);
  const zTop = useRef(50);
  const popDrag = useRef<{
    key: string;
    sx: number;
    sy: number;
    off: { dx: number; dy: number };
    abs: { x: number; y: number } | null;
  } | null>(null);

  // ---- fit on enter console ----
  useEffect(() => {
    if (screen !== "console" || !bodyRef.current) return;
    const r = bodyRef.current.getBoundingClientRect();
    const stageW = r.width - 60; // minus rail
    const zoom = Math.min(stageW / geo.world.w, r.height / geo.world.h) * 1.02;
    setTransform({ zoom, x: stageW / 2 - 1300 * zoom + 60, y: r.height / 2 - 880 * zoom });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screen]);

  // ---- projection ----
  const project = useCallback(
    (w: Pt) => ({ left: w.x * transform.zoom + transform.x, top: w.y * transform.zoom + transform.y }),
    [transform],
  );

  // ---- popup management ----
  const bringFront = (key: string) =>
    setPopups((ps) => ps.map((p) => (p.key === key ? { ...p, z: ++zTop.current } : p)));

  const openPopup = useCallback((desc: Omit<PopupDesc, "z"> & { z?: number }) => {
    setPopups((ps) => {
      const exist = ps.find((p) => p.key === desc.key);
      if (exist) return ps.map((p) => (p.key === desc.key ? { ...p, z: ++zTop.current } : p));
      return [...ps, { off: { dx: 30, dy: -30 }, ...desc, z: ++zTop.current } as PopupDesc];
    });
  }, []);
  const closePopup = (key: string) => setPopups((ps) => ps.filter((p) => p.key !== key));

  const focusOn = (w: Pt) => {
    if (!bodyRef.current) return;
    const r = bodyRef.current.getBoundingClientRect();
    const stageW = r.width - 60;
    setTransform((tr) => ({ ...tr, x: stageW / 2 + 60 - w.x * tr.zoom, y: r.height / 2 - w.y * tr.zoom }));
  };
  const openIncident = (id: string) => {
    const inc = incidents.find((i) => i.id === id);
    if (inc) {
      focusOn(inc.pos);
      openPopup({ key: "inc-" + id, kind: "incident", refId: id, anchorWorld: inc.pos });
    }
  };

  // ---- popup drag ----
  const onPopMove = useCallback((e: MouseEvent) => {
    const d = popDrag.current;
    if (!d) return;
    const dx = e.clientX - d.sx,
      dy = e.clientY - d.sy;
    setPopups((ps) =>
      ps.map((p) => {
        if (p.key !== d.key) return p;
        if (p.anchorWorld) return { ...p, off: { dx: d.off.dx + dx, dy: d.off.dy + dy } };
        return { ...p, abs: { x: d.abs!.x + dx, y: d.abs!.y + dy } };
      }),
    );
  }, []);
  const onPopUp = useCallback(() => {
    popDrag.current = null;
    window.removeEventListener("mousemove", onPopMove);
    window.removeEventListener("mouseup", onPopUp);
  }, [onPopMove]);
  const startPopDrag = (e: React.MouseEvent, key: string) => {
    e.preventDefault();
    bringFront(key);
    const p = popups.find((x) => x.key === key);
    if (!p) return;
    popDrag.current = {
      key,
      sx: e.clientX,
      sy: e.clientY,
      off: { ...(p.off || { dx: 0, dy: 0 }) },
      abs: p.abs ? { ...p.abs } : null,
    };
    window.addEventListener("mousemove", onPopMove);
    window.addEventListener("mouseup", onPopUp);
  };

  // ---- ESC cancels placing / closes top popup ----
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (placing) setPlacing(false);
        else setPopups((ps) => ps.slice(0, -1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [placing]);

  // ---- actions ----
  const doFlash = (id: string) => {
    setFlash(id);
    setTimeout(() => setFlash(null), 1400);
  };
  const addLog = (inc: Incident, who: string, text: string): Incident => ({
    ...inc,
    log: [...inc.log, { t: nowZ(), who, text }],
  });

  const actions: Actions = {
    triage: (id, sev, advanceStatus) => {
      setIncidents((arr) =>
        arr.map((i) => {
          if (i.id !== id) return i;
          let ni: Incident = { ...i, severity: sev };
          if (sev !== i.severity)
            ni = addLog(ni, role.operator.split(",")[0] + " · " + role.name, `Severity set to ${sev.toUpperCase()}.`);
          if (advanceStatus && i.status === "reported") {
            ni.status = "triaged";
            ni = addLog(ni, role.name, "Incident triaged and acknowledged.");
          }
          return ni;
        }),
      );
    },
    assign: (id, teamId, instr, eta) => {
      const team = teams.find((x) => x.id === teamId);
      setIncidents((arr) =>
        arr.map((i) => {
          if (i.id !== id) return i;
          let ni: Incident = { ...i, assigned: teamId, status: i.status === "active" ? "active" : "assigned" };
          ni = addLog(ni, role.name, `Tasking assigned to ${team?.callsign} — ${instr} (ETA ${eta} min).`);
          return ni;
        }),
      );
      setTeams((arr) => arr.map((x) => (x.id === teamId ? { ...x, status: "enroute" } : x)));
      doFlash(id);
    },
    advance: (id, to) => {
      setIncidents((arr) =>
        arr.map((i) => {
          if (i.id !== id) return i;
          let ni: Incident = { ...i, status: to };
          if (to === "active") ni = addLog(ni, i.assigned || "OPS", "Unit on scene — works in progress.");
          if (to === "resolved") ni = addLog(ni, role.name, "Incident resolved and closed.");
          return ni;
        }),
      );
      const inc = incidents.find((i) => i.id === id);
      if (to === "active" && inc && inc.assigned)
        setTeams((arr) => arr.map((x) => (x.id === inc.assigned ? { ...x, status: "onscene" } : x)));
      if (to === "resolved" && inc && inc.assigned)
        setTeams((arr) => arr.map((x) => (x.id === inc.assigned ? { ...x, status: "available" } : x)));
      doFlash(id);
    },
    setRunway: (rwy, st) => setRunwayStatus((s) => ({ ...s, [rwy]: st })),
    openIncident,
  };

  const createIncident = (draft: ReportDraft, form: ReportFormResult) => {
    const id = "INC-" + (2045 + incidents.length - 4);
    const inc: Incident = {
      id,
      type: form.type,
      severity: form.severity,
      status: "reported",
      title: form.title,
      desc: form.desc || "No additional detail provided.",
      pos: draft.world,
      asset: form.asset || "Open airfield",
      reportedBy: role.operator,
      role: role.id,
      reportedAt: nowZ(),
      assigned: null,
      flight: null,
      log: [{ t: nowZ(), who: role.operator + " · " + role.name, text: "Incident reported via map." }],
    };
    setIncidents((arr) => [inc, ...arr]);
    closePopup("report");
    setTimeout(() => openPopup({ key: "inc-" + id, kind: "incident", refId: id, anchorWorld: inc.pos }), 30);
    doFlash(id);
  };

  // ---- map background click (placing) ----
  const onBgClick = ({ wx, wy }: { wx: number; wy: number }) => {
    if (!placing) return;
    const world = { x: wx, y: wy };
    setPlacing(false);
    openPopup({
      key: "report",
      kind: "report",
      anchorWorld: world,
      draft: { world, grid: pseudoGrid(world) },
      off: { dx: 24, dy: -40 },
    });
  };
  const onPickAsset = (assetKey: AssetKey) => {
    const pt =
      (
        { rwyS: geo.rwyS.center, rwyN: geo.rwyN.center, apron: geo.pt.apronCenter, t1: geo.pt.t1c, t2: geo.pt.t2c } as Record<
          AssetKey,
          Pt
        >
      )[assetKey] || geo.rwyS.center;
    openPopup({ key: "asset-" + assetKey, kind: "asset", refId: assetKey, anchorWorld: pt });
  };

  // ---- derived ----
  const liveIncidents = incidents.filter((i) => i.status !== "resolved");
  const qList = incidents
    .filter((i) => {
      if (qFilter === "active") return i.status !== "resolved";
      if (qFilter === "all") return true;
      return i.type === qFilter;
    })
    .sort((a, b) => {
      const o: Record<Severity, number> = { critical: 0, high: 1, medium: 2, low: 3 };
      return o[a.severity] - o[b.severity];
    });

  const rootStyle = { ...ACCENTS[t.accent] } as CSSProperties;
  const accentSwatches = Object.fromEntries(
    Object.entries(ACCENTS).map(([k, v]) => [k, v["--accent"]]),
  ) as Record<string, string>;

  const tweaksPanel = (
    <TweaksPanel
      popupStyle={t.popupStyle}
      density={t.density}
      showGrid={t.showGrid}
      showLabels={t.showLabels}
      markerLabels={t.markerLabels}
      accent={t.accent}
      accentSwatches={accentSwatches}
      onChange={(key, value) => setTweak(key as keyof Tweaks, value as never)}
    />
  );

  if (screen === "login") {
    return (
      <div
        className="arms-root"
        style={rootStyle}
        data-density={t.density === "compact" ? "compact" : undefined}
      >
        <div className="app">
          <Login
            roles={ROLES}
            onPick={(r) => {
              setRole(r);
              setScreen("console");
            }}
          />
        </div>
        {tweaksPanel}
      </div>
    );
  }

  // selected incident/team ids for marker highlight = any open popup of that kind
  const selIncidents = new Set(popups.filter((p) => p.kind === "incident").map((p) => p.refId));
  const selTeams = new Set(popups.filter((p) => p.kind === "team").map((p) => p.refId));
  const docked = t.popupStyle === "docked";

  const routePopup = (p: PopupDesc, frameProps: FrameProps) => {
    if (p.kind === "incident") {
      const inc = incidents.find((i) => i.id === p.refId);
      if (!inc) return null;
      return (
        <IncidentPopup
          inc={inc}
          role={role}
          teams={teams}
          actions={actions}
          frameProps={{ ...frameProps, className: flash === inc.id ? "flash" : "" }}
        />
      );
    }
    if (p.kind === "team") {
      const team = teams.find((x) => x.id === p.refId);
      if (!team) return null;
      return <TeamPopup team={team} incidents={incidents} frameProps={frameProps} />;
    }
    if (p.kind === "asset")
      return (
        <AssetPopup
          assetKey={p.refId!}
          geo={geo}
          runwayStatus={runwayStatus}
          incidents={incidents}
          actions={actions}
          frameProps={frameProps}
        />
      );
    if (p.kind === "flight") return <FlightPopup flights={flights} frameProps={frameProps} />;
    if (p.kind === "report")
      return (
        <ReportForm
          draft={p.draft!}
          role={role}
          onSubmit={(form) => createIncident(p.draft!, form)}
          onCancel={frameProps.onClose}
          frameProps={frameProps}
        />
      );
    return null;
  };

  return (
    <div className="arms-root" style={rootStyle} data-density={t.density === "compact" ? "compact" : undefined}>
      <div className="app">
        <TopBar
          role={role}
          incidents={incidents}
          runwayStatus={runwayStatus}
          metar={METAR}
          onRoleClick={() => setScreen("login")}
          onShowFlights={() =>
            openPopup({ key: "flights", kind: "flight", abs: { x: window.innerWidth / 2 - 220, y: 120 }, off: null })
          }
        />

        <div className="app-body" ref={bodyRef}>
          {/* LEFT RAIL */}
          <div className="rail">
            <button className="rail-report" title="Report incident (place on map)" onClick={() => setPlacing(true)}>
              <Icon.plus />
            </button>
            <div className="rail-sep" />
            <button
              className={"rail-btn " + (queueOpen ? "active" : "")}
              title="Incident queue"
              onClick={() => setQueueOpen((v) => !v)}
            >
              <Icon.list />
              {liveIncidents.length > 0 && <span className="badge">{liveIncidents.length}</span>}
            </button>
            <button
              className={"rail-btn " + (layers.incidents ? "active" : "")}
              title="Toggle incidents"
              onClick={() => setLayers((l) => ({ ...l, incidents: !l.incidents }))}
            >
              <Icon.alert />
            </button>
            <button
              className={"rail-btn " + (layers.teams ? "active" : "")}
              title="Toggle units"
              onClick={() => setLayers((l) => ({ ...l, teams: !l.teams }))}
            >
              <Icon.teams />
            </button>
            <button
              className="rail-btn"
              title="Flight impact"
              onClick={() =>
                openPopup({ key: "flights", kind: "flight", abs: { x: window.innerWidth / 2 - 220, y: 120 }, off: null })
              }
            >
              <Icon.flight />
            </button>
            <div className="rail-spacer" />
            <button className="rail-btn" title="Recenter map" onClick={() => focusOn({ x: 1300, y: 880 })}>
              <Icon.target />
            </button>
          </div>

          {/* QUEUE PANEL */}
          {queueOpen && (
            <div className="queue">
              <div className="queue-head">
                <h3>INCIDENT QUEUE</h3>
                <button className="x" onClick={() => setQueueOpen(false)}>
                  ✕
                </button>
              </div>
              <div className="queue-filters">
                {(
                  [
                    ["active", "ACTIVE"],
                    ["emergency", "EMERG"],
                    ["pavement", "PAVE"],
                    ["security", "SEC"],
                    ["all", "ALL"],
                  ] as [string, string][]
                ).map(([k, l]) => (
                  <button key={k} className={"qf " + (qFilter === k ? "on" : "")} onClick={() => setQFilter(k)}>
                    {l}
                  </button>
                ))}
              </div>
              <div className="queue-list">
                {qList.map((i) => (
                  <div
                    key={i.id}
                    className={"qcard " + (selIncidents.has(i.id) ? "sel" : "")}
                    onClick={() => openIncident(i.id)}
                    style={{ borderLeftColor: i.status === "resolved" ? "var(--line-2)" : SEV_COLOR[i.severity] }}
                  >
                    <div className="top">
                      <span className="id">{i.id}</span>
                      <StatusTag s={i.status} />
                    </div>
                    <div className="ttl">{i.title}</div>
                    <div className="meta">
                      <span style={{ color: SEV_COLOR[i.severity] }}>● {i.severity.toUpperCase()}</span>
                      <span>{i.asset}</span>
                    </div>
                  </div>
                ))}
                {qList.length === 0 && (
                  <div style={{ padding: 20, color: "var(--txt-3)", fontFamily: "var(--mono)", fontSize: 12 }}>
                    No incidents match filter.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* MAP */}
          <MapStage
            geo={geo}
            transform={transform}
            setTransform={setTransform}
            onBgClick={onBgClick}
            cursorMode={placing ? "place" : "pan"}
            basemapProps={{ showGrid: t.showGrid, showLabels: t.showLabels, onPickAsset }}
          >
            {/* connectors (floating only) */}
            {!docked && (
              <svg className="connector" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}>
                {popups
                  .filter((p) => p.anchorWorld)
                  .map((p) => {
                    const a = project(p.anchorWorld!);
                    const rect = bodyRef.current
                      ? bodyRef.current.getBoundingClientRect()
                      : ({ width: 1280, height: 720 } as DOMRect);
                    const stageW = rect.width - 60,
                      stageH = rect.height;
                    const pw = p.kind === "flight" ? 440 : 372;
                    let lx = a.left + (p.off ? p.off.dx : 0),
                      ly = a.top + (p.off ? p.off.dy : 0);
                    lx = Math.max(8, Math.min(lx, stageW - pw - 8));
                    ly = Math.max(8, Math.min(ly, stageH * 0.5));
                    return (
                      <g key={"c" + p.key}>
                        <line x1={a.left} y1={a.top} x2={lx} y2={ly} />
                        <circle cx={a.left} cy={a.top} r={3} />
                      </g>
                    );
                  })}
              </svg>
            )}

            {/* incident markers */}
            {layers.incidents &&
              incidents.map((i) => (
                <IncidentMarker
                  key={i.id}
                  inc={i}
                  pos={project(i.pos)}
                  selected={selIncidents.has(i.id)}
                  showLabel={t.markerLabels}
                  onClick={() => openPopup({ key: "inc-" + i.id, kind: "incident", refId: i.id, anchorWorld: i.pos })}
                />
              ))}
            {/* team markers */}
            {layers.teams &&
              teams.map((tm) => (
                <TeamMarker
                  key={tm.id}
                  team={tm}
                  pos={project(tm.pos)}
                  selected={selTeams.has(tm.id)}
                  showLabel={t.markerLabels}
                  onClick={() => openPopup({ key: "team-" + tm.id, kind: "team", refId: tm.id, anchorWorld: tm.pos })}
                />
              ))}

            {/* floating popups */}
            {!docked &&
              popups.map((p) => {
                let pos: { left: number; top: number };
                const rect = bodyRef.current
                  ? bodyRef.current.getBoundingClientRect()
                  : ({ width: 1280, height: 720 } as DOMRect);
                const stageW = rect.width - 60,
                  stageH = rect.height;
                const pw = p.kind === "flight" ? 440 : 372;
                if (p.anchorWorld) {
                  const a = project(p.anchorWorld);
                  pos = { left: a.left + (p.off?.dx ?? 0), top: a.top + (p.off?.dy ?? 0) };
                } else {
                  pos = { left: p.abs!.x, top: p.abs!.y };
                }
                pos.left = Math.max(8, Math.min(pos.left, stageW - pw - 8));
                pos.top = Math.max(8, Math.min(pos.top, stageH * 0.5));
                const style: CSSProperties = {
                  left: pos.left,
                  top: pos.top,
                  zIndex: p.z,
                  maxHeight: Math.max(220, stageH - pos.top - 14),
                };
                const dragging = popDrag.current?.key === p.key;
                return (
                  <div key={p.key}>
                    {routePopup(p, {
                      onClose: () => closePopup(p.key),
                      onHeaderMouseDown: (e) => startPopDrag(e, p.key),
                      docked: false,
                      dragging,
                      style,
                    })}
                  </div>
                );
              })}

            {/* HUD */}
            <div className="hud hud-br">
              <div className="zoom-ctl">
                <button onClick={() => setTransform((tr) => ({ ...tr, zoom: Math.min(2.6, tr.zoom * 1.18) }))}>+</button>
                <button onClick={() => setTransform((tr) => ({ ...tr, zoom: Math.max(0.42, tr.zoom / 1.18) }))}>−</button>
              </div>
              <div className="north">
                <svg viewBox="0 0 24 24">
                  <path d="M12 2 L16 20 L12 15 L8 20 Z" fill="var(--accent)" />
                  <text x="12" y="9" fontSize="6" fill="#fff" textAnchor="middle" fontFamily="monospace">
                    N
                  </text>
                </svg>
              </div>
              <div className="scale-bar">
                <div className="bar" />
                <span className="lbl">500 m</span>
              </div>
            </div>

            {placing && (
              <div className="place-hint">
                <Icon.target style={{ width: 14, height: 14 }} /> CLICK MAP TO PLACE INCIDENT{" "}
                <span className="esc">ESC</span>
              </div>
            )}
          </MapStage>

          {/* DOCKED popups */}
          {docked && popups.length > 0 && (
            <div className="dock">
              {popups.map((p) => (
                <div key={p.key}>{routePopup(p, { onClose: () => closePopup(p.key), docked: true })}</div>
              ))}
            </div>
          )}
        </div>
      </div>

      {tweaksPanel}
    </div>
  );
}
