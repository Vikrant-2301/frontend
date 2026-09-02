"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRouter } from "next/navigation";
import { fetchSystemSettings } from "@/hooks/api";
import { ArrowUpRight, Download } from "lucide-react";

const PageOne = () => {
  const router = useRouter();
  const [isRegOpen, setIsRegOpen] = useState(false);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const subtitleY = useTransform(scrollYProgress, [0, 1], ["0%", "10%"]);

  useEffect(() => {
    fetchSystemSettings()
      .then((s) => setIsRegOpen(s?.registrationOpen ?? false))
      .catch(() => {});
  }, []);

  const handleCTA = () => router.push(isRegOpen ? "/register" : "/featured/socialhub");
  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = "/Social Hub 2.0 Draft brief.pdf";
    a.download = "The_Social_Hub_2.0_Brief.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100svh] flex flex-col bg-[#f5f3ee] text-slate-900 overflow-hidden"
      style={{ paddingTop: "var(--navbar-height, 80px)" }}
    >
      {/* Subtle grain texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: "repeat",
          backgroundSize: "128px",
        }}
      />

      {/* Thin horizontal rule at very top below nav */}
      <div className="w-full h-px bg-stone-300/60" />

      {/* Main hero body */}
      <div className="flex-1 flex flex-col max-w-[1400px] mx-auto w-full px-6 sm:px-10 md:px-16 lg:px-24">

        {/* Eyebrow line */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex items-center justify-between pt-10 sm:pt-14 pb-8 border-b border-stone-300/70"
        >
          <div className="flex items-center gap-6 text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-stone-500">
            <span>Architecture Competition</span>
            <span className="hidden sm:block w-10 h-px bg-stone-400" />
            <span className="hidden sm:block">Reimagining Community Spaces</span>
          </div>
          <div className="text-[11px] sm:text-xs font-mono uppercase tracking-[0.18em] text-stone-500">
            Kapurthala-Hoshiarpur &amp; Chandigarh Chapter
          </div>
        </motion.div>

        {/* Massive title — the design itself */}
        <div className="flex-1 flex flex-col justify-center py-12 sm:py-16 lg:py-20">
          <motion.div style={{ y: titleY }}>
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="text-[clamp(3.5rem,10vw,9.5rem)] font-black leading-[0.93] tracking-[-0.045em] text-slate-900"
            >
              The Social<br />
              <span
                style={{ WebkitTextStroke: "2px #064e3b", color: "transparent" }}
                className="font-black"
              >
                Hub
              </span>{" "}
              <span className="text-[#064e3b]">2.0</span>
            </motion.h1>
          </motion.div>

          {/* Sub content — editorial split */}
          <motion.div
            style={{ y: subtitleY }}
            className="mt-10 sm:mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-end"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="lg:col-span-6"
            >
              <p className="text-xs font-mono uppercase tracking-[0.22em] text-emerald-800 font-semibold mb-2.5">
                From museums to memorials, craft a place that unites and inspires!
              </p>
              <p className="text-base sm:text-lg text-stone-600 leading-[1.65] font-light max-w-xl">
                Design transformative socio-cultural spaces rooted in{" "}
                <span className="text-slate-900 font-medium">heritage, community memory, and sustainable architecture</span>{" "}
                — creating an active dialogue between the past, present, and future.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="lg:col-span-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-8"
            >
              {/* Stats row — inline, no cards */}
              <div className="flex gap-8 sm:gap-10">
                {[
                  { val: "₹20K", label: "Prize Pool" },
                  { val: "1–4", label: "Team Size" },
                  { val: "6", label: "Global Jury" },
                ].map((s) => (
                  <div key={s.val}>
                    <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none">
                      {s.val}
                    </div>
                    <div className="text-[11px] sm:text-xs font-mono uppercase tracking-widest text-stone-500 mt-1.5">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* CTA buttons — minimal */}
              <div className="flex items-center gap-4">
                <button
                  onClick={handleCTA}
                  className="group inline-flex items-center gap-2 px-6 py-3.5 bg-[#064e3b] text-white text-sm font-semibold rounded-full hover:bg-[#043d2e] transition-all duration-300 shadow-sm"
                >
                  <span>{isRegOpen ? "Register Now" : "Register Now"}</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </button>
                <button
                  onClick={handleDownload}
                  className="group inline-flex items-center gap-2 px-6 py-3.5 border border-stone-400 text-stone-700 text-sm font-semibold rounded-full hover:border-slate-700 hover:text-slate-900 transition-all duration-300"
                >
                  <Download className="w-4 h-4" />
                  <span>Brief PDF</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Bottom strip — full-width metadata bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="border-t border-stone-300/70"
      >
        <div className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 py-4 flex flex-wrap items-center gap-x-10 gap-y-2 text-[11px] font-mono uppercase tracking-[0.18em] text-stone-400">
          <span>Open to All UG &amp; PG Students</span>
          <span className="hidden sm:block w-1 h-1 rounded-full bg-stone-400" />
          <span>1 to 4 Per Team + Optional Faculty Mentor</span>
          <span className="hidden sm:block w-1 h-1 rounded-full bg-stone-400" />
          <span>2 × A1 Sheets · PDF (Max 50MB)</span>
          <span className="hidden sm:block w-1 h-1 rounded-full bg-stone-400" />
          <span>Exclusive Live Webinar Included</span>
          <span className="hidden lg:block w-1 h-1 rounded-full bg-stone-400" />
          <span className="hidden lg:block text-[#064e3b]">Season 2.0 · 2026</span>
        </div>
      </motion.div>
    </section>
  );
};

export default PageOne;
