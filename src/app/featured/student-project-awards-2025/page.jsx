// src/app/featured/student-project-awards-2025/page.jsx
"use client";

import Link from "next/link";
import featuredData from "@/components/featured/featuredData";
import CompetitionLookbookSection from "@/components/featured/CompetitionLookbookSection";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function StudentProjectAwardsFeatured() {
  const posts = featuredData?.studentProjectAwards ?? [];

  const announcementDate = new Date("2026-04-10T00:00:00");
  const currentDate = new Date();
  const isLive = currentDate >= announcementDate;

  if (!posts.length) return null;

  return (
    <div className="bg-[#050505] text-zinc-200 font-sans selection:bg-blue-500/30 selection:text-blue-200 min-h-screen">
      {/* Background Ambient Glow */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-blue-900/10 blur-[150px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-900/10 blur-[150px]" />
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
            <p className="text-blue-500/80 tracking-[0.3em] uppercase text-sm mb-4 font-semibold">
              Competition Showcase
            </p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-6">
              Student Project Awards 2025
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed">
              The premier annual showcase celebrating visionary student work in architecture and design.
            </p>
          </motion.div>
        </section>

        {!isLive ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="container mx-auto px-4 pb-32 flex justify-center"
          >
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12 text-center max-w-2xl backdrop-blur-sm">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Results Awaited</h2>
              <p className="text-zinc-400 text-lg flex flex-col md:block">
                The featured entries and winners for the Student Project Awards 2025 will be officially revealed on
                <span className="text-blue-400 font-semibold ml-1">10th April 2026</span>.
              </p>
            </div>
          </motion.div>
        ) : (
          <CompetitionLookbookSection
            posts={posts}
            competitionTitle="Student Project Awards"
            competitionYear="2025"
            competitionSlug="student-project-awards-2025"
            tint="#60a5fa"
          />
        )}
      </main>
    </div>
  );
}
