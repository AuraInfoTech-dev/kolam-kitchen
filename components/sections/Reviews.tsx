"use client";

import { AnimatePresence, m, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ChevronLeft, ChevronRight, GoogleG, StarIcon } from "@/components/icons";
import { dur, ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

function Stars({ value, className }: { value: number; className?: string }) {
  return (
    <span className={cn("inline-flex gap-0.5", className)} role="img" aria-label={`${value} out of 5 stars`}>
      {Array.from({ length: 5 }, (_, i) => (
        <StarIcon key={i} filled={i < Math.round(value)} className="size-5" />
      ))}
    </span>
  );
}

export function Reviews() {
  const { reviewsSection, reviews, rating } = siteConfig;
  const [[index, dir], setState] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const count = reviews.length;

  const go = useCallback(
    (delta: number) => setState(([i]) => [(i + delta + count) % count, delta]),
    [count],
  );

  // Auto-advance every 7s; off for reduced motion, paused on hover/focus
  useEffect(() => {
    if (reduce || paused) return;
    const t = window.setTimeout(() => go(1), 7000);
    return () => window.clearTimeout(t);
  }, [index, paused, reduce, go]);

  const review = reviews[index];
  const offset = reduce ? 0 : 60;

  return (
    <section id="reviews" aria-labelledby="reviews-title" className="relative py-section">
      <div className="container">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="reviews-title" eyebrow={reviewsSection.eyebrow} title={reviewsSection.title} />
          <a
            href={rating.href}
            className="flex items-center gap-4 self-start rounded-lg border bg-surface px-5 py-4 shadow-soft transition-shadow hover:shadow-lift md:self-auto"
          >
            <span className="grid size-11 place-items-center rounded-full bg-bg shadow-inset-line">
              <GoogleG className="size-6" />
            </span>
            <span className="flex flex-col">
              <span className="flex items-center gap-2">
                <span className="font-display text-title font-semibold leading-none">{rating.value.toFixed(1)}</span>
                <Stars value={rating.value} />
              </span>
              <span className="text-body text-muted">
                {rating.count}+ reviews on {rating.source}
                {rating.isPlaceholder && <span className="font-semibold text-accent"> · PLACEHOLDER</span>}
              </span>
            </span>
          </a>
        </div>

        <div
          className="relative mt-14 lg:mt-20"
          role="region"
          aria-roledescription="carousel"
          aria-label="Customer reviews"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          <div className="relative overflow-hidden rounded-xl border bg-surface px-6 py-12 shadow-soft sm:px-12 md:px-20 md:py-16">
            <svg
              viewBox="0 0 80 64"
              aria-hidden="true"
              className="absolute left-6 top-6 h-12 w-16 text-accent/15 sm:left-10 sm:top-10 sm:h-20 sm:w-24"
              fill="currentColor"
            >
              <path d="M0 64V38C0 17 10 4 30 0l4 8C22 12 17 20 16 30h16v34H0Zm46 0V38C46 17 56 4 76 0l4 8c-12 4-17 12-18 22h16v34H46Z" />
            </svg>

            <div className="relative min-h-[300px] sm:min-h-[260px] md:min-h-[240px]" aria-live={paused ? "polite" : "off"}>
              <AnimatePresence mode="wait" initial={false} custom={dir}>
                <m.figure
                  key={index}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * offset }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -dir * offset }}
                  transition={{ duration: dur.base, ease: ease.outSoft }}
                  className="mx-auto flex max-w-[52rem] flex-col items-center gap-8 text-center"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${count}`}
                >
                  <Stars value={review.rating} />
                  <blockquote className="font-display text-[clamp(1.375rem,1rem+1.6vw,2.25rem)] leading-[1.3]">
                    <p>&ldquo;{review.quote}&rdquo;</p>
                  </blockquote>
                  <figcaption className="flex flex-col items-center gap-1">
                    <span className="font-semibold">{review.author}</span>
                    <span className="text-eyebrow font-semibold uppercase text-accent">{review.context}</span>
                  </figcaption>
                </m.figure>
              </AnimatePresence>
            </div>
          </div>

          <div className="mt-8 flex items-center justify-between gap-6">
            <div className="flex items-center gap-1">
              {reviews.map((r, i) => (
                <button
                  key={r.author}
                  type="button"
                  onClick={() => setState([i, i > index ? 1 : -1])}
                  aria-label={`Show review ${i + 1}`}
                  aria-current={i === index}
                  className="group grid size-11 place-items-center rounded-full"
                >
                  <span
                    className={cn(
                      "block h-1.5 rounded-full transition-all duration-500 ease-out-soft",
                      i === index ? "w-8 bg-accent" : "w-1.5 bg-fg/30 group-hover:bg-fg/60",
                    )}
                  />
                </button>
              ))}
            </div>
            <p className="hidden text-body text-muted sm:block">{reviewsSection.placeholderNote}</p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous review"
                className="grid size-12 place-items-center rounded-full shadow-[inset_0_0_0_1.5px_currentColor] transition-colors hover:bg-fg hover:text-bg"
              >
                <ChevronLeft className="size-5" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next review"
                className="grid size-12 place-items-center rounded-full bg-accent text-accent-on transition-colors hover:bg-accent-hover"
              >
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
          <p className="mt-4 text-center text-body text-muted sm:hidden">{reviewsSection.placeholderNote}</p>
        </div>
      </div>
    </section>
  );
}
