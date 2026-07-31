import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import ServicesBanner from "./components/ServicesBanner";
import HowItWorks from "./components/HowItWorks";
import AudienceCards from "./components/AudienceCards";
import FeaturesGrid from "./components/FeaturesGrid";
import WhatsAppSection from "./components/WhatsAppSection";
import MarketplaceBanner from "./components/MarketplaceBanner";
import WaitlistCTA from "./components/WaitlistCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <ServicesBanner />
        <HowItWorks />
        <AudienceCards />
        <FeaturesGrid />
        <WhatsAppSection />
        <MarketplaceBanner />
        <WaitlistCTA />
      </main>
      <Footer />
    </>
  );
}
