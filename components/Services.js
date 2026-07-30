"use client";

import React from "react";
import { motion } from "framer-motion";
import { LayoutGrid, Code2, Sparkles, Megaphone, ArrowRight } from "lucide-react";

const SERVICES_DATA = [
  {
    id: "01",
    title: "UI/UX DESIGN",
    icon: LayoutGrid,
    description:
      "Striking visual interfaces engineered for clarity and user conversion. We break standard cookie-cutter layouts to create memorable product experiences.",
    highlights: ["Design Systems", "User Research", "Wireframing & Prototyping"],
    badge: "CORE SERVICE",
  },
  {
    id: "02",
    title: "WEB DEVELOPMENT",
    icon: Code2,
    description:
      "Blazing fast, pixel-perfect websites built with Next.js, React, and modern web architectures. Clean, modular code engineered to scale.",
    highlights: ["Next.js App Router", "Full-Stack React", "Performance Tuning"],
    badge: "HIGH SPEED",
  },
  {
    id: "03",
    title: "BRANDING",
    icon: Sparkles,
    description:
      "Raw, unapologetic visual identities that define industries. From iconic logo marks to complete brand design guidelines that demand attention.",
    highlights: ["Logo Design", "Typography Systems", "Brand Guidelines"],
    badge: "IDENTITY",
  },
  {
    id: "04",
    title: "DIGITAL MARKETING",
    icon: Megaphone,
    description:
      "Data-backed growth campaigns designed to turn heads. Performance marketing, SEO optimization, and copy straight from the source.",
    highlights: ["SEO Strategy", "Content Campaign", "Conversion Funnels"],
    badge: "GROWTH",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-white border-b-4 border-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b-4 border-black pb-8 gap-6">
          <div>
            <div className="inline-block bg-black text-[#FFE600] font-mono font-bold text-xs uppercase px-3 py-1 mb-3">
              // WHAT WE DO
            </div>
            <h2 className="font-mono font-black text-4xl sm:text-6xl text-black uppercase tracking-tighter">
              OUR SERVICES
            </h2>
          </div>
          <p className="font-mono text-base font-bold text-black max-w-md">
            Four targeted disciplines to amplify your brand. Delivered with zero dilution.
          </p>
        </div>

        {/* Services 4-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES_DATA.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: [0.215, 0.61, 0.355, 1], // Smooth cubic bezier
                }}
                className="group relative bg-white border-4 border-black p-8 shadow-brutal hover:-translate-x-2 hover:-translate-y-2 hover:shadow-[12px_12px_0px_#000000] hover:bg-[#FFE600] transition-all duration-300 ease-out"
              >
                {/* Header row inside card */}
                <div className="flex items-center justify-between mb-6">
                  <span className="font-mono font-black text-2xl text-black border-2 border-black bg-white group-hover:bg-black group-hover:text-[#FFE600] px-3 py-1 transition-colors">
                    {service.id}
                  </span>
                  
                  <div className="p-3 border-2 border-black bg-[#FFE600] group-hover:bg-black group-hover:text-[#FFE600] transition-colors">
                    <Icon className="w-8 h-8 text-black group-hover:text-[#FFE600]" />
                  </div>
                </div>

                {/* Card Title */}
                <h3 className="font-mono font-black text-2xl sm:text-3xl text-black uppercase tracking-tight mb-4">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-black font-medium text-base leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Highlights List */}
                <div className="border-t-2 border-black pt-4 flex flex-wrap gap-2">
                  {service.highlights.map((item, i) => (
                    <span
                      key={i}
                      className="font-mono text-xs font-bold uppercase bg-black text-white px-2.5 py-1 border border-black group-hover:bg-white group-hover:text-black transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                {/* Action Link Footer */}
                <div className="mt-8 flex items-center justify-between font-mono font-black text-sm uppercase pt-4 border-t-2 border-black">
                  <span>DISCOVER MORE</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
