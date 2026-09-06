"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowUpRight } from "lucide-react";

const winners = [
  {
    rank: "01",
    label: "First Prize",
    title: "Neel Aniruddha Nafrey, Hussain Muffadel Zaveri",
    team: "Rachna Sansad Academy Of Architecture",
    summary: "The first prize-winning entry recognized for its innovative approach to reimagining inclusive community spaces.",
    images: [
      "/assets/competitions/socialhub/winner/w1.png",
      "/assets/competitions/socialhub/winner/w1-2.png",
      "/assets/competitions/socialhub/winner/w1-3.png",
    ],
  },
  {
    rank: "02",
    label: "Second Prize",
    title: "Laya Mariya Jose",
    team: "School of Planning and Architecture, New Delhi",
    summary: "A design combining creativity and strong architectural solutions for dynamic social environments.",
    images: [
      "/assets/competitions/socialhub/winner/w2.png",
      "/assets/competitions/socialhub/winner/w2-2.png",
      "/assets/competitions/socialhub/winner/w2-3.png",
    ],
  },
  {
    rank: "03",
    label: "Third Prize",
    title: "Akanksha Dulloo",
    team: "School of Planning and Architecture, Delhi",
    summary: "An outstanding design project that demonstrated exceptional spatial understanding and social sensitivity.",
    images: [
      "/assets/competitions/socialhub/winner/w3.png",
      "/assets/competitions/socialhub/winner/w3-2.png",
      "/assets/competitions/socialhub/winner/w3-3.png",
    ],
  },
];

const shortlisted = [
  { id: "s1", title: "Tharanya Shree",                           img: "/assets/competitions/socialhub/winner/s1.png" },
  { id: "s2", title: "Kadambari Jathar",                         img: "/assets/competitions/socialhub/winner/s2.png" },
  { id: "s3", title: "Eekshitha S, Bhavya Nama, Eshikka Babu",  img: "/assets/competitions/socialhub/winner/s3.png" },
  { id: "s4", title: "Ishita, Rashi, Sneha, Gauri",              img: "/assets/competitions/socialhub/winner/s4.png" },
  { id: "s5", title: "Priy Ranjan Yadav",                        img: "/assets/competitions/socialhub/winner/s5.png" },
  { id: "s6", title: "Pihu Diwan",                              img: "/assets/competitions/socialhub/winner/s6.png" },
];

const PastEntries = () => {
  const [lightbox, setLightbox] = useState(null);
  const [thumbs, setThumbs] = useState({ 0: 0, 1: 0, 2: 0 });

  return (
    <section id="winners" className="relative bg-[#f5f3ee] overflow-hidden">
      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.93, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.93, opacity: 0 }}
              className="relative max-w-5xl w-full max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-full h-[80vh]">
                <Image src={lightbox} alt="Entry Sheet" fill className="object-contain" />
              </div>
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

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
              Season 1.0 Archive
            </p>
            <h2 className="text-[clamp(2rem,5vw,4rem)] font-black tracking-[-0.04em] text-slate-900 leading-none">
              Winners Gallery
            </h2>
          </div>
          <Link
            href="/featured/socialhub"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#064e3b] hover:text-[#043d2e] transition-colors"
          >
            <span>Full Exhibition</span>
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </motion.div>

        {/* Winners: editorial image-first, no card borders */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 sm:gap-12 mb-20">
          {winners.map((w, cardIndex) => {
            const activeImg = w.images[thumbs[cardIndex] || 0];
            return (
              <motion.div
                key={w.rank}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: cardIndex * 0.1 }}
                className="flex flex-col"
              >
                {/* Main image — full bleed, no border radius box */}
                <div
                  className="relative w-full aspect-[4/3] overflow-hidden bg-stone-200 cursor-pointer mb-4 group"
                  onClick={() => setLightbox(activeImg)}
                >
                  <Image
                    src={activeImg}
                    alt={w.title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                </div>

                {/* Thumbnail strip */}
                <div className="grid grid-cols-3 gap-1.5 mb-5">
                  {w.images.map((img, ti) => (
                    <button
                      key={ti}
                      onClick={() => setThumbs((p) => ({ ...p, [cardIndex]: ti }))}
                      className={`relative aspect-[3/2] overflow-hidden transition-opacity ${
                        (thumbs[cardIndex] || 0) === ti ? "opacity-100 ring-1 ring-[#064e3b]" : "opacity-40 hover:opacity-70"
                      }`}
                    >
                      <Image src={img} alt={`Sheet ${ti + 1}`} fill className="object-cover" />
                    </button>
                  ))}
                </div>

                {/* Info */}
                <div className="border-t border-stone-300/70 pt-4">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-[11px] font-mono text-stone-400 tracking-widest">{w.rank}</span>
                    <span className="text-[11px] font-mono text-[#064e3b] uppercase tracking-widest">{w.label}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-0.5">{w.title}</h3>
                  <p className="text-[11px] font-mono text-stone-400 uppercase tracking-wider mb-3">{w.team}</p>
                  <p className="text-xs text-stone-500 font-light leading-relaxed">{w.summary}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Honorable Mentions — minimal grid, no surrounding box */}
        <div className="border-t border-stone-300/70 pt-14">
          <div className="flex items-end justify-between gap-6 mb-8">
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-500">
              Honorable Mentions &amp; Shortlist
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {shortlisted.map((item) => (
              <div
                key={item.id}
                onClick={() => setLightbox(item.img)}
                className="group relative aspect-[4/3.5] overflow-hidden bg-stone-200 cursor-pointer"
              >
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors" />
                <div className="absolute bottom-0 left-0 right-0 p-2 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-[9px] font-bold text-white leading-tight">{item.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default PastEntries;
