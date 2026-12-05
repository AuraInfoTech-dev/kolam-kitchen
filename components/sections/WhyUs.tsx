"use client";

import Image from "next/image";
import { m, type Variants } from "framer-motion";
import { siteConfig } from "@/config/site";
import { images } from "@/lib/images";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { featureIcons } from "@/components/icons";
import { dur, ease, stagger, viewportOnce } from "@/lib/motion";

const item: Variants = {
  hidden: { opacity: 0, x: 32 },
  show: { opacity: 1, x: 0, transition: { duration: dur.reveal, ease: ease.outSoft } },
};

export function WhyUs() {
  const { whyUs } = siteConfig;

  return (
    <section id="why" aria-labelledby="why-title" className="overflow-x-clip bg-sunken/60 py-section">
      <div className="container grid gap-14 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-16">
        <SectionHeading id="why-title" eyebrow={whyUs.eyebrow} title={whyUs.title} className="lg:col-span-12" />
        <div className="flex flex-col gap-10 lg:col-span-5">
          <m.div
            className="relative hidden h-full min-h-[420px] overflow-hidden rounded-xl lg:block"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={viewportOnce}
            transition={{ duration: dur.slow, ease: ease.outSoft }}
          >
            <Image
              src={images.interior}
              alt={`Inside ${siteConfig.name}: warm dining room with tables set for guests`}
              fill
              sizes="40vw"
              className="object-cover"
              placeholder="blur"
            />
          </m.div>
        </div>

        <m.ul
          className="flex flex-col gap-5 lg:col-span-7 lg:col-start-6 lg:pl-6"
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {whyUs.features.map((f, i) => {
            const Icon = featureIcons[f.icon];
            return (
              <m.li
                key={f.title}
                variants={item}
                className="group grid items-start gap-5 sm:grid-cols-[auto_1fr] rounded-lg border bg-surface p-6 shadow-soft transition-shadow duration-500 ease-out-soft hover:shadow-lift sm:gap-8 sm:p-8"
              >
                <div className="relative grid size-16 place-items-center rounded-full bg-bg shadow-inset-line sm:size-24">
                  <Icon className="size-10 transition-transform duration-700 ease-out-soft group-hover:rotate-[8deg] group-hover:scale-110 sm:size-14" />
                </div>
                <div className="flex flex-col gap-2 pt-1">
                  <span className="font-body text-eyebrow font-semibold uppercase text-muted">0{i + 1}</span>
                  <h3 className="text-title">{f.title}</h3>
                  <p className="max-w-[48ch] text-muted">{f.description}</p>
                </div>
              </m.li>
            );
          })}
        </m.ul>
      </div>
    </section>
  );
}
