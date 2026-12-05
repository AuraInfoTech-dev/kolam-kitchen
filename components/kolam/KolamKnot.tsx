import { cn } from "@/lib/utils";

/** Small four-petal kolam knot used beside eyebrow labels. */
export function KolamKnot({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn("size-5 shrink-0", className)} fill="none">
      <g stroke="rgb(var(--line))" strokeWidth="1.25" strokeLinecap="round">
        <path d="M12 2c4 4 4 6 0 10-4-4-4-6 0-10Z" />
        <path d="M12 22c-4-4-4-6 0-10 4 4 4 6 0 10Z" />
        <path d="M2 12c4-4 6-4 10 0-4 4-6 4-10 0Z" />
        <path d="M22 12c-4 4-6 4-10 0 4-4 6-4 10 0Z" />
      </g>
      <circle cx="12" cy="12" r="1.6" fill="rgb(var(--accent))" />
    </svg>
  );
}
