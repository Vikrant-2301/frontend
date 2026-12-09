"use client";

import * as React from "react";
import { WarpCarousel, WARP_CAROUSEL_CARDS } from "@/components/ui/warp-carousel";

const DISCOVERARCH_CARDS = [
  {
    ...WARP_CAROUSEL_CARDS[2],
    title: "Architects\n& students",
    value: "5K",
    unit: "+",
    footer: "Verified creators worldwide",
    detail: "ring",
  },
  {
    ...WARP_CAROUSEL_CARDS[0],
    title: "Global\ncountries",
    value: "25",
    unit: "+",
    footer: "International participation",
    detail: "slider",
    labels: ["India", "Global"],
  },
  {
    ...WARP_CAROUSEL_CARDS[1],
    title: "Institutions\n& colleges",
    value: "250",
    unit: "+",
    footer: "Academic design partners",
    detail: "cross",
    labels: ["Network", "IN", "INTL"],
  },
  {
    ...WARP_CAROUSEL_CARDS[3],
    title: "Community\nreach",
    value: "500K",
    unit: "+",
    footer: "Annual design impressions",
    detail: "wave",
  },
];

export function ImpactCarouselSection() {
  const [activeIndex, setActiveIndex] = React.useState(0);

  return (
    <section
      aria-label="DiscoverArch Global Impact"
      className="relative w-full bg-[#030712] py-16 sm:py-20 overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-blue-400/90 mb-3">
            DiscoverArch Ecosystem
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white">
            Built for Architecture&apos;s Next Generation
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-400 max-w-xl mx-auto leading-relaxed">
            Drag, swipe, or click to explore the scale of our global design community.
          </p>
        </div>

        <div className="mx-auto w-full max-w-5xl rounded-3xl overflow-hidden border border-white/10 bg-[#030712] shadow-[0_30px_100px_rgba(0,0,0,0.65)]">
          <div className="h-[420px] sm:h-[480px] md:h-[540px] w-full">
            <WarpCarousel
              cards={DISCOVERARCH_CARDS}
              index={activeIndex}
              onIndexChange={setActiveIndex}
              background="#030712"
              step={1}
              interval={3.8}
              ariaLabel="DiscoverArch community statistics"
              style={{ width: "100%", height: "100%" }}
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {DISCOVERARCH_CARDS.map((card, i) => {
            const active = i === activeIndex;
            return (
              <button
                key={card.title}
                type="button"
                onClick={() => setActiveIndex(i)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all border ${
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

export default ImpactCarouselSection;
