"use client";

import { useEffect } from "react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="theme-light font-poppins flex min-h-screen items-center justify-center bg-bg p-5 text-ink">
      <div className="card max-w-[480px] p-7 text-center">
        <h2>Something went wrong</h2>
        <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
          {error.message || "An unexpected error occurred."}
        </p>
        <button className="btn mt-4" onClick={reset}>
          Try again
        </button>
      </div>
    </div>
  );
}
