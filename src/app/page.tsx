import { ClosingSection } from "@/components/closing-section";
import { EventTypesSection } from "@/components/event-types-section";
import { HeroSection } from "@/components/hero-section";
import { OfferingsSection } from "@/components/offerings-section";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <OfferingsSection />
        <EventTypesSection />
        <ClosingSection />
      </main>
      <footer className="site-footer">
        <a className="footer-wordmark" href="#inicio">eivisa friends</a>
        <p>Producción técnica de eventos · Ibiza</p>
        <a href="#inicio">Volver arriba ↑</a>
      </footer>
    </>
  );
}
