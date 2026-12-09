// src/app/featured/socialhub/page.jsx
"use client";

import Link from "next/link";
import featuredData from "@/components/featured/featuredData";
import CompetitionLookbookSection from "@/components/featured/CompetitionLookbookSection";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function SocialhubFeatured() {
  const posts = featuredData?.socialhub ?? [];

  if (!posts.length) return null;

  return (
    <div className="bg-[#050505] text-zinc-200 font-sans selection:bg-teal-500/30 selection:text-teal-200 min-h-screen">
      {/* Background Ambient Glow */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-teal-900/10 blur-[150px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-cyan-900/10 blur-[150px]" />
      </div>

      <main className="relative z-10 w-full pb-20">
        {/* Navigation Bar */}
        <nav className="fixed top-0 w-full z-50 p-6 md:p-8 mix-blend-difference">
          <Link
            href="/featured"
            className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors duration-300 group font-light"
          >
            <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
            <span>Back to Featured</span>
          </Link>
        </nav>

        {/* Hero Section */}
        <section className="relative min-h-[52vh] flex flex-col items-center justify-center text-center px-4 pt-24 pb-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-teal-500/80 tracking-[0.3em] uppercase text-sm mb-4 font-semibold">
              Competition Showcase
            </p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-6">
              The Social Hub
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed">
              Reimagining public spaces to foster community interaction, social connection, and vibrant urban life.
            </p>
          </motion.div>
        </section>

        {/* Interactive Frosted Folder Lookbook */}
        <CompetitionLookbookSection
          posts={posts}
          competitionTitle="The Social Hub"
          competitionYear="2025"
          competitionSlug="socialhub"
          tint="#2dd4bf"
        />
      </main>
    </div>
  );
}
