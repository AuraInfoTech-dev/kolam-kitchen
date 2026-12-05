# DESIGN.md — Direction B: Banana Leaf Table

Chosen by the user on 2026-11-28. This file is the source of truth for visual tokens, because ~/Documents/SKILL.md defines none of its own (it is a router skill whose token sub-skills are not installed). Where SKILL.md *does* set a rule, it wins; those rules are repeated in §0 so nothing is missed.

## 0. Rules inherited from SKILL.md (non-negotiable)
- Max **2 font families** in the whole site.
- Body text **≥ 16px**; headlines **≥ 32px**.
- Every button / CTA **≥ 44px tall** (touch target).
- **One primary CTA per view/section**; siblings are secondary or ghost.
- Critical content inside the central 70–80% of hero/banners (safe zone).
- Styling via **shadcn/ui primitives + Tailwind**.
- Tokens are layered: **base palette → semantic/purpose tokens → component tokens**. Components only consume semantic tokens.

## 1. Concept
A warm editorial cookbook laid on a banana-leaf table: cream "paper", soft characterful serif, ink-drawn kolam linework, generous food photography. Premium and calm on the surface, with street-food energy carried by big type, chili-red accents and confident crops.

## 2. Palette

### Base (layer 1, literal hex)
| Token | Hex | Role |
|---|---|---|
| `cream-50` | `#FBF7EE` | Lifted surface (cards) |
| `cream-100` | `#F7F0E3` | Page background |
| `cream-200` | `#EFE4D0` | Sunken surface, dividers fill |
| `ink-900` | `#22170F` | Primary text, dark bands |
| `ink-800` | `#33241A` | Dark band surface 2 |
| `ink-600` | `#5C4A3C` | Secondary text |
| `ink-400` | `#8A7764` | Hairlines / decorative only (not text) |
| `chili-600` | `#B3311F` | Primary accent, primary buttons |
| `chili-700` | `#952716` | Primary button hover |
| `turmeric-500` | `#E0A526` | Fills, badges, stars, kolam highlights (never text on cream) |
| `turmeric-300` | `#F0C96A` | Turmeric on dark bands (text OK) |
| `leaf-700` | `#2F5D3A` | Kolam linework, small accents, success |
| `leaf-300` | `#8FBF92` | Leaf on dark bands |

### Semantic (layer 2, CSS variables → Tailwind)
| Variable | Light (cream) | On dark band (`.theme-ink`) |
|---|---|---|
| `--bg` | cream-100 | ink-900 |
| `--surface` | cream-50 | ink-800 |
| `--surface-sunken` | cream-200 | `#2A1D14` |
| `--text` | ink-900 | cream-100 |
| `--text-muted` | ink-600 | `#CDBFAE` |
| `--accent` | chili-600 | `#E8664F` |
| `--accent-hover` | chili-700 | `#F07A63` |
| `--on-accent` | cream-100 | ink-900 |
| `--highlight` | turmeric-500 | turmeric-300 |
| `--on-highlight` | ink-900 | ink-900 |
| `--line` | leaf-700 | leaf-300 |
| `--border` | `rgba(34,23,15,.12)` | `rgba(247,240,227,.14)` |
| `--focus` | chili-600, 2px outline + 3px offset | turmeric-300 |

### Contrast (WCAG 2.1, verified)
| Pair | Ratio | Result |
|---|---|---|
| ink-900 on cream-100 | 15.47 | AAA |
| ink-600 on cream-100 | 7.41 | AAA |
| chili-600 on cream-100 | 5.49 | AA |
| cream-100 on chili-600 (button) | 5.49 | AA |
| leaf-700 on cream-100 | 6.74 | AA |
| ink-900 on turmeric-500 | 8.00 | AAA |
| cream-100 on ink-900 | 15.47 | AAA |
| cream-100 on chili-700 (hover) | 7.18 | AAA |
| chili-600 on cream-50 (card) | 5.82 | AA |
| `#E8664F` on ink-900 (dark accent) | 5.38 | AA |
| `#CDBFAE` on ink-900 (dark muted) | 9.74 | AAA |
| turmeric-300 on ink-900 | 11.08 | AAA |
| leaf-300 on ink-900 | 8.38 | AAA |
| cream-100 on ink-800 | 13.16 | AAA |
Rule: turmeric-500 is never used for text on cream. ink-400 is never used for text. Any new dark-band accent pair must be re-checked (target ≥ 4.5).

## 3. Typography
- **Display:** Fraunces via `next/font/google`, var `--font-display`, static weight 600 in normal + italic. Italic marks the emphasised word(s).
  - *Build note (2026-11-28):* the variable build with `SOFT`/`WONK`/`opsz` axes cost ~137 KB of preloaded font and pushed simulated mobile LCP past Lighthouse's 90 threshold. The static 600 instances are ~41 KB. The `font-variation-settings: "SOFT" 100, "WONK" 1` rules are kept in CSS, so switching `app/fonts.ts` back to `axes: ["SOFT", "WONK"]` restores the softer, wonkier cut if performance budget allows.
- **Body/UI:** Instrument Sans (400/500/600) via `next/font/google`, var `--font-body`.
- Both `display: swap`, subsets latin, `adjustFontFallback` on (no layout shift).

### Fluid type scale (clamp, 375 → 1440px)
| Token | Size | Line-height | Use |
|---|---|---|---|
| `display-xl` | clamp(3.5rem, 2rem + 7vw, 8.5rem) | 0.92 | Hero headline |
| `display-lg` | clamp(2.5rem, 1.6rem + 4vw, 5rem) | 0.98 | Section titles |
| `display-md` | clamp(2rem, 1.5rem + 2vw, 3.25rem) | 1.05 | Sub-titles, CTA band |
| `title` | clamp(1.375rem, 1.2rem + .6vw, 1.75rem) | 1.2 | Card titles (display font) |
| `body-lg` | 1.1875rem (19px) | 1.6 | Lead paragraphs |
| `body` | 1rem (16px) | 1.65 | Body (minimum) |
| `eyebrow` | 0.8125rem, tracking .18em, uppercase, 600 | 1.2 | Labels above titles (body font) |
Headings in display font never below 32px except card titles (22px+, treated as UI titles not headlines). Max measure 62ch.

## 4. Space, radius, shadow
- **Spacing scale (rem):** 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6, 8, 12. Section padding-y: `clamp(5rem, 3rem + 8vw, 10rem)`. Container: max 1320px, gutter `clamp(1.25rem, 4vw, 3rem)`.
- **Radii:** `sm` 6px (inputs, badges), `md` 14px (buttons are pill: `full`), `lg` 22px (cards), `xl` 36px (large images), `arch` = `999px 999px 22px 22px` (story image arch frame).
- **Shadows (warm-tinted, low):**
  - `soft`: `0 1px 2px rgba(34,23,15,.06), 0 8px 24px -12px rgba(34,23,15,.18)`
  - `lift`: `0 2px 4px rgba(34,23,15,.06), 0 24px 48px -20px rgba(34,23,15,.32)` (card hover)
  - `inset-line`: `inset 0 0 0 1px var(--border)`
- **Texture:** a very subtle paper-grain SVG noise on `--bg` (≤ 4% opacity, CSS background, no image request).

## 5. Kolam motif usage
All kolam art is hand-built inline SVG (stroke-only, `stroke: var(--line)`, `stroke-width` 1.25, round caps; dots in `--accent`), in `/components/kolam/`.
- **Section dividers:** a continuous looping kolam line (pulli-style S-curves through a dot row) across the container between major sections; draws in with `pathLength` on scroll.
- **Section-title accent:** a small 4-petal kolam knot beside each eyebrow label.
- **Story section:** the image sits in an arch frame traced by a kolam outline that draws around it as it enters; a large faint rosette (8% opacity) sits behind the text column.
- **Why-us icons:** custom line icons (pot/flame, leaf, family hands) drawn in the same kolam stroke language with a dot accent.
- **Hover details:** dish cards reveal a tiny kolam corner knot (draws in 300ms); primary buttons get a dot that slides to the arrow.
- **Hero:** a kolam loop frames the "Open daily" badge, rotating very slowly (60s/turn; static under reduced motion).
- **Dark bands (CTA, footer):** a tiled kolam pattern at 6% opacity in `turmeric-300`.
- Never behind body text at more than 8% opacity.

## 6. Layout: hero and sections
- **Hero (split, editorial):** on desktop, a 12-col grid. Columns 1–6: eyebrow ("South Indian & Sri Lankan · Scarborough"), headline "Spice. Story. *Share.*" in `display-xl` with "Share." in chili italic, subline (`body-lg`, muted), CTAs (primary "Order Now" pill in chili; secondary "Book a Table" outline). Columns 7–12: tall food photo with `xl` radius bleeding off the right edge, the "Open daily 11am–11pm" kolam badge overlapping its lower-left corner. On mobile: eyebrow, headline, subline and stacked CTAs (both ≥ 44px) first so the actions sit above the fold, then the photo full-width at 4:5 with the badge overlapping its lower-left corner.
- **Navbar:** transparent on cream over the hero, then solid `--bg` at 85% + `backdrop-blur(14px)` + hairline after 24px scroll. Logo wordmark in Fraunces. Mobile: hamburger opens a full-height cream drawer, links in `display-md`, staggered.
- **Rhythm:** alternate cream sections with one ink band (Order & Catering CTA) and the ink footer; story and why-us use asymmetric 5/7 splits; dishes use a 3-col (desktop) / 2-col (tablet) / 1-col (mobile) grid with 4:5 images.

## 7. Motion (Framer Motion)
- **Character:** calm, editorial, confident. No bouncy overshoot.
- **Easing tokens:** `ease-out-soft` `[0.22, 1, 0.36, 1]`; `ease-in-out` `[0.65, 0, 0.35, 1]`.
- **Duration tokens:** `fast` 0.2s (hover/press), `base` 0.45s (UI), `reveal` 0.8s (scroll reveals), `slow` 1.2s (kolam draw, image masks).
- **Patterns:**
  - Scroll reveal: fade + 24px rise, `reveal`, triggered once at 20% in view.
  - Headline: lines rise from a clip mask with a 0.08s stagger.
  - Images: clip-path mask slides up (`inset(100% 0 0 0)` → `inset(0)`) + scale 1.08 → 1.
  - Cards: stagger 0.08s; hover `y: -6`, shadow `soft`→`lift`, image scale 1.06 over 0.6s.
  - Parallax: story image moves ±40px across its scroll range (`useScroll` + `useTransform`).
  - Kolam: `pathLength` 0 → 1 over `slow`.
  - Drawer and accordion: height/opacity with `base`; carousel slides with `base`.
- **Hero exception:** the hero entrance (headline line rise, fade-ups, image settle) runs on CSS keyframes (`.hero-line`, `.hero-rise`, `.hero-zoom` in globals.css) with the same easing/durations, so it paints before JavaScript hydrates (protects LCP). Everything else uses Framer Motion.
- **Reduced motion:** `MotionConfig reducedMotion="user"` plus `useReducedMotion` guards. No parallax, no badge rotation, no clip-mask travel; reveals become a plain 0.2s opacity fade; kolam renders fully drawn.

## 8. Component style notes
- Buttons: pill, 48px tall (≥44), padding-x 1.5rem, body font 600 at 16px. Primary = `--accent` / `--on-accent`; secondary = 1.5px `--text` outline; ghost = text + underline-on-hover. Visible focus ring on all (`--focus`).
- Cards: `--surface`, radius `lg`, `soft` shadow, 1px `--border`; image top at 4:5 with radius inset.
- Stars and Google badge: turmeric-500 stars on cream with an ink-900 numeric rating.
- Accordion: hairline-separated rows, Fraunces question at `title`, a plus icon that rotates to ×.
