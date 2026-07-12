import { ReactNode } from "react";
import Link from "next/link";
import Logo from "./Logo";

// Centered auth layout: brand lockup above the card, footer link below, and a
// soft accent glow behind it all so login/signup feel like the same product as
// the landing hero — not a flatter, separate shell.
export default function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}) {
  return (
    <div className="theme-light font-poppins relative flex min-h-screen items-center justify-center overflow-hidden bg-bg p-5 text-ink">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[-160px] h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-accent/[0.13] blur-[150px]"
      />
      <div className="relative w-full max-w-[400px]">
        <Link
          href="/"
          aria-label="SentinelDebugger home"
          className="mx-auto mb-6 flex w-fit items-center gap-2.5 text-[17px] font-bold tracking-tight text-ink transition-opacity hover:opacity-80"
        >
          <Logo size={28} />
          <span>
            Sentinel<span className="font-medium text-muted">Debugger</span>
          </span>
        </Link>
        <div className="card p-7 sm:p-8">
          <h1>{title}</h1>
          <p className="mt-1 text-[13px] text-muted">{subtitle}</p>
          {children}
        </div>
        <p className="mt-4 text-center text-[12.5px] text-muted">{footer}</p>
      </div>
    </div>
  );
}
