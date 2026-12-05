"use client";

import { m } from "framer-motion";
import { siteConfig } from "@/config/site";
import { ArrowDot, Button } from "@/components/ui/Button";
import { KolamPattern } from "@/components/kolam/KolamPattern";
import { KolamKnot } from "@/components/kolam/KolamKnot";
import { PhoneIcon } from "@/components/icons";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

export function CtaBand() {
  const { ctaBand, actions, phone } = siteConfig;
  const [first, second] = ctaBand.title;

  return (
    <section id="order" aria-labelledby="order-title" className="px-3 sm:px-gutter">
      <div className="theme-ink relative mx-auto max-w-[1600px] overflow-hidden rounded-xl">
        <KolamPattern className="opacity-[0.07]" />
        <div
          aria-hidden="true"
          className="absolute -right-40 -top-40 size-[560px] rounded-full bg-[radial-gradient(circle,rgb(var(--accent)/0.22),transparent_65%)]"
        />
        <m.div
          className="container relative flex flex-col gap-10 py-20 md:py-28 lg:flex-row lg:items-end lg:justify-between"
          variants={stagger(0.1)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <div className="flex max-w-[44rem] flex-col gap-6">
            <m.p variants={fadeUp} className="eyebrow">
              <KolamKnot />
              {ctaBand.eyebrow}
            </m.p>
            <m.h2 id="order-title" variants={fadeUp} className="text-display-lg">
              {first}
              <br />
              <span className="display-italic text-highlight">{second}</span>
            </m.h2>
            <m.p variants={fadeUp} className="max-w-[46ch] text-body-lg text-muted">
              {ctaBand.body}
            </m.p>
          </div>
          <m.div variants={fadeUp} className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <Button asChild size="lg" variant="highlight">
              <a href={actions.orderOnline.href}>
                {actions.orderOnline.label}
                <ArrowDot />
              </a>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <a href={`tel:${phone.tel}`}>
                <PhoneIcon className="size-5" />
                {actions.call.label} · {phone.display}
              </a>
            </Button>
          </m.div>
        </m.div>
      </div>
    </section>
  );
}
