import { siteConfig } from "@/config/site";
import { Logo } from "@/components/Logo";
import { KolamPattern } from "@/components/kolam/KolamPattern";
import { socialIcons } from "@/components/icons";
import { CurrentYear } from "@/components/CurrentYear";

export function Footer() {
  const { nav, actions, hours, address, phone, social, footer, taglineWords } = siteConfig;
  const quickLinks = [
    ...nav,
    { label: "FAQ", href: "#faq" },
    { label: actions.orderOnline.label, href: actions.orderOnline.href },
    { label: actions.bookTable.label, href: actions.bookTable.href },
  ];

  return (
    <footer id="footer" className="theme-ink relative mt-section overflow-hidden">
      <KolamPattern className="opacity-[0.05]" />
      <div className="container relative pb-10 pt-20 md:pt-28">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="flex flex-col gap-6 lg:col-span-4">
            <a href="#top" className="self-start rounded-md" aria-label={`${siteConfig.name}, back to top`}>
              <Logo />
            </a>
            <p className="max-w-[34ch] text-muted">{footer.blurb}</p>
            <ul className="flex gap-3" aria-label="Social media">
              {social.map((s) => {
                const Icon = socialIcons[s.icon];
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      aria-label={`${siteConfig.name} on ${s.label}`}
                      className="grid size-12 place-items-center rounded-full shadow-[inset_0_0_0_1px_var(--border)] transition-colors hover:bg-highlight hover:text-highlight-on"
                    >
                      <Icon className="size-5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2 lg:col-start-6">
            <h2 className="mb-5 font-body text-eyebrow font-semibold uppercase text-highlight">Explore</h2>
            <ul className="flex flex-col">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="inline-flex min-h-11 items-center transition-colors hover:text-highlight">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-2">
            <h2 className="mb-5 font-body text-eyebrow font-semibold uppercase text-highlight">Hours</h2>
            <ul className="flex flex-col gap-2">
              {hours.map((h) => (
                <li key={h.label} className="flex flex-col">
                  <span className="text-muted">{h.label}</span>
                  <span className="font-semibold">{h.display}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="mb-5 font-body text-eyebrow font-semibold uppercase text-highlight">Visit</h2>
            <address className="flex flex-col gap-3 not-italic">
              <span>{address.full}</span>
              <a href={`tel:${phone.tel}`} className="inline-flex min-h-11 items-center self-start font-semibold underline decoration-highlight/50 underline-offset-[6px] hover:decoration-highlight">
                {phone.display}
              </a>
            </address>
          </div>
        </div>

        <p
          aria-hidden="true"
          className="mt-20 select-none font-display text-[clamp(3rem,1rem+9vw,10rem)] leading-[0.9] tracking-tight text-fg/[0.08]"
        >
          {taglineWords.join(" ")}
        </p>

        <div className="mt-8 flex flex-col gap-3 border-t pt-8 text-muted md:flex-row md:items-center md:justify-between">
          <p>
            © <CurrentYear /> {siteConfig.name}. All rights reserved.
          </p>
          <p>{footer.credit}</p>
        </div>
      </div>
    </footer>
  );
}
