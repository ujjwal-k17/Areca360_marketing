import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // "Ferrous Logic" palette — driven by CSS variables in globals.css.
        paper: "var(--paper)",
        ink: "var(--ink)",
        navy: "var(--navy)",
        indigo: "var(--indigo)",
        ember: "var(--ember)",
        green: "var(--green)",
        steel: "var(--steel)",
        hairline: "var(--hairline)",
        card: "var(--card)",
      },
      fontFamily: {
        // Wired to next/font CSS variables set on <html> in layout.tsx.
        display: ["var(--font-display)", "ui-sans-serif", "system-ui"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        body: ["var(--font-body)", "ui-sans-serif", "system-ui"],
      },
      maxWidth: {
        shell: "1180px",
      },
      letterSpacing: {
        micro: "0.18em",
      },
      keyframes: {
        "coil-spin": {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
      },
      animation: {
        "coil-spin": "coil-spin 90s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
