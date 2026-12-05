"use client";

import { m, useReducedMotion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";
import { dur, ease } from "@/lib/motion";

/** Large 8-fold kolam rosette, drawn as line art. Decorative only. */
export function KolamRosette({ className, animate = true }: { className?: string; animate?: boolean }) {
  const reduce = useReducedMotion();
  const still = reduce || !animate;
  const petals = Array.from({ length: 8 }, (_, i) => i * 45);
  const draw = {
    hidden: { strokeDashoffset: still ? 0 : 1 },
    show: { strokeDashoffset: 0, transition: { duration: dur.slow * 2, ease: ease.inOut } },
  } satisfies Variants;
  return (
    <m.svg
      viewBox="0 0 200 200"
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
      fill="none"
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
    >
      <g stroke="rgb(var(--line))" strokeWidth="0.9" strokeLinecap="round">
        {petals.map((deg) => (
          <m.path pathLength={1} strokeDasharray="1 1" key={deg} variants={draw} transform={`rotate(${deg} 100 100)`} d="M100 100 C 118 70, 118 40, 100 18 C 82 40, 82 70, 100 100 Z" />
        ))}
        {petals.map((deg) => (
          <m.path pathLength={1} strokeDasharray="1 1" key={`l${deg}`} variants={draw} transform={`rotate(${deg + 22.5} 100 100)`} d="M100 100 C 110 84, 124 74, 140 76 C 136 92, 122 102, 100 100 Z" />
        ))}
        <m.circle pathLength={1} strokeDasharray="1 1" variants={draw} cx="100" cy="100" r="92" />
        <circle cx="100" cy="100" r="60" strokeDasharray="1 5" />
      </g>
      {petals.map((deg) => (
        <circle key={`d${deg}`} cx="100" cy="8" r="1.8" transform={`rotate(${deg + 22.5} 100 100)`} fill="rgb(var(--accent))" />
      ))}
      <circle cx="100" cy="100" r="3" fill="rgb(var(--accent))" />
    </m.svg>
  );
}
