/**
 * Fonts (DESIGN.md §3). Max two families per SKILL.md.
 * To rebrand, swap these two imports and keep the CSS variable names.
 */
import { Fraunces, Instrument_Sans } from "next/font/google";

export const displayFont = Fraunces({
  subsets: ["latin"],
  weight: ["600"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-display",
});

export const bodyFont = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-body",
});
