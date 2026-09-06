"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    quote: "The Social Hub competition pushed me to think beyond aesthetics — to design a space that genuinely serves a community. The IGBC framework gave my proposal a backbone that felt real.",
    name: "Priya Mehta",
    role: "B.Arch Year 4",
    college: "School of Planning & Architecture, Delhi",
    award: "Honorable Mention",
  },
  {
    quote: "I loved how the blind jury made the entire process feel genuinely merit-based. No college name, no connections — just the quality of your ideas and drawings.",
    name: "Rahul Nair",
    role: "B.Arch Year 3",
    college: "NIT Calicut",
    award: "Top 50 Shortlisted",
  },
  {
    quote: "Designing a public library with passive ventilation, rammed earth walls, and community terraces was the most fulfilling academic project I've done in four years.",
    name: "Simran Kaur",
    role: "B.Arch Final Year",
    college: "Chandigarh College of Architecture",
    award: "Participant",
  },
  {
    quote: "Getting jury feedback from Ar. Jeet Kumar Gupta on our urban plaza design was invaluable. Even as a shortlisted entry, the level of engagement from the organizers was remarkable.",
    name: "Aditya Bansal",
    role: "B.Arch Year 4",
    college: "CEPT University",
    award: "Shortlisted",
  },
  {
    quote: "We were a cross-country team — two from Mumbai, one from Bangalore. The collaboration itself taught us more than any studio brief. DiscoverArch made that possible.",
    name: "Team Continuum",
    role: "B.Arch · Mixed Years",
    college: "Multi-institutional Team · India",
    award: "1st Prize Winners",
  },
  {
    quote: "The requirement to show IGBC principles wasn't a constraint — it forced us to research vernacular cooling techniques we'd never have explored otherwise. That changed my design thinking entirely.",
    name: "Kavya Iyer",
    role: "B.Arch Year 3",
    college: "Manipal School of Architecture",
    award: "Participant",
  },
];

export default function Testimonials() {
  const [swiper, setSwiper] = useState(null);

  return (
    <section id="testimonials" className="relative bg-[#061a12] overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 lg:px-24 py-20 sm:py-28">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-white/10 mb-14"
        >
          <div>
            <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-stone-600 mb-3">
              Season 1.0 — Participant Voices
            </p>
            <h2 className="text-[clamp(2rem,5vw,4rem)] font-black tracking-[-0.04em] text-white leading-none">
              What Participants<br />Say
            </h2>
          </div>

          {/* Navigation arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => swiper?.slidePrev()}
              className="w-10 h-10 rounded-full border border-white/15 hover:border-white/40 text-stone-500 hover:text-white transition-colors flex items-center justify-center"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => swiper?.slideNext()}
              className="w-10 h-10 rounded-full border border-white/15 hover:border-white/40 text-stone-500 hover:text-white transition-colors flex items-center justify-center"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* Swiper */}
        <Swiper
          onSwiper={setSwiper}
          spaceBetween={32}
          slidesPerView={1}
          loop
          autoplay={{ delay: 5000, disableOnInteraction: true, pauseOnMouseEnter: true }}
          modules={[Autoplay]}
          breakpoints={{
            640:  { slidesPerView: 1.4 },
            1024: { slidesPerView: 2.2 },
            1280: { slidesPerView: 2.6 },
          }}
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="flex flex-col justify-between h-full min-h-[280px] border-t border-white/10 pt-8 pb-6"
              >
                {/* Award badge */}
                <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-emerald-500/70 mb-5">
                  {t.award}
                </span>

                {/* Quote */}
                <blockquote className="text-base sm:text-lg text-stone-300 font-light leading-relaxed mb-8 flex-1">
                  &ldquo;{t.quote}&rdquo;
                </blockquote>

                {/* Attribution */}
                <div className="border-t border-white/10 pt-5">
                  <p className="text-sm font-semibold text-white mb-0.5">{t.name}</p>
                  <p className="text-[11px] font-mono text-stone-600 uppercase tracking-wider">{t.role}</p>
                  <p className="text-[11px] text-stone-600 font-light mt-0.5">{t.college}</p>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
}
