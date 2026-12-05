import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Wordmark built from siteConfig.wordmark, with a kolam dot-mark. */
export function Logo({ className }: { className?: string }) {
  const [a, b] = siteConfig.wordmark;
  return (
    <span className={cn("inline-flex items-center gap-2.5 font-display text-[1.5rem] leading-none", className)}>
      <svg viewBox="0 0 32 32" aria-hidden="true" className="size-8 shrink-0" fill="none">
        <g stroke="rgb(var(--accent))" strokeWidth="1.5" strokeLinecap="round">
          <path d="M16 3c6 6 6 10 0 13-6-3-6-7 0-13Z" />
          <path d="M16 29c-6-6-6-10 0-13 6 3 6 7 0 13Z" />
          <path d="M3 16c6-6 10-6 13 0-3 6-7 6-13 0Z" />
          <path d="M29 16c-6 6-10 6-13 0 3-6 7-6 13 0Z" />
        </g>
        <circle cx="16" cy="16" r="2" fill="rgb(var(--line))" />
      </svg>
      <span style={{ fontVariationSettings: '"SOFT" 100, "WONK" 1' }} className="font-semibold tracking-tight">
        {a} <span className="display-italic font-medium">{b}</span>
      </span>
    </span>
  );
}
