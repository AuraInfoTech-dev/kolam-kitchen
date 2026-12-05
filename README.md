# Restaurant landing page template (ships as "Kolam Kitchen")

A premium, single-page restaurant site built with **Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion**. It ships with a fictional South Indian & Sri Lankan restaurant, **Kolam Kitchen**. Every word, link, hour and photo is swappable, so the same template can be rebranded for any restaurant.

- Lighthouse: mobile 94 / 100 / 100 / 100, desktop 100 / 100 / 100 / 100 (see [LIGHTHOUSE.md](LIGHTHOUSE.md))
- Design direction "Banana Leaf Table" with tokens, type and motion rules: see [DESIGN.md](DESIGN.md)

## Quick start

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
npm run lint && npm run typecheck
```

## Rebrand for a new restaurant (about 30 minutes)

### 1. Edit the content: `config/site.ts`

This is the **only** file with business content. Components never hard-code text. Change:

| Field | What it controls |
|---|---|
| `name`, `wordmark`, `tagline`, `taglineWords`, `secondaryLine`, `description` | Logo wordmark, hero headline (last word becomes the red italic), page title, meta description |
| `url`, `locale`, `priceRange`, `servesCuisine` | Canonical URL, Open Graph, Restaurant JSON-LD |
| `address`, `geo`, `phone`, `email` | Location section, footer, click-to-call, JSON-LD. Set `isPlaceholder: false` once real |
| `hours`, `hoursBadge` | Hours lists, hero badge, JSON-LD `openingHoursSpecification` |
| `actions` | Order Online / Book a Table / Full Menu links. Point these at your ordering and reservation providers |
| `nav`, `social` | Navbar links, footer social icons (Instagram, Facebook, TikTok) |
| `hero`, `dishesSection`, `dishes`, `story`, `whyUs`, `reviewsSection`, `rating`, `reviews`, `ctaBand`, `locationSection`, `faqSection`, `faq`, `footer` | Copy for each section |
| `locationSection.mapQuery` | Google Maps embed and Get Directions link |

Dishes, reviews, features and FAQ are arrays: add or remove items and the layout adapts. Feature `icon` must be one of `pot`, `leaf`, `family` (add new ones in `components/icons/index.tsx`).

### 2. Swap the photos: `lib/images.ts`

1. Put new photos in `public/images/`. Recommended sizes: hero ~1920 px wide, dish cards ~800 px (portrait 4:5 crops look best), story/interior ~1200 px.
2. Update the imports in `lib/images.ts` (and `imagePaths` for Open Graph/JSON-LD).
3. Reference them by key from `config/site.ts` (`image: "kothu"`).
4. Update `public/images/CREDITS.md`.

`next/image` serves AVIF/WebP automatically, adds blur placeholders, lazy-loads below the fold and prioritises the hero. For a hero video, set `hero.video` to an mp4 path in `/public`.

### 3. Change the look: design tokens

| File | Tokens |
|---|---|
| `app/globals.css` (`:root` and `.theme-ink`) | Colour variables for cream sections and dark bands (RGB triplets) |
| `tailwind.config.ts` | Type scale, spacing, radii, shadows, easing; semantic colours map to the CSS variables |
| `app/fonts.ts` | Display + body font (`next/font/google`). Keep the variable names `--font-display` / `--font-body` |
| `lib/motion.ts` | Motion durations, easing and reveal variants |

Re-check contrast (WCAG AA ≥ 4.5:1 for text) whenever you change colours.

> Font note: Fraunces ships as static weight 600 for performance. Switch `app/fonts.ts` to `axes: ["SOFT", "WONK"]` (and drop `weight`) for the softer variable cut. That adds ~100 KB of font.

## What's inside

```
app/              layout (metadata, JSON-LD), page, fonts, globals.css, OG image, robots, sitemap, icon
components/
  sections/       Navbar, Hero, SignatureDishes, Story, WhyUs, Reviews, CtaBand, Location, Faq, Footer
  kolam/          Kolam line-art: divider, knot, rosette, tiled pattern, hours badge
  ui/             Button (shadcn/ui-style, cva + Radix Slot), SectionHeading
  icons/          UI, social and custom feature icons
config/site.ts    All business content
lib/              images.ts (image registry), motion.ts, seo.ts (JSON-LD), utils.ts
public/images/    Photos + CREDITS.md
scripts/          screenshot.mjs, responsive.mjs (QA captures), lighthouse.sh
screenshots/      Per-section QA captures at 375 px and 1280 px, plus full-page 375/768/1280/1920
```

**Quality features:** mobile-first responsive layout (checked at 375/768/1280/1920), `prefers-reduced-motion` support (no parallax, badge rotation or slide-ins; kolam renders fully drawn), skip link, visible focus rings, a keyboard-trapped mobile drawer with Escape to close, semantic landmarks, alt text, AA contrast. Also: Restaurant JSON-LD, Open Graph image, sitemap and robots, all generated from `config/site.ts`. The Google Map iframe only mounts when scrolled near.

## Placeholders and TODOs before launch

- **Address, phone, email, coordinates and site URL** in `config/site.ts` are PLACEHOLDER values.
- **All reviews and the Google rating (4.8, 320 reviews)** are PLACEHOLDER. They're labelled on the page; replace them with real reviews you have permission to show.
- **All FAQ answers** are TODO. They show a TODO tag on the page.
- **Action links** (`#order`, `#location`, `#menu`) and **social links** (`#`) are placeholders.
- **Location note** ("Free parking on site…") is unconfirmed.
- **Photos** are temporary Unsplash images (see `public/images/CREDITS.md`). None are local placeholder files, but four are closest-match substitutes: kothu roti (roti on a griddle), string hoppers (Sri Lankan hoppers spread), lamprais (rice and curry plate) and parippu vadai (medu vada).
- **21st.dev:** the hero, dish cards and testimonial carousel were hand-built to the design tokens rather than imported from 21st.dev; there are no third-party component styles to strip.
