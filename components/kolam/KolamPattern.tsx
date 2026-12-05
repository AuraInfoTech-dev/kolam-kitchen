import { useId } from "react";
import { cn } from "@/lib/utils";

/** Tiled kolam pattern for dark bands (≈6% opacity). Pure SVG, no JS. */
export function KolamPattern({ className }: { className?: string }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg aria-hidden="true" className={cn("pointer-events-none absolute inset-0 h-full w-full", className)}>
      <defs>
        <pattern id={`kp-${id}`} width="64" height="64" patternUnits="userSpaceOnUse">
          <g fill="none" stroke="rgb(var(--highlight))" strokeWidth="1" strokeLinecap="round">
            <path d="M32 4c10 10 10 18 0 28-10-10-10-18 0-28Z" />
            <path d="M32 60c-10-10-10-18 0-28 10 10 10 18 0 28Z" />
            <path d="M4 32c10-10 18-10 28 0-10 10-18 10-28 0Z" />
            <path d="M60 32c-10 10-18 10-28 0 10-10 18-10 28 0Z" />
          </g>
          <circle cx="0" cy="0" r="1.5" fill="rgb(var(--highlight))" />
          <circle cx="64" cy="0" r="1.5" fill="rgb(var(--highlight))" />
          <circle cx="0" cy="64" r="1.5" fill="rgb(var(--highlight))" />
          <circle cx="64" cy="64" r="1.5" fill="rgb(var(--highlight))" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#kp-${id})`} />
    </svg>
  );
}
