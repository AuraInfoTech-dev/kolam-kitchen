"use client";

import { m, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import { dur, ease } from "@/lib/motion";

/**
 * Continuous pulli-kolam line: two interlaced S-curves weaving through a dot row.
 * Draws itself in when scrolled into view.
 */
export function KolamDivider({ className, loops = 12 }: { className?: string; loops?: number }) {
  const reduce = useReducedMotion();
  const w = loops * 40;
  const top = Array.from({ length: loops }, (_, i) => `Q${i * 40 + 20} ${i % 2 ? 36 : 4} ${i * 40 + 40} 20`).join(" ");
  const bottom = Array.from({ length: loops }, (_, i) => `Q${i * 40 + 20} ${i % 2 ? 4 : 36} ${i * 40 + 40} 20`).join(" ");
  // Reveal left-to-right with a clip-path. (Normalised dashes via pathLength break on a
  // stretched SVG with non-scaling strokes and left gaps in the line.)
  const draw = {
    hidden: { clipPath: reduce ? "inset(0 0% 0 0)" : "inset(0 100% 0 0)" },
    show: { clipPath: "inset(0 0% 0 0)", transition: { duration: dur.slow * 1.5, ease: ease.inOut } },
  } satisfies Variants;

  return (
    <m.div
      className={cn("container", className)}
      aria-hidden="true"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.6 }}
    >
      {/* Trigger lives on the wrapper: Chrome doesn't report an element as in view while its own clip-path hides it */}
      <m.div className="relative h-6 md:h-8" variants={draw}>
        <svg viewBox={`0 0 ${w} 40`} preserveAspectRatio="none" className="absolute inset-0 h-full w-full" fill="none">
          <path d={`M0 20 ${top}`} stroke="rgb(var(--line))" strokeWidth="1.25" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
          <path d={`M0 20 ${bottom}`} stroke="rgb(var(--line))" strokeWidth="1.25" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        </svg>
        {/* Dots as HTML so they stay round while the line stretches to the container */}
        {Array.from({ length: loops }, (_, i) => (
          <span
            key={i}
            className="absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
            style={{ left: `${((i * 40 + 20) / w) * 100}%` }}
          />
        ))}
      </m.div>
    </m.div>
  );
}
