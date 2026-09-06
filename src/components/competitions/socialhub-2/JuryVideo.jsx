"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Play, X } from "lucide-react";

// Jury session video ID from Season 1.0
const VIDEO_ID = "OCSXf1m_WH8";

export default function JuryVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <section id="jury-video" className="relative bg-[#f5f3ee] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 py-20 sm:py-28">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-stone-300/70 mb-14"
        >
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-500 mb-3">
              Season 1.0 — Jury Session Recording
            </p>
            <h2 className="text-[clamp(2rem,5vw,4rem)] font-black tracking-[-0.04em] text-slate-900 leading-none">
              Watch the Jury
            </h2>
          </div>
          <p className="text-stone-500 text-sm max-w-md leading-relaxed font-light">
            The full jury critique session from Season 1.0 — hear how the international panel evaluated community impact, sustainability, and spatial logic.
          </p>
        </motion.div>

        {/* Centered video embed */}
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative w-full aspect-video bg-[#061a12] rounded-xl overflow-hidden shadow-2xl border border-stone-300/60"
          >
            {/* Thumbnail / play overlay */}
            {!playing ? (
              <div
                className="absolute inset-0 flex flex-col items-center justify-center group cursor-pointer"
                onClick={() => setPlaying(true)}
              >
                {/* Background thumbnail via YouTube */}
                <img
                  src={`https://img.youtube.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
                  alt="Jury Session Thumbnail"
                  className="absolute inset-0 w-full h-full object-cover opacity-75 group-hover:opacity-90 group-hover:scale-[1.02] transition-all duration-500"
                  onError={(e) => {
                    e.target.src = `https://img.youtube.com/vi/${VIDEO_ID}/hqdefault.jpg`;
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#061a12]/90 via-[#061a12]/30 to-transparent" />

                {/* Play button */}
                <motion.button
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative z-10 rounded-full bg-white/20 backdrop-blur-md border border-white/40 flex items-center justify-center hover:bg-emerald-600 transition-colors shadow-xl"
                  style={{ width: "5.5rem", height: "5.5rem" }}
                >
                  <Play className="w-8 h-8 text-white fill-white ml-1" />
                </motion.button>

                {/* Label */}
                <div className="relative z-10 mt-5 text-center px-4">
                  <p className="text-xs font-mono uppercase tracking-[0.2em] text-emerald-300">
                    Live Evaluation Session
                  </p>
                  <p className="text-white font-bold text-base sm:text-lg mt-1 tracking-tight">
                    The Social Hub 1.0 — Jury Feedback &amp; Critique
                  </p>
                </div>
              </div>
            ) : (
              <>
                <iframe
                  className="absolute inset-0 w-full h-full"
                  src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`}
                  title="Social Hub 1.0 Jury Session"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
                <button
                  onClick={() => setPlaying(false)}
                  className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-black/60 hover:bg-black/90 text-white flex items-center justify-center transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </>
            )}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
