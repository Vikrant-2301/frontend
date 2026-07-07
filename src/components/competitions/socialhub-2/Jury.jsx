"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";

const juryData = [
  {
    name: "Ar. Utsav Kamboj",
    image: "/assets/competitions/jury/UTSAV.jpg",
    description: "Founder of Archea · Co-founder of Upscale Architects",
    role: "Jury Member",
    specialty: "Design & Innovation",
  },
  {
    name: "Ar. Ruchipurna Jena",
    image: "/assets/competitions/jury/RUCHIPURNA.jpg",
    description: "Principal Architect at Prakriti Architects, India & Subcontinent",
    role: "Jury Member",
    specialty: "Sustainable Architecture",
  },
  {
    name: "Ar. Jeet Kumar Gupta",
    image: "/assets/competitions/jury/Jeet Kumar.jpg",
    description:
      "Former Chief Town Planner · Former Director, College of Architecture, IET Bhaddal, Punjab",
    role: "Jury Member",
    specialty: "Urban Planning",
  },
];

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

const JuryCard = ({ member, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.2 }}
    transition={{ duration: 0.7, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
    className="group rounded-2xl border border-slate-100 bg-white overflow-hidden hover:shadow-[0_8px_40px_rgba(0,0,0,0.08)] hover:border-blue-100 transition-all duration-500 hover:-translate-y-1"
  >
    {/* Image */}
    <div className="relative aspect-[4/4] overflow-hidden bg-slate-100">
      <Image
        src={member.image}
        alt={member.name}
        fill
        className="object-cover transition-transform duration-700 group-hover:scale-105 saturate-[0.85] group-hover:saturate-100"
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent" />
      {/* Specialty tag */}
      <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/90 border border-slate-100 backdrop-blur-sm">
        <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-blue-700">
          {member.specialty}
        </span>
      </div>
    </div>

    {/* Content */}
    <div className="p-6">
      <div className="flex items-center gap-2 mb-1">
        <div className="w-3 h-px bg-blue-500" />
        <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-blue-600">
          {member.role}
        </span>
      </div>
      <h3 className="text-base font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors duration-300">
        {member.name}
      </h3>
      <p className="text-xs text-slate-500 leading-relaxed">{member.description}</p>
    </div>
  </motion.div>
);

export const Jury = () => {
  return (
    <section className="relative py-20 md:py-28 bg-white overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-slate-100" />

      {/* Blue tint left */}
      <div
        className="absolute bottom-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(219,234,254,0.45) 0%, transparent 70%)" }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        {/* Header */}
        <FadeLine className="mb-3">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.26em] uppercase text-blue-700">
              Evaluation Panel
            </span>
          </div>
        </FadeLine>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-end pb-12 border-b border-slate-100 mb-12">
          <SlideWords
            text="Distinguished Jury"
            className="text-[clamp(1.75rem,3.8vw,3rem)] font-bold tracking-tight text-slate-900 leading-[1.15]"
          />
          <FadeLine delay={0.15} className="text-slate-500 text-sm leading-relaxed">
            A panel of accomplished architects, urban planners, and educators
            evaluating excellence in community-centric design.
          </FadeLine>
        </div>

        {/* Mobile Carousel */}
        <div className="lg:hidden">
          <Swiper
            spaceBetween={16}
            slidesPerView={1.1}
            centeredSlides
            loop
            autoplay={{ delay: 3500, disableOnInteraction: false }}
            modules={[Autoplay]}
          >
            {juryData.map((member, index) => (
              <SwiperSlide key={index}>
                <JuryCard member={member} index={0} />
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Desktop Grid */}
        <div className="hidden lg:grid grid-cols-3 gap-5">
          {juryData.map((member, index) => (
            <JuryCard key={index} member={member} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
