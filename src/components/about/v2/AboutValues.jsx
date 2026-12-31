"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import LazyImage from "@/components/ui/lazy-image";

const VALUES = [
  {
    idx: "01",
    title: "Radical Openness",
    body: "No gatekeeping and no paywalls. Lifetime free portfolios and open publications for every student and emerging architect.",
  },
  {
    idx: "02",
    title: "Design Excellence",
    body: "Real-world architectural briefs evaluated by respected international juries across sustainability, urbanism, and craft.",
  },
  {
    idx: "03",
    title: "Unfiltered Vision",
    body: "A stage for daring, experimental spatial ideas—rewarding originality and rigor over institutional prestige.",
  },
  {
    idx: "04",
    title: "Lasting Community",
    body: "Peer critiques, studio friendships, and career-long collaborations that outlast any single competition cycle.",
  },
];

export default function AboutValues() {
  const frameRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section className="relative bg-slate-50 text-slate-900 py-20 sm:py-24 md:py-32 overflow-hidden border-b border-slate-200/80">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(15,23,42,1) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Values Grid */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div className="mb-10">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 mb-5">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-700">
                  Core Principles
                </span>
              </div>
              <h2 className="text-[clamp(1.9rem,3.6vw,3rem)] font-semibold tracking-tight leading-[1.1] text-slate-900">
                Great design has{" "}
                <span className="text-slate-400 font-normal">no zip code.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                We build open systems where the strength of an idea—not the prestige of
                its origin—determines how far it travels.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {VALUES.map((v, i) => (
                <motion.div
                  key={v.idx}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className="group relative rounded-2xl border border-slate-200/90 bg-white p-6 hover:border-blue-300 hover:shadow-[0_14px_34px_-12px_rgba(37,99,235,0.16)] transition-all duration-300"
                >
                  <span className="text-[11px] font-mono font-semibold text-blue-600 tracking-[0.2em]">
                    {v.idx}
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-slate-900">
                    {v.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-[13px] text-slate-500 leading-relaxed">
                    {v.body}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Parallax Vision Frame */}
          <motion.div
            ref={frameRef}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative rounded-3xl overflow-hidden border border-slate-200 bg-[#02091a] min-h-[380px]"
          >
            <motion.div style={{ y }} className="absolute inset-0 w-full h-[116%] -top-[8%]">
              <LazyImage
                src="/assets/ui/vision.png"
                alt="DiscoverArch architectural vision"
                wrapperClassName="w-full h-full"
                className="w-full h-full object-cover saturate-0 opacity-60 contrast-110"
                skeletonClassName="bg-slate-900"
              />
            </motion.div>
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(2,9,26,0.15) 0%, rgba(2,9,26,0.92) 100%)",
              }}
            />

            <div className="relative z-10 flex flex-col justify-between h-full p-7 sm:p-8">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-blue-300">
                  Established
                </span>
                <span className="text-4xl font-semibold text-white/25 tabular-nums">
                  2022
                </span>
              </div>

              <div className="rounded-2xl border border-white/15 bg-white/[0.08] backdrop-blur-xl p-5">
                <p className="text-white text-sm sm:text-base italic leading-relaxed">
                  &ldquo;Open the doors. Elevate the talent. Repeat.&rdquo;
                </p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="w-4 h-px bg-blue-400" />
                  <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-300">
                    Core Philosophy
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
