import { useId } from "react";

// Brand mark: a lime shield (Sentinel = guard) with a heartbeat/pulse line
// inside (Debugger = live monitoring). Self-contained — reads on any surface.
export default function Logo({
  size = 28,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
  const id = useId();
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id={id} x1="4" y1="2" x2="19" y2="21" gradientUnits="userSpaceOnUse">
          <stop stopColor="#e7ff54" />
          <stop offset="1" stopColor="#a9d411" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.2c-.34 0-.68.08-.98.23L5.4 5.05C4.55 5.46 4 6.33 4 7.28v4.05c0 4.5 3.02 8.2 7.6 9.83.26.1.54.1.8 0C16.98 19.53 20 15.83 20 11.33V7.28c0-.95-.55-1.82-1.4-2.23l-5.62-2.62A2.2 2.2 0 0 0 12 2.2Z"
        fill={`url(#${id})`}
      />
      <path
        d="M7.3 12.1h2.15l1.2-2.85 2 5.3 1.2-2.45h2.35"
        stroke="#14160a"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
