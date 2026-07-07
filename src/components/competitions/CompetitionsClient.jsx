"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Calendar, Sparkles, Trophy, Users, Star, ArrowUpRight } from "lucide-react";

/* ─── Animation Primitives ─── */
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

/* ─── Data Configuration ─── */
const currentCompetitions = [
  {
    title: "ARCHITOPIA 2.0",
    href: "/competitions/architopia-2",
    status: "Jury Evaluation",
    badgeColor: "orange",
    category: "Residential",
    description: "A challenge to design a residence that is not just a shelter, but a manifesto—a dream home that reflects the unique personality, philosophy, and lifestyle of an architect.",
    imageUrl: "/assets/competitions/architopia2/Architopia 2.0.svg",
    keyDateLabel: "Results Announcement",
    keyDateValue: "16 Aug 2026",
    callToAction: "View Status",
    icon: Trophy,
  },
  {
    title: "THE SOCIAL HUB 2.0",
    href: "/competitions/socialhub-2",
    status: "Coming Soon",
    badgeColor: "slate",
    category: "Community",
    description: "Reimagine inclusive community spaces that foster interaction, cultural exchange, and growth. Design socio-cultural environments for the future.",
    imageUrl: "/assets/ui/socialhub.png",
    keyDateLabel: "Registration Opens",
    keyDateValue: "To be announced",
    callToAction: "Learn More",
    icon: Users,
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

function UnifiedHeader() {
  return (
    <section className="relative pt-36 pb-20 md:pt-48 md:pb-28 overflow-hidden bg-slate-900 text-white">
      {/* Background Effects */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "64px 64px"
      }} />
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-500/20 rounded-full blur-[100px] mix-blend-screen pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[800px] h-[500px] bg-indigo-500/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10 text-center">
        <FadeLine delay={0.1}>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-xs font-semibold tracking-widest uppercase text-slate-300">Global Competitions</span>
          </div>
        </FadeLine>
        <FadeLine delay={0.2}>
          <h1 className="text-[clamp(3rem,6vw,5.5rem)] font-extrabold tracking-tight leading-[1.05] mb-6">
            Shape the Future of <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
              Architecture
            </span>
          </h1>
        </FadeLine>
        <FadeLine delay={0.3}>
          <p className="text-slate-400 text-lg md:text-xl font-light max-w-2xl mx-auto">
            Join a global community of designers, architects, and visionaries. Push the boundaries of spatial design through our curated competitions.
          </p>
        </FadeLine>
      </div>
    </section>
  );
}

function StatusBadge({ status, color }) {
  const styles = {
    orange: "bg-orange-500/10 text-orange-400 border-orange-500/20",
    slate: "bg-slate-500/10 text-slate-400 border-slate-500/20",
    blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    green: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
  };

  return (
    <div className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-full border text-[10px] font-bold uppercase tracking-widest ${styles[color] || styles.blue}`}>
      {status === "Jury Evaluation" && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-orange-500" />
        </span>
      )}
      {status}
    </div>
  );
}

function FeaturedCompetitions() {
  return (
    <section className="relative py-20 bg-slate-900 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
          {currentCompetitions.map((comp, idx) => (
            <FadeLine key={idx} delay={0.1 + idx * 0.1}>
              <Link href={comp.href} className="group block h-full">
                <div className="relative h-full flex flex-col bg-slate-800/50 border border-white/10 rounded-[2rem] overflow-hidden hover:bg-slate-800 transition-colors duration-500">
                  {/* Image Section */}
                  <div className="relative w-full aspect-[16/9] overflow-hidden bg-slate-900 p-8 flex items-center justify-center">
                    {/* Background glow on hover */}
                    <div className="absolute inset-0 bg-blue-500/0 group-hover:bg-blue-500/10 transition-colors duration-500" />
                    
                    <motion.div
                      className="relative w-full h-full max-w-xs transition-transform duration-700 ease-out group-hover:scale-105 group-hover:rotate-1"
                    >
                      <Image
                        src={comp.imageUrl}
                        alt={comp.title}
                        fill
                        className="object-contain drop-shadow-2xl"
                      />
                    </motion.div>
                    
                    {/* Overlay Badges */}
                    <div className="absolute top-6 left-6 flex items-center gap-3">
                      <StatusBadge status={comp.status} color={comp.badgeColor} />
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="flex-1 p-8 md:p-10 flex flex-col relative">
                    <div className="flex items-center gap-2 mb-4">
                       <comp.icon className="w-5 h-5 text-blue-400" />
                       <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                         {comp.category}
                       </span>
                    </div>
                    
                    <h3 className="text-3xl font-bold text-white mb-4 group-hover:text-blue-400 transition-colors duration-300">
                      {comp.title}
                    </h3>
                    
                    <p className="text-slate-400 text-sm leading-relaxed mb-8 flex-1">
                      {comp.description}
                    </p>

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-white/10">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500 mb-1">
                          {comp.keyDateLabel}
                        </p>
                        <p className="text-sm font-semibold text-white">
                          {comp.keyDateValue}
                        </p>
                      </div>
                      <div className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full transition-colors duration-300 group-hover:bg-blue-600">
                        {comp.callToAction}
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            </FadeLine>
          ))}
        </div>
      </div>
    </section>
  );
}

function ArchivesSection({ filters, activeFilter, setActiveFilter, filteredCompetitions }) {
  return (
    <section className="relative py-24 md:py-32 bg-slate-50 overflow-hidden">
      {/* Light aesthetic glow */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(59,130,246,0.05) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 relative z-10">
        
        {/* Editorial Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 pb-10 border-b border-slate-200">
          <div>
            <FadeLine className="mb-4">
              <span className="text-[10px] font-bold tracking-[0.26em] uppercase text-blue-600">
                The Archives
              </span>
            </FadeLine>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight text-slate-900 leading-[1.1]">
              Explore past design <br className="hidden md:block" /> excellence.
            </h2>
          </div>
          
          {/* Refined Filter Bar */}
          <FadeLine delay={0.2} className="flex flex-wrap gap-2 md:justify-end max-w-xl">
            {filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`relative px-4 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 ${
                    isActive 
                      ? "bg-slate-900 text-white shadow-lg" 
                      : "bg-white text-slate-500 hover:text-slate-900 hover:bg-slate-100 border border-slate-200"
                  }`}
                >
                  {filter}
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
                  className="block h-full bg-white border border-slate-200 rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] hover:-translate-y-1 hover:border-blue-200"
                >
                  {/* Card Image */}
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100">
                    <Image
                      src={comp.imageUrl}
                      alt={comp.title}
                      fill
                      className="object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </div>
                  
                  {/* Card Body */}
                  <div className="p-8 flex flex-col justify-between" style={{ minHeight: "200px" }}>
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
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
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

  const filteredCompetitions =
    activeFilter === "All Projects"
      ? pastCompetitions
      : pastCompetitions.filter((c) => c.category === activeFilter);

  return (
    <div className="min-h-screen bg-slate-900 font-sans selection:bg-blue-500/30 selection:text-white">
      <main className="w-full">
        <UnifiedHeader />
        <FeaturedCompetitions />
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

