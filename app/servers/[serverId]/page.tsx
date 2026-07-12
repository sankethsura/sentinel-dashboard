"use client";

import { useCallback, useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import Shell from "@/components/Shell";
import { StatusPill } from "@/components/StatusDot";
import IncidentCard from "@/components/IncidentCard";
import { IncidentSkeleton } from "@/components/Skeleton";
import { useRequireAuth } from "@/lib/auth";
import { api, ApiError } from "@/lib/api";
import { timeAgo } from "@/lib/time";
import type { Server, Incident } from "@/lib/types";

export default function ServerDetailPage() {
  const user = useRequireAuth();
  const params = useParams();
  const router = useRouter();
  const id = params.serverId as string;
  const [server, setServer] = useState<Server | null>(null);
  const [incidents, setIncidents] = useState<Incident[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [restarting, setRestarting] = useState(false);
  const [restartMsg, setRestartMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [checking, setChecking] = useState(false);
  const [checkMsg, setCheckMsg] = useState<{
    ok: boolean;
    text: string;
    incident?: Incident | null;
  } | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await api.get<{ server: Server; incidents: Incident[] }>(
        `/servers/${id}/incidents`
      );
      setServer(res.server);
      setIncidents(res.incidents);
      setError(null);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) return;
      setError(err instanceof Error ? err.message : "Failed to load");
    }
  }, [id]);

  // Poll so an in-progress incident (open → diagnosing → resolved) updates live.
  useEffect(() => {
    if (!user) return;
    load();
    const t = setInterval(load, 10000);
    return () => clearInterval(t);
  }, [user, load]);

  async function handleDelete() {
    setDeleting(true);
    try {
      await api.delete(`/servers/${id}`);
      router.replace("/servers");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Delete failed");
      setDeleting(false);
      setConfirmDelete(false);
    }
  }

  async function handleCheck() {
    setChecking(true);
    setCheckMsg(null);
    try {
      const res = await api.post<{
        healthy: boolean | null;
        reason: string;
        incident_reported: boolean;
        latest_incident: Incident | null;
      }>(`/servers/${id}/check`);
      const inc = res.latest_incident;
      // Show the incident's crash + fix only when it's actually active (open /
      // diagnosing). A resolved latest incident is history, not a current issue.
      const activeIncident = inc && inc.status !== "resolved" ? inc : null;
      setCheckMsg({
        ok: res.healthy === true,
        text: res.healthy
          ? "App is healthy — responding to health checks."
          : `App is down — ${res.reason}.`,
        incident: activeIncident,
      });
      load();
    } catch (err) {
      setCheckMsg({
        ok: false,
        text: err instanceof Error ? err.message : "Health check failed",
      });
    } finally {
      setChecking(false);
    }
  }

  async function handleRestart() {
    setRestarting(true);
    setRestartMsg(null);
    try {
      const res = await api.post<{ ok: boolean; output: string }>(
        `/servers/${id}/restart`
      );
      setRestartMsg({ ok: true, text: res.output || "Restart command sent." });
      load();
    } catch (err) {
      setRestartMsg({
        ok: false,
        text: err instanceof Error ? err.message : "Restart failed",
      });
    } finally {
      setRestarting(false);
    }
  }

  if (!user) return null;

  return (
    <Shell
      title={server?.name ?? "Server"}
      subtitle={server?.server_id}
      actions={server && <StatusPill status={server.status} />}
    >
      <p className="mb-4 text-[12.5px]">
        <Link href="/servers" className="link">
          ← Servers
        </Link>
      </p>

      {error && <div className="mb-3 text-[12.5px] text-danger">{error}</div>}

      {server && (
        <div className="card mb-3.5">
          <div className="flex flex-wrap gap-x-10 gap-y-3">
            <div>
              <div className="text-[11px] uppercase tracking-wider text-faint">Status</div>
              <div className="mt-1"><StatusPill status={server.status} /></div>
            </div>
            <div>
              <div className="text-[11px] uppercase tracking-wider text-faint">Last heartbeat</div>
              <div className="mt-1.5 text-sm">{timeAgo(server.last_heartbeat_at)}</div>
            </div>
            {server.vitals.mem_pct != null && (
              <div>
                <div className="text-[11px] uppercase tracking-wider text-faint">Memory</div>
                <div className="mt-1.5 text-sm">{Math.round(server.vitals.mem_pct)}%</div>
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-border pt-3">
            <button className="btn-secondary" onClick={handleCheck} disabled={checking}>
              {checking ? "Checking…" : "↻ Check health"}
            </button>
            <button className="btn-secondary" onClick={handleRestart} disabled={restarting}>
              {restarting ? "Restarting…" : "⏻ Restart server"}
            </button>
            {!confirmDelete ? (
              <button className="btn-danger" onClick={() => setConfirmDelete(true)}>
                Delete server
              </button>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[12.5px] text-muted">
                  Delete <b className="text-ink">{server.name}</b> and all its incidents?
                </span>
                <button className="btn-danger-solid" onClick={handleDelete} disabled={deleting}>
                  {deleting ? "Deleting…" : "Yes, delete"}
                </button>
                <button className="btn-secondary" onClick={() => setConfirmDelete(false)}>
                  Cancel
                </button>
              </div>
            )}
          </div>

          {checkMsg && (
            <div className={`mt-3 ${checkMsg.ok ? "notice-ok" : "notice-danger"}`}>
              <div>
                {checkMsg.ok ? "✓ " : "✗ "}
                <span className="break-words">{checkMsg.text}</span>
              </div>
              {checkMsg.incident && (
                <div className="mt-2 border-t border-danger/20 pt-2 text-ink">
                  <div>
                    <span className="text-faint">Crash: </span>
                    <span className="font-mono">{checkMsg.incident.failure_kind}</span>
                  </div>
                  {checkMsg.incident.diagnosis ? (
                    <>
                      <div className="mt-1">
                        <span className="text-faint">Root cause: </span>
                        {checkMsg.incident.diagnosis}
                      </div>
                      {checkMsg.incident.suggested_fix && (
                        <div className="mt-1">
                          <span className="text-faint">Fix: </span>
                          {checkMsg.incident.suggested_fix}
                        </div>
                      )}
                    </>
                  ) : (
                    <div className="mt-1 text-muted">Diagnosing…</div>
                  )}
                </div>
              )}
            </div>
          )}

          {restartMsg && (
            <div className={`mt-3 ${restartMsg.ok ? "notice-ok" : "notice-danger"}`}>
              {restartMsg.ok ? "↻ " : "⛔ "}
              <span className="font-mono break-words">{restartMsg.text}</span>
            </div>
          )}
        </div>
      )}

      <h2 className="mb-2.5 mt-5">Incidents</h2>
      {incidents === null && !error && (
        <div aria-busy="true" aria-label="Loading incidents">
          <IncidentSkeleton />
          <IncidentSkeleton />
        </div>
      )}
      {incidents && incidents.length === 0 && (
        <div className="card">
          <p className="m-0 text-muted">No incidents yet — that&apos;s good.</p>
        </div>
      )}
      {incidents?.map((i) => (
        <IncidentCard key={i.id} incident={i} />
      ))}
    </Shell>
  );
}
