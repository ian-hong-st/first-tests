// ============================================================
// ARMS — map markers (incidents + teams). Ported from markers.jsx.
// ============================================================
import { Icon } from "./icons";
import { KIND_COLOR, SEV_COLOR, STATUS_DOT, TYPE_ICON } from "./constants";
import type { Incident, Team } from "./types";

interface Pos {
  left: number;
  top: number;
}

export function IncidentMarker({
  inc,
  selected,
  onClick,
  pos,
  showLabel,
}: {
  inc: Incident;
  selected: boolean;
  onClick: () => void;
  pos: Pos;
  showLabel: boolean;
}) {
  const Glyph = Icon[TYPE_ICON[inc.type]] || Icon.alert;
  const color = SEV_COLOR[inc.severity];
  const isLive = inc.status !== "resolved";
  const pulse = (inc.severity === "critical" || inc.status === "active") && isLive;
  return (
    <div
      className={
        "marker inc-mk " + (selected ? "sel " : "") + (inc.status === "resolved" ? "resolved" : "")
      }
      style={{ left: pos.left, top: pos.top, ["--mk" as string]: color }}
      onMouseDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <div className="mk-glyph">
        {pulse && <div className="inc-pulse" />}
        <div className="inc-ring" />
        <div className="inc-diamond">
          <Glyph />
        </div>
      </div>
      {showLabel && (
        <div className="mk-label">
          <span className="sd">●</span> {inc.id}
        </div>
      )}
    </div>
  );
}

export function TeamMarker({
  team,
  selected,
  onClick,
  pos,
  showLabel,
}: {
  team: Team;
  selected: boolean;
  onClick: () => void;
  pos: Pos;
  showLabel: boolean;
}) {
  const Glyph = Icon[team.kind] || Icon.ops;
  const color = KIND_COLOR[team.kind];
  return (
    <div
      className={"marker team-mk " + (selected ? "sel" : "")}
      style={{ left: pos.left, top: pos.top, ["--mk" as string]: color }}
      onMouseDown={(e) => e.stopPropagation()}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
    >
      <div className="mk-glyph">
        <div className="team-badge">
          <Glyph />
        </div>
        <div className="team-status-dot" style={{ background: STATUS_DOT[team.status] }} />
      </div>
      {showLabel && <div className="mk-label">{team.callsign}</div>}
    </div>
  );
}
