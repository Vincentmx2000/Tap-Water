"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Droplets, CheckCircle2 } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative bg-white border-b-4 border-black min-h-[88vh] flex flex-col justify-center overflow-hidden py-16 lg:py-24">

      {/* ── Framer Motion: Drifting animated grid ── */}
      <motion.div
        className="absolute inset-0 pointer-events-none bg-grid-pattern"
        animate={{ backgroundPosition: ["0px 0px", "64px 64px"] }}
        transition={{ repeat: Infinity, ease: "linear", duration: 14 }}
      />

      {/* ── Framer Motion: Floating background shapes ── */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">

        {/* Floating yellow square — top right */}
        <motion.div
          className="absolute top-12 right-[14%] w-20 h-20 bg-[#FFE600] border-4 border-black shadow-brutal opacity-50 hidden md:block"
          animate={{ y: [0, -20, 0], rotate: [0, 8, -4, 0] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        />

        {/* Floating small black square — bottom left */}
        <motion.div
          className="absolute bottom-20 left-[7%] w-12 h-12 bg-black opacity-15 border-2 border-black hidden md:block"
          animate={{ y: [0, 22, 0], rotate: [0, -12, 0] }}
          transition={{ repeat: Infinity, duration: 8, ease: "easeInOut", delay: 1 }}
        />

        {/* Floating thin yellow outline rectangle — right side */}
        <motion.div
          className="absolute top-[55%] right-[5%] w-10 h-28 border-4 border-[#FFE600] opacity-35 hidden lg:block"
          animate={{ y: [0, -14, 0], rotate: [0, 4, -2, 0] }}
          transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 2 }}
        />

        {/* Slowly rotating star starburst — centre background */}
        <motion.div
          className="absolute top-1/3 left-[47%] text-[200px] font-black text-black/[0.035] font-mono leading-none"
          animate={{ rotate: [0, 360], scale: [1, 1.06, 1] }}
          transition={{
            rotate: { repeat: Infinity, duration: 44, ease: "linear" },
            scale: { repeat: Infinity, duration: 9, ease: "easeInOut" },
          }}
        >
          ★
        </motion.div>

        {/* Giant background watermark text */}
        <div className="absolute right-[-2%] top-1/2 -translate-y-1/2 text-[150px] sm:text-[230px] lg:text-[330px] font-black text-black/[0.04] font-mono tracking-tighter leading-none">
          TAP
        </div>
      </div>

      {/* ── Main Content ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

          {/* Left: Hero copy */}
          <motion.div
            className="lg:col-span-8 flex flex-col items-start"
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.215, 0.61, 0.355, 1] }}
          >
            {/* Tagline Badge */}
            <motion.div
              className="inline-flex items-center gap-2 bg-black text-[#FFE600] font-mono font-bold text-xs sm:text-sm px-3 py-1.5 border-2 border-black mb-6 shadow-brutal"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <Droplets className="w-4 h-4 fill-[#FFE600]" />
              <span>TAP WATER DESIGN AGENCY</span>
              <span className="text-white/60">//</span>
              <span>NO FILTER</span>
            </motion.div>

            {/* Main Headline */}
            <h1 className="font-mono font-black text-5xl sm:text-7xl lg:text-8xl tracking-tighter text-black uppercase leading-[0.9] mb-6">
              DESIGN, <br />
              <motion.span
                className="relative inline-block bg-[#FFE600] text-black px-3 py-1 border-4 border-black mt-2 shadow-brutal-lg rotate-[-1deg]"
                whileHover={{ rotate: 1, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 280, damping: 18 }}
              >
                STRAIGHT FROM
              </motion.span>
              <br />
              THE SOURCE.
            </h1>

            {/* Sub-copy */}
            <p className="text-base sm:text-xl font-medium max-w-2xl text-black mb-8 border-l-4 border-black pl-4 py-1">
              We cut through the noise with uncompromising, raw, high-impact digital experiences.
              No filler. No sugarcoating. Just pure creative potency for disruptive brands.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-4 items-center w-full sm:w-auto">
              <a
                href="#portfolio"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FFE600] text-black font-mono font-black text-base uppercase px-8 py-4 border-4 border-black shadow-brutal hover:-translate-x-1.5 hover:-translate-y-1.5 hover:shadow-[10px_10px_0px_#000000] active:translate-x-0 active:translate-y-0 active:shadow-none transition-all duration-200"
              >
                VIEW WORK
                <ArrowDownRight className="w-5 h-5" />
              </a>
              <a
                href="#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white text-black font-mono font-bold text-base uppercase px-8 py-4 border-4 border-black shadow-brutal hover:bg-black hover:text-[#FFE600] transition-all duration-200"
              >
                GET STARTED
              </a>
            </div>
          </motion.div>

          {/* Right: Stats card */}
          <motion.div
            className="lg:col-span-4 relative mt-6 lg:mt-0"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.215, 0.61, 0.355, 1] }}
          >
            <div className="bg-white border-4 border-black p-6 shadow-brutal-lg">
              <div className="bg-black text-white font-mono font-bold text-xs uppercase px-3 py-1 inline-block mb-4">
                AGENCY STATS // 2026
              </div>
              <h3 className="font-mono font-extrabold text-2xl uppercase mb-4 border-b-2 border-black pb-2">
                PURE POTENCY GUARANTEE
              </h3>
              <ul className="space-y-3 font-mono text-sm font-bold">
                {[
                  "100% UNFILTERED CREATIVITY",
                  "ZERO CORPORATE BLOAT",
                  "LIGHTNING-FAST NEXT.JS APPS",
                  "HIGH-CONVERSION DESIGN SYSTEMS",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-5 h-5 text-black shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 pt-4 border-t-2 border-black flex items-center justify-between">
                <span className="font-mono text-xs font-black uppercase tracking-wider">AVAILABILITY</span>
                <span className="bg-[#FFE600] border-2 border-black text-black font-mono text-xs font-black px-2 py-0.5 animate-pulse">
                  ● TAKING Q3 CLIENTS
                </span>
              </div>
            </div>

            {/* Bobbing badge */}
            <motion.div
              className="absolute -bottom-4 -right-4 bg-[#FFE600] border-4 border-black px-4 py-2 font-mono font-black text-xs uppercase shadow-brutal hidden sm:block"
              animate={{ y: [0, -5, 0] }}
              transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
            >
              ★ NO COMPROMISE
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
