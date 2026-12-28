import Image from "next/image";
import Navigation from "./Navigation";

export default function Hero() {
  return (
    <header
      id="home"
      className="relative w-full min-h-[580px] sm:min-h-[650px] lg:min-h-[720px] flex flex-col justify-between overflow-hidden bg-[#121614]"
    >
      {/* Full-bleed atmospheric nature/wildlife conservation background image */}
      <Image
        src="/green-lizard-branch-green-lizard-sunbathing-branch.jpg"
        alt="Green lizard on branch representing biodiversity and wildlife conservation"
        fill
        priority
        className="object-cover object-center scale-[1.01]"
      />

      {/* Multi-layered dark atmospheric gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/80"></div>
      <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/25 to-transparent"></div>

      {/* Top Navigation Bar */}
      <Navigation />

      {/* Bottom-Left Hero Headline */}
      <div className="relative z-10 max-w-[1140px] w-full mx-auto px-5 sm:px-8 pb-14 sm:pb-20 lg:pb-24 pt-24">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/35 backdrop-blur-md border border-white/15 text-white/90 text-xs font-medium mb-5">
            <span className="w-2 h-2 rounded-full bg-[#66CC00]"></span>
            <span>
              Biodiversity and Environment Leadership Trust (BELT) • Charity
            </span>
          </div>
          <h1 className="text-white font-bold text-3xl sm:text-5xl lg:text-[52px] leading-[1.13] tracking-[-0.02em]">
            Empowering researchers to advance biodiversity and environmental research across{" "}
            <span className="text-[#66CC00]">Africa</span>
          </h1>
        </div>
      </div>
    </header>
  );
}
