"use client";

import React from "react";

export function FaucetIcon({ className = "w-10 h-10" }) {
  return (
    <div className={`relative inline-block ${className}`}>
      {/* Brutalist offset yellow block */}
      <div className="absolute inset-0 bg-[#FFE600] border-2 border-black translate-x-1.5 translate-y-1.5"></div>
      
      {/* Brutalist main white container with black border */}
      <div className="relative bg-white border-2 border-black p-1 flex items-center justify-center h-full">
        <svg
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Faucet Handle (T-bar) */}
          <rect x="35" y="10" width="30" height="8" fill="black" />
          <rect x="46" y="18" width="8" height="12" fill="black" />

          {/* Faucet Main Valve body */}
          <rect x="25" y="30" width="50" height="18" fill="black" />

          {/* Faucet Curved Spout */}
          <path
            d="M 55 48 L 75 48 L 75 68 L 65 68 L 65 56 L 55 56 Z"
            fill="black"
          />

          {/* Water Droplet */}
          <path
            d="M 70 74 C 70 74, 78 84, 78 89 C 78 93.4 74.4 97 70 97 C 65.6 97 62 93.4 62 89 C 62 84, 70 74, 70 74 Z"
            fill="#FFE600"
            stroke="black"
            strokeWidth="3"
          />
        </svg>
      </div>
    </div>
  );
}

export default function Logo({ showTagline = true, size = "normal" }) {
  const isLarge = size === "large";

  return (
    <div className="inline-flex items-center gap-3 select-none group cursor-pointer">
      <FaucetIcon className={isLarge ? "w-16 h-16" : "w-12 h-12"} />
      
      <div className="flex flex-col leading-none">
        <div className="flex flex-col font-black tracking-tighter uppercase font-mono">
          <span className={`text-black font-extrabold ${isLarge ? "text-3xl" : "text-xl"}`}>
            TAP
          </span>
          <span className={`text-[#FFE600] font-black bg-black px-1.5 py-0.5 inline-block border border-black ${isLarge ? "text-3xl" : "text-xl"}`}>
            WATER
          </span>
        </div>
        {showTagline && (
          <span className="text-[10px] font-bold tracking-widest text-black uppercase mt-1 border-t-2 border-black pt-0.5">
            DESIGN AGENCY —
          </span>
        )}
      </div>
    </div>
  );
}
