import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";

export default function ContactPage() {
  return (
    <main className="bg-white text-[#1B1446]">
      {/* Hero Section */}
      <header className="relative w-full min-h-[400px] flex flex-col justify-between overflow-hidden bg-[#121614]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"></div>
        
        <Navigation />
        
        <div className="relative z-10 max-w-[1140px] w-full mx-auto px-5 sm:px-8 pb-14 sm:pb-20 pt-24">
          <div className="max-w-2xl">
            <h1 className="text-white font-bold text-3xl sm:text-5xl leading-[1.13] tracking-[-0.02em]">
              Address and <span className="text-[#66CC00]">Contact</span>
            </h1>
            <p className="mt-4 text-white/80 text-base sm:text-lg">
              Get in touch with us for research support and inquiries
            </p>
          </div>
        </div>
      </header>

      <Contact />

      <Footer />
    </main>
  );
}
