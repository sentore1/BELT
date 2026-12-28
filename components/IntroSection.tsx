export default function IntroSection() {
  return (
    <section className="bg-white py-14 sm:py-20">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Bold Dark Navy Statement */}
          <div className="lg:col-span-5">
            <h2 className="text-[#1B1446] font-bold text-2xl sm:text-[26px] leading-[1.3] tracking-[-0.015em]">
              A charity dedicated to empowering researchers in biodiversity and environmental studies
            </h2>
          </div>

          {/* Middle Column: Muted Slate Body Text */}
          <div className="lg:col-span-3 lg:col-start-7">
            <p className="font-body text-[#525866] text-[13px] sm:text-[13.5px] leading-[1.68]">
              Biodiversity and Environment Leadership Trust (BELT) is a non-profit charity with an office in Rwanda. Its mission is to promote best research practices on biodiversity and the environment in Rwanda, with extension to East Africa and across Africa over time.
            </p>
          </div>

          {/* Right Column: Muted Slate Body Text + Official Domain */}
          <div className="lg:col-span-3">
            <p className="font-body text-[#525866] text-[13px] sm:text-[13.5px] leading-[1.68]">
              We provide capacity building for students and professionals conducting research on biodiversity and the environment, including materials for fieldwork, technical services for research planning and analysis, and support for publishing data.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
