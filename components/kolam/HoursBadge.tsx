import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/**
 * "Open daily" badge: centre text inside a slowly rotating kolam loop + circular
 * text ring (60s per turn; stops under prefers-reduced-motion via globals.css).
 */
export function HoursBadge({ className }: { className?: string }) {
  const { top, bottom } = siteConfig.hoursBadge;
  const ring = `${siteConfig.name} · ${siteConfig.secondaryLine} · `;
  return (
    <div
      className={cn(
        "relative grid size-36 place-items-center rounded-full bg-highlight text-highlight-on shadow-lift sm:size-40",
        className,
      )}
      style={{ animationDelay: "650ms" }}
    >
      <svg viewBox="0 0 160 160" className="absolute inset-0 h-full w-full animate-spin-slow" aria-hidden="true">
        <defs>
          <path id="badge-ring" d="M80 80 m-64 0 a64 64 0 1 1 128 0 a64 64 0 1 1 -128 0" />
        </defs>
        <text className="fill-current font-body text-[10px] font-semibold uppercase tracking-[0.12em]">
          {/* textLength = ring circumference (2πr, r = 64) so the text closes exactly */}
          <textPath href="#badge-ring" textLength={402} lengthAdjust="spacing">
            {ring.repeat(2)}
          </textPath>
        </text>
        <circle cx="80" cy="80" r="47" fill="none" stroke="currentColor" strokeWidth="0.8" strokeDasharray="1 4" strokeLinecap="round" opacity="0.6" />
      </svg>
      <p className="relative text-center leading-tight">
        <span className="block font-body text-[0.6875rem] font-semibold uppercase tracking-[0.16em]">{top}</span>
        <span className="block font-display text-[1rem] font-semibold italic">{bottom}</span>
      </p>
    </div>
  );
}
