"use client";

import React from "react";
import Logo from "./ui/Logo";
import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-black text-white border-t-4 border-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Top Row: Logo & Back to Top */}
        <div className="flex flex-col md:flex-row md:items-center justify-between border-b-2 border-white/20 pb-12 gap-8">
          {/* Logo with inverted colors context */}
          <div className="bg-white p-3 inline-block border-2 border-black">
            <Logo />
          </div>

          <button
            onClick={scrollToTop}
            className="self-start md:self-auto bg-[#FFE600] text-black font-mono font-black text-xs uppercase px-4 py-3 border-2 border-white flex items-center gap-2 hover:bg-white hover:text-black transition-colors"
          >
            BACK TO TOP
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        {/* Middle Row: Navigation Links & Headline */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 py-12 border-b-2 border-white/20">
          <div className="md:col-span-6 space-y-4">
            <h3 className="font-mono font-black text-3xl sm:text-4xl text-[#FFE600] uppercase tracking-tight">
              DESIGN, STRAIGHT FROM THE SOURCE.
            </h3>
            <p className="font-sans text-sm text-gray-300 max-w-md">
              Tap Water is an independent design agency. We craft high-impact digital experiences, web apps, and visual identities without fluff.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 font-mono font-bold text-sm space-y-3">
            <span className="text-[#FFE600] text-xs uppercase tracking-widest block mb-4">
              // NAVIGATION
            </span>
            <a href="#services" className="block hover:underline hover:text-[#FFE600]">
              SERVICES
            </a>
            <a href="#portfolio" className="block hover:underline hover:text-[#FFE600]">
              PORTFOLIO
            </a>
            <a href="#about" className="block hover:underline hover:text-[#FFE600]">
              ABOUT US
            </a>
            <a href="#contact" className="block hover:underline hover:text-[#FFE600]">
              CONTACT
            </a>
          </div>

          {/* Social Links */}
          <div className="md:col-span-3 font-mono font-bold text-sm space-y-3">
            <span className="text-[#FFE600] text-xs uppercase tracking-widest block mb-4">
              // CONNECT
            </span>
            <a href="#" className="block hover:underline hover:text-[#FFE600]">
              TWITTER / X
            </a>
            <a href="#" className="block hover:underline hover:text-[#FFE600]">
              LINKEDIN
            </a>
            <a href="#" className="block hover:underline hover:text-[#FFE600]">
              DRIBBBLE
            </a>
            <a href="#" className="block hover:underline hover:text-[#FFE600]">
              GITHUB
            </a>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between font-mono text-xs text-gray-400 gap-4">
          <p>© {new Date().getFullYear()} TAP WATER DESIGN AGENCY. ALL RIGHTS RESERVED.</p>
          <p className="bg-[#FFE600] text-black font-black px-2 py-0.5 border border-black">
            BUILT WITH NEXT.JS 16 & TAILWIND CSS
          </p>
        </div>

      </div>
    </footer>
  );
}
