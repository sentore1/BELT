"use client";

import { useState } from "react";
import Image from "next/image";

const caseStudies = [
  {
    badge: "Research Support Program",
    title:
      "Enabling biodiversity research through free fieldwork materials and technical services",
    paragraphs: [
      "Students and professionals conducting biodiversity research often face significant challenges accessing field equipment and technical expertise for data collection and analysis. Quality research equipment can be prohibitively expensive, and technical knowledge gaps can hinder research progress and publication success.",
      "Through BELT's comprehensive research support program, selected researchers receive free rental of fieldwork materials on a competitive application basis. The program includes professional technical services for planning research projects, conducting fieldwork, and analyzing collected data. This end-to-end support ensures that financial constraints don't prevent quality research.",
      "BELT also provides crucial support for publishing research findings. Seed funding from Environmental Research Stewardship (ERS) Ltd enables the program, and when journals hosted by Regional Research Media achieve standard publication status including Scopus indexing, funded researchers can publish with fully waived publication costs. This creates a pathway from fieldwork to published research.",
      "Key Outcomes: Competitive application process ensures focused and sustainable support, researchers gain access to quality equipment without financial burden, technical guidance helps ensure research meets international publication standards, and the program extends support across Rwanda with plans to expand to East Africa and broader Africa over time.",
    ],
  },
  {
    badge: "Capacity Building & Academic Support",
    title: "Building research capacity for biodiversity and environmental studies",
    paragraphs: [
      "Students and professionals conducting environmental research require more than equipment—they need comprehensive capacity building in research methodologies, data analysis, and scientific publishing. Many talented researchers in Rwanda and East Africa possess strong field knowledge but may lack access to advanced training in modern research techniques and academic publishing processes.",
      "BELT provides extensive capacity building programs that cover the complete research lifecycle. This includes training in research planning and design, modern fieldwork techniques, systematic data collection methods, statistical and qualitative data analysis, and scientific writing for publication. The programs are designed to build long-term research capacity within local institutions and communities.",
      "Selected participants receive ongoing mentorship throughout their research projects, ensuring they can overcome challenges and maintain research quality. The capacity building extends beyond individual researchers to strengthen organizational capabilities of partnering institutions, creating sustainable impact that continues beyond individual projects.",
      "Support for publishing findings includes guidance on journal selection, manuscript preparation, peer review responses, and navigating the publication process. When journals achieve standard indexing status, researchers can publish with fully waived costs, removing financial barriers to sharing important environmental research with the global scientific community.",
      "The charity's approach ensures that all mobilized resources are directed toward activities that advance its mission of promoting best research practices on biodiversity and the environment, with the goal of building independent, financially sustainable research capacity across the region.",
    ],
  },
  {
    badge: "Environmental Awareness & Education",
    title: "Raising awareness and promoting sustainable use of natural resources",
    paragraphs: [
      "Educating communities and students about environmental issues is essential for the sustainable use of natural resources and protection of threatened ecosystems. Understanding biodiversity importance and conservation principles helps create informed citizens who can make environmentally conscious decisions and support research efforts.",
      "Through guest lectures, workshops, seminars, and discussions with academic institutions and partnering organizations, BELT encourages environmental learning and awareness across different audience levels. These educational activities reach students, community members, and practitioners, creating broad-based understanding of environmental challenges and solutions.",
      "BELT's educational initiatives focus on raising awareness of environmental issues, educating people about threatened ecosystems, and promoting sustainable use of natural resources. The programs emphasize practical knowledge that communities can apply in their daily lives and local conservation efforts, creating connections between research findings and real-world applications.",
      "These activities complement the core research support mission by fostering understanding of biodiversity conservation across Rwanda and the region. As the charity becomes financially sustainable and expands its scope, educational programs can reach more communities and cover additional topics including conservation organizational management and environmental solutions.",
      "By participating in meetings, seminars, workshops, and conferences organized with partnering institutions and agencies, BELT helps build networks of environmentally aware individuals and organizations. These networks support long-term conservation goals and create communities of practice around biodiversity research and environmental stewardship.",
    ],
  },
];

export default function CaseStudies() {
  const [modalOpen, setModalOpen] = useState(false);
  const [currentStudy, setCurrentStudy] = useState<number | null>(null);

  const openModal = (index: number) => {
    setCurrentStudy(index);
    setModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setModalOpen(false);
    setCurrentStudy(null);
    document.body.style.overflow = "";
  };

  return (
    <>
      <section id="case-studies" className="bg-white py-16 sm:py-24">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
          {/* Section Heading */}
          <h2 className="section-underline text-[#1B1446] font-bold text-xl sm:text-[22px] tracking-[-0.015em]">
            Case Studies
          </h2>

          {/* Featured Case Study Card */}
          <article className="mt-9 sm:mt-11 relative overflow-hidden rounded-2xl border border-slate-200/80 shadow-soft bg-white min-h-[340px] sm:min-h-[370px] flex items-center">
            <Image
              src="/park.jpg"
              alt="Field conservationists conducting ecological tracking"
              fill
              className="object-cover object-right"
            />

            {/* White-to-Transparent Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/95 sm:via-white/90 to-white/10 lg:to-transparent"></div>

            {/* Content */}
            <div className="relative z-10 max-w-xl p-7 sm:p-10 lg:p-12">
              <span className="inline-block px-3 py-1 rounded-md bg-[#F0F2F7] text-[#3B4256] text-[11px] font-semibold tracking-tight">
                Research Support Program
              </span>

              <h3 className="mt-4 text-[#1B1446] font-bold text-xl sm:text-[26px] leading-[1.24] tracking-[-0.015em]">
                Enabling biodiversity research through free fieldwork materials and technical services
              </h3>

              <p className="mt-3.5 font-body text-[#525866] text-[12.5px] sm:text-[13.5px] leading-[1.65]">
                Students and professionals conducting biodiversity research receive comprehensive support through BELT's programs. Free rental of fieldwork materials, technical services for research planning and analysis, and opportunities to publish with waived costs help advance environmental knowledge across Rwanda and Africa.
              </p>

              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => openModal(0)}
                  className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-[#1B1446] hover:bg-[#251C5E] text-white font-semibold text-xs tracking-wide transition shadow-sm cursor-pointer"
                >
                  Read More
                </button>
              </div>
            </div>
          </article>

          {/* Bottom 2-Column Grid */}
          <div className="mt-7 sm:mt-8 grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8">
            {/* Card 1 */}
            <article
              onClick={() => openModal(1)}
              className="group cursor-pointer rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 flex flex-col"
            >
              <div className="overflow-hidden aspect-[16/10] bg-slate-100 relative">
                <Image
                  src="/2845.jpg"
                  alt="Researchers analyzing botanical samples"
                  fill
                  className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <span className="inline-block px-3 py-1 rounded-md bg-[#F0F2F7] text-[#3B4256] text-[11px] font-semibold">
                    Capacity Building &amp; Academic Support
                  </span>
                  <h3 className="mt-3.5 text-[#1B1446] font-bold text-lg sm:text-[19px] leading-[1.32] tracking-[-0.01em] group-hover:text-[#5BB819] transition-colors">
                    Building research capacity for biodiversity and environmental studies
                  </h3>
                  <p className="mt-2.5 font-body text-[#525866] text-[13px] leading-[1.62]">
                    Providing comprehensive capacity building in research methodologies, data analysis, and scientific publishing for students and professionals.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1B1446]">
                  <span>Explore Case Study</span>
                  <span className="text-[#5BB819] group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </div>
            </article>

            {/* Card 2 */}
            <article
              onClick={() => openModal(2)}
              className="group cursor-pointer rounded-2xl border border-slate-200/80 bg-white overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 flex flex-col"
            >
              <div className="overflow-hidden aspect-[16/10] bg-slate-100 relative">
                <Image
                  src="/Monkey.jpg"
                  alt="Community environmental education session"
                  fill
                  className="object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                <div>
                  <span className="inline-block px-3 py-1 rounded-md bg-[#F0F2F7] text-[#3B4256] text-[11px] font-semibold">
                    Environmental Awareness &amp; Education
                  </span>
                  <h3 className="mt-3.5 text-[#1B1446] font-bold text-lg sm:text-[19px] leading-[1.32] tracking-[-0.01em] group-hover:text-[#5BB819] transition-colors">
                    Raising awareness and promoting sustainable use of natural resources
                  </h3>
                  <p className="mt-2.5 font-body text-[#525866] text-[13px] leading-[1.62]">
                    Through guest lectures, workshops, seminars, and discussions, BELT educates communities and students about environmental issues and threatened ecosystems.
                  </p>
                </div>
                <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-[#1B1446]">
                  <span>Explore Case Study</span>
                  <span className="text-[#5BB819] group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Modal */}
      {modalOpen && currentStudy !== null && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1B1446]/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl border border-slate-100 animate-fadeIn max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 bg-[#F5F7FA] border-b border-slate-200/70 flex items-center justify-between flex-shrink-0">
              <span className="px-2.5 py-1 rounded-md bg-[#D9F0C7] text-[#1B1446] text-[11px] font-bold">
                {caseStudies[currentStudy].badge}
              </span>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-slate-500 hover:text-[#1B1446] hover:bg-slate-200/60 transition"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto flex-1" style={{ scrollbarWidth: 'thin', scrollbarColor: '#66CC00 #F5F7FA' }}>
              <h3 className="text-[#1B1446] font-bold text-xl sm:text-2xl leading-snug">
                {caseStudies[currentStudy].title}
              </h3>
              <div className="mt-4 font-body text-[#525866] text-sm leading-relaxed space-y-4">
                {caseStudies[currentStudy].paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-500">
                  Biodiversity and Environment Leadership Trust (BELT)
                </span>
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-5 py-2 rounded-full bg-[#1B1446] hover:bg-[#251C5E] text-white text-xs font-semibold transition"
                >
                  Close Window
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
