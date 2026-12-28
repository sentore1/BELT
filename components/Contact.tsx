export default function Contact() {
  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
        {/* Section Heading with Bright Green Underline */}
        <h2 className="section-underline text-[#1B1446] font-bold text-xl sm:text-[22px] tracking-[-0.015em]">
          Address and Contact
        </h2>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Left Column: Contact Information */}
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-[#F5F7FA] border border-slate-200/70">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-[#D9F0C7]/70 text-[#1B1446]">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[#1B1446] font-bold text-[15px] mb-2">
                    Office Address
                  </h3>
                  <p className="font-body text-[#525866] text-[13.5px] leading-relaxed">
                    Huye District, Tumba Sector<br />
                    NR19 Mukoni Road<br />
                    Rwanda
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#F5F7FA] border border-slate-200/70">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-[#D9F0C7]/70 text-[#1B1446]">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[#1B1446] font-bold text-[15px] mb-2">
                    Phone
                  </h3>
                  <p className="font-body text-[#525866] text-[13.5px] leading-relaxed">
                    <a 
                      href="tel:+250786309936" 
                      className="hover:text-[#5BB819] transition-colors"
                    >
                      +250786309936
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="p-6 rounded-2xl bg-[#F5F7FA] border border-slate-200/70">
              <div className="flex items-start gap-4">
                <div className="shrink-0 w-10 h-10 rounded-lg flex items-center justify-center bg-[#D9F0C7]/70 text-[#1B1446]">
                  <svg
                    className="w-5 h-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="text-[#1B1446] font-bold text-[15px] mb-2">
                    Email
                  </h3>
                  <p className="font-body text-[#525866] text-[13.5px] leading-relaxed">
                    <a 
                      href="mailto:envirest.ltd@gmail.com" 
                      className="hover:text-[#5BB819] transition-colors"
                    >
                      envirest.ltd@gmail.com
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Description */}
          <div className="space-y-5">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-[#1B1446] to-[#251C5E] text-white">
              <h3 className="font-bold text-lg mb-3">Get in Touch</h3>
              <p className="font-body text-white/85 text-[13.5px] leading-relaxed mb-4">
                For inquiries about research support, capacity building programs, fieldwork materials, or any other questions about our services, please contact us using the information provided.
              </p>
              <p className="font-body text-white/85 text-[13.5px] leading-relaxed">
                We are located in Huye District, Rwanda, and serve students and professionals across Rwanda, East Africa, and the broader African region.
              </p>
            </div>

            <div className="p-6 rounded-2xl border-2 border-[#66CC00]/30 bg-[#D9F0C7]/20">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-[#66CC00]"></div>
                <h3 className="text-[#1B1446] font-bold text-[15px]">
                  Office Hours
                </h3>
              </div>
              <p className="font-body text-[#525866] text-[13.5px] leading-relaxed">
                Our team is available to respond to inquiries and schedule consultations. Please reach out via email or phone to arrange a meeting or discuss your research needs.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
