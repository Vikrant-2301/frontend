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

  const handleCTA = () => router.push("/register?competition=socialhub-2");
  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = "/assets/competitions/socialhub-2/the%20social%20hub%20brief%202.0.pdf";
    a.download = "the social hub brief 2.0.pdf";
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
          <div className="flex items-center gap-4">
            <img
              src="/assets/competitions/socialhub-2/socialhub2_logo.png"
              alt="The Social Hub 2.0"
              style={{ height: "44px", width: "auto", objectFit: "contain" }}
            />
          </div>
          <div className="flex items-center gap-3 text-[11px] sm:text-xs font-mono uppercase tracking-[0.2em] text-stone-500">
            <span>Architecture Competition</span>
            <span className="hidden sm:block w-10 h-px bg-stone-400" />
            <span className="hidden sm:block">Reimagining Community Spaces</span>
          </div>
        </motion.div>

        {/* Main hero grid: Left Content, Right Image */}
        <div className="flex-1 flex flex-col justify-center py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            
            {/* Left Column: Title + Subtext + Stats + CTA */}
            <motion.div style={{ y: titleY }} className="lg:col-span-7 flex flex-col">
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="text-[clamp(3rem,8vw,7.5rem)] font-black leading-[0.93] tracking-[-0.04em] text-slate-900"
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

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="mt-6 sm:mt-8 max-w-xl"
              >
                <p className="text-xs font-mono uppercase tracking-[0.22em] text-emerald-800 font-semibold mb-2.5">
                  From museums to memorials, craft a place that unites and inspires!
                </p>
                <p className="text-base sm:text-lg text-stone-600 leading-[1.65] font-light">
                  Design transformative socio-cultural spaces rooted in{" "}
                  <span className="text-slate-900 font-medium">heritage, community memory, and sustainable architecture</span>{" "}
                  — creating an active dialogue between the past, present, and future.
                </p>
              </motion.div>

              {/* Stats & Actions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.55 }}
                className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-8 pt-6 border-t border-stone-300/60"
              >
                {/* Stats row */}
                <div className="flex gap-6 sm:gap-8">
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

                {/* CTA buttons */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleCTA}
                    className="group inline-flex items-center gap-2 px-6 py-3.5 bg-[#064e3b] text-white text-sm font-semibold rounded-full hover:bg-[#043d2e] transition-all duration-300 shadow-sm cursor-pointer"
                  >
                    <span>Register Now</span>
                    <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </button>
                  <button
                    onClick={handleDownload}
                    className="group inline-flex items-center gap-2 px-5 py-3.5 border border-stone-400 text-stone-700 text-sm font-semibold rounded-full hover:border-slate-700 hover:text-slate-900 transition-all duration-300 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>Brief PDF</span>
                  </button>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Column: socialhub2.png visual */}
            <motion.div
              style={{ y: subtitleY }}
              initial={{ opacity: 0, scale: 0.96, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 flex items-center justify-center lg:justify-end"
            >
              <div className="relative w-full max-w-[420px] sm:max-w-[480px] lg:max-w-[520px] aspect-[4/5] sm:aspect-square flex items-center justify-center">
                <img
                  src="/assets/competitions/socialhub-2/socialhub2.png"
                  alt="The Social Hub 2.0 Architectural Concept"
                  className="w-full h-full object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.12)] hover:scale-[1.02] transition-transform duration-500"
                />
              </div>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default PageOne;
