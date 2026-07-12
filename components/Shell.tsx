"use client";

import { ReactNode, useState } from "react";
import Link from "next/link";
import Sidebar from "./Sidebar";
import Logo from "./Logo";
import { IconMenu } from "./Icons";

// App shell: a left sidebar (a slide-in drawer on mobile) plus a top bar
// (title / subtitle / actions) and the scrollable content region. Used by
// every authenticated page.
export default function Shell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="theme-light font-poppins flex min-h-screen bg-bg text-ink">
      <Sidebar mobileOpen={navOpen} onNavigate={() => setNavOpen(false)} />
      <main className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top bar with hamburger */}
        <div className="flex items-center justify-between border-b border-border px-4 py-3 lg:hidden">
          <Link href="/servers" className="flex items-center gap-2 text-[15px] font-bold tracking-tight text-ink">
            <Logo size={22} />
            <span>
              Sentinel<span className="font-medium text-muted">Debugger</span>
            </span>
          </Link>
          <button
            type="button"
            aria-label="Open menu"
            onClick={() => setNavOpen(true)}
            className="grid h-9 w-9 place-items-center border border-border text-ink transition-colors hover:bg-panel2"
          >
            <IconMenu className="h-5 w-5" />
          </button>
        </div>

        <header className="flex min-h-[64px] items-center justify-between gap-4 border-b border-border px-5 py-[18px] sm:px-8">
          <div>
            <h1>{title}</h1>
            {subtitle && <div className="mt-0.5 text-[13px] text-muted">{subtitle}</div>}
          </div>
          {actions && <div className="flex items-center gap-3">{actions}</div>}
        </header>
        <div className="w-full max-w-[960px] px-5 pb-16 pt-[26px] sm:px-8">{children}</div>
      </main>
    </div>
  );
}
