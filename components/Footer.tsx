"use client";

import { useState } from "react";
import Image from "next/image";

export default function Footer() {
  const [modalOpen, setModalOpen] = useState(false);

  const openOrgModal = () => {
    setModalOpen(true);
    document.body.style.overflow = "hidden";
  };

  const closeModal = () => {
    setModalOpen(false);
    document.body.style.overflow = "";
  };

  return (
    <>
      <footer className="bg-[#1B1446] text-white pt-14 pb-10">
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-10 border-b border-white/10">
            {/* Column 1: Brand & About */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <Image
                  src="/BELT Logo.png"
                  alt="BELT Logo"
                  width={100}
                  height={100}
                  className="object-contain"
                />
                <div className="flex flex-col leading-none">
                  <span className="text-white font-bold text-lg">
                    Biodiversity and Environment
                  </span>
                  <span className="text-white font-bold text-lg">
                    Leadership Trust
                  </span>
                </div>
              </div>
              <p className="text-white/75 text-xs sm:text-[13px] leading-relaxed">
                Biodiversity and Environment Leadership Trust (BELT) A charity dedicated to empowering researchers to plan research, conduct fieldwork and data collection, analyze data, and publish on biodiversity and the environment across Rwanda, the region, and Africa.
              </p>
            </div>

            {/* Column 2: Navigation Links */}
            <div>
              <h3 className="text-white font-bold text-sm mb-4">Quick Links</h3>
              <div className="flex flex-col gap-3 text-xs sm:text-[13px] font-medium text-white/80">
                <a href="/" className="hover:text-[#66CC00] transition-colors">
                  Home
                </a>
                <a
                  href="/what-we-do"
                  className="hover:text-[#66CC00] transition-colors"
                >
                  What We Do
                </a>
                <a
                  href="/contact"
                  className="hover:text-[#66CC00] transition-colors"
                >
                  Address and Contact
                </a>
                <a
                  href="/support"
                  className="hover:text-[#66CC00] transition-colors"
                >
                  Support Us
                </a>
                <button
                  type="button"
                  onClick={openOrgModal}
                  className="hover:text-[#66CC00] transition-colors text-left"
                >
                  Charity Overview
                </button>
              </div>
            </div>

            {/* Column 3: Contact Information */}
            <div>
              <h3 className="text-white font-bold text-sm mb-4">Address and Contact</h3>
              <div className="text-xs text-white/70 space-y-1">
                <p>Huye District, Tumba Sector</p>
                <p>NR19 Mukoni Road, Rwanda</p>
                <p className="mt-3">Phone: +250786309936</p>
                <p>Email: envirest.ltd@gmail.com</p>
              </div>
              <div className="mt-6 flex flex-col gap-2 text-xs font-medium text-white/60">
                <a href="/privacy" className="hover:text-[#66CC00] transition-colors">
                  Privacy Policy
                </a>
                <a href="/terms" className="hover:text-[#66CC00] transition-colors">
                  Terms & Conditions
                </a>
              </div>
            </div>
          </div>

          <div className="pt-7 flex flex-col items-center justify-center gap-3 text-[11.5px] text-white/60">
            <p>
              © 2027 Biodiversity and Environment Leadership Trust. All rights reserved.
            </p>
            <p>Registered Non-Profit Environmental Charity</p>
          </div>
        </div>
      </footer>

      {/* Organization Modal */}
      {modalOpen && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#1B1446]/65 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl border border-slate-100 animate-fadeIn">
            <div className="px-6 py-4 bg-[#F5F7FA] border-b border-slate-200/70 flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-md bg-[#D9F0C7] text-[#1B1446] text-[11px] font-bold">
                Denomination: Charity • Rwanda Office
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

            <div className="p-6 sm:p-7">
              <h3 className="text-[#1B1446] font-bold text-xl sm:text-2xl leading-snug">
                Biodiversity and Environment Leadership Trust (BELT)
              </h3>
              <div className="mt-4 font-body text-[#525866] text-sm leading-relaxed space-y-3">
                <p>
                  <strong>Biodiversity and Environment Leadership Trust (BELT)</strong> is a non-profit charity with an office in Rwanda. Its mission is to promote best research practices on biodiversity and the environment in Rwanda, with extension to East Africa and across Africa over time.
                </p>
                <p>
                  To ensure sustainable, focused, and impactful work, BELT's main activities are currently limited to providing capacity building for students and professionals conducting research on biodiversity and the environment in general.
                </p>
                <div className="p-4 rounded-xl bg-[#F5F7FA] border border-slate-200/70">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#1B1446] mb-2">
                    Main Activities
                  </p>
                  <ul className="grid grid-cols-1 gap-1.5 text-xs font-medium text-[#3B4256]">
                    <li>• Fieldwork materials rental (free basis)</li>
                    <li>• Technical research services</li>
                    <li>• Publishing support</li>
                    <li>• Capacity building programs</li>
                    <li>• Conservation management</li>
                    <li>• Academic engagement</li>
                  </ul>
                </div>
                <div className="p-3 rounded-lg bg-[#D9F0C7]/30 border border-[#66CC00]/20">
                  <p className="text-xs font-semibold text-[#1B1446] mb-1">Address and Contact:</p>
                  <p className="text-xs text-[#525866]">
                    Huye District, Tumba Sector, NR19 Mukoni Road<br />
                    +250786309936 • envirest.ltd@gmail.com
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-medium text-slate-500">
                  Biodiversity and Environment Leadership Trust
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
