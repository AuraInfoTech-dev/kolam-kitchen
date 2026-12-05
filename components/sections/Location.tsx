"use client";

import { m } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { mapsDirectionsUrl, mapsEmbedUrl, siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ArrowDot, Button } from "@/components/ui/Button";
import { KolamPattern } from "@/components/kolam/KolamPattern";
import { ArrowUpRight, ClockIcon, PhoneIcon, PinIcon } from "@/components/icons";
import { dur, ease, fadeUp, stagger, viewportOnce } from "@/lib/motion";

/** Google Map iframe that only mounts when the section nears the viewport. */
function LazyMap() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="relative h-full min-h-[360px] overflow-hidden rounded-xl bg-sunken shadow-inset-line md:min-h-[480px]">
      <KolamPattern className="text-line opacity-20" />
      <div className="absolute inset-0 grid place-items-center p-6 text-center">
        <span className="flex flex-col items-center gap-3 text-muted">
          <PinIcon className="size-8 text-accent" />
          {siteConfig.address.full}
        </span>
      </div>
      {show && (
        <iframe
          title={`Map showing ${siteConfig.name} at ${siteConfig.address.full}`}
          src={mapsEmbedUrl}
          className="absolute inset-0 h-full w-full border-0 [filter:sepia(.25)_saturate(.9)]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      )}
    </div>
  );
}

export function Location() {
  const { locationSection, address, phone, hours, actions } = siteConfig;

  return (
    <section id="location" aria-labelledby="location-title" className="py-section">
      <div className="container grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="flex flex-col gap-10 lg:col-span-5">
          <SectionHeading id="location-title" eyebrow={locationSection.eyebrow} title={locationSection.title} />

          <m.dl
            className="flex flex-col divide-y border-y"
            variants={stagger(0.1)}
            initial="hidden"
            whileInView="show"
            viewport={viewportOnce}
          >
            <m.div variants={fadeUp} className="relative flex flex-col gap-1 py-6 pl-11">
                <dt className="text-eyebrow font-semibold uppercase text-muted">
                  <PinIcon className="absolute left-0 top-[1.4rem] size-6 text-accent" />
                  Address
                </dt>
                <dd>
                  <address className="not-italic text-body-lg">{address.full}</address>
                  {address.isPlaceholder && <span className="text-body text-muted">(Placeholder address)</span>}
                </dd>
            </m.div>
            <m.div variants={fadeUp} className="relative flex flex-col gap-1 py-6 pl-11">
                <dt className="text-eyebrow font-semibold uppercase text-muted">
                  <PhoneIcon className="absolute left-0 top-[1.4rem] size-6 text-accent" />
                  Phone
                </dt>
                <dd>
                  <a href={`tel:${phone.tel}`} className="text-body-lg underline decoration-accent/40 decoration-[1.5px] underline-offset-[6px] transition-colors hover:decoration-accent">
                    {phone.display}
                  </a>
                </dd>
            </m.div>
            <m.div variants={fadeUp} className="relative flex flex-col gap-1 py-6 pl-11">
                <dt className="text-eyebrow font-semibold uppercase text-muted">
                  <ClockIcon className="absolute left-0 top-[1.4rem] size-6 text-accent" />
                  Hours
                </dt>
                {hours.map((h) => (
                  <dd key={h.label} className="flex flex-wrap justify-between gap-x-6 text-body-lg">
                    <span>{h.label}</span>
                    <span className="font-semibold">{h.display}</span>
                  </dd>
                ))}
            </m.div>
          </m.dl>

          <m.p variants={fadeUp} initial="hidden" whileInView="show" viewport={viewportOnce} className="text-muted">
            {locationSection.note}
          </m.p>

          <div className="flex flex-col gap-3 sm:flex-row">
            <Button asChild size="lg">
              <a href={mapsDirectionsUrl} target="_blank" rel="noopener noreferrer">
                {actions.directions.label}
                <ArrowUpRight className="size-5" />
                <span className="sr-only">(opens Google Maps in a new tab)</span>
              </a>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href={actions.orderOnline.href}>
                {actions.orderOnline.label}
                <ArrowDot />
              </a>
            </Button>
          </div>
        </div>

        <m.div
          className="lg:col-span-7"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={viewportOnce}
          transition={{ duration: dur.reveal, ease: ease.outSoft }}
        >
          <LazyMap />
        </m.div>
      </div>
    </section>
  );
}
