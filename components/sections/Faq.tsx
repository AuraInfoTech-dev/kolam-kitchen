"use client";

import { AnimatePresence, m } from "framer-motion";
import { useId, useState } from "react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PlusIcon } from "@/components/icons";
import { dur, ease, fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Faq() {
  const { faqSection, faq } = siteConfig;
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section id="faq" aria-labelledby="faq-title" className="bg-sunken/60 py-section">
      <div className="container grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <SectionHeading id="faq-title" eyebrow={faqSection.eyebrow} title={faqSection.title} className="lg:sticky lg:top-32" />
        </div>
        <m.div
          className="border-t lg:col-span-8"
          variants={stagger(0.06)}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          {faq.map((item, i) => {
            const isOpen = open === i;
            const btnId = `${baseId}-q${i}`;
            const panelId = `${baseId}-a${i}`;
            return (
              <m.div key={item.q} variants={fadeUp} className="border-b">
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left font-display text-title font-semibold"
                  >
                    <span className="transition-colors group-hover:text-accent">{item.q}</span>
                    <span
                      className={cn(
                        "grid size-11 shrink-0 place-items-center rounded-full shadow-[inset_0_0_0_1.5px_currentColor] transition-[transform,background-color,color] duration-500 ease-out-soft",
                        isOpen && "rotate-45 bg-accent text-accent-on shadow-none",
                      )}
                      aria-hidden="true"
                    >
                      <PlusIcon className="size-5" />
                    </span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <m.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: dur.base, ease: ease.outSoft }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-measure pb-7 pr-16 text-body-lg text-muted">
                        {item.a.startsWith("TODO") ? (
                          <>
                            <span className="mr-2 rounded-sm bg-highlight px-2 py-0.5 text-[0.8125rem] font-semibold uppercase tracking-wider text-highlight-on">
                              TODO
                            </span>
                            {item.a.replace(/^TODO:\s*/, "")}
                          </>
                        ) : (
                          item.a
                        )}
                      </p>
                    </m.div>
                  )}
                </AnimatePresence>
              </m.div>
            );
          })}
        </m.div>
      </div>
    </section>
  );
}
