"use client";

import { m } from "framer-motion";
import type { ReactNode } from "react";
import { KolamKnot } from "@/components/kolam/KolamKnot";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";
import { cn } from "@/lib/utils";

interface Props {
  eyebrow: string;
  /** Two-part title: first line regular, second line italic accent */
  title: readonly [string, string] | readonly string[];
  id?: string;
  intro?: ReactNode;
  align?: "left" | "center";
  className?: string;
  size?: "lg" | "md";
}

export function SectionHeading({ eyebrow, title, id, intro, align = "left", className, size = "lg" }: Props) {
  const [first, ...rest] = title;
  return (
    <m.div
      className={cn("flex flex-col gap-5", align === "center" && "items-center text-center", className)}
      variants={stagger(0.1)}
      initial="hidden"
      whileInView="show"
      viewport={viewportOnce}
    >
      <m.p variants={fadeUp} className="eyebrow">
        <KolamKnot />
        {eyebrow}
      </m.p>
      <m.h2 id={id} variants={fadeUp} className={size === "lg" ? "text-display-lg" : "text-display-md"}>
        {first}
        {rest.length > 0 && (
          <>
            <br />
            <span className="display-italic text-accent">{rest.join(" ")}</span>
          </>
        )}
      </m.h2>
      {intro && (
        <m.p variants={fadeUp} className="max-w-[46ch] text-body-lg text-muted">
          {intro}
        </m.p>
      )}
    </m.div>
  );
}
