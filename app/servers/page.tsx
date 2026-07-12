"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import Shell from "@/components/Shell";
import { StatusPill } from "@/components/StatusDot";
import AddServerModal from "@/components/AddServerModal";
import { ServerCardSkeleton } from "@/components/Skeleton";
import { useRequireAuth } from "@/lib/auth";
import { api, ApiError } from "@/lib/api";
import { timeAgo } from "@/lib/time";
import type { Server, CreateServerResponse } from "@/lib/types";

const SETUP_PREFIX = "sentinel_setup_";

function saveSetup(serverId: string, data: CreateServerResponse) {
  try { localStorage.setItem(SETUP_PREFIX + serverId, JSON.stringify(data)); } catch {}
}

function loadSetup(serverId: string): CreateServerResponse | null {
  try {
    const raw = localStorage.getItem(SETUP_PREFIX + serverId);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function clearSetup(serverId: string) {
  try { localStorage.removeItem(SETUP_PREFIX + serverId); } catch {}
}

export default function ServersPage() {
  const user = useRequireAuth();
  const [servers, setServers] = useState<Server[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  // null = closed, true = new server form, CreateServerResponse = reopen saved setup
  const [modal, setModal] = useState<true | CreateServerResponse | null>(null);

  const load = useCallback(async () => {
    try {
      const res = await api.get<{ servers: Server[] }>("/servers");
      setServers(res.servers);
      setError(null);
      // Once a server sends its first heartbeat (no longer no_contact), clear its setup.
      res.servers.forEach((s) => {
        if (s.status !== "no_contact") clearSetup(s.server_id);
      });
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) return;
      setError(err instanceof Error ? err.message : "Failed to load servers");
    }
  }, []);

  // Poll every 10s so status updates without a manual refresh.
  useEffect(() => {
    if (!user) return;
    load();
    const t = setInterval(load, 10000);
    return () => clearInterval(t);
  }, [user, load]);

  if (!user) return null;

  return (
    <Shell
      title="Servers"
      subtitle="Machines running the Sentinel agent"
      actions={<button className="btn" onClick={() => setModal(true)}>+ Add server</button>}
    >
      {error && <div className="mt-2.5 text-[12.5px] text-danger">{error}</div>}

      {servers === null && !error && (
        <div aria-busy="true" aria-label="Loading servers">
          <ServerCardSkeleton />
          <ServerCardSkeleton />
          <ServerCardSkeleton />
        </div>
      )}

      {servers && servers.length === 0 && (
        <div className="rounded-lg border border-dashed border-border-strong p-[34px] text-center text-muted">
          <p className="mt-0">No servers yet.</p>
          <button className="btn" onClick={() => setModal(true)}>
            + Add your first server
          </button>
        </div>
      )}

      {servers?.map((s) => {
        const savedSetup = s.status === "no_contact" ? loadSetup(s.server_id) : null;
        return (
          <div key={s.id} className="card link-card relative mb-3.5">
            <Link href={`/servers/${s.server_id}`} className="block text-inherit no-underline">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <div className="text-[15px] font-semibold">{s.name}</div>
                  <div className="mt-0.5 font-mono text-[12.5px] text-muted">
                    {s.server_id}
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-[12.5px] text-muted">
                    heartbeat {timeAgo(s.last_heartbeat_at)}
                  </span>
                  <StatusPill status={s.status} />
                </div>
              </div>
            </Link>
            {s.status === "no_contact" && (
              <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
                <span className="text-[12.5px] text-muted">Waiting for first heartbeat…</span>
                <button
                  className="btn-secondary btn-tiny"
                  onClick={(e) => {
                    e.preventDefault();
                    setModal(
                      savedSetup ?? {
                        server: s,
                        api_key: "",
                        sentinel_yaml: "",
                        install: "",
                      }
                    );
                  }}
                >
                  Setup guide
                </button>
              </div>
            )}
          </div>
        );
      })}

      {modal !== null && (
        <AddServerModal
          onClose={() => setModal(null)}
          onCreated={(setup) => {
            saveSetup(setup.server.server_id, setup);
            load();
          }}
          initialResult={modal === true ? undefined : modal}
        />
      )}
    </Shell>
  );
}
