"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";

const PROJECTS = [
  {
    id: "01",
    title: "HYDRO ENGINE",
    category: "UI/UX DESIGN",
    year: "2026",
    client: "Hydro Fintech",
    image: "/projects/project-1.svg",
    description: "High-volume trading dashboard with custom dark/light brutalist themes.",
  },
  {
    id: "02",
    title: "SOURCE OS",
    category: "WEB DEVELOPMENT",
    year: "2026",
    client: "Source Cloud Inc.",
    image: "/projects/project-2.svg",
    description: "Next.js 16 cloud platform engineered for developer productivity.",
  },
  {
    id: "03",
    title: "AQUA LABS",
    category: "BRANDING",
    year: "2025",
    client: "Aqua Ventures",
    image: "/projects/project-3.svg",
    description: "Complete visual identity, logo system, and custom typography.",
  },
  {
    id: "04",
    title: "PURE AUDIO",
    category: "DIGITAL MARKETING",
    year: "2025",
    client: "Pure Sound Co.",
    image: "/projects/project-4.svg",
    description: "Interactive sound wave experience and campaign strategy.",
  },
  {
    id: "05",
    title: "FLOW MATRIX",
    category: "UI/UX DESIGN",
    year: "2025",
    client: "Matrix Systems",
    image: "/projects/project-5.svg",
    description: "Enterprise design system with over 200 brutalist UI components.",
  },
  {
    id: "06",
    title: "RESERVOIR",
    category: "WEB DEVELOPMENT",
    year: "2024",
    client: "Reservoir Luxury",
    image: "/projects/project-6.svg",
    description: "E-commerce platform with 3D product previewing and zero load latency.",
  },
];

const CATEGORIES = ["ALL", "UI/UX DESIGN", "WEB DEVELOPMENT", "BRANDING", "DIGITAL MARKETING"];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const filteredProjects =
    activeCategory === "ALL"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-20 lg:py-28 bg-[#FFFFFF] border-b-4 border-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-12 border-b-4 border-black pb-8 gap-6">
          <div>
            <div className="inline-block bg-[#FFE600] text-black border-2 border-black font-mono font-bold text-xs uppercase px-3 py-1 mb-3">
              // SELECTED WORK
            </div>
            <h2 className="font-mono font-black text-4xl sm:text-6xl text-black uppercase tracking-tighter">
              FEATURED PROJECTS
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`font-mono text-xs sm:text-sm font-black uppercase px-4 py-2 border-2 border-black transition-all ${
                  activeCategory === cat
                    ? "bg-[#FFE600] text-black shadow-brutal"
                    : "bg-white text-black hover:bg-black hover:text-white"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Projects Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.15 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  duration: 0.45,
                  delay: (index % 3) * 0.08,
                  ease: [0.215, 0.61, 0.355, 1],
                }}
                className="group relative bg-white border-4 border-black overflow-hidden shadow-brutal hover:-translate-x-2 hover:-translate-y-2 hover:shadow-[12px_12px_0px_#000000] transition-all duration-300 ease-out"
              >
                {/* Thumbnail Image Container */}
                <div className="relative aspect-[4/3] w-full border-b-4 border-black overflow-hidden bg-black">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/90 opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-6 flex flex-col justify-between text-white">
                    <div className="flex justify-between items-start">
                      <span className="bg-[#FFE600] text-black font-mono font-black text-xs px-2.5 py-1 border border-black uppercase">
                        {project.category}
                      </span>
                      <ArrowUpRight className="w-8 h-8 text-[#FFE600]" />
                    </div>

                    <div>
                      <p className="font-mono text-sm text-[#FFE600] font-bold mb-2">
                        CLIENT: {project.client} // {project.year}
                      </p>
                      <p className="font-sans text-sm font-medium text-white leading-snug">
                        {project.description}
                      </p>
                    </div>

                    <div className="pt-2 border-t border-white/20">
                      <span className="font-mono text-xs font-black uppercase text-[#FFE600] inline-flex items-center gap-1">
                        VIEW CASE STUDY <ExternalLink className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Bottom Details */}
                <div className="p-5 flex items-center justify-between bg-white group-hover:bg-[#FFE600] transition-colors">
                  <div>
                    <span className="font-mono text-xs font-bold text-black uppercase block mb-0.5">
                      {project.category} // {project.year}
                    </span>
                    <h3 className="font-mono font-black text-xl text-black uppercase tracking-tight">
                      {project.title}
                    </h3>
                  </div>

                  <span className="font-mono font-black text-sm border-2 border-black px-2 py-1 bg-white group-hover:bg-black group-hover:text-[#FFE600] transition-colors">
                    {project.id}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
