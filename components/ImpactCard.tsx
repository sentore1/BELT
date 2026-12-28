export default function ImpactCard() {
  return (
    <section id="impact" className="bg-white pb-16 sm:pb-24">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
        <div className="impact-stripes rounded-2xl bg-[#D9F0C7] px-7 py-10 sm:px-12 sm:py-14 lg:px-14 lg:py-16 shadow-card">
          <div className="relative z-10">
            {/* Section Title with Bright Green Underline */}
            <h3 className="section-underline text-[#1B1446] font-bold text-base sm:text-lg tracking-[-0.01em]">
              Our Mission
            </h3>

            {/* Sub-lead & Massive Display Metric */}
            <div className="mt-9 sm:mt-11">
              <p className="text-[#1B1446]/85 font-medium text-lg sm:text-[22px] tracking-[-0.01em]">
                Supporting environmental research across
              </p>
              <div className="mt-2 text-[#1B1446] font-bold text-4xl sm:text-6xl lg:text-[68px] leading-[1.05] tracking-[-0.03em]">
                Rwanda and Africa
              </div>
            </div>

            {/* 3-Column Bottom Stats Row */}
            <div className="mt-11 sm:mt-14 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-10 max-w-4xl">
              <div>
                <p className="text-[#1B1446]/75 text-xs sm:text-[13px] font-medium mb-1.5">
                  Free Rental
                </p>
                <p className="text-[#1B1446] font-bold text-xl sm:text-[23px] leading-[1.25] tracking-[-0.015em]">
                  Fieldwork materials<br className="hidden sm:inline" /> &amp; equipment
                </p>
              </div>

              <div>
                <p className="text-[#1B1446]/75 text-xs sm:text-[13px] font-medium mb-1.5">
                  Technical Support
                </p>
                <p className="text-[#1B1446] font-bold text-xl sm:text-[23px] leading-[1.25] tracking-[-0.015em]">
                  Research planning<br className="hidden sm:inline" /> &amp; analysis
                </p>
              </div>

              <div>
                <p className="text-[#1B1446]/75 text-xs sm:text-[13px] font-medium mb-1.5">
                  Publishing
                </p>
                <p className="text-[#1B1446] font-bold text-xl sm:text-[23px] leading-[1.25] tracking-[-0.015em]">
                  Waived publication<br className="hidden sm:inline" /> costs
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
