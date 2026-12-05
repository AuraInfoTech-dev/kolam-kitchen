/**
 * IMAGE REGISTRY — swap every photo on the site from this one file.
 *
 * Drop new files into /public/images and update the paths below.
 * Width/height are the intrinsic size of the file (used by next/image to
 * reserve space and avoid layout shift). Credits: /public/images/CREDITS.md
 */
import type { StaticImageData } from "next/image";

import hero from "@/public/images/hero.jpg";
import kothu from "@/public/images/kothu.jpg";
import dosa from "@/public/images/dosa.jpg";
import stringHoppers from "@/public/images/string-hoppers.jpg";
import lamprais from "@/public/images/lamprais.jpg";
import butterChicken from "@/public/images/butter-chicken.jpg";
import vadai from "@/public/images/vadai.jpg";
import interior from "@/public/images/interior.jpg";
import story from "@/public/images/story.jpg";

export const images = {
  hero,
  kothu,
  dosa,
  stringHoppers,
  lamprais,
  butterChicken,
  vadai,
  interior,
  story,
} satisfies Record<string, StaticImageData>;

export type ImageKey = keyof typeof images;

/** Public URL paths (for Open Graph, JSON-LD etc.) */
export const imagePaths: Record<ImageKey, string> = {
  hero: "/images/hero.jpg",
  kothu: "/images/kothu.jpg",
  dosa: "/images/dosa.jpg",
  stringHoppers: "/images/string-hoppers.jpg",
  lamprais: "/images/lamprais.jpg",
  butterChicken: "/images/butter-chicken.jpg",
  vadai: "/images/vadai.jpg",
  interior: "/images/interior.jpg",
  story: "/images/story.jpg",
};
