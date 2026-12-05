import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = (props: P): P => ({
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  ...props,
});

/* ── UI icons ─────────────────────────────────────────────── */
export const PhoneIcon = (p: P) => (
  <svg {...base(p)}><path d="M5 4h3.5l1.5 4.5-2 1.5a12 12 0 0 0 6 6l1.5-2 4.5 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" /></svg>
);
export const PinIcon = (p: P) => (
  <svg {...base(p)}><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
export const ClockIcon = (p: P) => (
  <svg {...base(p)}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);
export const ArrowUpRight = (p: P) => (
  <svg {...base(p)}><path d="M7 17 17 7M8 7h9v9" /></svg>
);
export const ChevronLeft = (p: P) => (
  <svg {...base(p)}><path d="m15 6-6 6 6 6" /></svg>
);
export const ChevronRight = (p: P) => (
  <svg {...base(p)}><path d="m9 6 6 6-6 6" /></svg>
);
export const PlusIcon = (p: P) => (
  <svg {...base(p)}><path d="M12 5v14M5 12h14" /></svg>
);

export const StarIcon = ({ filled = true, ...p }: P & { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
    <path
      d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9L12 2.8Z"
      fill={filled ? "rgb(var(--highlight))" : "none"}
      stroke="rgb(var(--highlight))"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  </svg>
);

export const GoogleG = (p: P) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
    <path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2-1.9 3.2-4.7 3.2-8Z" />
    <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1.1-3.7 1.1-2.9 0-5.3-1.9-6.2-4.6H2.1v2.8A11 11 0 0 0 12 23Z" />
    <path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8l3.7-2.8Z" />
    <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.7l3.2-3.2A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4Z" />
  </svg>
);

/* ── Social ───────────────────────────────────────────────── */
export const InstagramIcon = (p: P) => (
  <svg {...base(p)}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" /></svg>
);
export const FacebookIcon = (p: P) => (
  <svg {...base(p)}><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8.5a.5.5 0 0 1 .5-.5Z" /></svg>
);
export const TikTokIcon = (p: P) => (
  <svg {...base(p)}><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 2.5 2.5 4.5 5 4.8" /></svg>
);

export const socialIcons = { instagram: InstagramIcon, facebook: FacebookIcon, tiktok: TikTokIcon };

/* ── Custom feature icons, drawn in the kolam stroke language ── */
const featureBase = (p: P): P => ({
  viewBox: "0 0 64 64",
  fill: "none",
  stroke: "rgb(var(--line))",
  strokeWidth: 1.5,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  ...p,
});

/** Clay pot over flame: crafted in the kitchen */
export const PotIcon = (p: P) => (
  <svg {...featureBase(p)}>
    <path d="M14 26h36" />
    <path d="M17 26c0 12 6 20 15 20s15-8 15-20" />
    <path d="M22 26c0-4 4-7 10-7s10 3 10 7" />
    <path d="M26 12c-2 2 2 3 0 5M32 9c-2 2.5 2 4 0 6.5M38 12c-2 2 2 3 0 5" />
    <path d="M24 54c2-3 4-3 4-6 2 2 2 4 4 6 2-2 2-4 4-6 0 3 2 3 4 6" />
    <circle cx="32" cy="34" r="2" fill="rgb(var(--accent))" stroke="none" />
  </svg>
);

/** Curry leaf sprig: fresh ingredients */
export const LeafIcon = (p: P) => (
  <svg {...featureBase(p)}>
    <path d="M14 52C26 40 38 26 50 12" />
    <path d="M22 44c-6-1-9-6-8-12 6 1 9 6 8 12Z" />
    <path d="M22 44c1-6 6-9 12-8-1 6-6 9-12 8Z" />
    <path d="M32 32c-6-1-9-6-8-12 6 1 9 6 8 12Z" />
    <path d="M32 32c1-6 6-9 12-8-1 6-6 9-12 8Z" />
    <path d="M42 20c-4-1-6-4-5-8 4 1 6 4 5 8Z" />
    <path d="M42 20c1-4 4-6 8-5-1 4-4 6-8 5Z" />
    <circle cx="50" cy="12" r="2" fill="rgb(var(--accent))" stroke="none" />
  </svg>
);

/** Three figures around a kolam: family recipes */
export const FamilyIcon = (p: P) => (
  <svg {...featureBase(p)}>
    <circle cx="20" cy="18" r="5" />
    <circle cx="44" cy="18" r="5" />
    <circle cx="32" cy="24" r="4" />
    <path d="M10 40c0-7 4.5-12 10-12 3 0 5.5 1.5 7 4" />
    <path d="M54 40c0-7-4.5-12-10-12-3 0-5.5 1.5-7 4" />
    <path d="M24 42c0-5 3.5-9 8-9s8 4 8 9" />
    <path d="M32 46c4 2.5 4 5 0 8-4-3-4-5.5 0-8Z" />
    <path d="M24 50c2.5-2.5 5-2.5 8 0-3 2.5-5.5 2.5-8 0Z" />
    <path d="M40 50c-2.5 2.5-5 2.5-8 0 3-2.5 5.5-2.5 8 0Z" />
    <circle cx="32" cy="50" r="1.6" fill="rgb(var(--accent))" stroke="none" />
  </svg>
);

export const featureIcons = { pot: PotIcon, leaf: LeafIcon, family: FamilyIcon };
