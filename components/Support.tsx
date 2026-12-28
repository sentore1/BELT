"use client";

import { useState } from "react";

export default function Support() {
  const [modalOpen, setModalOpen] = useState(false);
  const [donationMessage, setDonationMessage] = useState("");

  const openModal = () => {
    setModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setModalOpen(false);
    setDonationMessage("");
    document.body.style.overflow = "";
  };

  const handleSendDonation = (useGmail = false) => {
    const subject = "Donation Request for BELT";
    const body = `Dear BELT Team,

I would like to support the Biodiversity and Environment Leadership Trust with a donation.

${donationMessage}

Best regards`;
    
    if (useGmail) {
      // Open Gmail web interface
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=envirest.ltd@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(gmailUrl, '_blank');
    } else {
      // Use default email client (mailto)
      const mailtoLink = `mailto:envirest.ltd@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailtoLink;
    }
    
    // Close modal after a short delay
    setTimeout(() => {
      closeModal();
    }, 500);
  };

  return (
    <>
      <section id="support" className="bg-[#F5F7FA] py-16 sm:py-24">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
          {/* Section Heading with Bright Green Underline */}
          <h2 className="section-underline text-[#1B1446] font-bold text-xl sm:text-[22px] tracking-[-0.015em]">
            Support Us
          </h2>

          <div className="mt-10 sm:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Left Column: Support Options */}
            <div className="space-y-6">
              <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/70 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-[#66CC00] text-white">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-[#1B1446] font-bold text-[17px] mb-2">
                      Donate Money
                    </h3>
                    <p className="font-body text-[#525866] text-[13.5px] leading-relaxed mb-4">
                      Support our mission to empower biodiversity and environmental researchers across Africa. Your donation helps us provide free fieldwork materials, technical services, and capacity building programs.
                    </p>
                    <button
                      type="button"
                      onClick={openModal}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#66CC00] hover:bg-[#5BB819] text-white text-sm font-semibold transition-colors"
                    >
                      <span>Donate Now</span>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200/70 shadow-sm">
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl flex items-center justify-center bg-[#1B1446] text-white">
                    <svg
                      className="w-6 h-6"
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
                  <div className="flex-1">
                    <h3 className="text-[#1B1446] font-bold text-[17px] mb-2">
                      Other Support
                    </h3>
                    <p className="font-body text-[#525866] text-[13.5px] leading-relaxed mb-4">
                      Interested in supporting us through equipment donations, partnerships, volunteer opportunities, or other means? We welcome all forms of support that align with our mission.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        const subject = "Inquiry to BELT";
                        const body = "Dear BELT Team,\n\nI would like to get in touch regarding:\n\n";
                        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=envirest.ltd@gmail.com&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
                        window.open(gmailUrl, '_blank');
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border-2 border-[#1B1446] hover:bg-[#1B1446] text-[#1B1446] hover:text-white text-sm font-semibold transition-all"
                    >
                      <span>Contact Us</span>
                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Why Support Us */}
            <div className="space-y-5">
              <div className="p-6 sm:p-8 rounded-2xl bg-gradient-to-br from-[#1B1446] to-[#251C5E] text-white">
                <h3 className="font-bold text-lg sm:text-xl mb-4">
                  Why Support BELT?
                </h3>
                <p className="font-body text-white/90 text-[13.5px] leading-relaxed mb-5">
                  The charity does not seek lucrative benefits: all mobilized resources will be directed toward activities that advance its mission and expand its impact. That is why we welcome donors who support our mission to contribute financially as needed.
                </p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 w-5 h-5 rounded-full bg-[#66CC00] flex items-center justify-center mt-0.5">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <p className="font-body text-white/85 text-[13px] leading-relaxed">
                      Free fieldwork materials rental for researchers
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 w-5 h-5 rounded-full bg-[#66CC00] flex items-center justify-center mt-0.5">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <p className="font-body text-white/85 text-[13px] leading-relaxed">
                      Free technical services for research planning and analysis
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 w-5 h-5 rounded-full bg-[#66CC00] flex items-center justify-center mt-0.5">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <p className="font-body text-white/85 text-[13px] leading-relaxed">
                      Support for publishing with waived publication costs
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="shrink-0 w-5 h-5 rounded-full bg-[#66CC00] flex items-center justify-center mt-0.5">
                      <svg
                        className="w-3 h-3 text-white"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <p className="font-body text-white/85 text-[13px] leading-relaxed">
                      Capacity building for environmental research
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 rounded-2xl border-2 border-[#66CC00]/30 bg-white">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#66CC00]"></div>
                  <h3 className="text-[#1B1446] font-bold text-[15px]">
                    Grant Applications
                  </h3>
                </div>
                <p className="font-body text-[#525866] text-[13.5px] leading-relaxed">
                  The charity can also apply for grants to support its mission and activities. As the charity becomes financially sustainable, it will become independent and expand its scope and range of activities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Modal */}
      {modalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1B1446]/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-slate-100 animate-fadeIn">
            <div className="px-6 py-4 bg-[#66CC00] flex items-center justify-between">
              <h3 className="text-white font-bold text-lg">Make a Donation</h3>
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/20 transition"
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

            <div className="p-6 sm:p-7">
              <p className="text-[#525866] text-sm mb-4">
                Thank you for your interest in supporting BELT! Please add any details about your donation (amount, purpose, or questions) in the message below. When you click "Send Request", your email client will open with a pre-filled message.
              </p>

              <div className="mb-4">
                <label htmlFor="donation-message" className="block text-[#1B1446] font-semibold text-sm mb-2">
                  Your Message (Optional)
                </label>
                <textarea
                  id="donation-message"
                  rows={5}
                  value={donationMessage}
                  onChange={(e) => setDonationMessage(e.target.value)}
                  placeholder="Enter donation amount, purpose, or any questions..."
                  className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#66CC00] focus:border-transparent text-sm"
                />
              </div>

              <div className="flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => handleSendDonation(true)}
                  className="w-full px-5 py-3 rounded-full bg-[#66CC00] hover:bg-[#5BB819] text-white text-sm font-semibold transition inline-flex items-center justify-center gap-2"
                >
                  <svg
                    className="w-5 h-5"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z"/>
                  </svg>
                  <span>Send via Gmail</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSendDonation(false)}
                  className="w-full px-5 py-3 rounded-full border-2 border-[#66CC00] text-[#66CC00] hover:bg-[#66CC00] hover:text-white text-sm font-semibold transition inline-flex items-center justify-center gap-2"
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
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    />
                  </svg>
                  <span>Use My Email App</span>
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="w-full px-5 py-2.5 rounded-full text-[#525866] hover:bg-slate-100 text-sm font-semibold transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
