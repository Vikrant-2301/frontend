"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Play, X } from "lucide-react";

// Replace YOUTUBE_VIDEO_ID with your actual jury session video ID
const VIDEO_ID = "YOUR_YOUTUBE_VIDEO_ID";

// Highlight moments from the jury session — shown as chapters
const chapters = [
  { time: "0:00",  label: "Welcome & Introduction" },
  { time: "3:20",  label: "Design Philosophy Keynote" },
  { time: "11:45", label: "Jury Critique — 1st Place Entry" },
  { time: "24:30", label: "Jury Critique — 2nd & 3rd Place" },
  { time: "38:10", label: "IGBC Sustainability Discussion" },
  { time: "51:00", label: "Award Ceremony & Closing" },
];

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
          <p className="text-stone-500 text-sm max-w-xs leading-relaxed font-light">
            The full jury critique session from Season 1.0 — hear how the panel evaluated community impact, sustainability, and spatial logic.
          </p>
        </motion.div>

        {/* Two-column layout: video + chapters */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

          {/* Video embed */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-8"
          >
            <div className="relative w-full aspect-video bg-[#061a12] overflow-hidden">
              {/* Thumbnail / play overlay */}
              {!playing ? (
                <div className="absolute inset-0 flex flex-col items-center justify-center group cursor-pointer" onClick={() => setPlaying(true)}>
                  {/* Background thumbnail via YouTube */}
                  <img
                    src={`https://img.youtube.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
                    alt="Jury Session Thumbnail"
                    className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-75 transition-opacity duration-500"
                    onError={(e) => { e.target.style.display = "none"; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#061a12] via-transparent to-transparent" />

                  {/* Play button */}
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative z-10 w-18 h-18 sm:w-24 sm:h-24 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center hover:bg-white/20 transition-colors"
                    style={{ width: "5rem", height: "5rem" }}
                  >
                    <Play className="w-7 h-7 text-white fill-white ml-1" />
                  </motion.button>

                  {/* Label */}
                  <div className="relative z-10 mt-5 text-center">
                    <p className="text-xs font-mono uppercase tracking-[0.2em] text-stone-400">
                      Season 1.0 Jury Session
                    </p>
                    <p className="text-white font-semibold text-sm mt-1">
                      Full Critique Recording · ~60 min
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
                    className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/50 hover:bg-black/80 text-white flex items-center justify-center transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          </motion.div>

          {/* Chapters panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-4"
          >
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-500 mb-5">
              Session Chapters
            </p>
            <div className="divide-y divide-stone-300/50">
              {chapters.map((ch, i) => (
                <div key={i} className="flex items-start gap-4 py-3.5 group cursor-default">
                  <span className="text-[11px] font-mono text-stone-400 pt-0.5 w-10 flex-shrink-0">{ch.time}</span>
                  <span className="text-sm text-stone-600 group-hover:text-slate-900 transition-colors font-light leading-snug">
                    {ch.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-stone-300/70">
              <p className="text-xs text-stone-400 font-light leading-relaxed">
                The jury evaluates each entry anonymously. Critiques cover concept depth, green building principles, community impact, and presentation quality.
              </p>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
