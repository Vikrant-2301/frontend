"use client";
import React from "react";
import { motion } from "framer-motion";
import { Trophy, Award, Medal, BookOpen, ClipboardList, BadgeCheck } from "lucide-react";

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
      variants={{
        visible: { transition: { staggerChildren: 0.06, delayChildren: 0.05 } },
      }}
    >
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.22em] last:mr-0">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", opacity: 0 },
              visible: {
                y: 0,
                opacity: 1,
                transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
              },
            }}
          >
            {w}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}

const cashPrizes = [
  {
    rank: "1st",
    title: "First Prize",
    prize: "₹10,000",
    icon: Trophy,
    medal: "Gold",
    bg: "bg-amber-50",
    border: "border-amber-100",
    iconColor: "text-amber-600",
    iconBg: "bg-amber-100",
    rankColor: "text-amber-500",
  },
  {
    rank: "2nd",
    title: "Second Prize",
    prize: "₹6,000",
    icon: Award,
    medal: "Silver",
    bg: "bg-slate-50",
    border: "border-slate-100",
    iconColor: "text-slate-500",
    iconBg: "bg-slate-100",
    rankColor: "text-slate-400",
  },
  {
    rank: "3rd",
    title: "Third Prize",
    prize: "₹4,000",
    icon: Medal,
    medal: "Bronze",
    bg: "bg-orange-50",
    border: "border-orange-100",
    iconColor: "text-orange-600",
    iconBg: "bg-orange-100",
    rankColor: "text-orange-500",
  },
];

const extras = [
  {
    icon: BookOpen,
    title: "10 Honorable Mentions",
    description:
      "Appreciation certificates plus work published on DiscoverArch and featured in a curated digital collection.",
  },
  {
    icon: ClipboardList,
    title: "Top 50 Shortlisted",
    description:
      "Certificate of Appreciation acknowledging outstanding achievement, shared globally across our architecture community.",
  },
  {
    icon: BadgeCheck,
    title: "Participation Certificates",
    description:
      "Every participant who submits a project receives a verified digital participation certificate.",
  },
];

const PageTwo = () => {
  return (
    <section className="relative py-20 md:py-28 bg-white overflow-hidden">
      {/* Top border */}
      <div className="absolute top-0 left-0 right-0 h-px bg-slate-100" />

      {/* Soft blue tint */}
      <div
        className="absolute top-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(219,234,254,0.4) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        {/* Header */}
        <FadeLine className="mb-3">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold tracking-[0.26em] uppercase text-blue-700">
              Rewards
            </span>
          </div>
        </FadeLine>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-end pb-12 border-b border-slate-100 mb-12">
          <SlideWords
            text="Prizes & Recognitions"
            className="text-[clamp(1.75rem,3.8vw,3rem)] font-bold tracking-tight text-slate-900 leading-[1.15]"
          />
          <FadeLine delay={0.15} className="text-slate-500 text-sm md:text-base leading-relaxed">
            Total prizes worth{" "}
            <span className="font-semibold text-slate-800">₹20,000</span> plus
            global recognition across the architecture community. Every
            participant who submits receives a certificate.
          </FadeLine>
        </div>

        {/* Prize Cards — bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {cashPrizes.map((prize, i) => (
            <motion.div
              key={prize.rank}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.25 } }}
              className={`group relative rounded-2xl border ${prize.border} ${prize.bg} p-7 text-center overflow-hidden transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.07)]`}
            >
              {/* Subtle rank watermark */}
              <div
                className={`absolute -top-2 -right-2 text-[80px] font-black leading-none select-none pointer-events-none opacity-[0.06] ${prize.rankColor}`}
              >
                {i + 1}
              </div>

              <div
                className={`w-14 h-14 rounded-2xl ${prize.iconBg} mx-auto mb-5 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
              >
                <prize.icon className={`w-7 h-7 ${prize.iconColor}`} />
              </div>

              <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400 mb-1">
                {prize.medal}
              </p>
              <p className="text-xs font-semibold text-slate-500 mb-3">{prize.title}</p>
              <p className="text-3xl font-bold text-slate-900 tracking-tight">
                {prize.prize}
              </p>
              <div className="mt-4 w-8 h-px bg-slate-200 mx-auto" />
              <p className="mt-3 text-[10px] text-slate-400 uppercase tracking-[0.18em]">
                Cash Prize
              </p>
            </motion.div>
          ))}
        </div>

        {/* Divider label */}
        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-slate-100" />
          <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400">
            Additional Recognitions
          </span>
          <div className="flex-1 h-px bg-slate-100" />
        </div>

        {/* Extra recognitions — inline list style */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {extras.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group flex gap-4 p-5 rounded-xl border border-slate-100 bg-slate-50 hover:border-blue-100 hover:bg-blue-50/30 transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-white border border-slate-100 flex items-center justify-center flex-shrink-0 group-hover:border-blue-100 group-hover:bg-blue-50 transition-colors duration-300">
                <item.icon className="w-5 h-5 text-slate-400 group-hover:text-blue-500 transition-colors duration-300" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-slate-800 mb-1">
                  {item.title}
                </h4>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PageTwo;
