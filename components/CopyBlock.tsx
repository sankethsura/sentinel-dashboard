"use client";

import { useState } from "react";

// A code block with a copy-to-clipboard button.
export default function CopyBlock({ label, text }: { label?: string; text: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* clipboard may be unavailable over http on some browsers */
    }
  }
  return (
    <div className="mt-3">
      {label && (
        <div className="flex items-center justify-between">
          <span className="text-[12.5px] text-muted">{label}</span>
          <button className="btn-secondary btn-tiny" onClick={copy}>
            {copied ? "Copied ✓" : "Copy"}
          </button>
        </div>
      )}
      <pre className="code-block">{text}</pre>
    </div>
  );
}
