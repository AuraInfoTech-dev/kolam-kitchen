import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { siteConfig } from "@/config/site";
import { imagePaths } from "@/lib/images";

export const runtime = "nodejs";
export const alt = `${siteConfig.name}: ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Open Graph image generated from config/site.ts + the hero photo. */
export default async function OgImage() {
  const hero = await readFile(path.join(process.cwd(), "public", imagePaths.hero));
  const heroSrc = `data:image/jpeg;base64,${hero.toString("base64")}`;
  const words = siteConfig.taglineWords;

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#F7F0E3", color: "#22170F" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "56%", padding: "64px 56px" }}>
          <div style={{ display: "flex", fontSize: 22, letterSpacing: 4, textTransform: "uppercase", color: "#5C4A3C" }}>
            {siteConfig.name}
          </div>
          <div style={{ display: "flex", flexDirection: "column", fontSize: 104, lineHeight: 0.95, fontFamily: "serif" }}>
            {words.map((w, i) => (
              <span key={w} style={{ color: i === words.length - 1 ? "#B3311F" : "#22170F", fontStyle: i === words.length - 1 ? "italic" : "normal" }}>
                {w}
              </span>
            ))}
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#2F5D3A" }}>
            {siteConfig.secondaryLine} · {siteConfig.address.city}
          </div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={heroSrc} alt="" width={528} height={630} style={{ width: "44%", height: "100%", objectFit: "cover", borderTopLeftRadius: 48, borderBottomLeftRadius: 48 }} />
      </div>
    ),
    size,
  );
}
