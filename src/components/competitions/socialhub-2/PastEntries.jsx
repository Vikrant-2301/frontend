"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Eye, Trophy, Award, Medal, X } from "lucide-react";

function FadeLine({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SlideWords({ text, className }) {
  return (
    <motion.h2
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } } }}
    >
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.22em] last:mr-0">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", opacity: 0 },
              visible: { y: 0, opacity: 1, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
            }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

const winners = [
  {
    rank: "1st",
    title: "First Prize",
    icon: Trophy,
    bg: "bg-amber-50",
    border: "border-amber-100",
    iconColor: "text-amber-600",
    iconBg: "bg-amber-100",
    labelColor: "text-amber-700",
    images: [
      "/assets/competitions/socialhub/winner/w1.png",
      "/assets/competitions/socialhub/winner/w1-2.png",
      "/assets/competitions/socialhub/winner/w1-3.png",
    ],
  },
  {
    rank: "2nd",
    title: "Second Prize",
    icon: Award,
    bg: "bg-slate-50",
    border: "border-slate-100",
    iconColor: "text-slate-500",
    iconBg: "bg-slate-100",
    labelColor: "text-slate-600",
    images: [
      "/assets/competitions/socialhub/winner/w2.png",
      "/assets/competitions/socialhub/winner/w2-2.png",
      "/assets/competitions/socialhub/winner/w2-3.png",
    ],
  },
  {
    rank: "3rd",
    title: "Third Prize",
    icon: Medal,
    bg: "bg-orange-50",
    border: "border-orange-100",
    iconColor: "text-orange-600",
    iconBg: "bg-orange-100",
    labelColor: "text-orange-700",
    images: [
      "/assets/competitions/socialhub/winner/w3.png",
      "/assets/competitions/socialhub/winner/w3-2.png",
      "/assets/competitions/socialhub/winner/w3-3.png",
    ],
  },
];

const shortlisted = [
  { id: "s1", img: "/assets/competitions/socialhub/winner/s1.png" },
  { id: "s2", img: "/assets/competitions/socialhub/winner/s2.png" },
  { id: "s3", img: "/assets/competitions/socialhub/winner/s3.png" },
  { id: "s4", img: "/assets/competitions/socialhub/winner/s4.png" },
  { id: "s5", img: "/assets/competitions/socialhub/winner/s5.png" },
  { id: "s6", img: "/assets/competitions/socialhub/winner/s6.png" },
];

const PastEntries = () => {
  const [lightbox, setLightbox] = useState(null);

  return (
    <section className="relative py-20 md:py-28 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-slate-100" />

      {/* Blue tint left */}
      <div
        className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(219,234,254,0.4) 0%, transparent 70%)",
        }}
      />

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={() => setLightbox(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="relative max-w-4xl w-full max-h-[85vh] rounded-2xl overflow-hidden bg-white shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={lightbox}
                alt="Winner entry"
                width={1200}
                height={800}
                className="w-full h-full object-contain"
              />
              <button
                onClick={() => setLightbox(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white border border-slate-200 shadow-md flex items-center justify-center hover:bg-slate-50 transition-colors"
              >
                <X className="w-4 h-4 text-slate-600" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        {/* Header */}
        <FadeLine className="mb-3">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.26em] uppercase text-blue-700">
              Previous Season
            </span>
          </div>
        </FadeLine>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-end pb-12 border-b border-slate-100 mb-12">
          <SlideWords
            text="Social Hub 1.0 Winners"
            className="text-[clamp(1.75rem,3.8vw,3rem)] font-bold tracking-tight text-slate-900 leading-[1.15]"
          />
          <div className="flex items-end justify-between gap-6">
            <FadeLine delay={0.15} className="text-slate-500 text-sm leading-relaxed flex-1">
              Explore the winning designs from the first edition. These projects
              set the benchmark for community-centric architecture.
            </FadeLine>
            <FadeLine delay={0.2}>
              <Link
                href="/featured/socialhub"
                className="group hidden md:inline-flex items-center gap-2 text-xs font-semibold text-slate-700 bg-slate-100 px-5 py-2.5 rounded-xl hover:bg-blue-50 hover:text-blue-700 transition-all duration-300 whitespace-nowrap flex-shrink-0"
              >
                View All
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-300" />
              </Link>
            </FadeLine>
          </div>
        </div>

        {/* Winners Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          {winners.map((winner, i) => (
            <motion.div
              key={winner.rank}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group rounded-2xl border border-slate-100 bg-white overflow-hidden hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)] hover:border-blue-100 transition-all duration-500 hover:-translate-y-1 cursor-pointer"
              onClick={() => setLightbox(winner.images[0])}
            >
              {/* Badge row */}
              <div className={`flex items-center justify-between px-4 py-3 ${winner.bg} border-b ${winner.border}`}>
                <div className="flex items-center gap-2">
                  <div className={`w-7 h-7 rounded-lg ${winner.iconBg} flex items-center justify-center`}>
                    <winner.icon className={`w-3.5 h-3.5 ${winner.iconColor}`} />
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-[0.18em] ${winner.labelColor}`}>
                    {winner.title}
                  </span>
                </div>
                <Eye className="w-3.5 h-3.5 text-slate-400 group-hover:text-blue-500 transition-colors duration-300" />
              </div>

              {/* Main image */}
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100 mx-3 mt-3 rounded-xl">
                <Image
                  src={winner.images[0]}
                  alt={`${winner.rank} Prize Winner`}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Thumbnail row */}
              <div className="p-3 grid grid-cols-2 gap-2">
                {winner.images.slice(1).map((img, j) => (
                  <div
                    key={j}
                    className="relative aspect-[3/2] rounded-lg overflow-hidden bg-slate-100 cursor-pointer"
                    onClick={(e) => {
                      e.stopPropagation();
                      setLightbox(img);
                    }}
                  >
                    <Image
                      src={img}
                      alt={`${winner.rank} Prize Detail ${j + 1}`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Honorable Mentions */}
        <FadeLine>
          <div className="flex items-center gap-4 mb-6">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-[0.14em] whitespace-nowrap">
              Honorable Mentions
            </h3>
            <div className="flex-1 h-px bg-slate-100" />
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
            {shortlisted.map((entry, i) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className="group relative aspect-square rounded-xl overflow-hidden bg-slate-100 border border-slate-100 hover:border-blue-200 hover:shadow-[0_4px_20px_rgba(0,0,0,0.08)] cursor-pointer transition-all duration-300"
                onClick={() => setLightbox(entry.img)}
              >
                <Image
                  src={entry.img}
                  alt="Shortlisted Entry"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-2">
                  <Eye className="w-3.5 h-3.5 text-white" />
                </div>
              </motion.div>
            ))}
          </div>
        </FadeLine>

        {/* Mobile CTA */}
        <div className="mt-8 md:hidden text-center">
          <Link
            href="/featured/socialhub"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-700 bg-slate-100 px-6 py-3 rounded-xl hover:bg-blue-50 hover:text-blue-700 transition-all duration-300"
          >
            View All Entries
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-300" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default PastEntries;
