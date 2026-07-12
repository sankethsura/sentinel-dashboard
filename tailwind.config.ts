import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Semantic surfaces/text as CSS vars (RGB triplets) so a theme can be
        // flipped per-subtree. Defaults live in globals.css :root (dark).
        // `<alpha-value>` keeps opacity utilities (bg-sidebar/40) working.
        bg: "rgb(var(--bg) / <alpha-value>)",
        sidebar: "rgb(var(--sidebar) / <alpha-value>)",
        panel: "rgb(var(--panel) / <alpha-value>)",
        panel2: "rgb(var(--panel2) / <alpha-value>)",
        panel3: "rgb(var(--panel3) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        "border-strong": "rgb(var(--border-strong) / <alpha-value>)",
        // Text
        ink: "rgb(var(--ink) / <alpha-value>)",
        muted: "rgb(var(--muted) / <alpha-value>)",
        faint: "rgb(var(--faint) / <alpha-value>)",
        // Signature lime / chartreuse accent (Infisical accent-green)
        accent: {
          DEFAULT: "#dbf530",
          hover: "#e7ff54",
          ink: "#14160a",
        },
        // Status
        ok: "#4ade80",
        danger: "#e5484d",
        warn: "#f5a524",
        grey: "#6b7280",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
        display: ["var(--font-display)", "var(--font-sans)", "system-ui", "sans-serif"],
        poppins: ["var(--font-poppins)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        DEFAULT: "8px",
        lg: "12px",
      },
      boxShadow: {
        modal: "0 24px 60px rgba(0,0,0,0.5)",
        // Infisical-style bright accent glow + subtle button inset.
        glow: "0 0 24px rgba(219,245,48,0.28)",
        "glow-sm": "0 0 14px rgba(219,245,48,0.22)",
        inset: "inset 0 1px 0 rgba(255,255,255,0.06), inset 0 -1px 0 rgba(0,0,0,0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
