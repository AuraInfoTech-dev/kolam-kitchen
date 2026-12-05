import { siteConfig } from "@/config/site";
import { imagePaths } from "@/lib/images";

/** Restaurant JSON-LD, generated entirely from config/site.ts */
export function restaurantJsonLd() {
  const s = siteConfig;
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${s.url}/#restaurant`,
    name: s.name,
    description: s.description,
    url: s.url,
    image: [`${s.url}${imagePaths.hero}`],
    telephone: s.phone.tel,
    email: s.email,
    priceRange: s.priceRange,
    servesCuisine: [...s.servesCuisine],
    acceptsReservations: true,
    hasMenu: `${s.url}/${s.actions.fullMenu.href}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: s.address.street,
      addressLocality: s.address.city,
      addressRegion: s.address.region,
      postalCode: s.address.postalCode,
      addressCountry: s.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: s.geo.latitude, longitude: s.geo.longitude },
    openingHoursSpecification: s.hours.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: h.days.map((d) => `https://schema.org/${d}`),
      opens: h.opens,
      closes: h.closes,
    })),
    sameAs: s.social.map((x) => x.href).filter((h) => h.startsWith("http")),
  };
}
