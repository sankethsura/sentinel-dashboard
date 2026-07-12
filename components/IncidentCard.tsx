"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { timeAgo } from "@/lib/time";
import type { Incident } from "@/lib/types";

const DOT: Record<string, string> = {
  open: "bg-danger",
  diagnosing: "bg-warn",
  resolved: "bg-ok",
};

export default function IncidentCard({ incident }: { incident: Incident }) {
  const [evidence, setEvidence] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function toggle() {
    const next = !open;
    setOpen(next);
    if (next && evidence === null) {
      setLoading(true);
      try {
        const res = await api.get<{ evidence: string | null }>(
          `/incidents/${incident.id}`
        );
        setEvidence(res.evidence ?? "(no evidence stored)");
      } catch {
        setEvidence("(failed to load evidence)");
      } finally {
        setLoading(false);
      }
    }
  }

  return (
    <div className="card mb-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className={`dot ${DOT[incident.status] || "bg-grey"}`} />
          <b className="font-mono text-[13px]">{incident.failure_kind}</b>
          <span className="badge">{incident.status}</span>
        </div>
        <span className="text-[12.5px] text-muted">opened {timeAgo(incident.opened_at)}</span>
      </div>

      {incident.diagnosis ? (
        <div className="mt-3 space-y-2.5">
          <div>
            <div className="text-[11px] uppercase tracking-wider text-faint">Root cause</div>
            <div className="mt-1">{incident.diagnosis}</div>
          </div>
          {incident.suggested_fix && (
            <div>
              <div className="text-[11px] uppercase tracking-wider text-faint">Suggested fix</div>
              <div className="mt-1">{incident.suggested_fix}</div>
            </div>
          )}
        </div>
      ) : (
        <div className="mt-2 text-[12.5px] text-muted">Diagnosis pending…</div>
      )}

      <button className="btn-secondary btn-tiny mt-3" onClick={toggle}>
        {open ? "Hide evidence" : "Show evidence"}
      </button>
      {open &&
        (loading ? (
          <div className="mt-2 space-y-1.5" aria-busy="true" aria-label="Loading evidence">
            <div className="skeleton h-3 w-full" />
            <div className="skeleton h-3 w-[92%]" />
            <div className="skeleton h-3 w-[70%]" />
          </div>
        ) : (
          <pre className="code-block">{evidence}</pre>
        ))}
    </div>
  );
}
