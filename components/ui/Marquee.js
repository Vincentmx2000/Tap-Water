"use client";

import React from "react";
import { motion } from "framer-motion";

const DEFAULT_ITEMS = [
  "UI/UX DESIGN",
  "WEB DEVELOPMENT",
  "BRAND IDENTITY",
  "DIGITAL MARKETING",
  "STRAIGHT FROM THE SOURCE",
  "BRUTALIST ARCHITECTURE",
  "HIGH PERFORMANCE APPS",
  "PRODUCT STRATEGY",
];

export default function Marquee({ items = DEFAULT_ITEMS, bgColor = "bg-[#FFE600]" }) {
  // Quadruple items to guarantee no gap during looping
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className={`w-full overflow-hidden border-y-4 border-black ${bgColor} py-3 select-none`}>
      <motion.div
        className="flex whitespace-nowrap items-center font-mono font-black text-lg md:text-xl uppercase tracking-wider text-black"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 28,
        }}
      >
        {repeated.map((item, idx) => (
          <div key={idx} className="flex items-center gap-6 mx-4 shrink-0">
            <span>{item}</span>
            <span className="text-black font-black text-2xl leading-none">★</span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
