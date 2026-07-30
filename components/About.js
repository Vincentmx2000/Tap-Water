"use client";

import React from "react";
import { motion } from "framer-motion";
import { Users, Target, Zap, Award } from "lucide-react";

const STATS = [
  { value: "50+", label: "PROJECTS SHIPPED" },
  { value: "30+", label: "HAPPY CLIENTS" },
  { value: "5★", label: "AVERAGE RATING" },
  { value: "3YRS", label: "IN THE GAME" },
];

const VALUES = [
  {
    icon: Target,
    title: "RAW PRECISION",
    desc: "Every pixel, every word, every interaction is deliberate. We obsess over the details so your brand doesn't have to.",
  },
  {
    icon: Zap,
    title: "ZERO BLOAT",
    desc: "No templates. No shortcuts. Just clean, custom work built from scratch — straight from the source.",
  },
  {
    icon: Users,
    title: "DIRECT ACCESS",
    desc: "You work with the senior designer and engineer directly. No middlemen, no account managers, no telephone tag.",
  },
  {
    icon: Award,
    title: "RESULTS FIRST",
    desc: "Beautiful design that converts. Every decision is backed by strategy, not just aesthetics.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-20 lg:py-28 bg-black text-white border-b-4 border-black relative overflow-hidden"
    >
      {/* Background watermark */}
      <div className="absolute right-0 bottom-0 text-[200px] lg:text-[320px] font-black text-white/[0.03] font-mono tracking-tighter leading-none pointer-events-none select-none">
        WHO
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* ── Section Header ── */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 border-b-4 border-white/20 pb-8 gap-6">
          <div>
            <div className="inline-block bg-[#FFE600] text-black font-mono font-bold text-xs uppercase px-3 py-1 mb-4 border-2 border-[#FFE600]">
              // WHO WE ARE
            </div>
            <h2 className="font-mono font-black text-4xl sm:text-6xl text-white uppercase tracking-tighter">
              ABOUT TAP WATER
            </h2>
          </div>
          <p className="font-mono text-base font-bold text-white/60 max-w-md">
            An independent studio built on honesty, craft, and the belief that great design should hit like cold water — immediate and undeniable.
          </p>
        </div>

        {/* ── Main Two-Column Block ── */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">

          {/* Left: Story */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.215, 0.61, 0.355, 1] }}
          >
            {/* Yellow accent bar */}
            <div className="w-12 h-2 bg-[#FFE600] mb-6" />

            <h3 className="font-mono font-black text-3xl sm:text-4xl text-white uppercase tracking-tight leading-tight mb-6">
              DESIGN THAT FLOWS.<br />
              <span className="text-[#FFE600]">IMPACT THAT STICKS.</span>
            </h3>

            <div className="space-y-4 font-sans text-base font-medium text-white/75 leading-relaxed">
              <p>
                Tap Water was founded on a simple belief: the best creative work is pure, direct, and uncompromising. Like water from the source — no additives, no processing, no corporate dilution.
              </p>
              <p>
                Based out of <span className="text-white font-bold">Chennai, Tamilnadu</span>, we are a lean, focused studio that works with bold brands and founders who refuse to blend in. We bring senior-level design and engineering to every single project, regardless of scope.
              </p>
              <p>
                Whether you need a full brand identity, a lightning-fast web app, or a digital marketing strategy that actually converts — we deliver it straight from the source, with zero compromise on quality.
              </p>
            </div>

            {/* CTA */}
            <div className="mt-8">
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-[#FFE600] text-black font-mono font-black text-sm uppercase px-6 py-3 border-2 border-[#FFE600] shadow-[4px_4px_0px_#FFE600] hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[6px_6px_0px_#FFE600] transition-all duration-200"
              >
                WORK WITH US →
              </a>
            </div>
          </motion.div>

          {/* Right: Stats grid */}
          <motion.div
            className="lg:col-span-5"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.215, 0.61, 0.355, 1] }}
          >
            <div className="grid grid-cols-2 gap-4 h-full">
              {STATS.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.4, delay: i * 0.08, ease: "easeOut" }}
                  className="border-4 border-white/20 hover:border-[#FFE600] p-6 flex flex-col justify-between group transition-colors duration-200 hover:bg-white/5"
                >
                  <span className="font-mono font-black text-4xl sm:text-5xl text-[#FFE600] group-hover:scale-105 transition-transform block">
                    {stat.value}
                  </span>
                  <span className="font-mono font-bold text-xs text-white/50 uppercase tracking-widest mt-2 block">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── Values Grid ── */}
        <div>
          <div className="inline-block bg-white text-black font-mono font-bold text-xs uppercase px-3 py-1 mb-8 border-2 border-white">
            // OUR VALUES
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((val, i) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={val.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: i * 0.08, ease: [0.215, 0.61, 0.355, 1] }}
                  className="border-4 border-white/20 p-6 hover:border-[#FFE600] hover:bg-white/5 group transition-all duration-200"
                >
                  <div className="p-3 bg-[#FFE600] border-2 border-[#FFE600] inline-block mb-4 group-hover:scale-110 transition-transform duration-200">
                    <Icon className="w-6 h-6 text-black" />
                  </div>
                  <h4 className="font-mono font-black text-lg text-white uppercase mb-3">
                    {val.title}
                  </h4>
                  <p className="font-sans text-sm text-white/60 leading-relaxed font-medium">
                    {val.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
