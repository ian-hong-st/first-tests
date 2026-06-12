// ============================================================
// ARMS — Airfield basemap (Taoyuan / RCTP) + pan-zoom stage.
// Ported from airfield-map.jsx.
// ============================================================
import { useRef } from "react";
import type { ReactNode } from "react";
import type { Geo, Pt, Runway } from "./types";

export type AssetKey = "rwyS" | "rwyN" | "apron" | "t1" | "t2";

interface BaseMapProps {
  geo: Geo;
  showGrid: boolean;
  showLabels: boolean;
  onPickAsset?: (k: AssetKey) => void;
}

export function BaseMap({ geo, showGrid, showLabels, onPickAsset }: BaseMapProps) {
  const G = geo;
  const ps = G.ptsStr;
  const rwyText = (end: Pt, num: string, flip: boolean) => {
    const a = G.angleDeg + (flip ? 180 : 0);
    return (
      <text
        x={end.x}
        y={end.y}
        transform={`rotate(${a} ${end.x} ${end.y})`}
        className="rwy-num"
        textAnchor="middle"
        dominantBaseline="central"
      >
        {num}
      </text>
    );
  };

  // grid lines every 200 world units
  const grid: ReactNode[] = [];
  if (showGrid) {
    for (let x = 0; x <= G.world.w; x += 200)
      grid.push(<line key={"gx" + x} x1={x} y1={0} x2={x} y2={G.world.h} className="grid-line" />);
    for (let y = 0; y <= G.world.h; y += 200)
      grid.push(<line key={"gy" + y} x1={0} y1={y} x2={G.world.w} y2={y} className="grid-line" />);
  }

  return (
    <svg
      className="basemap"
      width={G.world.w}
      height={G.world.h}
      viewBox={`0 0 ${G.world.w} ${G.world.h}`}
    >
      <defs>
        <pattern id="parcels" width="46" height="46" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
          <rect width="46" height="46" fill="none" />
          <path d="M0 0 H46 M0 0 V46" stroke="#10161c" strokeWidth="1" />
        </pattern>
        <pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" fill="#121a20" />
        </pattern>
        <radialGradient id="vign" cx="50%" cy="46%" r="70%">
          <stop offset="0%" stopColor="#0c1116" />
          <stop offset="100%" stopColor="#070a0d" />
        </radialGradient>
      </defs>

      {/* land base */}
      <rect x="0" y="0" width={G.world.w} height={G.world.h} fill="url(#vign)" />
      <rect x="0" y="0" width={G.world.w} height={G.world.h} fill="url(#parcels)" opacity="0.5" />
      <rect x="0" y="0" width={G.world.w} height={G.world.h} fill="url(#dots)" opacity="0.4" />

      {/* water */}
      <polygon points={ps(G.water)} className="water" />
      <polyline points={ps(G.water.slice(1, G.water.length - 1))} className="coast" />

      {/* roads */}
      {G.roads.map((r, i) => (
        <polyline key={"rd" + i} points={ps(r)} className="road" />
      ))}

      {/* airport boundary */}
      <polygon points={ps(G.boundary)} className="boundary" />

      {/* apron */}
      <polygon points={ps(G.apron)} className="apron" onClick={() => onPickAsset?.("apron")} />
      {G.stands.map((s, i) => (
        <line key={"st" + i} x1={s[0].x} y1={s[0].y} x2={s[1].x} y2={s[1].y} className="stand" />
      ))}

      {/* taxiways */}
      {G.crossTx.map((t, i) => (
        <line key={"cx" + i} x1={t[0].x} y1={t[0].y} x2={t[1].x} y2={t[1].y} className="taxiway" />
      ))}
      <line x1={G.txS_inner[0].x} y1={G.txS_inner[0].y} x2={G.txS_inner[1].x} y2={G.txS_inner[1].y} className="taxiway" />
      <line x1={G.txN_inner[0].x} y1={G.txN_inner[0].y} x2={G.txN_inner[1].x} y2={G.txN_inner[1].y} className="taxiway" />

      {/* runways */}
      {([G.rwyS, G.rwyN] as Runway[]).map((rwy) => (
        <g key={rwy.id} className="rwy-group" onClick={() => onPickAsset?.(rwy === G.rwyS ? "rwyS" : "rwyN")}>
          <polygon points={ps(rwy.corners)} className="runway" />
          <line x1={rwy.end05.x} y1={rwy.end05.y} x2={rwy.end23.x} y2={rwy.end23.y} className="rwy-center" />
        </g>
      ))}
      {/* runway designators */}
      {rwyText(G.rwyS.end05, "05R", false)}
      {rwyText(G.rwyS.end23, "23L", true)}
      {rwyText(G.rwyN.end05, "05L", false)}
      {rwyText(G.rwyN.end23, "23R", true)}

      {/* terminals */}
      <polygon points={ps(G.t1)} className="terminal" onClick={() => onPickAsset?.("t1")} />
      <polygon points={ps(G.t2)} className="terminal" onClick={() => onPickAsset?.("t2")} />
      <polygon points={ps(G.t3)} className="terminal uc" />
      <polygon points={ps(G.cargo)} className="terminal cargo" />

      {showLabels && (
        <g className="map-labels">
          <text x={G.pt.t1c.x} y={G.pt.t1c.y} className="bldg-label">T1</text>
          <text x={G.pt.t2c.x} y={G.pt.t2c.y} className="bldg-label">T2</text>
          <text x={(G.t3[0].x + G.t3[2].x) / 2} y={(G.t3[0].y + G.t3[2].y) / 2} className="bldg-label sm">T3·U/C</text>
          <text x={(G.cargo[0].x + G.cargo[2].x) / 2} y={(G.cargo[0].y + G.cargo[2].y) / 2} className="bldg-label sm">CARGO</text>
          <text x={G.water[1].x - 180} y={120} className="geo-label">TAIWAN STRAIT</text>
        </g>
      )}

      {/* grid on top, faint */}
      <g className="grid">{grid}</g>
    </svg>
  );
}

export interface Transform {
  x: number;
  y: number;
  zoom: number;
}

interface MapStageProps {
  geo: Geo;
  transform: Transform;
  setTransform: (updater: (t: Transform) => Transform) => void;
  children: ReactNode;
  basemapProps: Omit<BaseMapProps, "geo">;
  onBgClick?: (p: { wx: number; wy: number; sx: number; sy: number }) => void;
  cursorMode?: "place" | "pan";
}

export function MapStage({
  geo,
  transform,
  setTransform,
  children,
  basemapProps,
  onBgClick,
  cursorMode,
}: MapStageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; ox: number; oy: number; moved: boolean } | null>(null);

  const onMouseDown = (e: React.MouseEvent) => {
    if (e.button !== 0) return;
    // only pan when clicking empty map (not a marker/popup)
    drag.current = { x: e.clientX, y: e.clientY, ox: transform.x, oy: transform.y, moved: false };
  };
  const onMouseMove = (e: React.MouseEvent) => {
    if (!drag.current) return;
    const dx = e.clientX - drag.current.x;
    const dy = e.clientY - drag.current.y;
    if (Math.abs(dx) + Math.abs(dy) > 3) drag.current.moved = true;
    setTransform((t) => ({ ...t, x: drag.current!.ox + dx, y: drag.current!.oy + dy }));
  };
  const endDrag = (e: React.MouseEvent) => {
    if (drag.current && !drag.current.moved && onBgClick && ref.current) {
      const rect = ref.current.getBoundingClientRect();
      const sx = e.clientX - rect.left,
        sy = e.clientY - rect.top;
      onBgClick({ wx: (sx - transform.x) / transform.zoom, wy: (sy - transform.y) / transform.zoom, sx, sy });
    }
    drag.current = null;
  };

  const onWheel = (e: React.WheelEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const cx = e.clientX - rect.left,
      cy = e.clientY - rect.top;
    const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
    setTransform((t) => {
      const nz = Math.min(2.6, Math.max(0.42, t.zoom * factor));
      const k = nz / t.zoom;
      return { zoom: nz, x: cx - (cx - t.x) * k, y: cy - (cy - t.y) * k };
    });
  };

  return (
    <div
      ref={ref}
      className={"map-stage " + (cursorMode === "place" ? "placing" : "")}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={endDrag}
      onMouseLeave={() => (drag.current = null)}
      onWheel={onWheel}
    >
      <div
        className="map-world"
        style={{ transform: `translate(${transform.x}px, ${transform.y}px) scale(${transform.zoom})` }}
      >
        <BaseMap geo={geo} {...basemapProps} />
      </div>
      <div className="map-overlay">{children}</div>
    </div>
  );
}
