"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const juryData = [
  {
    name: "Ar. Sabeena Khanna",
    role: "Founding Principal",
    firm: "Studio KIA",
    location: "India",
    image: "/assets/competitions/jury/jury_1.svg",
    quote: "Architecture should narrate the essence of its place while shaping transformative human connections.",
  },
  {
    name: "Ar. Palav Dhananjay Desai",
    role: "Assistant Professor",
    firm: "S.V.I.T. , Vasad",
    location: "India",
    image: "/assets/competitions/jury/jury_2.svg",
    quote: "A community space comes alive when it seamlessly bridges generational heritage with modern functionality.",
  },
  {
    name: "Dr. Silvia Covarino",
    role: "Associate Professor",
    firm: "German University Cairo",
    location: "Egypt",
    image: "/assets/competitions/jury/jury_3.svg",
    quote: "Sustainable socio-cultural interventions create lasting urban resilience and social cohesion.",
  },
  {
    name: "Dr. José Manuel Pinto De Carvalho",
    role: "Professor and Researcher",
    firm: "MIA / ISMAT",
    location: "Portugal",
    image: "/assets/competitions/jury/jury_4.svg",
    quote: "Storytelling through spatial planning and materiality breathes new life into historic contexts.",
  },
  {
    name: "Shreya Srivastava",
    role: "Principal Architect",
    firm: "studio shunya",
    location: "India",
    image: "/assets/competitions/jury/jury_1.svg",
    quote: "Designing for communities demands sensitivity to local materials, ecology, and shared memory.",
  },
  {
    name: "Dr. Minakshi Jain",
    role: "Landscape Architect & Academician",
    firm: "NIT Hamirpur",
    location: "India",
    image: "/assets/competitions/jury/jury_2.svg",
    quote: "The dialogue between landscape, memory, and built form creates spaces that truly inspire.",
  },
];

const JuryMember = ({ member, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
    className="flex flex-col h-full bg-[#edeae1]/60 border border-stone-300/80 p-6 rounded-2xl hover:border-emerald-800/40 transition-all duration-300 group"
  >
    {/* Identity Top Bar */}
    <div className="flex items-start justify-between gap-4 mb-4">
      <div className="w-12 h-12 rounded-xl bg-[#064e3b] text-emerald-100 flex items-center justify-center font-mono font-bold text-sm shadow-sm group-hover:scale-105 transition-transform">
        {member.name.split(" ").filter(w => !w.startsWith("Dr.") && !w.startsWith("Ar.")).map(n => n[0]).slice(0, 2).join("")}
      </div>
      <span className="text-[10px] font-mono text-stone-500 uppercase tracking-widest bg-stone-200/80 px-2.5 py-1 rounded-full">
        {member.location}
      </span>
    </div>

    {/* Identity Info */}
    <div className="flex-1 flex flex-col justify-between">
      <div>
        <h3 className="text-lg font-bold text-slate-900 leading-snug mb-1 group-hover:text-[#064e3b] transition-colors">
          {member.name}
        </h3>
        <p className="text-xs font-semibold text-emerald-900/90 mb-0.5">{member.role}</p>
        <p className="text-xs font-mono text-stone-500 uppercase tracking-wider mb-4">{member.firm}</p>
      </div>
      <p className="text-xs text-stone-600 font-light italic leading-relaxed pt-3 border-t border-stone-300/60">
        &ldquo;{member.quote}&rdquo;
      </p>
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
          <div>
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-emerald-800 font-semibold mb-2 block">
              International Panel
            </span>
            <h2 className="text-[clamp(2rem,5vw,4rem)] font-black tracking-[-0.04em] text-slate-900 leading-none">
              Jury Panel
            </h2>
          </div>
          <p className="text-stone-500 text-sm max-w-xs leading-relaxed font-light">
            Distinguished architects, academicians, and researchers evaluating all entries with rigorous blind review.
          </p>
        </motion.div>

        {/* Desktop grid (6 members) */}
        <div className="hidden lg:grid grid-cols-3 gap-8">
          {juryData.map((m, i) => (
            <JuryMember key={i} member={m} index={i} />
          ))}
        </div>

        {/* Mobile / Tablet Swiper */}
        <div className="lg:hidden">
          <Swiper
            spaceBetween={20}
            slidesPerView={1.1}
            breakpoints={{
              640: { slidesPerView: 2 },
            }}
            loop
            autoplay={{ delay: 4500, disableOnInteraction: false }}
            modules={[Autoplay]}
          >
            {juryData.map((m, i) => (
              <SwiperSlide key={i} className="h-auto">
                <JuryMember member={m} index={0} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

      </div>
    </section>
  );
};
