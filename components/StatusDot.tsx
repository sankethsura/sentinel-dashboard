import type { ServerStatus } from "@/lib/types";

const LABELS: Record<ServerStatus, string> = {
  healthy: "Healthy — heartbeating",
  incident: "Incident — something crashed",
  no_contact: "No contact — agent not reporting",
};

const SHORT: Record<ServerStatus, string> = {
  healthy: "Healthy",
  incident: "Incident",
  no_contact: "No contact",
};

const DOT: Record<ServerStatus, string> = {
  healthy: "bg-ok shadow-[0_0_0_3px_rgba(74,222,128,0.14)]",
  incident: "bg-danger shadow-[0_0_0_3px_rgba(229,72,77,0.14)]",
  no_contact: "bg-grey shadow-[0_0_0_3px_rgba(107,114,128,0.14)]",
};

// Accessible foregrounds on the light surface (bright dark-mode greens fail).
const PILL: Record<ServerStatus, string> = {
  healthy: "text-[#15803d] bg-ok/[0.14]",
  incident: "text-[#b42318] bg-danger/[0.10]",
  no_contact: "text-muted bg-grey/[0.14]",
};

export default function StatusDot({ status }: { status: ServerStatus }) {
  return (
    <span
      className={`dot ${DOT[status]}`}
      title={LABELS[status] || status}
    />
  );
}

// Dot + short label in a colored rounded pill.
export function StatusPill({ status }: { status: ServerStatus }) {
  return (
    <span className={`pill ${PILL[status]}`} title={LABELS[status] || status}>
      <span className={`dot ${DOT[status]}`} />
      {SHORT[status] || status}
    </span>
  );
}

export function statusLabel(status: ServerStatus) {
  return LABELS[status] || status;
}
