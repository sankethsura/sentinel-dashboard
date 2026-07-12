"use client";

import { useCallback, useEffect, useState } from "react";
import Shell from "@/components/Shell";
import AddServerModal from "@/components/AddServerModal";
import ServerRow from "@/components/ServerRow";
import { ServerCardSkeleton } from "@/components/Skeleton";
import { IconServer } from "@/components/Icons";
import { useRequireAuth } from "@/lib/auth";
import { api, ApiError } from "@/lib/api";
import type { Server, ServerStatus, CreateServerResponse } from "@/lib/types";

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

  const counts =
    servers?.reduce(
      (a, s) => {
        a[s.status] += 1;
        return a;
      },
      { healthy: 0, incident: 0, no_contact: 0 } as Record<ServerStatus, number>
    ) ?? null;

  return (
    <Shell
      title="Servers"
      subtitle="Machines running the Sentinel agent"
      actions={<button className="btn" onClick={() => setModal(true)}>+ Add server</button>}
    >
      {error && (
        <div className="notice-danger mb-4 text-[12.5px]">{error}</div>
      )}

      {servers === null && !error && (
        <div aria-busy="true" aria-label="Loading servers">
          <ServerCardSkeleton />
          <ServerCardSkeleton />
          <ServerCardSkeleton />
        </div>
      )}

      {counts && servers && servers.length > 0 && (
        <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-muted">
          <span>
            <b className="text-ink">{servers.length}</b> server
            {servers.length === 1 ? "" : "s"}
          </span>
          <span className="flex items-center gap-1.5">
            <span className="dot bg-ok" /> {counts.healthy} healthy
          </span>
          <span className="flex items-center gap-1.5">
            <span className="dot bg-danger" /> {counts.incident} incident
          </span>
          <span className="flex items-center gap-1.5">
            <span className="dot bg-grey" /> {counts.no_contact} awaiting agent
          </span>
        </div>
      )}

      {servers && servers.length === 0 && (
        <div className="border border-dashed border-border-strong p-10 text-center">
          <div className="mx-auto mb-4 grid h-12 w-12 place-items-center border border-border bg-panel2 text-muted">
            <IconServer className="h-6 w-6" />
          </div>
          <h3 className="text-[15px] font-semibold text-ink">No servers yet</h3>
          <p className="mx-auto mt-1 max-w-sm text-[13px] leading-relaxed text-muted">
            Add your first server to drop in the agent and start catching crashes
            — one YAML, no code changes.
          </p>
          <button className="btn mt-5" onClick={() => setModal(true)}>
            + Add your first server
          </button>
        </div>
      )}

      {servers?.map((s) => {
        const savedSetup = s.status === "no_contact" ? loadSetup(s.server_id) : null;
        return (
          <ServerRow
            key={s.id}
            server={s}
            onSetup={() =>
              setModal(
                savedSetup ?? {
                  server: s,
                  api_key: "",
                  sentinel_yaml: "",
                  install: "",
                }
              )
            }
          />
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
