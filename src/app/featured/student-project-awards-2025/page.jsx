"use client";

import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/blocks/Global/PageHero";
import featuredData from "@/components/featured/featuredData";
import CompetitionLookbookSection from "@/components/featured/CompetitionLookbookSection";

export default function StudentProjectAwardsFeatured() {
  const posts = featuredData?.studentProjectAwards ?? [];

  const announcementDate = new Date("2026-04-10T00:00:00");
  const isLive = new Date() >= announcementDate;

  if (!posts.length) return null;

  return (
    <main className="bg-[#02091a] font-sans overflow-x-hidden">
      {/* DARK — Footer-matched Architectural Hero */}
      <PageHero
        eyebrow="Competition Showcase · 2025 Edition"
        title="Student Project"
        highlight="Awards 2025."
        subtitle="The premier annual showcase celebrating visionary student work in architecture and design from across the globe."
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/featured"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white hover:text-[#02091a] px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Featured
          </Link>
          <Link
            href="/competitions/student-project-awards-2025"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 px-5 py-2.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(37,99,235,0.38)] transition-all"
          >
            Competition Brief
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 max-w-2xl mx-auto mt-10 pt-8 border-t border-white/10">
          {[
            { value: `${posts.length}`, label: "Awarded Portfolios" },
            { value: "Global", label: "Student Submissions" },
            { value: "2025", label: "Award Edition" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3 text-center backdrop-blur-md"
            >
              <span className="block text-xl font-semibold text-white tracking-tight tabular-nums">
                {stat.value}
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </PageHero>

      {/* LIGHT — Calm Eye-Soothing Archive Surface (Portfolio folders pop cleanly!) */}
      <section className="relative bg-slate-50 text-slate-900 py-14 sm:py-20 overflow-hidden border-t border-slate-200/80">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(15,23,42,1) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,1) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />

        <div className="relative z-10">
          {!isLive ? (
            <div className="max-w-2xl mx-auto px-5 py-16">
              <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-[0_16px_44px_-20px_rgba(15,23,42,0.12)]">
                <h2 className="text-2xl sm:text-3xl font-semibold text-slate-900 mb-3">
                  Results Awaited
                </h2>
                <p className="text-slate-500 text-base leading-relaxed">
                  The featured entries and winners for the Student Project Awards 2025
                  will be officially revealed on{" "}
                  <span className="text-blue-700 font-semibold">10th April 2026</span>.
                </p>
              </div>
            </div>
          ) : (
            <CompetitionLookbookSection
              posts={posts}
              competitionTitle="Student Project Awards"
              competitionYear="2025"
              competitionSlug="student-project-awards-2025"
              tint="#2563eb"
              light
            />
          )}
        </div>
      </section>
    </main>
  );
}
