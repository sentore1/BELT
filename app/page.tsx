import Hero from "@/components/Hero";
import IntroSection from "@/components/IntroSection";
import ImpactCard from "@/components/ImpactCard";
import Spotlight from "@/components/Spotlight";
import Expertise from "@/components/Expertise";
import CaseStudies from "@/components/CaseStudies";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-white text-[#1B1446]">
      <Hero />
      <IntroSection />
      <ImpactCard />
      <Spotlight />
      <Expertise />
      <CaseStudies />
      <Footer />
    </main>
  );
}
