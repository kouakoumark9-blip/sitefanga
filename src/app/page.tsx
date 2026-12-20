import { TopBar } from "@/components/TopBar";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Stats } from "@/components/Stats";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { WhyUs } from "@/components/WhyUs";
import { Process } from "@/components/Process";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ScrollToTop } from "@/components/ScrollToTop";
import { HazardBand } from "@/components/Section";
import { JsonLd } from "@/components/JsonLd";

export default function HomePage() {
  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-3 focus:font-bold focus:text-navy"
      >
        Aller au contenu
      </a>
      <TopBar />
      <Header />
      <main id="contenu">
        <Hero />
        <Stats />
        <Services />
        <HazardBand />
        <Projects />
        <WhyUs />
        <HazardBand />
        <Process />
        <HazardBand />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <ScrollToTop />
      <JsonLd />
    </>
  );
}
