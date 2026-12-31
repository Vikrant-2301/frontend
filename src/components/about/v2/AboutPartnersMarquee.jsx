"use client";

import Image from "next/image";
import { mediaPartners } from "@/data/mediaPartners";

export default function AboutPartnersMarquee() {
  return (
    <section className="relative bg-white py-14 sm:py-16 border-y border-slate-200/80 overflow-hidden">
      <div className="flex items-center justify-center mb-9 px-4">
        <p className="text-slate-400 text-[10px] font-semibold uppercase tracking-[0.34em] text-center">
          Recognised By Global Architecture &amp; Media Leaders
        </p>
      </div>

      <style
        dangerouslySetInnerHTML={{
          __html: `
          @keyframes daPartnersScroll {
            0% { transform: translate3d(0%, 0, 0); }
            100% { transform: translate3d(-50%, 0, 0); }
          }
          .da-partners-track {
            animation: daPartnersScroll 40s linear infinite;
            will-change: transform;
          }
          .da-partners-wrap:hover .da-partners-track {
            animation-play-state: paused;
          }
        `,
        }}
      />

      <div
        className="relative flex overflow-hidden da-partners-wrap"
        style={{
          maskImage:
            "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
          WebkitMaskImage:
            "linear-gradient(90deg, transparent, black 8%, black 92%, transparent)",
        }}
      >
        <div className="flex items-center gap-12 sm:gap-16 md:gap-20 w-max da-partners-track">
          {[...mediaPartners, ...mediaPartners, ...mediaPartners, ...mediaPartners].map(
            (p, i) => (
              <a
                href={p.url || "#"}
                target="_blank"
                rel="noopener noreferrer"
                key={i}
                className="w-16 sm:w-20 md:w-28 flex-shrink-0 opacity-30 hover:opacity-100 grayscale hover:grayscale-0 hover:scale-105 transition-all duration-500 block"
              >
                <Image
                  src={p.src}
                  alt={p.name || "Media partner"}
                  width={140}
                  height={70}
                  loading="lazy"
                  className="object-contain"
                />
              </a>
            )
          )}
        </div>
      </div>
    </section>
  );
}
