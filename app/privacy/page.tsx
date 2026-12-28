import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

export default function PrivacyPage() {
  return (
    <main className="bg-white text-[#1B1446]">
      {/* Hero Section */}
      <header className="relative w-full min-h-[400px] flex flex-col justify-between overflow-hidden bg-[#121614]">
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/80"></div>
        
        <Navigation />
        
        <div className="relative z-10 max-w-[1140px] w-full mx-auto px-5 sm:px-8 pb-14 sm:pb-20 pt-24">
          <div className="max-w-2xl">
            <h1 className="text-white font-bold text-3xl sm:text-5xl leading-[1.13] tracking-[-0.02em]">
              Privacy <span className="text-[#66CC00]">Policy</span>
            </h1>
            <p className="mt-4 text-white/80 text-base sm:text-lg">
              How we collect, use, and protect your personal information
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
                Biodiversity and Environment Leadership Trust (BEST/BELT) is committed to protecting the privacy and security of personal information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you apply for or participate in our research support programs, visit our website, or contact us.
              </p>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">2. Information We Collect</h2>
              <p className="mb-3">
                We may collect the following types of information:
              </p>
              
              <h3 className="text-[#1B1446] font-semibold text-lg mt-4 mb-2">2.1 Personal Information</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Name, contact information (email, phone number, address)</li>
                <li>Academic and professional background</li>
                <li>Research proposals and project details</li>
                <li>Institution affiliation</li>
                <li>Identification documents (as required for program participation)</li>
              </ul>

              <h3 className="text-[#1B1446] font-semibold text-lg mt-4 mb-2">2.2 Research Information</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Research objectives and methodologies</li>
                <li>Fieldwork locations and schedules</li>
                <li>Data collection activities</li>
                <li>Research findings and publications</li>
              </ul>

              <h3 className="text-[#1B1446] font-semibold text-lg mt-4 mb-2">2.3 Technical Information</h3>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>IP address and browser type (when visiting our website)</li>
                <li>Device information</li>
                <li>Usage data and website analytics</li>
              </ul>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">3. How We Use Your Information</h2>
              <p className="mb-3">
                We use collected information for the following purposes:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Evaluating research support applications</li>
                <li>Administering capacity building programs</li>
                <li>Providing technical services and fieldwork materials</li>
                <li>Communicating about program updates and opportunities</li>
                <li>Processing publication support requests</li>
                <li>Monitoring and reporting on program impact</li>
                <li>Improving our services and programs</li>
                <li>Complying with legal obligations</li>
              </ul>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">4. Information Sharing and Disclosure</h2>
              <p className="mb-3">
                We may share your information in the following circumstances:
              </p>
              
              <h3 className="text-[#1B1446] font-semibold text-lg mt-4 mb-2">4.1 With Partner Organizations</h3>
              <p className="mb-2">
                We may share information with:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Environmental Research Stewardship (ERS) Ltd, our seed funding partner</li>
                <li>Regional Research Media for publication support</li>
                <li>Academic and research institutions involved in collaborative projects</li>
              </ul>

              <h3 className="text-[#1B1446] font-semibold text-lg mt-4 mb-2">4.2 Aggregated Data</h3>
              <p>
                We may share aggregated, anonymized data for reporting purposes, grant applications, and to demonstrate program impact. This data cannot be used to identify individual participants.
              </p>

              <h3 className="text-[#1B1446] font-semibold text-lg mt-4 mb-2">4.3 Legal Requirements</h3>
              <p>
                We may disclose information when required by law, court order, or legal process, or to protect the rights, property, or safety of BELT, our participants, or others.
              </p>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">5. Data Security</h2>
              <p>
                We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or electronic storage is 100% secure, and we cannot guarantee absolute security.
              </p>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">6. Data Retention</h2>
              <p>
                We retain personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law. Research data may be retained for archival purposes to track long-term program impact.
              </p>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">7. Your Rights</h2>
              <p className="mb-3">
                You have the right to:
              </p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>Access your personal information held by BELT</li>
                <li>Request correction of inaccurate or incomplete information</li>
                <li>Request deletion of your information (subject to legal and contractual obligations)</li>
                <li>Withdraw consent for processing (where applicable)</li>
                <li>Object to certain types of processing</li>
                <li>Request a copy of your information in a structured format</li>
              </ul>
              <p className="mt-3">
                To exercise these rights, please contact us using the information provided below.
              </p>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">8. Children's Privacy</h2>
              <p>
                Our services are intended for researchers and students of appropriate age and academic standing. We do not knowingly collect personal information from children under 13 without parental consent.
              </p>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">9. International Data Transfers</h2>
              <p>
                Your information may be transferred to and processed in countries other than Rwanda, particularly in connection with our expansion to East Africa and broader Africa. We ensure appropriate safeguards are in place for such transfers.
              </p>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">10. Cookies and Tracking Technologies</h2>
              <p>
                Our website may use cookies and similar tracking technologies to enhance user experience and analyze website usage. You can control cookie preferences through your browser settings.
              </p>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">11. Changes to This Privacy Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. Changes will be posted on our website with an updated effective date. Continued use of our services after changes constitutes acceptance of the updated policy.
              </p>
            </div>

            <div>
              <h2 className="text-[#1B1446] font-bold text-2xl mb-4">12. Contact Us</h2>
              <p>
                For questions, concerns, or requests regarding this Privacy Policy or your personal information, please contact us at:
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
