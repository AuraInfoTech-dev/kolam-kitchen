"use client";

import Image from "next/image";
import { useRef } from "react";
import { m, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion";
import { siteConfig } from "@/config/site";
import { images } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { KolamRosette } from "@/components/kolam/KolamRosette";
import { dur, ease, fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function Story() {
  const { story } = siteConfig;
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, -40]);
  const imgScale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.12, 1]);

  const mask: Variants = {
    hidden: { clipPath: reduce ? "inset(0% 0 0 0)" : "inset(100% 0 0 0)" },
    show: { clipPath: "inset(0% 0 0 0)", transition: { duration: dur.slow, ease: ease.inOut } },
  };
  const frame: Variants = {
    hidden: { strokeDashoffset: reduce ? 0 : 1 },
    show: { strokeDashoffset: 0, transition: { duration: dur.slow * 1.6, ease: ease.inOut, delay: 0.3 } },
  };

  return (
    <section id="about" aria-labelledby="about-title" className="relative overflow-hidden py-section">
      <div className="container grid items-center gap-24 lg:grid-cols-12 lg:gap-10">
        {/* Image in kolam-traced arch */}
        <div ref={ref} className="relative mx-auto w-full max-w-[460px] lg:col-span-5 lg:max-w-none">
          <m.div style={{ y }} className="relative" initial="hidden" whileInView="show" viewport={viewportOnce}>
            <m.div
              className="relative aspect-[4/5] overflow-hidden rounded-arch bg-sunken"
              variants={mask}
            >
              <m.div className="absolute inset-0" style={{ scale: imgScale }}>
                <Image
                  src={images[story.image]}
                  alt={story.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 40vw, 90vw"
                  className="object-cover"
                  placeholder="blur"
                />
              </m.div>
            </m.div>
            <m.svg
              viewBox="0 0 400 500"
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 h-[calc(100%+2rem)] w-[calc(100%+2rem)]"
              fill="none"
            >
              <m.path
                variants={frame}
                pathLength={1}
                strokeDasharray="1 1"
                d="M8 492 V200 A192 192 0 0 1 392 200 V492 Z"
                stroke="rgb(var(--line))"
                strokeWidth="1.25"
              />
              {[240, 320, 400, 480].map((cy) => (
                <g key={cy}>
                  <circle cx="8" cy={cy} r="3" fill="rgb(var(--accent))" />
                  <circle cx="392" cy={cy} r="3" fill="rgb(var(--accent))" />
                </g>
              ))}
            </m.svg>
            <p className="absolute -bottom-5 right-2 rounded-full bg-highlight px-5 py-2.5 font-display text-body italic text-highlight-on shadow-soft sm:-right-4">
              {siteConfig.secondaryLine}
            </p>
          </m.div>
        </div>

        {/* Copy */}
        <div className="relative lg:col-span-6 lg:col-start-7">
          <KolamRosette className="absolute -right-24 -top-24 size-[420px] opacity-[0.08]" />
          <SectionHeading id="about-title" eyebrow={story.eyebrow} title={story.title} />
          <m.div
            className="relative mt-8 flex max-w-measure flex-col gap-5 text-body-lg text-muted"
            variants={stagger(0.12)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            {story.paragraphs.map((p) => (
              <m.p key={p.slice(0, 20)} variants={fadeUp}>
                {p}
              </m.p>
            ))}
            <m.p variants={fadeUp} className="font-display text-title italic text-fg">
              {story.signature}
            </m.p>
          </m.div>

          <m.dl
            className="relative mt-12 grid grid-cols-3 gap-4 border-t pt-8"
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            {story.stats.map((s) => (
              <m.div key={s.label} variants={fadeUp} className="flex flex-col gap-1">
                <dt className="order-2 text-body leading-snug text-muted">{s.label}</dt>
                <dd className="order-1 font-display text-display-md text-accent">{s.value}</dd>
              </m.div>
            ))}
          </m.dl>
        </div>
      </div>
    </section>
  );
}
