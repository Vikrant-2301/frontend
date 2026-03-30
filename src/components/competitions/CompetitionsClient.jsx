"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

/* ─── Animation & Layout Primitives (from AboutSectionOne) ─── */
function SlideWords({ text, className, delay = 0 }) {
  return (
    <motion.h2
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={{ visible: { transition: { staggerChildren: 0.06, delayChildren: delay } } }}
    >
      {text.split(" ").map((w, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em] last:mr-0">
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

function Label({ text, dark = false }) {
  return (
    <div className="flex items-center gap-2">
      <div className="w-5 h-[1.5px] rounded" style={{ background: dark ? "#3b82f6" : "#2563eb" }} />
      <span className={`text-[10px] font-bold tracking-[0.26em] uppercase ${dark ? "text-blue-400" : "text-blue-700"}`}>
        {text}
      </span>
    </div>
  );
}

/* ─── Data Configuration ─── */
const currentCompetitions = [
  {
    title: "ARCHITOPIA 2.0",
    href: "/competitions/architopia-2",
    isUpcoming: false,
    category: "Residential",
    description:
      "A challenge to design a residence that is not just a shelter, but a manifesto—a dream home that reflects the unique personality, philosophy, and lifestyle of an architect.",
    imageUrl: "/assets/competitions/architopia2/Architopia 2.0.svg",
    startDate: "22 Feb 2026",
    endDate: "15 Jun 2026",
    callToAction: "Enter the Competition",
  },
];

const pastCompetitions = [
  {
    title: "Student Project Awards",
    href: "/competitions/student-project-awards-2025",
    imageUrl: "/assets/ui/comp.png",
    category: "Awards",
    description: "Showcase your best architectural and design projects. A platform for emerging talents to gain recognition.",
  },
  {
    title: "The Social Hub: Reimagining Community Spaces",
    href: "/competitions/socialhub",
    imageUrl: "/assets/ui/socialhub.png",
    category: "Community",
    description: "An exploration into modern public spaces that foster connection and interaction.",
  },
  {
    title: "ARCHIVEDA: Design Beyond Books",
    href: "/competitions/archiveda",
    imageUrl: "/assets/ui/archiveda.png",
    category: "Library Design",
    description: "Reinventing the concept of the library in the digital age.",
  },
  {
    title: "ARCHITOPIA: Architect's Dream House",
    href: "/competitions/architopia",
    imageUrl: "/assets/ui/architopia.png",
    category: "Residential",
    description: "A challenge to design a personal, innovative, and sustainable living space.",
  },
];

const filters = ["All Projects", "Residential", "Community", "Library Design", "Awards"];

/* ─── Premium UI Components ─── */

function CurrentCompetitionHero({ current }) {
  return (
    <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden" style={{ background: "#02091a" }}>
      {/* Editorial Grid pattern & Glows */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.02]" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
        backgroundSize: "72px 72px",
      }} />
      <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full pointer-events-none mix-blend-screen"
        style={{ background: "radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 60%)", filter: "blur(60px)" }} />
      <div className="absolute bottom-0 left-[-10%] w-[500px] h-[500px] rounded-full pointer-events-none mix-blend-screen"
        style={{ background: "radial-gradient(circle, rgba(14,165,233,0.1) 0%, transparent 70%)", filter: "blur(80px)" }} />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Panel: Typography & Details */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <FadeLine className="mb-6 flex items-center gap-4">
              <Label text={current.isUpcoming ? "Upcoming Competition" : "Live Competition"} dark />
              {current.category && (
                <>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500/50" />
                  <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-blue-400">
                    {current.category}
                  </span>
                </>
              )}
            </FadeLine>

            <SlideWords
              text={current.title}
              className="text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold tracking-tighter text-white leading-[1.05] mb-6"
            />

            <FadeLine delay={0.15}>
              <p className="text-slate-400 text-base md:text-lg leading-relaxed max-w-lg mb-10 font-light border-l border-white/10 pl-5">
                {current.description}
              </p>
            </FadeLine>

            {/* Glassmorphic Date Tracker */}
            <FadeLine delay={0.25}>
              <div className="grid grid-cols-2 gap-4 mb-10">
                {current.startDate !== "To be announced" ? (
                  <>
                    <div className="p-4 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md">
                      <p className="text-[10px] font-bold tracking-widest uppercase text-blue-500 mb-1">Opens</p>
                      <p className="text-white font-medium">{current.startDate}</p>
                    </div>
                    <div className="p-4 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md">
                      <p className="text-[10px] font-bold tracking-widest uppercase text-rose-500 mb-1">Deadline</p>
                      <p className="text-white font-medium">{current.endDate}</p>
                    </div>
                  </>
                ) : (
                  <div className="col-span-2 p-5 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-md">
                    <p className="text-[10px] font-bold tracking-widest uppercase text-slate-500 mb-1">Status</p>
                    <p className="text-white font-medium">Dates will be announced soon. Stay tuned!</p>
                  </div>
                )}
              </div>
            </FadeLine>

            <FadeLine delay={0.35}>
              <Link
                href={current.href}
                className="group relative inline-flex items-center gap-3 bg-white text-slate-900 px-8 py-4 rounded-full font-semibold text-sm hover:scale-105 transition-all duration-500 shadow-[0_0_40px_rgba(255,255,255,0.15)] overflow-hidden"
              >
                <div className="absolute inset-0 bg-blue-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <span className="relative z-10 uppercase tracking-wider">{current.callToAction}</span>
                <span className="relative z-10 flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 text-blue-600 transition-transform duration-500 group-hover:translate-x-1 group-hover:bg-blue-100">
                  <svg className="w-3 h-3 left-0" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/></svg>
                </span>
              </Link>
            </FadeLine>
          </div>

          {/* Right Panel: Floating Presentation Graphic */}
          <div className="lg:col-span-6 relative flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, rotateY: -10 }}
              whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
              style={{ perspective: "1000px" }}
              className="relative w-full aspect-[4/3] md:aspect-[5/4] max-w-lg"
            >
              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} className="w-full h-full relative z-10 rounded-[2rem] overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] bg-slate-900/50 backdrop-blur-xl">
                 <Image
                    src={current.imageUrl}
                    alt={current.title}
                    fill
                    className="object-contain p-4 transition-transform duration-700 hover:scale-105 drop-shadow-2xl"
                  />
                 <div className="absolute inset-0 border border-white/20 rounded-[2rem] pointer-events-none mix-blend-overlay" />
              </motion.div>
              {/* Diffused shadow under graphic */}
              <div className="absolute -bottom-10 left-10 right-10 h-20 bg-blue-500/20 blur-[60px] rounded-full pointer-events-none" />
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

function ArchivesSection({ filters, activeFilter, setActiveFilter, filteredCompetitions }) {
  return (
    <section className="relative py-24 md:py-32 bg-white overflow-hidden border-t" style={{ borderColor: 'rgba(2, 9, 26, 0.05)' }}>
      {/* Light aesthetic glow */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(219,234,254,0.3) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        
        {/* Editorial Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 pb-12 border-b border-slate-100">
          <div>
            <FadeLine className="mb-4"><Label text="The Archives" /></FadeLine>
            <SlideWords
              text="Explore past design excellence."
              className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-tight text-slate-900 leading-[1.15]"
            />
          </div>
          
          {/* Refined Filter Bar */}
          <FadeLine delay={0.2} className="flex flex-wrap gap-x-6 gap-y-3 md:justify-end max-w-xl">
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative text-xs font-semibold tracking-wider uppercase transition-colors duration-300 py-1 ${isActive ? "text-blue-600" : "text-slate-400 hover:text-slate-800"}`}
                >
                  {filter}
                  {isActive && (
                    <motion.div layoutId="activeFilterIndicator" className="absolute -bottom-1 left-0 right-0 h-0.5 bg-blue-600 rounded-full" />
                  )}
                </button>
              );
            })}
          </FadeLine>
        </div>

        {/* Bento Grid layout for Archives */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredCompetitions.map((comp, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                key={comp.title}
                className="group"
              >
                <Link
                  href={comp.href}
                  className="block h-full bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] hover:-translate-y-1 hover:border-blue-100 hover:bg-white"
                >
                  {/* Card Image */}
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-200">
                    <Image
                      src={comp.imageUrl}
                      alt={comp.title}
                      fill
                      className="object-cover object-center transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500 z-10" />
                  </div>
                  
                  {/* Card Body */}
                  <div className="p-6 md:p-8 flex flex-col justify-between" style={{ minHeight: "180px" }}>
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                         <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                         <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-blue-600">
                           {comp.category}
                         </span>
                      </div>
                      <h3 className="font-bold text-slate-900 leading-tight text-xl mb-3 group-hover:text-blue-600 transition-colors">
                        {comp.title}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed font-light line-clamp-2">
                         {comp.description}
                      </p>
                    </div>
                    
                    <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-slate-400 group-hover:text-blue-600 transition-colors uppercase tracking-widest">
                      Explore Project
                      <svg className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
                      </svg>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredCompetitions.length === 0 && (
           <div className="py-20 text-center">
             <p className="text-slate-400 font-light">No competitions found for this category.</p>
           </div>
        )}
      </div>
    </section>
  );
}

export default function CompetitionsClient() {
  const [activeFilter, setActiveFilter] = useState("All Projects");
  const current = currentCompetitions[0];

  const filteredCompetitions =
    activeFilter === "All Projects"
      ? pastCompetitions
      : pastCompetitions.filter((c) => c.category === activeFilter);

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-blue-600/20 selection:text-blue-900">
      <main className="w-full">
        <CurrentCompetitionHero current={current} />
        <ArchivesSection 
          filters={filters} 
          activeFilter={activeFilter} 
          setActiveFilter={setActiveFilter} 
          filteredCompetitions={filteredCompetitions} 
        />
      </main>
    </div>
  );
}

