// ============================================================
// ARMS — Tweaks panel. Adapted from tweaks-panel.jsx.
// The original drove open/close via an external design-host postMessage
// protocol; in this standalone prototype a FAB toggles the panel instead.
// The glassy panel chrome + segmented/toggle/swatch controls are preserved.
// ============================================================
import { useRef, useState } from "react";
import type { ReactNode } from "react";

const TWEAKS_STYLE = `
  .arms-root .twk-panel{position:fixed;right:16px;bottom:64px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 96px);display:flex;flex-direction:column;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .arms-root .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;user-select:none}
  .arms-root .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .arms-root .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:pointer;font-size:13px;line-height:1}
  .arms-root .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .arms-root .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .arms-root .twk-body::-webkit-scrollbar{width:8px}
  .arms-root .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .arms-root .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .arms-root .twk-row{display:flex;flex-direction:column;gap:5px}
  .arms-root .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .arms-root .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .arms-root .twk-lbl>span:first-child{font-weight:500}
  .arms-root .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .arms-root .twk-sect:first-child{padding-top:0}
  .arms-root .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .arms-root .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .arms-root .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:pointer;padding:4px 6px;line-height:1.2;overflow-wrap:anywhere}
  .arms-root .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:pointer;padding:0}
  .arms-root .twk-toggle[data-on="1"]{background:#34c759}
  .arms-root .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .arms-root .twk-toggle[data-on="1"] i{transform:translateX(14px)}
  .arms-root .twk-chips{display:flex;gap:6px}
  .arms-root .twk-chip{position:relative;appearance:none;flex:1;min-width:0;height:46px;
    padding:0;border:0;border-radius:6px;overflow:hidden;cursor:pointer;
    box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.06);
    transition:transform .12s cubic-bezier(.3,.7,.4,1),box-shadow .12s}
  .arms-root .twk-chip:hover{transform:translateY(-1px);
    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 4px 10px rgba(0,0,0,.12)}
  .arms-root .twk-chip[data-on="1"]{box-shadow:0 0 0 1.5px rgba(0,0,0,.85),0 2px 6px rgba(0,0,0,.15)}
  .arms-root .twk-chip svg{position:absolute;top:6px;left:6px;width:13px;height:13px;
    filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
`;

function TweakSection({ label }: { label: string }) {
  return <div className="twk-sect">{label}</div>;
}

function TweakRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="twk-row">
      <div className="twk-lbl">
        <span>{label}</span>
      </div>
      {children}
    </div>
  );
}

function TweakRadio<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: T[];
  onChange: (v: T) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const idx = Math.max(0, options.indexOf(value));
  const n = options.length;
  return (
    <TweakRow label={label}>
      <div ref={trackRef} role="radiogroup" className="twk-seg">
        <div
          className="twk-seg-thumb"
          style={{
            left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
            width: `calc((100% - 4px) / ${n})`,
          }}
        />
        {options.map((o) => (
          <button key={o} type="button" role="radio" aria-checked={o === value} onClick={() => onChange(o)}>
            {o}
          </button>
        ))}
      </div>
    </TweakRow>
  );
}

function TweakToggle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="twk-row twk-row-h">
      <div className="twk-lbl">
        <span>{label}</span>
      </div>
      <button
        type="button"
        className="twk-toggle"
        data-on={value ? "1" : "0"}
        role="switch"
        aria-checked={value}
        onClick={() => onChange(!value)}
      >
        <i />
      </button>
    </div>
  );
}

const TwkCheck = () => (
  <svg viewBox="0 0 14 14" aria-hidden="true">
    <path d="M3 7.2 5.8 10 11 4.2" fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" stroke="#fff" />
  </svg>
);

function TweakColor<T extends string>({
  label,
  value,
  options,
  swatches,
  onChange,
}: {
  label: string;
  value: T;
  options: T[];
  swatches: Record<T, string>;
  onChange: (v: T) => void;
}) {
  return (
    <TweakRow label={label}>
      <div className="twk-chips" role="radiogroup">
        {options.map((o) => {
          const on = o === value;
          return (
            <button
              key={o}
              type="button"
              className="twk-chip"
              role="radio"
              aria-checked={on}
              data-on={on ? "1" : "0"}
              aria-label={o}
              title={o}
              style={{ background: swatches[o] }}
              onClick={() => onChange(o)}
            >
              {on && <TwkCheck />}
            </button>
          );
        })}
      </div>
    </TweakRow>
  );
}

export interface TweaksPanelProps {
  popupStyle: "floating" | "docked";
  density: "comfortable" | "compact";
  showGrid: boolean;
  showLabels: boolean;
  markerLabels: boolean;
  accent: "cyan" | "amber" | "green" | "violet";
  accentSwatches: Record<string, string>;
  onChange: <K extends keyof Omit<TweaksPanelProps, "onChange" | "accentSwatches">>(
    key: K,
    value: TweaksPanelProps[K],
  ) => void;
}

export function TweaksPanel(props: TweaksPanelProps) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <style>{TWEAKS_STYLE}</style>
      {open && (
        <div className="twk-panel">
          <div className="twk-hd">
            <b>Tweaks</b>
            <button className="twk-x" aria-label="Close tweaks" onClick={() => setOpen(false)}>
              ✕
            </button>
          </div>
          <div className="twk-body">
            <TweakSection label="Layout" />
            <TweakRadio
              label="Popup style"
              value={props.popupStyle}
              options={["floating", "docked"]}
              onChange={(v) => props.onChange("popupStyle", v)}
            />
            <TweakRadio
              label="Density"
              value={props.density}
              options={["comfortable", "compact"]}
              onChange={(v) => props.onChange("density", v)}
            />
            <TweakSection label="Map" />
            <TweakToggle label="Lat/long grid" value={props.showGrid} onChange={(v) => props.onChange("showGrid", v)} />
            <TweakToggle label="Place labels" value={props.showLabels} onChange={(v) => props.onChange("showLabels", v)} />
            <TweakToggle
              label="Marker labels"
              value={props.markerLabels}
              onChange={(v) => props.onChange("markerLabels", v)}
            />
            <TweakSection label="Theme" />
            <TweakColor
              label="Accent"
              value={props.accent}
              options={["cyan", "amber", "green", "violet"]}
              swatches={props.accentSwatches}
              onChange={(v) => props.onChange("accent", v)}
            />
          </div>
        </div>
      )}
      <button className="tweaks-fab" onClick={() => setOpen((v) => !v)} title="Tweaks">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 6h11M19 6h1M4 12h7M15 12h5M4 18h13M21 18h-1" />
          <circle cx="17" cy="6" r="2" />
          <circle cx="13" cy="12" r="2" />
          <circle cx="19" cy="18" r="2" />
        </svg>
        Tweaks
      </button>
    </>
  );
}
