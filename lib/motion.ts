import type { Transition, Variants } from "framer-motion";

/** Motion tokens (DESIGN.md §7) */
type Bezier = [number, number, number, number];
export const ease: { outSoft: Bezier; inOut: Bezier } = {
  outSoft: [0.22, 1, 0.36, 1],
  inOut: [0.65, 0, 0.35, 1],
};

export const dur = { fast: 0.2, base: 0.45, reveal: 0.8, slow: 1.2 };

export const revealTransition: Transition = { duration: dur.reveal, ease: ease.outSoft };

export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: revealTransition },
};

export const stagger = (staggerChildren = 0.08, delayChildren = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren, delayChildren } },
});

export const viewportOnce = { once: true, amount: 0.2 } as const;
