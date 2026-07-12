"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Shell from "@/components/Shell";
import CopyBlock from "@/components/CopyBlock";
import { useAuth, useRequireAuth } from "@/lib/auth";
import { api, ApiError } from "@/lib/api";
import type { LinkTokenResponse, BotConfigResponse } from "@/lib/types";

function StepBadge({ ok, okLabel, offLabel }: { ok: boolean; okLabel: string; offLabel: string }) {
  return ok ? (
    <span className="badge border-transparent bg-ok/[0.14] text-[#15803d]">{okLabel}</span>
  ) : (
    <span className="badge">{offLabel}</span>
  );
}

export default function SettingsPage() {
  const user = useRequireAuth();
  const { refreshUser } = useAuth();

  // ── Bot setup state ──────────────────────────────────────────────────────
  const [botToken, setBotToken] = useState("");
  const [botUsername, setBotUsername] = useState("");
  const [botSaving, setBotSaving] = useState(false);
  const [botSaved, setBotSaved] = useState(false);
  const [botError, setBotError] = useState<string | null>(null);

  // ── Telegram linking state ───────────────────────────────────────────────
  const [link, setLink] = useState<LinkTokenResponse | null>(null);
  const [linkError, setLinkError] = useState<string | null>(null);
  const [linkBusy, setLinkBusy] = useState(false);
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const botConfigured = user?.telegram_bot_configured ?? false;
  const linked = user?.telegram_linked ?? false;

  useEffect(() => {
    if (user?.telegram_bot_username) setBotUsername(user.telegram_bot_username);
  }, [user?.telegram_bot_username]);

  const saveBot = useCallback(async () => {
    setBotSaving(true);
    setBotError(null);
    setBotSaved(false);
    try {
      await api.put<BotConfigResponse>("/telegram/bot-config", {
        bot_token: botToken.trim(),
        bot_username: botUsername.trim().replace(/^@/, ""),
      });
      setBotSaved(true);
      setBotToken(""); // clear token field — don't keep it in the DOM
      await refreshUser();
    } catch (err) {
      setBotError(err instanceof Error ? err.message : "Failed to save bot");
    } finally {
      setBotSaving(false);
    }
  }, [botToken, botUsername, refreshUser]);

  const startConnect = useCallback(async () => {
    setLinkBusy(true);
    setLinkError(null);
    try {
      const res = await api.post<LinkTokenResponse>("/telegram/link-token");
      setLink(res);
    } catch (err) {
      setLinkError(err instanceof Error ? err.message : "Failed to start linking");
    } finally {
      setLinkBusy(false);
    }
  }, []);

  // Poll /auth/me while a link is pending so the page flips automatically.
  useEffect(() => {
    if (!link || linked) {
      if (pollRef.current) clearInterval(pollRef.current);
      return;
    }
    pollRef.current = setInterval(() => {
      refreshUser().catch((err) => {
        if (!(err instanceof ApiError && err.status === 401)) return;
      });
    }, 3000);
    return () => {
      if (pollRef.current) clearInterval(pollRef.current);
    };
  }, [link, linked, refreshUser]);

  if (!user) return null;

  return (
    <Shell title="Settings" subtitle="Telegram alerts and account">
      {/* ── Step 1: Bot setup ─────────────────────────────────────────── */}
      <div className="card mb-3.5">
        <div className="flex items-center justify-between">
          <h2 className="m-0">Step 1 — Set up your Telegram bot</h2>
          <StepBadge ok={botConfigured} okLabel="Configured ✓" offLabel="Not set up" />
        </div>

        <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
          Each user brings their own Telegram bot. Create one in 60 seconds: open{" "}
          <b className="text-ink">@BotFather</b> in Telegram →{" "}
          <code className="rounded bg-panel2 px-1.5 py-0.5 font-mono text-[12px]">/newbot</code>{" "}
          → follow the prompts → paste the token and bot username here.
        </p>

        <div className="mt-3 flex flex-col gap-3">
          <div>
            <label className="field-label">Bot token</label>
            <input
              className="input"
              type="password"
              placeholder={botConfigured ? "••••••• (enter new token to update)" : "123456789:AAH..."}
              value={botToken}
              onChange={(e) => setBotToken(e.target.value)}
            />
          </div>
          <div>
            <label className="field-label">Bot username</label>
            <input
              className="input"
              type="text"
              placeholder="my_sentinel_bot"
              value={botUsername}
              onChange={(e) => setBotUsername(e.target.value)}
            />
          </div>
          <div>
            <button
              className="btn"
              onClick={saveBot}
              disabled={botSaving || !botToken.trim() || !botUsername.trim()}
            >
              {botSaving ? "Saving…" : botConfigured ? "Update bot" : "Save bot"}
            </button>
          </div>
        </div>

        {botSaved && (
          <div className="notice mt-2.5">
            ✅ Bot saved. Polling started — proceed to Step 2 to link your account.
          </div>
        )}
        {botError && <div className="mt-2 text-[12.5px] text-danger">{botError}</div>}
      </div>

      {/* ── Step 2: Link Telegram account ────────────────────────────── */}
      <div className={`card mb-3.5 ${botConfigured ? "" : "opacity-50"}`}>
        <div className="flex items-center justify-between">
          <h2 className="m-0">Step 2 — Link your Telegram account</h2>
          <StepBadge ok={linked} okLabel="Linked ✓" offLabel="Not linked" />
        </div>

        <p className="mt-2 text-[12.5px] leading-relaxed text-muted">
          This tells Sentinel which Telegram chat is yours so crash alerts land in the right
          place.{!botConfigured && " Complete Step 1 first."}
        </p>

        {linked ? (
          <div className="notice mt-3">
            ✅ Your Telegram is connected. Alerts will be sent to your chat.
            <div className="mt-2.5">
              <button
                className="btn-secondary"
                onClick={startConnect}
                disabled={linkBusy || !botConfigured}
              >
                Re-link a different chat
              </button>
            </div>
          </div>
        ) : !link ? (
          <div className="mt-3">
            <button className="btn" onClick={startConnect} disabled={linkBusy || !botConfigured}>
              {linkBusy ? "Preparing…" : "Connect Telegram"}
            </button>
          </div>
        ) : (
          <div className="notice mt-3">
            <p className="mt-0">
              Tap the button below (or open the link on your phone). In Telegram, press{" "}
              <b className="text-ink">Start</b> — this page updates automatically.
            </p>
            <a className="btn" href={link.deep_link} target="_blank" rel="noreferrer">
              Open @{link.bot_username} to link
            </a>
            <p className="mt-3 text-[12.5px]">
              On desktop the button may not carry the code. If nothing happens, open{" "}
              <b className="text-ink">@{link.bot_username}</b> and send this message:
            </p>
            <CopyBlock text={`/start ${link.link_token}`} />
            <p className="mt-2 text-[12.5px] text-muted">Waiting for you to press Start…</p>
          </div>
        )}

        {linkError && <div className="mt-2 text-[12.5px] text-danger">{linkError}</div>}
      </div>

      {/* ── Account ───────────────────────────────────────────────────── */}
      <div className="card">
        <h2>Account</h2>
        <p className="text-[12.5px] text-muted">{user.email}</p>
      </div>
    </Shell>
  );
}
