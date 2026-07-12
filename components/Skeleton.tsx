// Resting placeholder block; sweep + reduced-motion handling live in globals.css.
export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`skeleton ${className}`} aria-hidden />;
}

// A server row placeholder shaped like the real card (icon, name + id, pill).
export function ServerCardSkeleton() {
  return (
    <div className="card mb-3">
      <div className="flex items-center gap-4">
        <Skeleton className="h-10 w-10 flex-none" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-[15px] w-40" />
          <Skeleton className="h-3 w-56" />
        </div>
        <Skeleton className="h-6 w-24 rounded-full" />
      </div>
    </div>
  );
}

// An incident placeholder shaped like IncidentCard (header row + two text lines).
export function IncidentSkeleton() {
  return (
    <div className="card mb-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Skeleton className="h-2 w-2 rounded-full" />
          <Skeleton className="h-3.5 w-28" />
        </div>
        <Skeleton className="h-3 w-20" />
      </div>
      <div className="mt-3.5 space-y-2">
        <Skeleton className="h-2.5 w-16" />
        <Skeleton className="h-3.5 w-full max-w-[80%]" />
      </div>
    </div>
  );
}
