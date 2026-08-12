"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRouter } from "next/navigation";
import { fetchSystemSettings } from "@/hooks/api";
import { ArrowRight, Download, Sparkles, ArrowLeft } from "lucide-react";

const stats = [
  { value: "1,200+", label: "Participants" },
  { value: "₹20,000", label: "Prize Pool" },
  { value: "25+", label: "Countries" },
  { value: "18+", label: "Media Partners" },
];

const PageOne = () => {
  const router = useRouter();
  const [isRegOpen, setIsRegOpen] = useState(false);
  const sectionRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  useEffect(() => {
    fetchSystemSettings()
      .then((s) => setIsRegOpen(s?.registrationOpen ?? false))
      .catch(() => {});
  }, []);

  const handleCTA = () => router.push(isRegOpen ? "/register" : "/featured/socialhub");
  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = "/assets/competitions/socialhub/Brief.pdf";
    a.download = "Brief-social-hub-2.pdf";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <section
      ref={sectionRef}
      className="relative bg-white overflow-hidden"
      style={{ minHeight: "100svh", display: "flex", flexDirection: "column" }}
    >
      {/* ── Very subtle blue gradient top-right ── */}
      <div
        className="absolute top-0 right-0 w-[55vw] h-[70vh] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 90% 0%, rgba(219,234,254,0.65) 0%, transparent 65%)",
        }}
      />

      {/* ── Main layout ── */}
      <div className="flex-1 flex flex-col max-w-7xl mx-auto w-full px-5 sm:px-8 md:px-12 lg:px-24">

        {/* ── Top label bar ── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center gap-3 pt-10 md:pt-16 mb-10 md:mb-12"
        >
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-slate-400">
            Architecture Competition
          </span>
          <div className="h-px flex-1 bg-slate-100" />
          <span className="text-[10px] font-bold tracking-[0.3em] uppercase text-blue-600">
            Season 2.0
          </span>
        </motion.div>

        {/* ── Two-column content ── */}
        <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-14 items-center">

          {/* Left — Editorial Text */}
          <div className="flex flex-col order-2 lg:order-1">

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
              className="font-bold tracking-tight text-slate-900 leading-[1.02] mb-6"
              style={{ fontSize: "clamp(3rem, 6.5vw, 5.5rem)" }}
            >
              The Social
              <br />
              <span
                className="relative"
                style={{
                  background: "linear-gradient(135deg, #1d4ed8, #3b82f6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Hub 2.0
              </span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="origin-left h-px w-14 bg-slate-200 mb-6"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="text-slate-600 text-base md:text-lg leading-relaxed max-w-sm mb-2"
            >
              Design inclusive, dynamic community spaces that foster
              interaction, cultural exchange, and growth.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
              className="text-slate-400 text-sm leading-relaxed max-w-sm mb-10"
            >
              Reimagine spaces where people connect, learn, and share — through
              education, heritage, spirituality, or public engagement.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap gap-3"
            >
              <button
                onClick={handleCTA}
                className="group inline-flex items-center gap-2.5 h-12 px-7 text-sm font-semibold text-white rounded-xl bg-slate-900 hover:bg-blue-700 transition-all duration-300 shadow-sm hover:shadow-[0_6px_24px_rgba(37,99,235,0.3)] hover:-translate-y-0.5"
              >
                {isRegOpen ? "Register Now" : "View Winners"}
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button
                onClick={handleDownload}
                className="group inline-flex items-center gap-2.5 h-12 px-7 text-sm font-semibold text-slate-700 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 transition-all duration-300 hover:-translate-y-0.5"
              >
                <Download className="w-4 h-4 text-slate-400" />
                Download Brief
              </button>
            </motion.div>
          </div>

          {/* Right — Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="relative order-1 lg:order-2 flex justify-center items-center"
          >
            {/* Background shape */}
            <div
              className="absolute inset-0 rounded-3xl pointer-events-none"
              style={{
                background: "radial-gradient(ellipse at 60% 40%, rgba(219,234,254,0.6) 0%, transparent 70%)",
              }}
            />

            {/* Image wrapper */}
            <div className="relative w-full max-w-[480px]">
              <motion.img
                style={{ y: imgY }}
                src="/assets/competitions/socialhub/1.svg"
                alt="Social Hub 2.0"
                className="w-full object-contain"
                style={{ maxHeight: "min(48vh, 420px)" }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PageOne;
