"use client";

import { ReactNode } from "react";
import Link from "next/link";
import { useAuth } from "@/lib/auth";
import Logo from "@/components/Logo";
import {
  IconCpu,
  IconSend,
  IconRefresh,
  IconPower,
  IconActivity,
  IconZap,
  IconServer,
  IconDashboard,
  IconCheck,
  IconX,
  IconChevron,
  IconKey,
  IconTerminal,
  IconLock,
} from "@/components/Icons";

// ── Small building blocks ────────────────────────────────────────────────────

// Two-tone wordmark: "Sentinel" solid, "Debugger" lighter.
function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={className}>
      Sentinel<span className="font-medium text-muted">Debugger</span>
    </span>
  );
}

function HeaderCTA() {
  const { user, ready } = useAuth();
  if (ready && user) {
    return (
      <Link href="/servers" className="btn btn-cta rounded-none">
        Go to dashboard →
      </Link>
    );
  }
  return (
    <div className="flex items-center gap-2">
      <Link href="/login" className="btn-ghost hidden btn-cta rounded-none sm:inline-flex">
        Sign in
      </Link>
      <Link href="/signup" className="btn btn-cta rounded-none">
        Get started
      </Link>
    </div>
  );
}

function Feature({
  icon,
  title,
  body,
  className = "",
}: {
  icon: ReactNode;
  title: string;
  body: string;
  className?: string;
}) {
  return (
    <div
      className={`group border border-border bg-panel p-6 transition duration-200 hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-[0_10px_30px_-14px_rgba(0,0,0,0.25)] ${className}`}
    >
      <div className="grid h-10 w-10 place-items-center border border-border bg-panel2 text-ink transition-colors duration-200 group-hover:border-ink/30">
        {icon}
      </div>
      <h3 className="mt-4 text-[15px] font-semibold tracking-tight text-ink">{title}</h3>
      <p className="mt-1.5 max-w-[52ch] text-[13.5px] leading-relaxed text-muted">{body}</p>
    </div>
  );
}

function Step({
  n,
  title,
  body,
}: {
  n: number;
  title: string;
  body: string;
}) {
  return (
    <div className="flex gap-4">
      <div className="grid h-8 w-8 flex-none place-items-center rounded-full bg-accent text-[13px] font-semibold text-accent-ink">
        {n}
      </div>
      <div className="pt-0.5">
        <h3 className="mb-1 text-[15px] font-semibold text-ink">{title}</h3>
        <p className="text-[13px] leading-relaxed text-muted">{body}</p>
      </div>
    </div>
  );
}

// A native <details> FAQ row — accessible, no JS, chevron rotates when open.
function FaqItem({ q, children }: { q: string; children: ReactNode }) {
  return (
    <details className="group border-b border-border last:border-b-0">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-[15px] font-medium text-ink transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
        {q}
        <IconChevron className="h-4 w-4 flex-none text-faint transition-transform duration-200 group-open:-rotate-180" />
      </summary>
      <div className="max-w-[60ch] pb-5 text-[13.5px] leading-relaxed text-muted">
        {children}
      </div>
    </details>
  );
}

// ── Page ─────────────────────────────────────────────────────────────────────

export default function LandingPage() {
  return (
    <div className="theme-light min-h-screen bg-bg font-poppins">
      {/* Floating island nav */}
      <header className="fixed inset-x-0 top-3 z-40 px-4">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 border border-border-strong bg-bg/70 pl-5 pr-3 shadow-[0_10px_34px_-8px_rgba(0,0,0,0.6)] backdrop-blur-md">
          <Link href="/" className="flex items-center gap-2.5 font-bold tracking-tight text-ink">
            <Logo size={26} />
            <Wordmark />
          </Link>
          <nav className="hidden items-center gap-7 text-[13.5px] text-muted md:flex">
            <a href="#features" className="transition-colors hover:text-ink">Features</a>
            <a href="#how" className="transition-colors hover:text-ink">How it works</a>
            <a href="#alert" className="transition-colors hover:text-ink">The alert</a>
            <a href="#stack" className="transition-colors hover:text-ink">Stack</a>
          </nav>
          <HeaderCTA />
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-[-180px] h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/[0.07] blur-[130px]" />
        </div>
        <div className="relative mx-auto max-w-6xl px-6 pb-8 pt-24 text-center md:pt-32">
          <span
            className="enter mb-6 inline-flex items-stretch border border-border-strong bg-panel text-[12.5px]"
            style={{ "--enter-delay": "40ms" } as React.CSSProperties}
          >
            <span className="flex items-center gap-1.5 border-r border-border bg-panel2 px-2.5">
              <span className="dot live-dot bg-ok" />
              <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.16em] text-ink">
                Live
              </span>
            </span>
            <span className="flex items-center gap-2.5 px-3.5 py-1.5">
              <span className="whitespace-nowrap font-medium text-ink">AI-diagnosed incidents</span>
              <span className="hidden h-3 w-px bg-border-strong sm:block" aria-hidden />
              <span className="hidden whitespace-nowrap text-muted sm:inline">Telegram alerts</span>
            </span>
          </span>
          <h1
            className="enter display mx-auto max-w-3xl text-[40px] text-ink md:text-[58px]"
            style={{ "--enter-delay": "110ms" } as React.CSSProperties}
          >
            Your server texts you
            <br />
            <span className="mark">when it breaks.</span>
          </h1>
          <p
            className="enter mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-muted md:text-[16.5px]"
            style={{ "--enter-delay": "190ms" } as React.CSSProperties}
          >
            Sentinel watches your app, catches crashes in seconds, figures out the
            root cause with AI, and pings you on Telegram — with the fix already
            written. Then restart it from your phone.
          </p>
          <div
            className="enter mt-8 flex flex-wrap items-center justify-center gap-3"
            style={{ "--enter-delay": "270ms" } as React.CSSProperties}
          >
            <Link href="/signup" className="btn btn-cta rounded-none px-5 py-2.5 text-sm">
              Start monitoring free
            </Link>
            <a href="#how" className="btn-secondary btn-cta rounded-none px-5 py-2.5 text-sm">
              See how it works
            </a>
          </div>
          <p
            className="enter mt-4 text-[12px] text-faint"
            style={{ "--enter-delay": "330ms" } as React.CSSProperties}
          >
            Drop-in agent · one YAML · no code changes
          </p>

          {/* Hero mock: a Telegram-style incident alert, blueprint-framed */}
          <div
            className="enter mx-auto mt-14 max-w-md text-left"
            style={{ "--enter-delay": "410ms" } as React.CSSProperties}
          >
            <div className="mono-label mb-2 flex items-center justify-between px-0.5">
              <span>INCIDENT · api-prod</span>
              <span className="text-[#15803d]">[ LIVE ]</span>
            </div>
            <div className="relative border border-border-strong bg-panel p-4 shadow-[0_16px_36px_-18px_rgba(9,9,11,0.22)]">
              <span aria-hidden className="pointer-events-none absolute -left-px -top-px h-2.5 w-2.5 border-l-2 border-t-2 border-ink/40" />
              <span aria-hidden className="pointer-events-none absolute -right-px -top-px h-2.5 w-2.5 border-r-2 border-t-2 border-ink/40" />
              <span aria-hidden className="pointer-events-none absolute -bottom-px -left-px h-2.5 w-2.5 border-b-2 border-l-2 border-ink/40" />
              <span aria-hidden className="pointer-events-none absolute -bottom-px -right-px h-2.5 w-2.5 border-b-2 border-r-2 border-ink/40" />
              <div className="mb-3 flex items-center gap-2.5 border-b border-border pb-3">
                <Logo size={26} />
                <div>
                  <div className="text-[13px] font-semibold text-ink">Sentinel bot</div>
                  <div className="text-[11px] text-faint">Telegram · just now</div>
                </div>
              </div>
              <div className="space-y-2 text-[13px]">
                <div className="flex items-center gap-2 font-semibold text-[#b42318]">
                  <span className="dot bg-danger" /> api-prod crashed
                </div>
                <div className="font-mono text-[12px] text-muted">kind: process_gone</div>
                <div>
                  <span className="text-faint">Root cause: </span>
                  <span className="text-ink">
                    TypeError at <span className="font-mono">server.js:88</span> — reading{" "}
                    <span className="font-mono">user_id</span> off an undefined object.
                  </span>
                </div>
                <div>
                  <span className="text-faint">Suggested fix: </span>
                  <span className="text-ink">
                    Guard the object before access; initialize it upstream.
                  </span>
                </div>
                <div className="pt-1 text-[11px] text-faint">Reply to investigate ·↻ Restart from dashboard</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust / stack strip */}
      <section className="border-y border-border bg-sidebar/40">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-6 py-6 text-[12.5px] text-faint">
          <span className="text-muted">Built on</span>
          <span>gRPC</span>
          <span>LangGraph</span>
          <span>gpt-4o-mini</span>
          <span>Next.js</span>
          <span>Postgres</span>
          <span>Telegram Bot API</span>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-20">
        <div className="reveal mx-auto mb-12 max-w-2xl text-center">
          <h2 className="display text-[28px] text-ink md:text-[34px]">
            Not just &ldquo;it&apos;s down.&rdquo; <span className="mark">Why</span> it&apos;s down.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Most monitors ping you a red dot. Sentinel hands you the stack trace,
            the root cause, and the fix — then lets you act.
          </p>
        </div>
        <div className="reveal grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Feature
            className="sm:col-span-2"
            icon={<IconCpu className="h-[19px] w-[19px]" />}
            title="AI root-cause diagnosis"
            body="A LangGraph agent reads the real crash evidence — stack traces, log slices, exit codes — and pinpoints the failure to the exact file and line, with a concrete suggested fix. Powered by gpt-4o-mini, so you get the first hour of debugging done before you open the laptop."
          />
          <Feature
            icon={<IconSend className="h-[19px] w-[19px]" />}
            title="Telegram alerts"
            body="Crash, recovery, and lost-contact alerts land in your own Telegram bot. Each user brings their own bot — set it up in the dashboard in 60 seconds."
          />
          <Feature
            icon={<IconRefresh className="h-[19px] w-[19px]" />}
            title="Auto-recovery"
            body="When your app comes back, Sentinel notices, flips the server green, and resolves the incident automatically — no manual cleanup."
          />
          <Feature
            icon={<IconPower className="h-[19px] w-[19px]" />}
            title="One-click restart"
            body="Restart a downed server straight from the dashboard. The agent runs your own whitelisted command — pm2, systemd, docker, or a script."
          />
          <Feature
            icon={<IconActivity className="h-[19px] w-[19px]" />}
            title="Force health check"
            body="Probe your app on demand, bypassing the poll interval. If it's down, Sentinel reports the crash and returns the diagnosis in one click."
          />
          <Feature
            icon={<IconZap className="h-[19px] w-[19px]" />}
            title="Drop-in agent"
            body="One small YAML points the agent at your /health endpoint and logs. Two-strike detection means a single slow response never pages you."
          />
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="border-y border-border bg-sidebar/40">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <div className="reveal grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="display text-[28px] text-ink md:text-[34px]">
                From crash to fix in <span className="mark">~12 seconds</span>
              </h2>
              <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
                The whole pipeline runs itself. You install once, then only hear
                from Sentinel when something actually matters.
              </p>
              <div className="mt-10 space-y-7">
                <Step n={1} title="Install the agent" body="Add a tiny sentinel.yaml pointing at your health check and logs, then start the daemon. No code changes to your app." />
                <Step n={2} title="It watches quietly" body="The agent polls /health every few seconds and tails your logs, sending a heartbeat to the monitor." />
                <Step n={3} title="A crash is caught" body="Two consecutive failures confirm a real crash. The agent bundles the log evidence and reports it over gRPC." />
                <Step n={4} title="AI diagnoses it" body="Sentinel filters the noise and runs an AI diagnosis — root cause plus a concrete suggested fix — then stores it." />
                <Step n={5} title="You get pinged" body="A Telegram alert lands with the diagnosis. Restart from the dashboard, and the incident auto-resolves on recovery." />
              </div>
            </div>

            {/* Code / config preview */}
            <div className="lg:pt-4">
              <div className="overflow-hidden border border-border-strong bg-panel">
                <div className="flex items-center gap-1.5 border-b border-border bg-panel2 px-4 py-3">
                  <span className="h-3 w-3 rounded-full bg-danger/70" />
                  <span className="h-3 w-3 rounded-full bg-warn/70" />
                  <span className="h-3 w-3 rounded-full bg-ok/70" />
                  <span className="ml-2 font-mono text-[11.5px] text-faint">sentinel.yaml</span>
                </div>
                <pre className="overflow-x-auto px-4 py-4 font-mono text-[12.5px] leading-relaxed text-[#334155]">
{`server_name: api-prod
monitor_grpc: monitor.example.com:50051
api_key: ••••••••••••••••

health_check:
  url: http://localhost:8000/health
  interval: 5

logs:
  - path: /var/log/api/app.log

actions:
  restart: "pm2 restart api"`}
                </pre>
              </div>
              <div className="mt-4 border border-border-strong bg-panel p-4">
                <div className="mb-2 font-mono text-[11.5px] text-faint">install</div>
                <code className="font-mono text-[12.5px] text-[#15803d]">
                  npm i -g sentinel-agent && sentinel start
                </code>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison: not another red dot */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="reveal mx-auto mb-12 max-w-2xl text-center">
          <h2 className="display text-[28px] text-ink md:text-[34px]">
            Not another <span className="mark">red dot.</span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Traditional monitors tell you something broke. Sentinel tells you
            what, where, and how to fix it — then lets you act.
          </p>
        </div>
        <div className="reveal grid gap-4 md:grid-cols-2">
          <div className="border border-border bg-panel p-6 sm:p-7">
            <div className="mb-5 flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center border border-border bg-panel2 text-faint">
                <IconActivity className="h-4 w-4" />
              </span>
              <span className="text-[15px] font-semibold text-muted">A traditional monitor</span>
            </div>
            <ul className="space-y-3.5 text-[13.5px] leading-relaxed">
              {[
                "Pings you: “api-prod is down.”",
                "You SSH in and tail logs at 3 a.m.",
                "Dig through the stack trace yourself.",
                "Restart it manually, then keep watch.",
                "Close the incident out by hand.",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-muted">
                  <IconX className="mt-0.5 h-4 w-4 flex-none text-faint" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative border border-ink bg-panel p-6 shadow-[0_18px_40px_-22px_rgba(9,9,11,0.35)] sm:p-7">
            <div className="mb-5 flex items-center gap-2.5">
              <Logo size={30} />
              <span className="text-[15px] font-semibold text-ink">SentinelDebugger</span>
            </div>
            <ul className="space-y-3.5 text-[13.5px] leading-relaxed">
              {[
                "Texts you the exact error, file, and line.",
                "The root cause is already written for you.",
                "A concrete suggested fix, every single time.",
                "Restart from your phone in one tap.",
                "Auto-resolves the moment it recovers.",
              ].map((t) => (
                <li key={t} className="flex items-start gap-2.5 text-ink">
                  <IconCheck className="mt-0.5 h-4 w-4 flex-none text-[#15803d]" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* The alert / diagnosis detail */}
      <section id="alert" className="mx-auto max-w-6xl px-6 py-20">
        <div className="reveal grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 className="display text-[28px] text-ink md:text-[34px]">
              An alert you can <span className="mark">act on</span>
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted">
              No more waking up to &ldquo;service unavailable&rdquo; and a blank
              terminal. Sentinel does the first hour of debugging for you and
              tells you exactly where to look.
            </p>
            <ul className="mt-6 space-y-3 text-[14px] text-muted">
              <li className="flex gap-2.5"><span className="text-[#15803d]">✓</span> Exact file &amp; line, not just &ldquo;500 error&rdquo;</li>
              <li className="flex gap-2.5"><span className="text-[#15803d]">✓</span> A concrete suggested fix, every time</li>
              <li className="flex gap-2.5"><span className="text-[#15803d]">✓</span> Raw evidence one tap away in the dashboard</li>
              <li className="flex gap-2.5"><span className="text-[#15803d]">✓</span> Restart, then auto-resolve on recovery</li>
            </ul>
          </div>

          {/* Dashboard incident card mock */}
          <div className="border border-border-strong bg-panel p-5 shadow-[0_8px_14px_-6px_rgba(0,0,0,0.6)]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="dot bg-danger" />
                <span className="font-semibold text-ink">api-prod</span>
                <span className="pill bg-danger/[0.13] text-danger">Incident</span>
              </div>
              <span className="text-[12px] text-faint">opened 8s ago</span>
            </div>
            <div className="mt-4 space-y-3 text-[13px]">
              <div>
                <div className="text-[11px] uppercase tracking-wider text-faint">Root cause</div>
                <div className="mt-1 text-ink">
                  A TypeError crashed the process — reading{" "}
                  <span className="font-mono">user_id</span> from an undefined object at{" "}
                  <span className="font-mono">server.js:88</span>.
                </div>
              </div>
              <div>
                <div className="text-[11px] uppercase tracking-wider text-faint">Suggested fix</div>
                <div className="mt-1 text-ink">
                  Ensure the object is defined before access and initialize it upstream;
                  add a guard for the undefined case.
                </div>
              </div>
            </div>
            <div className="mt-4 flex gap-2 border-t border-border pt-4">
              <span className="btn-secondary btn-tiny">⟳ Check health</span>
              <span className="btn-secondary btn-tiny">↻ Restart server</span>
            </div>
          </div>
        </div>
      </section>

      {/* Life of an incident — timeline */}
      <section className="mx-auto max-w-3xl px-6 py-20">
        <div className="reveal mb-12 text-center">
          <div className="mono-label mb-3 flex items-center justify-center gap-2">
            <span className="dot live-dot bg-ok" /> LIFE OF AN INCIDENT
          </div>
          <h2 className="display text-[28px] text-ink md:text-[34px]">
            One incident, <span className="mark">start to finish.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted">
            From the first failed health check to a resolved incident — the whole
            loop runs in about twelve seconds, hands-off.
          </p>
        </div>
        <ol className="reveal relative mx-auto max-w-xl border-l border-border pl-8">
          {[
            { t: "00:00", title: "Health check fails — twice", body: "Two consecutive misses confirm a real crash, not a blip. A single slow response never pages you." },
            { t: "00:03", title: "Evidence bundled", body: "The agent grabs the stack trace, the relevant log slice, and the exit code, and ships it to the monitor over gRPC." },
            { t: "00:07", title: "AI pinpoints the cause", body: "A LangGraph agent reads the evidence and names the exact file and line — with a concrete suggested fix." },
            { t: "00:09", title: "Telegram alert lands", body: "The diagnosis hits your phone: what broke, why, and the fix. No laptop required." },
            { t: "00:11", title: "You tap Restart", body: "Run your own whitelisted command straight from the alert or the dashboard." },
            { t: "00:12", title: "Recovered — auto-resolved", body: "Sentinel sees the app come back, flips it green, and closes the incident for you.", done: true },
          ].map((s, i, arr) => (
            <li key={s.t} className={i === arr.length - 1 ? "relative" : "relative pb-9"}>
              <span
                className={`absolute -left-[41px] top-0.5 grid h-[26px] w-[26px] place-items-center rounded-full ring-4 ring-bg ${
                  s.done ? "bg-[#15803d] text-white" : "bg-accent text-accent-ink"
                }`}
              >
                {s.done ? <IconCheck className="h-3.5 w-3.5" /> : <span className="font-mono text-[10px] font-semibold">{i + 1}</span>}
              </span>
              <div className="font-mono text-[11.5px] tracking-wide text-faint">{s.t}</div>
              <div className="mt-0.5 text-[15px] font-semibold text-ink">{s.title}</div>
              <div className="mt-1 text-[13.5px] leading-relaxed text-muted">{s.body}</div>
            </li>
          ))}
        </ol>
      </section>

      {/* Stack / architecture */}
      <section id="stack" className="border-y border-border bg-sidebar/40">
        <div className="mx-auto max-w-6xl px-6 py-20 text-center">
          <h2 className="display text-[28px] text-ink md:text-[34px]">
            One agent. One monitor. <span className="mark">One dashboard.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-muted">
            A lightweight Node agent dials home over gRPC. A single monitor process
            handles ingest, AI diagnosis, and alerts. A Next.js dashboard ties it
            together — all one language, end to end.
          </p>
          <div className="reveal mx-auto mt-12 flex max-w-3xl flex-col items-stretch gap-3 sm:flex-row sm:items-center sm:justify-center">
            <div className="flex-1 border border-border bg-panel px-5 py-6 text-left">
              <div className="grid h-10 w-10 place-items-center border border-border bg-panel2 text-ink">
                <IconServer className="h-[19px] w-[19px]" />
              </div>
              <div className="mt-3.5 font-semibold text-ink">Agent</div>
              <div className="mt-1 text-[12.5px] leading-relaxed text-muted">Health checks, log evidence, heartbeats, remote actions</div>
            </div>
            <div className="text-ink/40 sm:rotate-0">→</div>
            <div className="flex-1 border border-ink bg-panel px-5 py-6 text-left shadow-[0_10px_30px_-14px_rgba(0,0,0,0.3)]">
              <div className="grid h-10 w-10 place-items-center bg-accent text-accent-ink">
                <IconCpu className="h-[19px] w-[19px]" />
              </div>
              <div className="mt-3.5 font-semibold text-ink">Monitor</div>
              <div className="mt-1 text-[12.5px] leading-relaxed text-muted">gRPC ingest, LangGraph diagnosis, Telegram, watchdog</div>
            </div>
            <div className="text-ink/40">→</div>
            <div className="flex-1 border border-border bg-panel px-5 py-6 text-left">
              <div className="grid h-10 w-10 place-items-center border border-border bg-panel2 text-ink">
                <IconDashboard className="h-[19px] w-[19px]" />
              </div>
              <div className="mt-3.5 font-semibold text-ink">Dashboard</div>
              <div className="mt-1 text-[12.5px] leading-relaxed text-muted">Servers, incidents, restart, force checks, linking</div>
            </div>
          </div>
        </div>
      </section>

      {/* Security & control */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="reveal mx-auto mb-12 max-w-2xl text-center">
          <h2 className="display text-[28px] text-ink md:text-[34px]">
            Your keys. Your bot. <span className="mark">Your commands.</span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Sentinel watches your servers without ever holding the keys to them.
          </p>
        </div>
        <div className="reveal grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { Icon: IconKey, title: "Keys shown once", body: "Your API key appears a single time at creation and is only ever stored as a SHA-256 hash." },
            { Icon: IconSend, title: "Bring your own bot", body: "Alerts go through your own Telegram bot — never a shared channel or third party." },
            { Icon: IconTerminal, title: "Whitelisted commands", body: "The agent runs exactly the restart command you define. Nothing else, ever." },
            { Icon: IconLock, title: "No code access", body: "It only reads the /health endpoint and the logs you point it at. Your source stays untouched." },
          ].map((s) => (
            <div key={s.title} className="border border-border bg-panel p-6">
              <div className="grid h-10 w-10 place-items-center border border-border bg-panel2 text-ink">
                <s.Icon className="h-[19px] w-[19px]" />
              </div>
              <h3 className="mt-4 text-[14.5px] font-semibold text-ink">{s.title}</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-y border-border bg-sidebar/40">
        <div className="mx-auto max-w-3xl px-6 py-20">
          <h2 className="reveal display text-center text-[28px] text-ink md:text-[34px]">
            Questions, <span className="mark">answered.</span>
          </h2>
          <div className="reveal mt-10">
            <FaqItem q="Is my data safe?">
              Every user brings their own Telegram bot, so alerts never pass
              through a shared service. API keys are stored only as hashes, and the
              agent only ever reads the health endpoint and the log files you
              explicitly point it at.
            </FaqItem>
            <FaqItem q="Which stacks does it work with?">
              Anything that exposes an HTTP health check and writes log files.
              Restarts run through your own command — pm2, systemd, docker, or a
              plain script — so it fits Node, Python, Go, Rust, and more.
            </FaqItem>
            <FaqItem q="What can it actually run on my server?">
              Only the single whitelisted command you configure (for example,{" "}
              <code className="bg-panel2 px-1.5 py-0.5 font-mono text-[12px] text-ink">
                pm2 restart api
              </code>
              ). Sentinel has no shell access beyond that.
            </FaqItem>
            <FaqItem q="How fast is it?">
              Two-strike detection avoids false alarms, and a typical crash goes
              from detected to diagnosed-and-alerted in about twelve seconds.
            </FaqItem>
            <FaqItem q="Does it change my code?">
              No. You add one small sentinel.yaml pointing at your health check and
              logs — zero changes to your application.
            </FaqItem>
            <FaqItem q="What does it cost?">
              Start monitoring for free. Point the agent at a server and you&apos;re
              live in a couple of minutes.
            </FaqItem>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-1/2 h-[300px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.06] blur-[130px]" />
        </div>
        <div className="reveal relative mx-auto max-w-2xl px-6 py-24 text-center">
          <h2 className="display text-[30px] text-ink md:text-[42px]">
            Stop guessing why it broke.
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-[15px] leading-relaxed text-muted">
            Point Sentinel at your server and get AI-diagnosed crash alerts in
            minutes. Your future 3 a.m. self will thank you.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="/signup" className="btn btn-cta rounded-none px-6 py-3 text-sm">
              Get started free
            </Link>
            <Link href="/login" className="btn-secondary btn-cta rounded-none px-6 py-3 text-sm">
              Sign in
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-[12.5px] text-muted sm:flex-row">
          <div className="flex items-center gap-2 font-bold tracking-tight text-ink">
            <Logo size={22} />
            <Wordmark />
          </div>
          <div className="flex items-center gap-6">
            <a href="#features" className="hover:text-ink">Features</a>
            <a href="#how" className="hover:text-ink">How it works</a>
            <Link href="/login" className="hover:text-ink">Sign in</Link>
          </div>
          <div>The AI server debugger you talk to.</div>
        </div>
      </footer>
    </div>
  );
}
