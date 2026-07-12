"use client";

import { ReactNode } from "react";
import Sidebar from "./Sidebar";

// App shell: fixed left sidebar + a top bar (title / subtitle / actions) and
// the scrollable content region. Used by every authenticated page.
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
  return (
    <div className="theme-light font-poppins flex min-h-screen bg-bg text-ink">
      <Sidebar />
      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex min-h-[64px] items-center justify-between gap-4 border-b border-border px-8 py-[18px]">
          <div>
            <h1>{title}</h1>
            {subtitle && <div className="mt-0.5 text-[13px] text-muted">{subtitle}</div>}
          </div>
          {actions && <div className="flex items-center gap-3">{actions}</div>}
        </header>
        <div className="w-full max-w-[960px] px-8 pb-16 pt-[26px]">{children}</div>
      </main>
    </div>
  );
}
