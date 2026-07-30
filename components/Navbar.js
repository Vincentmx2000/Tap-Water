"use client";

import React, { useState } from "react";
import Logo from "./ui/Logo";
import { Menu, X, ArrowUpRight } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "SERVICES", href: "#services" },
    { name: "PORTFOLIO", href: "#portfolio" },
    { name: "ABOUT", href: "#about" },
    { name: "CONTACT", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b-4 border-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo */}
        <a href="#" className="flex items-center">
          <Logo />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8 font-mono font-bold text-sm">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-black hover:bg-[#FFE600] px-2 py-1 border border-transparent hover:border-black transition-all"
            >
              {link.name}
            </a>
          ))}

          {/* CTA Button */}
          <a
            href="#contact"
            className="bg-[#FFE600] text-black font-black border-2 border-black px-5 py-2 text-sm uppercase shadow-brutal hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0px_#000000] active:translate-x-0 active:translate-y-0 active:shadow-none transition-all flex items-center gap-1.5"
          >
            LET'S TALK
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </nav>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 border-2 border-black bg-[#FFE600] text-black shadow-brutal active:shadow-none"
            aria-label="Toggle Navigation"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden border-t-4 border-black bg-white px-6 py-6 flex flex-col gap-4 font-mono font-bold">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg uppercase text-black py-2 border-b-2 border-black/10 hover:bg-[#FFE600] px-2"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="mt-2 text-center bg-[#FFE600] text-black font-black border-2 border-black py-3 text-base uppercase shadow-brutal"
          >
            LET'S TALK
          </a>
        </div>
      )}
    </header>
  );
}
