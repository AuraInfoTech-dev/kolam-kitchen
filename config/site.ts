/**
 * ─────────────────────────────────────────────────────────────
 *  SITE CONFIG — the only file a new restaurant needs to edit.
 * ─────────────────────────────────────────────────────────────
 *  Every word, link, hour and address on the page comes from here.
 *  Images are swapped separately in /lib/images.ts (keys referenced
 *  below as `image`). Colours and fonts live in /app/globals.css,
 *  /tailwind.config.ts and /app/fonts.ts.
 *
 *  Anything marked PLACEHOLDER or TODO must be replaced before launch.
 */
import type { ImageKey } from "@/lib/images";

export type DayOfWeek =
  | "Monday"
  | "Tuesday"
  | "Wednesday"
  | "Thursday"
  | "Friday"
  | "Saturday"
  | "Sunday";

export interface HoursRow {
  /** Label shown on the page, e.g. "Monday – Sunday" */
  label: string;
  days: DayOfWeek[];
  /** 24h "HH:MM" — used for JSON-LD */
  opens: string;
  closes: string;
  /** Human-readable, e.g. "11am – 11pm" */
  display: string;
}

export const siteConfig = {
  // ── Identity ────────────────────────────────────────────────
  name: "Kolam Kitchen",
  /** Two-part wordmark: first word regular, second italic */
  wordmark: ["Kolam", "Kitchen"] as const,
  cuisine: "South Indian & Sri Lankan comfort food with modern street-food twists",
  servesCuisine: ["South Indian", "Sri Lankan", "Tamil", "Street Food"],
  tagline: "Spice. Story. Share.",
  /** Tagline split into words; the last word is set in italic accent colour */
  taglineWords: ["Spice.", "Story.", "Share."],
  secondaryLine: "Made Like Home",
  description:
    "Kolam Kitchen serves South Indian and Sri Lankan comfort food with modern street-food twists in Scarborough. Kothu roti, dosa, string hoppers, lamprais and more. Open daily 11am to 11pm.",
  /** PLACEHOLDER — production URL, used for canonical, OG and JSON-LD */
  url: "https://kolamkitchen.example.com",
  locale: "en_CA",
  priceRange: "$$",

  // ── Contact & location ──────────────────────────────────────
  address: {
    street: "1200 Sample Rd, Unit 4", // PLACEHOLDER
    city: "Scarborough",
    region: "ON",
    postalCode: "M1X 0X0", // PLACEHOLDER
    country: "CA",
    /** Single line for display */
    full: "1200 Sample Rd, Unit 4, Scarborough, ON M1X 0X0", // PLACEHOLDER
    isPlaceholder: true,
  },
  /** PLACEHOLDER coordinates (central Scarborough) — used for JSON-LD */
  geo: { latitude: 43.7764, longitude: -79.2318 },
  phone: {
    display: "416-555-0142", // PLACEHOLDER
    tel: "+14165550142", // PLACEHOLDER
    isPlaceholder: true,
  },
  email: "hello@kolamkitchen.example.com", // PLACEHOLDER

  hours: [
    {
      label: "Monday – Sunday",
      days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "11:00",
      closes: "23:00",
      display: "11am – 11pm",
    },
  ] as HoursRow[],
  /** Short badge text */
  hoursBadge: { top: "Open daily", bottom: "11am – 11pm" },

  // ── Actions (PLACEHOLDER links: point these at your ordering / booking providers) ──
  actions: {
    orderOnline: { label: "Order Online", href: "#order" },
    orderNow: { label: "Order Now", href: "#order" },
    bookTable: { label: "Book a Table", href: "#location" }, // PLACEHOLDER: swap for your reservations link
    fullMenu: { label: "View Full Menu", href: "#menu" },
    call: { label: "Call Us" },
    directions: { label: "Get Directions" },
  },

  // ── Navigation (href = section id) ──────────────────────────
  nav: [
    { label: "Menu", href: "#menu" },
    { label: "About", href: "#about" },
    { label: "Reviews", href: "#reviews" },
    { label: "Location", href: "#location" },
  ],

  social: [
    { label: "Instagram", href: "#", icon: "instagram" }, // PLACEHOLDER
    { label: "Facebook", href: "#", icon: "facebook" }, // PLACEHOLDER
    { label: "TikTok", href: "#", icon: "tiktok" }, // PLACEHOLDER
  ] as const,

  // ── Hero ────────────────────────────────────────────────────
  hero: {
    eyebrow: "South Indian & Sri Lankan · Scarborough",
    subline:
      "Kothu on the griddle, dosa off the tawa, curries simmered the way our amma made them. Bold Tamil and Sri Lankan flavour, served fast and shared slow.",
    image: "hero" as ImageKey,
    imageAlt: "A Sri Lankan rice and curry spread served on a banana leaf",
    /** Optional: path to an mp4 in /public to replace the hero photo */
    video: null as string | null,
  },

  // ── Signature dishes ────────────────────────────────────────
  dishesSection: {
    eyebrow: "Signature dishes",
    title: ["From the griddle,", "the tawa and the pot"],
    intro: "Six plates that tell our story. Every one is cooked to order, spiced to your taste.",
  },
  dishes: [
    {
      name: "Chicken Kothu Roti",
      description: "Chopped roti stir-fried with egg, curry and spice.",
      image: "kothu" as ImageKey,
      imageAlt: "Flaky roti cooking on a hot griddle",
      tag: "Street classic",
    },
    {
      name: "Masala Dosa",
      description: "Crisp rice crepe with spiced potato, sambar and chutneys.",
      image: "dosa" as ImageKey,
      imageAlt: "A crisp dosa served with sambar and chutneys",
      tag: "Vegetarian",
    },
    {
      name: "String Hoppers & Curry",
      description: "Steamed rice noodles with coconut sambol.",
      image: "stringHoppers" as ImageKey,
      imageAlt: "A Sri Lankan breakfast spread with hoppers and sambol on banana leaves",
      tag: "Sri Lankan",
    },
    {
      name: "Lamprais",
      description: "Rice, curries and sambol baked in banana leaf.",
      image: "lamprais" as ImageKey,
      imageAlt: "A plate of rice surrounded by curries and sambol",
      tag: "Weekend favourite",
    },
    {
      name: "Butter Chicken",
      description: "Slow-simmered, creamy tomato gravy, naan on the side.",
      image: "butterChicken" as ImageKey,
      imageAlt: "Creamy tomato chicken curry with naan on a wooden board",
      tag: "Mild",
    },
    {
      name: "Parippu Vadai",
      description: "Crunchy lentil fritters with chili and curry leaf.",
      image: "vadai" as ImageKey,
      imageAlt: "Golden lentil fritters with sambar and coconut chutney",
      tag: "Vegan",
    },
  ],

  // ── Story ───────────────────────────────────────────────────
  story: {
    eyebrow: "Our story",
    title: ["Made", "Like Home"],
    paragraphs: [
      "Kolam Kitchen started at a family table in Scarborough, where Sunday lunch meant a dozen curries, a stack of roti and everyone talking at once.",
      "We still cook that way. Spices are toasted and ground in-house every morning, coconut is freshly scraped, and every sambol is pounded by hand. No shortcuts, no premixes, just recipes we grew up with and the street-food energy of Jaffna and Chennai.",
    ],
    signature: "The Kolam Kitchen family",
    image: "story" as ImageKey,
    imageAlt: "Whole spices including cinnamon, star anise, peppercorns and turmeric",
    stats: [
      { value: "3", label: "generations of recipes" },
      { value: "40+", label: "spices ground in-house" },
      { value: "7", label: "days a week" },
    ],
  },

  // ── Why us ──────────────────────────────────────────────────
  whyUs: {
    eyebrow: "Why Kolam Kitchen",
    title: ["Cooked with care,", "served with heart"],
    features: [
      {
        title: "Crafted in the Kitchen",
        description:
          "Roti stretched, dosa batter fermented and curries simmered from scratch every single day.",
        icon: "pot",
      },
      {
        title: "Fresh Ingredients",
        description:
          "Curry leaf, coconut, chilies and produce sourced fresh, with spices toasted and ground in-house.",
        icon: "leaf",
      },
      {
        title: "Family Recipes",
        description:
          "Dishes passed down through three generations of home cooks from Jaffna to Scarborough.",
        icon: "family",
      },
    ] as const,
  },

  // ── Reviews (ALL PLACEHOLDER — replace with real, permitted reviews) ──
  reviewsSection: {
    eyebrow: "Kind words",
    title: ["Loved by", "the neighbourhood"],
    placeholderNote: "Placeholder reviews for demonstration only",
  },
  rating: {
    value: 4.8, // PLACEHOLDER
    count: 320, // PLACEHOLDER
    source: "Google",
    href: "#", // PLACEHOLDER — link to your Google Business profile
    isPlaceholder: true,
  },
  reviews: [
    {
      quote:
        "The kothu roti tastes exactly like the stalls back home. Loud, smoky and perfectly spiced. We come back every week.",
      author: "Placeholder Reviewer A",
      rating: 5,
      context: "PLACEHOLDER review",
    },
    {
      quote:
        "Crispiest dosa in Scarborough and the coconut chutney is unreal. Staff walked us through spice levels with real patience.",
      author: "Placeholder Reviewer B",
      rating: 5,
      context: "PLACEHOLDER review",
    },
    {
      quote:
        "Ordered lamprais for a family dinner. Banana leaf parcels arrived hot and fragrant. It felt like a celebration.",
      author: "Placeholder Reviewer C",
      rating: 5,
      context: "PLACEHOLDER review",
    },
    {
      quote:
        "Great vegetarian options and the parippu vadai is the perfect snack. Cozy room, warm people, fair prices.",
      author: "Placeholder Reviewer D",
      rating: 4,
      context: "PLACEHOLDER review",
    },
  ],

  // ── Order & catering band ───────────────────────────────────
  ctaBand: {
    eyebrow: "Order & catering",
    title: ["Hungry now?", "Feeding a crowd?"],
    body: "Order online for pickup or delivery, or call us to plan catering for parties, poojas, office lunches and weddings.",
  },

  // ── Location section ────────────────────────────────────────
  locationSection: {
    eyebrow: "Visit us",
    title: ["Find us in", "Scarborough"],
    note: "Free parking on site. Dine in, takeout or delivery.", // TODO: confirm parking details
    /** Text used for the Google Maps embed and directions link */
    mapQuery: "1200 Sample Rd, Scarborough, ON", // PLACEHOLDER
  },

  // ── FAQ (answers are TODO — fill in before launch) ──────────
  faqSection: {
    eyebrow: "Good to know",
    title: ["Questions,", "answered"],
  },
  faq: [
    { q: "Is there parking?", a: "TODO: Add parking details (lot, street parking, accessibility spots)." },
    { q: "Can I dine in, or is it takeout only?", a: "TODO: Describe dine-in seating, takeout and delivery options." },
    { q: "How spicy is the food? Can I choose my spice level?", a: "TODO: Explain spice levels and how to request mild, medium or hot." },
    { q: "Do you have vegetarian and vegan options?", a: "TODO: List vegetarian and vegan dishes and how they are marked on the menu." },
    { q: "Do you take reservations?", a: "TODO: Explain how to reserve a table and group booking policy." },
    { q: "Do you offer catering?", a: "TODO: Describe catering packages, minimum order and notice required." },
  ],

  // ── Footer ──────────────────────────────────────────────────
  footer: {
    blurb: "South Indian & Sri Lankan comfort food with modern street-food twists. Made like home in Scarborough.",
    credit: "Photos: Unsplash (see /public/images/CREDITS.md)",
  },
} as const;

export type SiteConfig = typeof siteConfig;

/** Helpers derived from the config */
export const mapsDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
  siteConfig.locationSection.mapQuery,
)}`;
export const mapsEmbedUrl = `https://www.google.com/maps?q=${encodeURIComponent(
  siteConfig.locationSection.mapQuery,
)}&output=embed`;
