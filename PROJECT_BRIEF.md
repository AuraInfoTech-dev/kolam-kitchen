Build a reusable, high-end restaurant landing page TEMPLATE in Next.js. The first brand it ships with is a fictional restaurant, Kolam Kitchen, but every piece of business content must be easy to swap so this template can be resold to other restaurants.
DESIGN IS THE TOP PRIORITY OF THIS PROJECT. This must look like a premium, modern food brand, not a generic restaurant template. Spend real effort on visual direction, typography, layout, motion and detail before and during the build.
────────────────────────────────────── 0. SAVE THIS BRIEF FIRST (so it survives auto-compaction) ────────────────────────────────────── Before anything else:

* Save this entire prompt, word for word, to PROJECT_BRIEF.md in the project root.
* Create CLAUDE.md in the project root containing: "Always follow PROJECT_BRIEF.md, DESIGN.md and SKILL.md. Where they disagree on visual style, SKILL.md wins. Check PROGRESS.md to see what is already done before starting work."
* Create PROGRESS.md with a checklist of every section and task in this brief. Tick items off as you finish them, so work can resume correctly after a context compaction.

──────────────────────────────────────

1. READ THE DESIGN SKILL FIRST (mandatory) ────────────────────────────────────── Before writing any code, open and read the full design skill. Look for it at: ~/Documents/SKILL.md (Linux) %USERPROFILE%\Documents\SKILL.md (Windows)

* Read the whole file, not just the top. Follow it as the source of truth for design tokens, typography, spacing, color, motion and component style.
* If the file can't be found or read in either location, STOP and tell me. Do not continue with generic defaults.
* After reading it, give me a short summary of the rules you'll follow (tokens, type scale, palette, motion principles) so I can confirm you understood it.
* Where this prompt and SKILL.md disagree on visual style, SKILL.md wins.

────────────────────────────────────── 2. DESIGN DIRECTION (get approval before building) ────────────────────────────────────── Propose 2 or 3 distinct visual directions for Kolam Kitchen. For each, give:

* A one-line concept
* Palette with hex values and contrast check (AA minimum)
* Display + body font pairing (via next/font)
* How the kolam motif is used (line-art patterns, dividers, section transitions, loading or hover details)
* Hero layout idea and motion style

Starting palette idea (override if SKILL.md defines one): deep charcoal or dark brown base, turmeric/saffron yellow, chili red accent, warm cream text, banana-leaf green as a small accent.
Overall mood: warm, bold, appetizing. Home-style South Indian and Sri Lankan cooking with street-food energy. Big confident display headings, generous food photography, subtle spice and kolam pattern textures, strong whitespace and rhythm.
Wait for me to pick a direction before continuing.
When I pick one, save the full chosen direction (concept, palette with hex values, fonts, kolam usage, hero layout, motion style) to DESIGN.md in the project root. Then stop and wait: I will start the build with a /goal command.
────────────────────────────────────── 3. SAMPLE BRAND CONTENT (fictional) ────────────────────────────────────── Put ALL of this in one config file: /config/site.ts. Components must read from it and nothing should be hard-coded, so a new restaurant only means editing this file and swapping images.
Name: Kolam Kitchen Cuisine: South Indian & Sri Lankan comfort food with modern street-food twists Tagline: "Spice. Story. Share." Secondary line: "Made Like Home" Address: 1200 Sample Rd, Unit 4, Scarborough, ON M1X 0X0 (PLACEHOLDER) Phone: 416-555-0142 (PLACEHOLDER) Hours: Monday to Sunday, 11am to 11pm Signature dishes (6):

* Chicken Kothu Roti: chopped roti stir-fried with egg, curry and spice
* Masala Dosa: crisp rice crepe with spiced potato, sambar and chutneys
* String Hoppers & Curry: steamed rice noodles with coconut sambol
* Lamprais: rice, curries and sambol baked in banana leaf
* Butter Chicken: slow-simmered, creamy tomato gravy, naan on the side
* Parippu Vadai: crunchy lentil fritters with chili and curry leaf Main actions: Order Online, Book a Table, View Full Menu Social links: placeholders (#) for Instagram, Facebook, TikTok

────────────────────────────────────── 4. TECH STACK ──────────────────────────────────────

* Next.js 14 with the App Router, TypeScript
* Tailwind CSS, with design tokens from SKILL.md wired into tailwind.config (colors, fonts, spacing, radii, shadows) and as CSS variables
* Framer Motion for all animation: scroll reveals, hover states, staggered card entrances, page transitions. Use the Framer Motion skill.
* 21st.dev components as a starting point for the hero, menu highlights and testimonials, then fully restyled to the design tokens so they don't look stock
* next/image for every image (AVIF/WebP, correct sizes, lazy-load below the fold, priority on the hero)
* next/font for all fonts (no layout shift)

────────────────────────────────────── 5. SECTIONS (in order) ──────────────────────────────────────

1. Sticky navbar: logo, Menu, About, Reviews, Location, plus "Order Online" and "Book a Table" buttons. Transparent over the hero, turns solid with backdrop blur on scroll. Mobile: hamburger with an animated drawer.
2. Hero: full-bleed food image (or optional video), headline built around "Spice. Story. Share.", short subline about South Indian and Sri Lankan flavor in Scarborough, primary CTA "Order Now", secondary CTA "Book a Table", and an "Open daily 11am to 11pm" badge.
3. Signature dishes: 6 animated cards (image, name, one-line description, hover lift and image zoom, staggered entrance) plus a "View Full Menu" button.
4. Our story / Made Like Home: home-style cooking and fresh ingredients, image plus text with a parallax reveal and a kolam line-art accent.
5. Why us: 3 feature cards (Crafted in the Kitchen, Fresh Ingredients, Family Recipes) with custom icons.
6. Social proof: review carousel with star ratings and a Google rating badge. Use clearly marked PLACEHOLDER reviews only.
7. Order & catering CTA band: bold banner with Order Online and Call buttons (tel: link).
8. Location & hours: lazy-loaded embedded Google Map, address, click-to-call phone, hours, Get Directions link.
9. FAQ: accordion (parking, dine-in vs takeout, spice levels, vegetarian and vegan options, reservations, catering). Mark every answer as TODO.
10. Footer: logo, quick links, hours, address, phone, social icons, copyright with the current year.

────────────────────────────────────── 6. IMAGES ──────────────────────────────────────

* Use free, royalty-free stock photos from Unsplash or Pexels as temporary placeholders.
* Find the closest matches: kothu roti, dosa, string hoppers, lamprais or rice and curry, butter chicken, lentil vadai, a cozy restaurant interior, spices. If an exact dish isn't available, use a similar South Asian dish.
* Download them into /public/images with clear names: hero.jpg, kothu.jpg, dosa.jpg, string-hoppers.jpg, lamprais.jpg, butter-chicken.jpg, vadai.jpg, interior.jpg, story.jpg. Don't hotlink.
* Compress and resize (hero around 1920px wide, cards around 800px).
* Create /public/images/CREDITS.md listing each file, its source URL and the photographer.
* Keep every image path in /lib/images.ts so all images can be swapped in one place.
* If downloading fails, use local placeholder images instead of guessing URLs, note which ones are placeholders in CREDITS.md and README.md, and keep going (do not stop to ask).

────────────────────────────────────── 7. QUALITY REQUIREMENTS ──────────────────────────────────────

* Mobile-first and fully responsive. Check 375px, 768px, 1280px and 1920px.
* Lighthouse 90+ on Performance, Accessibility, Best Practices and SEO.
* Respect prefers-reduced-motion (turn off parallax and large movement).
* SEO: metadata, Open Graph image, and Restaurant JSON-LD schema (address, hours, phone, servesCuisine), all generated from /config/site.ts.
* Semantic HTML, alt text, keyboard navigation, visible focus states, AA contrast.
* No TypeScript errors, no lint errors, no console errors.

────────────────────────────────────── 8. PROCESS ────────────────────────────────────── Steps 1 and 2 need me. Everything after that runs on its own.

1. Save this brief (step 0), read SKILL.md and summarize it (step 1). Wait for my OK.
2. Present the design directions (step 2). Wait for my choice, save it to DESIGN.md, then wait for my /goal command.
3. Set up the project structure, design tokens and /config/site.ts. Save the folder tree to PROGRESS.md (do not wait for approval).
4. Build one section at a time. After each section: run the dev server, take screenshots at 375px and 1280px, save them to /screenshots named <section-number>-<section>-<width>.png, check them against SKILL.md and DESIGN.md, fix anything that looks off, tick the section off in PROGRESS.md, and move on to the next section WITHOUT waiting for approval.
5. At the end: run npx tsc --noEmit, npm run lint and npm run build and fix every error. Run a Lighthouse audit, fix anything under 90, re-run it, and write a short report to LIGHTHOUSE.md with the final scores.
6. Write a README explaining how to rebrand the template for a new restaurant (edit /config/site.ts, swap images in /lib/images.ts, change tokens).
7. Finish with a short summary of what was built, the Lighthouse scores, and anything still marked PLACEHOLDER or TODO.
