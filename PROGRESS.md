# PROGRESS — Kolam Kitchen template

Resume from the first unticked item. See PROJECT_BRIEF.md for full detail.

## Step 0 — Save brief
- [x] PROJECT_BRIEF.md saved word for word
- [x] CLAUDE.md created
- [x] PROGRESS.md created

## Step 1 — Design skill (needs user)
- [x] Read ~/Documents/SKILL.md in full (344 lines, read 2026-11-28)
- [x] Summarize rules to user
- [x] User decided: define the missing tokens in DESIGN.md (SKILL.md still wins where it has rules: max 2 fonts, body >=16px, headings >=32px, buttons >=44px tall, one primary CTA per view, shadcn/ui + Tailwind, layered tokens)

> Note: ~/Documents/SKILL.md is a router skill ("design" v2.1.0, claudekit). It defines no colour palette, type scale, spacing, radii, shadows or motion tokens; those live in sub-skills (brand, design-system, ui-styling, ui-ux-pro-max) and a references/ folder that are NOT present next to the file. Resolved: tokens defined in DESIGN.md.

## Step 2 — Design direction (needs user)
- [x] Propose 2–3 directions (concept, palette + AA check, fonts, kolam usage, hero + motion): A Midnight masala, B Banana leaf table, C Chalk and turmeric
- [x] User picks a direction: B Banana leaf table
- [x] Save chosen direction to DESIGN.md
- [x] Wait for /goal command (received 2026-11-28)

## Step 3 — Project setup
- [x] Next.js 14 App Router + TypeScript scaffold
- [x] Tailwind with tokens in tailwind.config + CSS variables
- [x] Framer Motion installed
- [x] next/font fonts wired
- [x] /config/site.ts with all brand content
- [x] /lib/images.ts with all image paths
- [x] Folder tree saved here (see bottom of file)

## Step 3b — Images
- [x] Download stock photos (all 9 from Unsplash; 4 are closest-match substitutes, see CREDITS.md) to /public/images (hero, kothu, dosa, string-hoppers, lamprais, butter-chicken, vadai, interior, story)
- [x] Resize/compress (hero ~1920w, cards ~800w)
- [x] /public/images/CREDITS.md (file, source URL, photographer; flag placeholders)

## Step 4 — Sections (screenshot 375 + 1280 to /screenshots after each)
- [x] 1. Sticky navbar (transparent → solid blur; mobile drawer)
- [x] 2. Hero (full-bleed, tagline headline, Order Now / Book a Table, open-daily badge)
- [x] 3. Signature dishes (6 cards, hover lift + zoom, stagger, View Full Menu)
- [x] 4. Our story / Made Like Home (parallax, kolam line-art)
- [x] 5. Why us (3 cards, custom icons)
- [x] 6. Social proof (carousel, stars, Google badge, PLACEHOLDER reviews)
- [x] 7. Order & catering CTA band (Order Online + tel: Call)
- [x] 8. Location & hours (lazy map, address, tel:, hours, directions)
- [x] 9. FAQ accordion (all answers TODO)
- [x] 10. Footer (logo, links, hours, address, phone, socials, © year)

## Quality
- [x] Responsive check 375 / 768 / 1280 / 1920
- [x] prefers-reduced-motion respected
- [x] SEO metadata + OG image + Restaurant JSON-LD from site.ts
- [x] Semantic HTML, alt text, keyboard nav, focus states, AA contrast
- [x] npx tsc --noEmit clean
- [x] npm run lint clean
- [x] npm run build clean
- [x] No console errors
- [x] Lighthouse 90+ all four; LIGHTHOUSE.md written

## Docs & wrap-up
- [x] README: how to rebrand (site.ts, images.ts, tokens); list placeholder images
- [x] Final summary: what was built, scores, remaining PLACEHOLDER/TODO

## Status (2026-11-28)
- All 10 sections built; screenshots in /screenshots (375 + 1280 per section, plus navbar scrolled/drawer and full-page 375/768/1280/1920 + reduced-motion).
- `npx tsc --noEmit`, `npm run lint`, `npm run build`: 0 errors.
- Lighthouse final: mobile 94/100/100/100, desktop 100/100/100/100 (LIGHTHOUSE.md).
- Design deviations recorded: Fraunces static 600 instead of variable SOFT/WONK (performance, DESIGN.md §3); hero entrance uses CSS keyframes, not Framer, so it paints before hydration (LCP); 21st.dev components not used (hand-built to tokens).

## Folder tree
```
app/fonts.ts
app/globals.css
app/icon.svg
app/layout.tsx
app/opengraph-image.tsx
app/page.tsx
app/robots.ts
app/sitemap.ts
CLAUDE.md
components/CurrentYear.tsx
components/icons/index.tsx
components/kolam/HoursBadge.tsx
components/kolam/KolamDivider.tsx
components/kolam/KolamKnot.tsx
components/kolam/KolamPattern.tsx
components/kolam/KolamRosette.tsx
components/Logo.tsx
components/Providers.tsx
components/sections/CtaBand.tsx
components/sections/Faq.tsx
components/sections/Footer.tsx
components/sections/Hero.tsx
components/sections/Location.tsx
components/sections/Navbar.tsx
components/sections/Reviews.tsx
components/sections/SignatureDishes.tsx
components/sections/Story.tsx
components/sections/WhyUs.tsx
components/ui/Button.tsx
components/ui/SectionHeading.tsx
config/site.ts
DESIGN.md
.eslintrc.json
.gitignore
lib/images.ts
lib/motion.ts
lib/seo.ts
lib/utils.ts
LIGHTHOUSE.md
next.config.mjs
next-env.d.ts
package.json
postcss.config.mjs
PROGRESS.md
PROJECT_BRIEF.md
public/images/butter-chicken.jpg
public/images/CREDITS.md
public/images/dosa.jpg
public/images/hero.jpg
public/images/interior.jpg
public/images/kothu.jpg
public/images/lamprais.jpg
public/images/story.jpg
public/images/string-hoppers.jpg
public/images/vadai.jpg
README.md
scripts/lighthouse.sh
scripts/responsive.mjs
scripts/screenshot.mjs
SKILL.md
tailwind.config.ts
tsconfig.json
```
