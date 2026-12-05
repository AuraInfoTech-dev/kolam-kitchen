"use client";

import Image from "next/image";
import { m, type Variants } from "framer-motion";
import { siteConfig } from "@/config/site";
import { images } from "@/lib/images";
import { ArrowDot, Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { dur, ease, stagger } from "@/lib/motion";

const card: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: dur.reveal, ease: ease.outSoft } },
};

export function SignatureDishes() {
  const { dishesSection, dishes, actions } = siteConfig;

  return (
    <section id="menu" aria-labelledby="menu-title" className="py-section">
      <div className="container">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading id="menu-title" eyebrow={dishesSection.eyebrow} title={dishesSection.title} intro={dishesSection.intro} />
          <Button asChild className="self-start md:self-auto">
            <a href={actions.fullMenu.href}>
              {actions.fullMenu.label}
              <ArrowDot />
            </a>
          </Button>
        </div>

        <m.ul
          className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3 lg:items-start lg:gap-x-8 lg:gap-y-14"
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          {dishes.map((dish, i) => (
            <m.li key={dish.name} variants={card} className={i % 3 === 1 ? "lg:mt-12" : undefined}>
              <DishCard index={i} {...dish} />
            </m.li>
          ))}
        </m.ul>
      </div>
    </section>
  );
}

function DishCard({
  name,
  description,
  image,
  imageAlt,
  tag,
  index,
}: (typeof siteConfig.dishes)[number] & { index: number }) {
  return (
    <m.article
      className="group relative flex h-full flex-col overflow-hidden rounded-lg border bg-surface p-2.5 shadow-soft transition-shadow duration-500 ease-out-soft hover:shadow-lift"
      whileHover={{ y: -6 }}
      transition={{ duration: dur.base, ease: ease.outSoft }}
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[16px] bg-sunken">
        <Image
          src={images[image]}
          alt={imageAlt}
          fill
          sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out-soft group-hover:scale-[1.06]"
          placeholder="blur"
        />
        <span className="absolute left-3 top-3 rounded-full bg-bg/90 px-3 py-1.5 text-[0.8125rem] font-semibold text-fg backdrop-blur-sm">
          {tag}
        </span>
        <CornerKnot />
      </div>
      <div className="flex flex-1 flex-col gap-2 px-3 pb-4 pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-title">{name}</h3>
          <span className="font-display text-body italic text-muted" aria-hidden="true">
            {String(index + 1).padStart(2, "0")}
          </span>
        </div>
        <p className="text-muted">{description}</p>
      </div>
    </m.article>
  );
}

/** Kolam knot that draws itself into the image corner on hover (DESIGN.md §5). */
function CornerKnot() {
  return (
    <svg
      viewBox="0 0 48 48"
      aria-hidden="true"
      className="absolute bottom-3 right-3 size-12 rounded-full bg-bg/90 p-2 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      fill="none"
    >
      <g
        stroke="rgb(var(--line))"
        strokeWidth="1.5"
        strokeLinecap="round"
        className="[stroke-dasharray:1] [stroke-dashoffset:1] transition-[stroke-dashoffset] delay-100 duration-500 ease-out-soft group-hover:[stroke-dashoffset:0]"
      >
        <path pathLength={1} d="M24 4c8 8 8 12 0 20-8-8-8-12 0-20Z" />
        <path pathLength={1} d="M24 44c-8-8-8-12 0-20 8 8 8 12 0 20Z" />
        <path pathLength={1} d="M4 24c8-8 12-8 20 0-8 8-12 8-20 0Z" />
        <path pathLength={1} d="M44 24c-8 8-12 8-20 0 8-8 12-8 20 0Z" />
      </g>
      <circle cx="24" cy="24" r="2.5" fill="rgb(var(--accent))" />
    </svg>
  );
}

