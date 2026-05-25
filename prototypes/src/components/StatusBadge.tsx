// StatusBadge — see design-system/components.md
// Combines color + icon + label (redundant cues per a11y-rules.md).
import { AlertTriangle, Check, Info, Radio, ShieldAlert, XOctagon } from "lucide-react";

export type Status = "normal" | "advisory" | "caution" | "warning" | "alert" | "lost";

const config: Record<Status, { bg: string; icon: typeof Check; sr: string }> = {
  normal:   { bg: "bg-status-normal",   icon: Check,        sr: "Normal" },
  advisory: { bg: "bg-status-advisory", icon: Info,         sr: "Advisory" },
  caution:  { bg: "bg-status-caution",  icon: AlertTriangle, sr: "Caution" },
  warning:  { bg: "bg-status-warning",  icon: ShieldAlert,  sr: "Warning" },
  alert:    { bg: "bg-status-alert",    icon: XOctagon,     sr: "Alert" },
  lost:     { bg: "bg-status-lost",     icon: Radio,        sr: "Comms lost" },
};

interface StatusBadgeProps {
  status: Status;
  label: string;
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const { bg, icon: Icon, sr } = config[status];
  return (
    <span
      className={`${bg} inline-flex min-h-12 items-center gap-2 rounded-md px-3 py-1.5 text-sm font-medium text-white`}
      role="status"
    >
      <Icon size={16} aria-hidden="true" />
      <span className="sr-only">{sr}:</span>
      <span>{label}</span>
    </span>
  );
}
