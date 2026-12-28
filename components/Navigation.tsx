"use client";

import { useState } from "react";
import Image from "next/image";

export default function Navigation() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <nav className="relative z-20 max-w-[1140px] w-full mx-auto px-5 sm:px-8 pt-6 sm:pt-8 flex items-center justify-between">
      {/* Brand with Logo */}
      <a href="/" className="group flex items-center gap-3 focus:outline-none">
        <Image
          src="/BELT Logo.png"
          alt="BELT Logo"
          width={80}
          height={80}
          className="object-contain"
        />
        <div className="flex flex-col leading-none">
          <span className="text-white font-bold text-base sm:text-lg">
            Biodiversity and Environment
          </span>
          <span className="text-white font-bold text-base sm:text-lg">
            Leadership Trust
          </span>
        </div>
      </a>

      {/* Desktop Navigation Links */}
      <div className="hidden md:flex items-center space-x-8 text-[13.5px] font-medium text-white/90">
        <a href="/" className="hover:text-[#66CC00] transition-colors">
          Home
        </a>
        <a href="/what-we-do" className="hover:text-[#66CC00] transition-colors">
          What We Do
        </a>
        <a href="/contact" className="hover:text-[#66CC00] transition-colors">
          Address and Contact
        </a>
        <a href="/support" className="hover:text-[#66CC00] transition-colors">
          Support Us
        </a>
      </div>

      {/* Mobile Menu Button */}
      <button
        type="button"
        onClick={toggleMobileMenu}
        aria-label="Toggle Menu"
        className="md:hidden p-2.5 rounded-lg bg-white/10 text-white hover:bg-white/20 backdrop-blur-sm transition"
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
            d="M4 6h16M4 12h16M4 18h16"
          />
        </svg>
      </button>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-5 right-5 mt-3 rounded-2xl bg-[#1B1446]/95 backdrop-blur-md border border-white/10 p-5 text-white space-y-3">
          <a href="/" className="block py-2 text-sm font-medium hover:text-[#66CC00]">
            Home
          </a>
          <a href="/what-we-do" className="block py-2 text-sm font-medium hover:text-[#66CC00]">
            What We Do
          </a>
          <a href="/contact" className="block py-2 text-sm font-medium hover:text-[#66CC00]">
            Address and Contact
          </a>
          <a href="/support" className="block py-2 text-sm font-medium hover:text-[#66CC00]">
            Support Us
          </a>
          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-xs text-white/70">
            <span>Denomination: Charity</span>
            <span>Rwanda Office</span>
          </div>
        </div>
      )}
    </nav>
  );
}
