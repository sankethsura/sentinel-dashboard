"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth";
import Logo from "./Logo";
import { IconServer, IconSettings } from "./Icons";

const NAV = [
  { href: "/servers", label: "Servers", Icon: IconServer },
  { href: "/settings", label: "Settings", Icon: IconSettings },
];

export default function Sidebar({
  mobileOpen = false,
  onNavigate,
}: {
  mobileOpen?: boolean;
  onNavigate?: () => void;
}) {
  const { user, logout } = useAuth();
  const path = usePathname();

  return (
    <>
      {/* Backdrop — only on mobile while the drawer is open. */}
      <div
        aria-hidden
        onClick={onNavigate}
        className={`fixed inset-0 z-40 bg-black/40 backdrop-blur-[1px] transition-opacity lg:hidden ${
          mobileOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <aside
        className={`fixed top-0 z-50 flex h-screen w-[244px] flex-none flex-col border-r border-border bg-sidebar p-[14px] pt-[18px] transition-transform duration-300 ease-out lg:sticky lg:translate-x-0 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        <Link
          href="/servers"
          onClick={onNavigate}
          className="mb-2 flex items-center gap-[9px] px-2 pb-[18px] pt-1.5 text-base font-bold tracking-tight text-ink"
        >
          <Logo size={24} />
          <span>
            Sentinel<span className="font-medium text-muted">Debugger</span>
          </span>
        </Link>

        <nav className="flex flex-1 flex-col gap-0.5">
          <div className="px-2 pb-1 pt-2 text-[11px] uppercase tracking-wider text-faint">
            Monitoring
          </div>
          {NAV.map((item) => {
            const active = path.startsWith(item.href);
            const { Icon } = item;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                className={`relative flex items-center gap-2.5 px-2.5 py-2 text-[13.5px] font-medium transition-colors ${
                  active
                    ? "bg-accent/[0.14] text-ink before:absolute before:left-0 before:top-1/2 before:h-4 before:w-[3px] before:-translate-y-1/2 before:bg-accent"
                    : "text-muted hover:bg-panel2 hover:text-ink"
                }`}
              >
                <Icon className="h-[17px] w-[17px]" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="mt-3 border-t border-border pt-3">
          {user && (
            <span className="block truncate px-2 pb-2.5 pt-0.5 text-xs text-muted">
              {user.email}
            </span>
          )}
          <button className="btn-ghost w-full" onClick={logout}>
            Log out
          </button>
        </div>
      </aside>
    </>
  );
}
