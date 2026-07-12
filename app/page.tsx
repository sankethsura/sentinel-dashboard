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
            <div className="theme-dark relative border border-border-strong bg-panel p-4 shadow-[0_8px_14px_-6px_rgba(0,0,0,0.6)]">
              <span aria-hidden className="pointer-events-none absolute -left-px -top-px h-2.5 w-2.5 border-l-2 border-t-2 border-accent" />
              <span aria-hidden className="pointer-events-none absolute -right-px -top-px h-2.5 w-2.5 border-r-2 border-t-2 border-accent" />
              <span aria-hidden className="pointer-events-none absolute -bottom-px -left-px h-2.5 w-2.5 border-b-2 border-l-2 border-accent" />
              <span aria-hidden className="pointer-events-none absolute -bottom-px -right-px h-2.5 w-2.5 border-b-2 border-r-2 border-accent" />
              <div className="mb-3 flex items-center gap-2.5 border-b border-border pb-3">
                <Logo size={26} />
                <div>
                  <div className="text-[13px] font-semibold text-ink">Sentinel bot</div>
                  <div className="text-[11px] text-faint">Telegram · just now</div>
                </div>
              </div>
              <div className="space-y-2 text-[13px]">
                <div className="font-semibold text-danger">🔴 api-prod crashed</div>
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
              <div className="theme-dark overflow-hidden border border-border-strong bg-[#0a0a0c]">
                <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
                  <span className="h-3 w-3 rounded-full bg-danger/70" />
                  <span className="h-3 w-3 rounded-full bg-warn/70" />
                  <span className="h-3 w-3 rounded-full bg-ok/70" />
                  <span className="ml-2 font-mono text-[11.5px] text-faint">sentinel.yaml</span>
                </div>
                <pre className="overflow-x-auto px-4 py-4 font-mono text-[12.5px] leading-relaxed text-[#c9c9d0]">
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
              <div className="theme-dark mt-4 border border-border-strong bg-panel p-4">
                <div className="mb-2 font-mono text-[11.5px] text-faint">install</div>
                <code className="font-mono text-[12.5px] text-accent">
                  npm i -g sentinel-agent && sentinel start
                </code>
              </div>
            </div>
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
