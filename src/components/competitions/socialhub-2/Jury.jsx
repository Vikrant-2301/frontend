"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const juryData = [
  {
    name: "Ar. Utsav Kamboj",
    image: "/assets/competitions/jury/UTSAV.jpg",
    firm: "Archea & Upscale Architects",
    role: "Principal Jury · Founder",
    quote: "Architecture is the silent conversation between physical structure and human emotion.",
  },
  {
    name: "Ar. Ruchipurna Jena",
    image: "/assets/competitions/jury/RUCHIPURNA.jpg",
    firm: "Prakriti Architects",
    role: "Principal Architect",
    quote: "True community architecture thrives when it breathes with the surrounding natural ecosystem.",
  },
  {
    name: "Ar. Jeet Kumar Gupta",
    image: "/assets/competitions/jury/Jeet Kumar.jpg",
    firm: "Former Chief Town Planner, Punjab",
    role: "Director · Urban Planner",
    quote: "Public spaces are the living rooms of a city — they shape civic pride and collective memory.",
  },
];

const JuryMember = ({ member, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: index * 0.12 }}
    className="flex flex-col"
  >
    {/* Photo — full bleed, portrait aspect */}
    <div className="relative w-full aspect-[3/4] overflow-hidden bg-stone-200 mb-5">
      <Image
        src={member.image}
        alt={member.name}
        fill
        className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
      />
    </div>

    {/* Identity */}
    <div className="border-t border-stone-300/70 pt-4">
      <h3 className="text-base font-bold text-slate-900 mb-0.5">{member.name}</h3>
      <p className="text-[11px] font-mono text-stone-500 uppercase tracking-wider mb-3">{member.role}</p>
      <p className="text-xs text-stone-500 font-light italic leading-relaxed">"{member.quote}"</p>
    </div>
  </motion.div>
);

export const Jury = () => {
  return (
    <section id="jury" className="relative bg-[#f5f3ee] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 py-20 sm:py-28">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-stone-300/70 mb-14"
        >
          <h2 className="text-[clamp(2rem,5vw,4rem)] font-black tracking-[-0.04em] text-slate-900 leading-none">
            Jury Panel
          </h2>
          <p className="text-stone-500 text-sm max-w-xs leading-relaxed font-light">
            Acclaimed architects, educators, and sustainability experts. Blind evaluation of all entries.
          </p>
        </motion.div>

        {/* Desktop grid */}
        <div className="hidden lg:grid grid-cols-3 gap-10">
          {juryData.map((m, i) => (
            <JuryMember key={i} member={m} index={i} />
          ))}
        </div>

        {/* Mobile swiper */}
        <div className="lg:hidden">
          <Swiper
            spaceBetween={20}
            slidesPerView={1.1}
            centeredSlides
            loop
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            modules={[Autoplay]}
          >
            {juryData.map((m, i) => (
              <SwiperSlide key={i}>
                <JuryMember member={m} index={0} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </section>
  );
};
