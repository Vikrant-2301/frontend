"use client";

import * as React from "react";
import { WarpCarousel, WARP_CAROUSEL_CARDS } from "@/components/ui/warp-carousel";

const statsCards = [
  {
    ...WARP_CAROUSEL_CARDS[0],
    title: "Students\nenrolled",
    value: "5K",
    unit: "+",
    footer: "Across all programmes",
    detail: "ring",
  },
  {
    ...WARP_CAROUSEL_CARDS[1],
    title: "Colleges\nworldwide",
    value: "250",
    unit: "+",
    footer: "Institutions worldwide",
    detail: "cross",
    labels: ["Network", "IN", "INTL"],
  },
  {
    ...WARP_CAROUSEL_CARDS[2],
    title: "Global\ncountries",
    value: "25",
    unit: "+",
    footer: "Global representation",
    detail: "slider",
    labels: ["India", "Global"],
  },
  {
    ...WARP_CAROUSEL_CARDS[3],
    title: "Projects\nfeatured",
    value: "40",
    unit: "+",
    footer: "On the world stage",
    detail: "wave",
  },
];

export default function AboutStats() {
  const [activeIndex, setActiveIndex] = React.useState(0);

  return (
    <section
      aria-label="DiscoverArch Statistics"
      className="relative flex flex-col justify-center py-4 sm:py-6 min-h-[calc(100svh-64px)] overflow-hidden"
      style={{ background: "#02091a" }}
    >
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(29,78,216,0.6), transparent)",
        }}
      />
      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-0 right-0 h-px"
        style={{
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.05), transparent)",
        }}
      />
      {/* Ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div
          className="w-[600px] h-[180px] rounded-full"
          style={{
            background:
              "radial-gradient(ellipse, rgba(29,78,216,0.1) 0%, transparent 70%)",
            filter: "blur(30px)",
          }}
        />
      </div>

      <div className="w-full relative z-10 flex flex-col items-center">
        <div className="h-[clamp(340px,62svh,620px)] sm:h-[clamp(400px,70svh,680px)] w-full">
          <WarpCarousel
            cards={statsCards}
            index={activeIndex}
            onIndexChange={setActiveIndex}
            background="#02091a"
            step={1}
            interval={3.8}
            ariaLabel="DiscoverArch community statistics"
            style={{ width: "100%", height: "100%", minHeight: 340 }}
          />
        </div>

        <div className="mt-3 sm:mt-4 px-3 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5">
          {statsCards.map((card, i) => {
            const active = i === activeIndex;
            return (
              <button
                key={card.title}
                type="button"
                onClick={() => setActiveIndex(i)}
                className={`px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-medium transition-all border ${
                  active
                    ? "bg-white text-slate-950 border-white shadow-sm"
                    : "bg-white/5 text-slate-400 border-white/10 hover:bg-white/10 hover:text-white"
                }`}
              >
                {card.value}
                {card.unit || ""} · {card.title.replace("\n", " ")}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
