# Lighthouse report

Run on 2026-11-28 against the production build (`npm run build && next start`) on localhost, Lighthouse 12.8.2, headless Chromium. One warm-up pass ran first so the Next.js image optimizer cache was warm, as it would be in production. Full reports: `lighthouse/mobile.report.html`, `lighthouse/desktop.report.html`. Re-run with `bash scripts/lighthouse.sh <url>`.

## Final scores

| Form factor | Performance | Accessibility | Best Practices | SEO |
|---|---|---|---|---|
| Mobile (Moto G Power emulation, simulated slow 4G, 4× CPU) | **94** | **100** | **100** | **100** |
| Desktop | **100** | **100** | **100** | **100** |

| Metric | Mobile | Desktop |
|---|---|---|
| First Contentful Paint | 0.9 s | 0.3 s |
| Largest Contentful Paint | 3.1 s | 0.7 s |
| Total Blocking Time | 50 ms | 0 ms |
| Cumulative Layout Shift | 0 | 0 |
| Speed Index | 1.1 s | 0.4 s |

## What was fixed to get here

| First run | Issue | Fix |
|---|---|---|
| Mobile Perf 82 | Fraunces variable font with `SOFT`/`WONK`/`opsz` axes: ~264 KB preloaded | Dropped `opsz` (≈170 KB), then switched to static weight 600 normal + italic (≈41 KB). See DESIGN.md §3 note. |
| Mobile Perf 82 | Cold image-optimizer cache on first hero request | Warm-up pass in `scripts/lighthouse.sh`; hero `quality={70}` |
| Mobile Perf 89 | Large `blur-3xl` filter in the CTA band | Replaced with a radial gradient |
| Accessibility 93 | Location `<dl>` had icons and wrapper divs between `<dt>`/`<dd>` | Restructured so each group is `div > dt + dd`, icon inside `<dt>` |

## Remaining note

Mobile LCP (3.1 s) is Lighthouse's *simulated* value. The observed LCP in the same trace was ~0.3 s. The simulation counts every byte requested before the hero image paints (HTML, CSS, fonts, JS) over throttled 4G. The hero photo is the LCP element. To push mobile performance higher: serve the site from a CDN (lower TTFB), or replace the placeholder hero with a smaller, tighter-cropped photo.
