import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function TermsPage() {
  return (
    <main className="bg-white text-[#1B1446]">
      {/* Hero Section */}
      <header className="relative w-full min-h-[400px] flex flex-col justify-between overflow-hidden bg-[#121614]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"></div>
        
        <Navigation />
        
        <div className="relative z-10 max-w-[1140px] w-full mx-auto px-5 sm:px-8 pb-14 sm:pb-20 pt-24">
          <div className="max-w-2xl">
            <h1 className="text-white font-bold text-3xl sm:text-5xl leading-[1.13] tracking-[-0.02em]">
              Terms and <span className="text-[#66CC00]">Conditions</span>
            </h1>
            <p className="mt-4 text-white/80 text-base sm:text-lg">
              Please read these terms carefully before using our services
            </p>
          </div>
        </div>
      </header>

      {/* Content Section */}
      <section className="bg-white py-14 sm:py-20">
        <div className="max-w-[900px] mx-auto px-5 sm:px-8">
          <div className="space-y-8 text-[#525866] text-[14px] leading-relaxed">
            
            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">1. Introduction</h2>
              <p>
                Welcome to Biodiversity and Environment Leadership Trust (BEST/BELT). These Terms and Conditions govern your use of our services and programs. By applying for or participating in our research support programs, you agree to be bound by these terms.
              </p>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">2. Eligibility</h2>
              <p className="mb-3">
                To be eligible for BELT's research support programs, applicants must:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Be students or professionals conducting research on biodiversity and the environment</li>
                <li>Submit a complete application according to advertised requirements</li>
                <li>Demonstrate research alignment with BELT's mission and geographic focus areas</li>
                <li>Comply with all application deadlines and requirements</li>
              </ul>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">3. Application Process</h2>
              <p className="mb-3">
                Applications for research support are competitive and subject to available funding. The selection process includes:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Review of submitted applications by BELT evaluation committee</li>
                <li>Assessment based on research merit, feasibility, and alignment with BELT's mission</li>
                <li>Selection of participants according to advertised number of supported positions</li>
                <li>BELT reserves the right to accept or reject applications at its discretion</li>
              </ul>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">4. Use of Equipment and Materials</h2>
              <p className="mb-3">
                Recipients of fieldwork materials rental must:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Use equipment solely for the approved research project</li>
                <li>Maintain equipment in good condition during the rental period</li>
                <li>Return all equipment by the agreed deadline</li>
                <li>Report any damage or loss immediately to BELT</li>
                <li>Accept financial responsibility for lost or damaged equipment beyond normal wear</li>
              </ul>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">5. Research Conduct</h2>
              <p className="mb-3">
                Supported researchers must:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Conduct research ethically and in compliance with applicable laws and regulations</li>
                <li>Obtain necessary permits and approvals for fieldwork</li>
                <li>Acknowledge BELT's support in all resulting publications and presentations</li>
                <li>Provide progress reports as requested by BELT</li>
                <li>Share research findings with BELT upon completion</li>
              </ul>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">6. Publication Support</h2>
              <p className="mb-3">
                Regarding publication support and waived publication costs:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Waived publication costs apply only to journals hosted by Regional Research Media that have achieved standard publication status including Scopus indexing</li>
                <li>Publication support is subject to journal acceptance of submitted manuscripts</li>
                <li>BELT does not guarantee publication acceptance</li>
                <li>Authors retain copyright of their work according to journal policies</li>
              </ul>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">7. Intellectual Property</h2>
              <p>
                Researchers retain intellectual property rights to their research findings and publications. BELT claims no ownership of research outputs but may use aggregated, anonymized data for reporting purposes and to demonstrate program impact.
              </p>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">8. Termination of Support</h2>
              <p className="mb-3">
                BELT reserves the right to terminate support if:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>The researcher fails to comply with these Terms and Conditions</li>
                <li>The research project deviates significantly from the approved proposal</li>
                <li>The researcher engages in unethical or illegal conduct</li>
                <li>Equipment or materials are misused or not returned</li>
              </ul>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">9. Limitation of Liability</h2>
              <p>
                BELT provides research support on an "as is" basis. BELT is not liable for any injuries, losses, or damages arising from fieldwork activities, equipment use, or research conduct. Researchers assume full responsibility for their safety and research activities.
              </p>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">10. Amendments</h2>
              <p>
                BELT reserves the right to amend these Terms and Conditions at any time. Changes will be communicated to active program participants and posted on our website. Continued participation in BELT programs constitutes acceptance of amended terms.
              </p>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">11. Governing Law</h2>
              <p>
                These Terms and Conditions are governed by the laws of Rwanda. Any disputes arising from these terms shall be resolved through appropriate legal channels in Rwanda.
              </p>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">12. Contact Information</h2>
              <p>
                For questions about these Terms and Conditions, please contact us at:
              </p>
              <div className="mt-3 p-4 bg-[#F5F7FA] rounded-lg">
                <p className="font-semibold text-[#1B1446]">Biodiversity and Environment Leadership Trust (BELT)</p>
                <p className="mt-2">Huye District, Tumba Sector</p>
                <p>NR19 Mukoni Road, Rwanda</p>
                <p className="mt-2">Phone: +250786309936</p>
                <p>Email: envirest.ltd@gmail.com</p>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-200">
              <p className="text-xs text-[#6E7485]">
                Last Updated: January 2027
              </p>
            </div>

          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
