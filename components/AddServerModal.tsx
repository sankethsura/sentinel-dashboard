"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import type { CreateServerResponse } from "@/lib/types";
import CopyBlock from "./CopyBlock";

// Two-step modal: name the server → show the token + yaml + install once.
// Pass initialResult to jump straight to the config view (for servers that
// were created but never configured — the setup info is saved in localStorage).
export default function AddServerModal({
  onClose,
  onCreated,
  initialResult,
}: {
  onClose: () => void;
  onCreated: (result: CreateServerResponse) => void;
  initialResult?: CreateServerResponse;
}) {
  const [name, setName] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<CreateServerResponse | null>(initialResult ?? null);

  async function create(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const res = await api.post<CreateServerResponse>("/servers", { name });
      setResult(res);
      onCreated(res); // refresh the list + pass result for localStorage
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create server");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/[0.66] p-5 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-lg border border-border-strong bg-panel p-6 shadow-modal"
        onClick={(e) => e.stopPropagation()}
      >
        {!result ? (
          <form onSubmit={create}>
            <h2>Add a server</h2>
            <p className="mt-1 text-[12.5px] text-muted">
              Give it a name. You&apos;ll get a token and a ready-to-paste config.
            </p>
            <label className="field-label">Server name</label>
            <input
              className="input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="my-api"
              autoFocus
              required
            />
            {error && <div className="mt-2.5 text-[12.5px] text-danger">{error}</div>}
            <div className="mt-4 flex items-center gap-2.5">
              <button className="btn" type="submit" disabled={busy || !name.trim()}>
                {busy ? "Creating…" : "Create server"}
              </button>
              <button type="button" className="btn-secondary" onClick={onClose}>
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div>
            <h2>⚙️ Setup guide — {result.server.name}</h2>
            {result.api_key ? (
              <div className="notice mt-2">
                Copy these now — the <b className="text-ink">API key is shown only once</b>. On
                your server, install the agent, paste the config, and start it. The
                server&apos;s status turns green on its first heartbeat.
              </div>
            ) : (
              <div className="notice-warn mt-2">
                ⚠️ The API key was only shown when this server was first created. If you&apos;ve
                lost it, delete this server and create a new one to get a fresh key.
              </div>
            )}
            {result.install && <CopyBlock label="1. Install the agent" text={result.install} />}
            {result.sentinel_yaml && (
              <CopyBlock label="2. sentinel.yaml" text={result.sentinel_yaml} />
            )}
            {result.api_key && <CopyBlock label="API key (once!)" text={result.api_key} />}
            <div className="mt-4">
              <button className="btn" onClick={onClose}>
                Done
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
