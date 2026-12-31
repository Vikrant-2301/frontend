"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import PageHero from "@/components/blocks/Global/PageHero";
import AboutManifesto from "@/components/about/v2/AboutManifesto";
import AboutEcosystem from "@/components/about/v2/AboutEcosystem";
import AboutValues from "@/components/about/v2/AboutValues";
import AboutPartnersMarquee from "@/components/about/v2/AboutPartnersMarquee";
import AboutClosingCTA from "@/components/about/v2/AboutClosingCTA";

const AboutStats = dynamic(() => import("@/components/about/AboutStats"), { ssr: true });
const AboutTeam = dynamic(() => import("@/components/about/AboutTeam"), { ssr: false });
const AboutTestimonials = dynamic(
  () => import("@/components/about/AboutTestimonials"),
  { ssr: false }
);

const ABOUT_METRICS = [
  { value: "2022", label: "Founded" },
  { value: "5,000+", label: "Students Globally" },
  { value: "250+", label: "Partner Colleges" },
  { value: "25+", label: "Countries Reached" },
];

export default function AboutPage() {
  return (
    <main className="bg-[#02091a] font-sans">
      {/* DARK — Footer-matched Architectural Hero */}
      <PageHero
        eyebrow="About DiscoverArch"
        title="Shaping spatial thinkers."
        highlight="Redefining how architecture is explored, shared, and celebrated."
        subtitle="Built for students and emerging architects worldwide through international competitions, verified portfolios, awards, and architectural discourse."
      >
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/competitions"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 hover:bg-blue-500 px-6 py-2.5 text-sm font-semibold text-white shadow-[0_0_28px_rgba(37,99,235,0.4)] transition-all"
          >
            Explore Competitions
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/team"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] hover:bg-white hover:text-[#02091a] px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors"
          >
            Meet the Team
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto mt-12 pt-8 border-t border-white/10">
          {ABOUT_METRICS.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-center backdrop-blur-md"
            >
              <span className="block text-xl sm:text-2xl font-semibold text-white tracking-tight tabular-nums">
                {item.value}
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </PageHero>

      {/* LIGHT — Editorial Manifesto & Interactive 2022–2027 Timeline */}
      <AboutManifesto />

      {/* DARK — Asymmetric 4-Pillar Ecosystem Bento (Beam + Grid + Spotlight) */}
      <AboutEcosystem />

      {/* LIGHT — Core Principles & Parallax Vision Frame */}
      <AboutValues />

      {/* DARK — Live Global Reach Stats & Globe */}
      <AboutStats />

      {/* LIGHT — Global Media Partners Marquee */}
      <AboutPartnersMarquee />

      {/* DARK — Team, Testimonials & Closing CTA Blending Into Footer */}
      <AboutTeam />
      <AboutTestimonials />
      <AboutClosingCTA />
    </main>
  );
}
