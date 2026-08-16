"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

/* ─── Data ──────────────────────────────────────────────────── */
const reviews = [
  {
    name: "Tanvi Pawde",
    username: "@tanvipawde",
    body: "Enjoyed designing these community spaces. Thank you Discoverarch.",
    img: "https://avatar.vercel.sh/tanvi",
  },
  {
    name: "Priyanshu",
    username: "@priyanshu",
    body: "This competition is great opportunity to show the design skills and these types of affordable competition should be organised in future.",
    img: "https://avatar.vercel.sh/priyanshu",
  },
  {
    name: "Vartika Singh",
    username: "@vartikasingh",
    body: "Thank you so much for such a competition, it really help in building and understanding of design via community spaces has developed in me, I really enjoyed through all the process in my design period.",
    img: "https://avatar.vercel.sh/vartika1",
  },
  {
    name: "Vartika Singh",
    username: "@vartikasingh2",
    body: "Thank for the competition. I really enjoyed it and also will further wait for next one.",
    img: "https://avatar.vercel.sh/vartika2",
  },
  {
    name: "Subhiksha S",
    username: "@subhiksha",
    body: "You had given proper brief, guided us through responding mails.",
    img: "https://avatar.vercel.sh/subhiksha",
  },
  {
    name: "Ar. Disha Salhotra",
    username: "@dishasalhotra",
    body: "Its an amazing platform for young architects and students to show case their skills!",
    img: "https://avatar.vercel.sh/disha",
  },
  {
    name: "Srivatsa B",
    username: "@srivatsa",
    body: "Discover arch been an excellent guide through out the compitition this is my first compitition to participate and i like the guidence.",
    img: "https://avatar.vercel.sh/srivatsa",
  },
  {
    name: "Abishek K",
    username: "@abishek_k",
    body: "It was very nice experience for me thank you.",
    img: "https://avatar.vercel.sh/abishek2",
  },
  {
    name: "Priyanshi Arora",
    username: "@priyanshiarora",
    body: "Good overall experience. Good learning. Previous entries should be made available to the participants.",
    img: "https://avatar.vercel.sh/priyanshi",
  },
  {
    name: "Nupoor Sujit Desai",
    username: "@nupoordesai",
    body: "Thank you for organizing this competition to make us explore more and be more creative.",
    img: "https://avatar.vercel.sh/nupoor",
  },
  {
    name: "Aakanksha Sahu",
    username: "@aakanksha.sahu",
    body: "You're doing great work for creating great opportunity for students like us✨",
    img: "https://avatar.vercel.sh/aakanksha",
  },
  {
    name: "Noel R",
    username: "@noel.r",
    body: "Ur concept was so good and helpful to understand all the features in it thank you for your opportunity.",
    img: "https://avatar.vercel.sh/noel",
  },
  {
    name: "Saruthi S",
    username: "@saruthi",
    body: "This competition helps more students like me to be more active towards our vision.",
    img: "https://avatar.vercel.sh/saruthi",
  },
  {
    name: "Vishal M",
    username: "@vishalm",
    body: "Since we are first year b.arch student, thank you for giving this opportunities.",
    img: "https://avatar.vercel.sh/vishal",
  },
  {
    name: "Tharanya Shree S",
    username: "@tharanyashree",
    body: "You guys doing a great job, encouraging various students professionals to explore creatively.",
    img: "https://avatar.vercel.sh/tharanya",
  },
];

/* ─── Styles ────────────────────────────────────────────────── */
const CARD_GLASS = {
  background: "rgba(255,255,255,0.032)",
  backdropFilter: "blur(24px)",
  borderColor: "rgba(255,255,255,0.07)",
};

/* ─── Components ────────────────────────────────────────────── */
function TiltCard({ name, username, body, img }) {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const xSpring = useSpring(x, { stiffness: 200, damping: 25 });
  const ySpring = useSpring(y, { stiffness: 200, damping: 25 });
  const rotateX = useTransform(ySpring, [-0.5, 0.5], ["8deg", "-8deg"]);
  const rotateY = useTransform(xSpring, [-0.5, 0.5], ["-8deg", "8deg"]);

  function onMove(e) {
    const rect = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  }
  function onLeave() { x.set(0); y.set(0); }

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, perspective: "800px", ...CARD_GLASS }}
      className="group relative flex-shrink-0 w-[280px] md:w-[320px] p-5 rounded-2xl border mx-2 cursor-default overflow-hidden"
    >
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.06) 0%, transparent 60%)" }} />

      <p className="text-slate-300 text-[13px] leading-relaxed line-clamp-4 font-light italic">
        &ldquo;{body}&rdquo;
      </p>

      <div className="flex items-center gap-3 mt-5 pt-4 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
        <img 
          src={img} 
          alt={name} 
          className="w-9 h-9 rounded-full bg-slate-800 border border-white/10"
        />
        <div className="overflow-hidden">
          <p className="text-[13px] font-semibold text-white truncate">{name}</p>
          <p className="text-[11px] truncate" style={{ color: "#60a5fa99" }}>{username}</p>
        </div>
      </div>
    </motion.div>
  );
}

function MarqueeRow({ items, reverse = false, duration = 40 }) {
  return (
    <div className="overflow-hidden">
      <motion.div
        className="flex"
        animate={{ x: reverse ? ["-50%", "0%"] : ["0%", "-50%"] }}
        transition={{ ease: "linear", duration, repeat: Infinity }}
      >
        {[...items, ...items].map((r, i) => (
          <TiltCard key={i} {...r} />
        ))}
      </motion.div>
    </div>
  );
}

export default function Testimonials() {
  const row1 = reviews.slice(0, 8);
  const row2 = reviews.slice(8);

  return (
    <section className="relative overflow-hidden py-16 sm:py-20 md:py-28" style={{ background: "#f5f6fa" }}>
      <div className="absolute top-0 left-0 right-0 h-px bg-slate-200" />
      {/* Subtle top-right accent */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(219,234,254,0.5) 0%, transparent 70%)" }} />

      {/* Header */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 mb-10 md:mb-14 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 md:gap-6">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 mb-3 sm:mb-4 px-3 py-1 rounded-full border border-blue-200 bg-blue-50"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-blue-600" />
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase" style={{ color: "#1d4ed8" }}>Testimonials</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900"
            >
              Voices from our community
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-slate-500 text-sm max-w-xs leading-relaxed shrink-0"
          >
            Join thousands of students and architects on their design journey with DiscoverArch.
          </motion.p>
        </div>
      </div>

      {/* Marquee Section */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="relative py-8 sm:py-10 mx-3 sm:mx-6 md:mx-8 lg:mx-12 rounded-2xl overflow-hidden border"
        style={{
          background: "linear-gradient(160deg, #02091a 0%, #04102a 100%)",
          borderColor: "rgba(255,255,255,0.05)",
        }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] rounded-full pointer-events-none"
          style={{ background: "radial-gradient(ellipse, rgba(29,78,216,0.15) 0%, transparent 70%)" }} />

        <div
          className="space-y-5 sm:space-y-6"
          style={{
            maskImage: "linear-gradient(90deg, transparent, black 6%, black 94%, transparent)",
            WebkitMaskImage: "linear-gradient(90deg, transparent, black 6%, black 94%, transparent)",
          }}
        >
          <MarqueeRow items={row1} reverse={false} duration={45} />
          <MarqueeRow items={row2} reverse={true} duration={45} />
        </div>
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mt-10 sm:mt-12 relative z-10"
      >
        <a href="/competitions"
          className="group inline-flex items-center gap-2.5 px-6 sm:px-8 py-3 rounded-full text-sm font-semibold text-white transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/30"
          style={{ background: "linear-gradient(135deg, #1d4ed8 0%, #4f46e5 100%)", boxShadow: "0 4px 20px rgba(29,78,216,0.3)" }}
        >
          Explore Competitions
          <svg className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3"/>
          </svg>
        </a>
      </motion.div>
    </section>
  );
}