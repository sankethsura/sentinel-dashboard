import Link from "next/link";
import { StatusPill } from "./StatusDot";
import { IconServer, IconChevron } from "./Icons";
import { timeAgo } from "@/lib/time";
import type { Server } from "@/lib/types";

// A single server in the list: icon, name + id, live status, vitals, heartbeat,
// and a chevron affordance. The whole row links to the detail page; the
// no-contact "Setup guide" button sits outside the link so it stays clickable.
export default function ServerRow({
  server: s,
  onSetup,
}: {
  server: Server;
  onSetup: () => void;
}) {
  const vitals = (
    [
      ["CPU", s.vitals.cpu_pct],
      ["MEM", s.vitals.mem_pct],
      ["DISK", s.vitals.disk_pct],
    ] as const
  ).filter(([, v]) => v != null) as [string, number][];

  return (
    <div className="card link-card group relative mb-3 transition-all duration-200 hover:-translate-y-0.5 hover:border-ink/25 hover:shadow-[0_12px_30px_-14px_rgba(9,9,11,0.18)]">
      <Link
        href={`/servers/${s.server_id}`}
        className="block text-inherit no-underline"
      >
        <div className="flex items-center gap-4">
          <span className="grid h-10 w-10 flex-none place-items-center border border-border bg-panel2 text-muted transition-colors group-hover:text-ink">
            <IconServer className="h-[18px] w-[18px]" />
          </span>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="truncate text-[15px] font-semibold text-ink">{s.name}</span>
              <StatusPill status={s.status} />
            </div>
            <div className="mt-0.5 truncate font-mono text-[12px] text-muted">{s.server_id}</div>
          </div>
          <div className="hidden flex-none items-center gap-5 sm:flex">
            {vitals.length > 0 && (
              <div className="flex items-center gap-3 font-mono text-[11.5px]">
                {vitals.map(([k, v]) => (
                  <span key={k} className="text-muted">
                    <span className="text-faint">{k}</span> {Math.round(v)}%
                  </span>
                ))}
              </div>
            )}
            <div className="text-right text-[12px] leading-tight">
              <div className="text-faint">last heartbeat</div>
              <div className="text-muted">{timeAgo(s.last_heartbeat_at)}</div>
            </div>
          </div>
          <IconChevron className="h-4 w-4 flex-none -rotate-90 text-faint transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-ink" />
        </div>
      </Link>
      {s.status === "no_contact" && (
        <div className="mt-3.5 flex items-center justify-between gap-3 border-t border-border pt-3.5">
          <span className="text-[12.5px] text-muted">
            Waiting for the agent&apos;s first heartbeat…
          </span>
          <button
            className="btn-secondary btn-tiny"
            onClick={(e) => {
              e.preventDefault();
              onSetup();
            }}
          >
            Setup guide
          </button>
        </div>
      )}
    </div>
  );
}
