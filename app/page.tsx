import { Navbar } from "@/components/sections/Navbar";
import { Hero } from "@/components/sections/Hero";
import { SignatureDishes } from "@/components/sections/SignatureDishes";
import { Story } from "@/components/sections/Story";
import { WhyUs } from "@/components/sections/WhyUs";
import { Reviews } from "@/components/sections/Reviews";
import { CtaBand } from "@/components/sections/CtaBand";
import { Location } from "@/components/sections/Location";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { KolamDivider } from "@/components/kolam/KolamDivider";

/** Section order follows PROJECT_BRIEF.md §5. All content comes from config/site.ts. */
export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <SignatureDishes />
        <KolamDivider />
        <Story />
        <WhyUs />
        <Reviews />
        <CtaBand />
        <Location />
        <Faq />
      </main>
      <Footer />
    </>
  );
}
