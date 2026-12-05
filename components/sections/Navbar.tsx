"use client";

import { AnimatePresence, m } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/Button";
import { KolamPattern } from "@/components/kolam/KolamPattern";
import { PhoneIcon } from "@/components/icons";
import { dur, ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const { nav, actions } = siteConfig;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    toggleRef.current?.focus();
  }, []);

  // Lock scroll, close on Escape, keep focus inside the drawer
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const first = drawerRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "Tab" && drawerRef.current) {
        const items = drawerRef.current.querySelectorAll<HTMLElement>("a, button");
        const firstEl = items[0];
        const lastEl = items[items.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-300 ease-out-soft",
        scrolled && !open
          ? "bg-bg/85 shadow-[0_1px_0_var(--border)] backdrop-blur-[14px] backdrop-saturate-150"
          : "bg-transparent",
      )}
    >
      <nav aria-label="Main" className="container flex h-[var(--nav-h)] items-center justify-between gap-6">
        <a href="#top" className="relative z-10 rounded-md" aria-label={`${siteConfig.name}, back to top`}>
          <Logo />
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="group relative inline-flex min-h-11 items-center px-4 font-medium text-fg"
              >
                {item.label}
                <span className="absolute inset-x-4 bottom-2 h-px origin-left scale-x-0 bg-accent transition-transform duration-300 ease-out-soft group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <Button asChild variant="secondary">
            <a href={actions.bookTable.href}>{actions.bookTable.label}</a>
          </Button>
          <Button asChild>
            <a href={actions.orderOnline.href}>{actions.orderOnline.label}</a>
          </Button>
        </div>

        <button
          ref={toggleRef}
          type="button"
          className="relative z-10 inline-flex size-12 items-center justify-center rounded-full lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-drawer"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="relative block h-3.5 w-6" aria-hidden="true">
            <span className={cn("absolute left-0 top-0 h-[1.5px] w-6 bg-fg transition-transform duration-300 ease-out-soft", open && "translate-y-[6px] rotate-45")} />
            <span className={cn("absolute bottom-0 left-0 h-[1.5px] bg-fg transition-all duration-300 ease-out-soft", open ? "w-6 -translate-y-[6.5px] -rotate-45" : "w-4")} />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <m.div
            id="mobile-drawer"
            ref={drawerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-0 flex flex-col overflow-y-auto bg-bg px-gutter pb-10 pt-[calc(var(--nav-h)+2rem)] lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: dur.base, ease: ease.inOut }}
          >
            <KolamPattern className="opacity-[0.07]" />
            <m.ul
              className="relative flex flex-col gap-1"
              initial="hidden"
              animate="show"
              variants={{ hidden: {}, show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } } }}
            >
              {nav.map((item, i) => (
                <m.li
                  key={item.href}
                  variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: dur.base, ease: ease.outSoft } } }}
                >
                  <a
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 border-b py-4 font-display text-display-md"
                  >
                    <span className="font-body text-eyebrow text-muted">0{i + 1}</span>
                    {item.label}
                  </a>
                </m.li>
              ))}
            </m.ul>
            <m.div
              className="relative mt-auto flex flex-col gap-3 pt-10"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0, transition: { delay: 0.4, duration: dur.base, ease: ease.outSoft } }}
            >
              <Button asChild size="lg">
                <a href={actions.orderOnline.href} onClick={() => setOpen(false)}>{actions.orderOnline.label}</a>
              </Button>
              <Button asChild variant="secondary" size="lg">
                <a href={actions.bookTable.href} onClick={() => setOpen(false)}>{actions.bookTable.label}</a>
              </Button>
              <a href={`tel:${siteConfig.phone.tel}`} className="mt-4 inline-flex min-h-11 items-center justify-center gap-2 text-muted">
                <PhoneIcon className="size-5" /> {siteConfig.phone.display}
              </a>
            </m.div>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
