"use client";

import React, { useRef, useEffect } from "react";

const items = [
  "₹20,000 Total Prize Pool",
  "6 Renowned Global Jury Members",
  "Exclusive Live Sustainable Design Webinar",
  "Kapurthala-Hoshiarpur & Chandigarh Chapter Support",
  "Open to UG & PG Students Worldwide",
  "1 to 4 Members + Optional Faculty Mentor",
  "2 × A1 Sheet Submission · Max 50MB",
  "10 Honourable Mentions & Top 50 Shortlist",
  "Verified Digital Participation Certificates",
  "Season 2.0 — Reimagining Community Spaces",
];

// Duplicate for seamless loop
const ticker = [...items, ...items];

export default function MarqueeTicker() {
  return (
    <div className="relative bg-[#064e3b] py-3.5 overflow-hidden border-y border-emerald-800/60 select-none">
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to right, #064e3b, transparent)" }} />
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-16 z-10 pointer-events-none"
        style={{ background: "linear-gradient(to left, #064e3b, transparent)" }} />

      <div
        className="flex items-center whitespace-nowrap"
        style={{
          animation: "marquee-scroll 40s linear infinite",
        }}
      >
        {ticker.map((item, i) => (
          <div key={i} className="inline-flex items-center gap-5 mx-0">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-emerald-200/70">
              {item}
            </span>
            <span className="text-emerald-500/50 px-5">·</span>
          </div>
        ))}
      </div>

      <style jsx global>{`
        @keyframes marquee-scroll {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
