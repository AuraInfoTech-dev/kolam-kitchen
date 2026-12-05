import type { Config } from "tailwindcss";

/**
 * Design tokens (DESIGN.md §2–4). Semantic colours resolve to CSS variables
 * defined in app/globals.css, so a rebrand only edits those variables.
 */
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./config/**/*.ts"],
  theme: {
    container: {
      center: true,
      padding: "var(--gutter)",
      screens: { "2xl": "1320px" },
    },
    extend: {
      colors: {
        // Semantic (consume these in components)
        bg: v("bg"),
        surface: v("surface"),
        sunken: v("surface-sunken"),
        fg: v("text"),
        muted: v("text-muted"),
        accent: { DEFAULT: v("accent"), hover: v("accent-hover"), on: v("on-accent") },
        highlight: { DEFAULT: v("highlight"), on: v("on-highlight") },
        line: v("line"),
        // Base palette (for decorative use / documentation)
        cream: { 50: "#FBF7EE", 100: "#F7F0E3", 200: "#EFE4D0" },
        ink: { 400: "#8A7764", 600: "#5C4A3C", 800: "#33241A", 900: "#22170F" },
        chili: { 600: "#B3311F", 700: "#952716" },
        turmeric: { 300: "#F0C96A", 500: "#E0A526" },
        leaf: { 300: "#8FBF92", 700: "#2F5D3A" },
      },
      borderColor: { DEFAULT: "var(--border)" },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(3.5rem, 2rem + 7vw, 8.5rem)", { lineHeight: "0.92", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2.5rem, 1.6rem + 4vw, 5rem)", { lineHeight: "0.98", letterSpacing: "-0.015em" }],
        "display-md": ["clamp(2rem, 1.5rem + 2vw, 3.25rem)", { lineHeight: "1.05", letterSpacing: "-0.01em" }],
        title: ["clamp(1.375rem, 1.2rem + 0.6vw, 1.75rem)", { lineHeight: "1.2" }],
        "body-lg": ["1.1875rem", { lineHeight: "1.6" }],
        body: ["1rem", { lineHeight: "1.65" }],
        eyebrow: ["0.8125rem", { lineHeight: "1.2", letterSpacing: "0.18em" }],
      },
      spacing: {
        section: "clamp(5rem, 3rem + 8vw, 10rem)",
        gutter: "var(--gutter)",
      },
      maxWidth: { measure: "62ch", container: "1320px" },
      borderRadius: {
        sm: "6px",
        md: "14px",
        lg: "22px",
        xl: "36px",
        arch: "999px 999px 22px 22px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(34,23,15,.06), 0 8px 24px -12px rgba(34,23,15,.18)",
        lift: "0 2px 4px rgba(34,23,15,.06), 0 24px 48px -20px rgba(34,23,15,.32)",
        "inset-line": "inset 0 0 0 1px var(--border)",
      },
      transitionTimingFunction: {
        "out-soft": "cubic-bezier(0.22, 1, 0.36, 1)",
        "in-out-soft": "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      keyframes: {
        spin: { to: { transform: "rotate(360deg)" } },
      },
      animation: {
        "spin-slow": "spin 60s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
