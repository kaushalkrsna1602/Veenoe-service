import { Header } from "@/components/layout/Header";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { HeroSection } from "@/components/sections/HeroSection";
import { HowWeHelpSection } from "@/components/sections/HowWeHelpSection";
import { OfferingsSection } from "@/components/sections/OfferingsSection";
import { CtaSection } from "@/components/sections/CtaSection";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1">
        <HeroSection />
        <HowWeHelpSection />
        <OfferingsSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </div>
  );
}
