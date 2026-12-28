import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Expertise from "@/components/Expertise";

export default function WhatWeDoPage() {
  return (
    <main className="bg-white text-[#1B1446]">
      {/* Hero Section */}
      <header className="relative w-full min-h-[400px] flex flex-col justify-between overflow-hidden bg-[#121614]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"></div>
        
        <Navigation />
        
        <div className="relative z-10 max-w-[1140px] w-full mx-auto px-5 sm:px-8 pb-14 sm:pb-20 pt-24">
          <div className="max-w-2xl">
            <h1 className="text-white font-bold text-3xl sm:text-5xl leading-[1.13] tracking-[-0.02em]">
              What We <span className="text-[#66CC00]">Do</span>
            </h1>
            <p className="mt-4 text-white/80 text-base sm:text-lg">
              Supporting biodiversity and environmental research across Rwanda and Africa
            </p>
          </div>
        </div>
      </header>

      {/* Content Section */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-[#1B1446] font-bold text-2xl sm:text-3xl mb-6">
              Our Mission
            </h2>
            <div className="space-y-4 text-[#525866] text-[14px] leading-relaxed">
              <p>
                Biodiversity and Environment Leadership Trust (BELT) is a non-profit charity with an office in Rwanda. Its mission is to promote best research practices on biodiversity and the environment in Rwanda, with extension to East Africa and across Africa over time.
              </p>
              <p>
                To ensure sustainable, focused, and impactful work, BELT's main activities are currently limited to providing capacity building for students and professionals conducting research on biodiversity and the environment in general. This includes making available materials for fieldwork and data collection on a free rental basis, as well as free technical services for planning, conducting, and analyzing research, and for publishing data.
              </p>
              <p>
                Students and practitioners will be selected for funding support based on competitive applications, according to the advertised number of people to be supported. Seed funding for this initiative comes from Environmental Research Stewardship (ERS) Ltd.
              </p>
              <p>
                When the journals hosted by Regional Research Media attain standard journal publication status, including indexing in Scopus, funded students and professionals will also be able to publish in one of its journals, with publication costs fully waived.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Expertise />

      {/* Additional Activities Section */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-[#1B1446] font-bold text-2xl sm:text-3xl mb-6">
              Additional Activities
            </h2>
            <div className="space-y-4 text-[#525866] text-[14px] leading-relaxed">
              <p>
                Extra activities that can occur occasionally and do not require working for financial benefit include:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Building capacity for conservation and environmental organizational management</li>
                <li>Raising awareness of environmental issues and solutions</li>
                <li>Educating people about threatened ecosystems to ensure the sustainable use of natural resources</li>
                <li>Encouraging academic learners through guest lectures, workshops, seminars, and discussions</li>
                <li>Participating in meetings, seminars, workshops, and conferences organized with partnering institutions and agencies</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
