import Image from "next/image";
import { siteConfig } from "@/config/site";
import { images } from "@/lib/images";
import { ArrowDot, Button } from "@/components/ui/Button";
import { KolamKnot } from "@/components/kolam/KolamKnot";
import { HoursBadge } from "@/components/kolam/HoursBadge";

/**
 * Hero (DESIGN.md §6). Server component: the entrance runs on CSS keyframes
 * (see .hero-rise in globals.css) so the headline and image paint before
 * JavaScript hydrates, which protects LCP. Everything below the fold uses Framer Motion.
 */
export function Hero() {
  const { hero, taglineWords, actions } = siteConfig;
  const last = taglineWords.length - 1;

  return (
    <section id="top" aria-labelledby="hero-title" className="relative overflow-hidden pt-[var(--nav-h)]">
      <div className="container grid items-center gap-10 pb-12 pt-8 lg:min-h-[calc(100svh-var(--nav-h)-4rem)] lg:grid-cols-12 lg:gap-8 lg:pb-16 lg:pt-6">
        {/* Copy */}
        <div className="relative z-10 flex flex-col gap-7 lg:col-span-6 lg:pr-4">
          <p className="eyebrow hero-rise" style={{ animationDelay: "0ms" }}>
            <KolamKnot />
            {hero.eyebrow}
          </p>

          <h1 id="hero-title" className="text-display-xl">
            {taglineWords.map((word, i) => (
              <span key={word} className="block overflow-hidden pb-[0.08em]">
                <span
                  className={`hero-line block ${i === last ? "display-italic text-accent" : ""}`}
                  style={{ animationDelay: `${120 + i * 90}ms` }}
                >
                  {word}
                </span>
              </span>
            ))}
            <span className="sr-only"> {siteConfig.secondaryLine}</span>
          </h1>

          <p className="hero-rise max-w-[40ch] text-body-lg text-muted" style={{ animationDelay: "420ms" }}>
            {hero.subline}
          </p>

          <div className="hero-rise flex flex-col gap-3 sm:flex-row sm:items-center" style={{ animationDelay: "520ms" }}>
            <Button asChild size="lg">
              <a href={actions.orderNow.href}>
                {actions.orderNow.label}
                <ArrowDot />
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg">
              <a href={actions.bookTable.href}>{actions.bookTable.label}</a>
            </Button>
          </div>
        </div>

        {/* Image */}
        <div className="relative lg:col-span-6 lg:-mr-[var(--gutter)] lg:self-stretch xl:-mr-[calc((100vw-1320px)/2+var(--gutter))]">
          <div className="hero-media relative aspect-[4/5] overflow-hidden rounded-xl sm:aspect-[5/4] lg:aspect-auto lg:h-full lg:min-h-[560px] lg:rounded-r-none">
            {hero.video ? (
              <video
                className="absolute inset-0 h-full w-full object-cover"
                src={hero.video}
                poster={images[hero.image].src}
                autoPlay
                muted
                loop
                playsInline
                aria-label={hero.imageAlt}
              />
            ) : (
              <Image
                src={images[hero.image]}
                alt={hero.imageAlt}
                priority
                quality={70}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="hero-zoom object-cover"
                placeholder="blur"
              />
            )}
            <div className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_rgba(34,23,15,.08)]" />
          </div>
          <HoursBadge className="hero-rise absolute -bottom-8 left-4 sm:-left-6 lg:-left-14 lg:bottom-12" />
        </div>
      </div>

    </section>
  );
}
