"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { juryData } from "@/data/juryData";
import { Button } from "@/components/ui/button";

const Page = () => {
    // Helper to get initials if image fails or is missing
    const getInitials = (name) => {
        if (!name) return "?";
        return name
            .split(" ")
            .map((n) => n[0])
            .join("")
            .slice(0, 2)
            .toUpperCase();
    };

    // Sort juryData: Architopia 2.0 first, SPA 2025 second
    const sortedJuryData = [...juryData].sort((a, b) => {
        const order = { "architopia-2": 1, "spa-2025": 2 };
        const orderA = order[a.slug] || 99;
        const orderB = order[b.slug] || 99;
        return orderA - orderB;
    });

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 bg-[#fcfcfd] overflow-hidden">
        {/* Minimal Background accents - DiscoverArch Blue vibe */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-blue-50 to-transparent pointer-events-none opacity-40"></div>
        
        <div className="relative container mx-auto px-5 text-center z-10 max-w-5xl">
          <span className="inline-block py-1 px-5 rounded-full bg-blue-50 border border-blue-100/50 text-blue-600 text-[10px] md:text-xs font-bold uppercase tracking-[0.3em] mb-10 shadow-sm">
            Distinguished Jury Panel
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-[#0F1F40] mb-8 tracking-tight leading-[1.1] font-inter">
            The <span className="text-gray-400 font-normal">Global</span> <br className="hidden md:block" /> Jury Panel
          </h1>
          <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto mb-12 leading-relaxed font-inter font-normal">
            A distinguished collection of architects, scholars, and visionaries dedicated to advancing architectural excellence through rigorous evaluation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 justify-center items-center">
            <Link href="https://forms.gle/YTodqCGaFeLVv5dB7" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-[#0F1F40] text-white hover:bg-slate-800 px-10 py-7 rounded-xl text-base font-semibold shadow-xl shadow-blue-900/10 transition-all hover:scale-[1.02] active:scale-98 group leading-none">
                Apply for the Panel <ArrowRight className="ml-3 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>


      {/* Jury Collections */}
      <section className="py-24 lg:py-32 container mx-auto px-6 max-w-screen-xl">
        <div className="space-y-64">
          {sortedJuryData.map((competition, idx) => (
            <div key={idx} className="relative">
                {/* Competition Header */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-20 border-b border-gray-100 pb-12">
                 <div className="max-w-2xl">
                    <span className="text-blue-600 font-semibold tracking-[0.4em] text-[10px] md:text-xs uppercase mb-4 block">
                        Competition Panel
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-[#0F1F40] tracking-tight">{competition.competition}</h2>
                 </div>
                 {/* Status Pill */}
                 <div className="px-6 py-2.5 bg-[#fcfcfd] border border-gray-100 rounded-xl text-slate-400 text-[10px] md:text-xs font-semibold uppercase tracking-[0.2em] shadow-sm">
                    {competition.slug === 'architopia-2' || competition.slug === 'spa-2025' ? 'Current Session' : 'Past Collection'}
                 </div>
              </div>
              
              {/* Members Grid - Professional Rectangle Style */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-32">
                {competition.members.map((member, mIdx) => (
                  <div key={mIdx} className="group flex flex-col items-start translate-x-0">
                    <div className="relative w-full aspect-[4/5] mb-12">
                        {/* More professional rounding: 2xl instead of heavy circular look */}
                        <div className="relative w-full h-full rounded-2xl md:rounded-3xl overflow-hidden bg-[#f3f4f6] shadow-[0_15px_40px_-15px_rgba(0,0,0,0.06)] group-hover:shadow-[0_25px_60px_-15px_rgba(15,31,64,0.12)] transition-all duration-700 transform group-hover:-translate-y-2">
                            {member.image ? (
                                <Image
                                src={member.image}
                                alt={member.name}
                                fill
                                className="object-cover transition-transform duration-1000 group-hover:scale-105"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                            ) : (
                                <div className="flex items-center justify-center w-full h-full bg-slate-50 text-slate-200 font-semibold text-3xl">
                                    {getInitials(member.name)}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="text-left w-full px-2">
                        <h3 className="text-xl md:text-2xl font-semibold text-[#0F1F40] group-hover:text-blue-600 transition-colors duration-300">
                            {member.name}
                        </h3>
                        {/* Refined divider */}
                        <div className="w-8 h-px bg-slate-200 my-5 group-hover:w-12 group-hover:bg-blue-600 transition-all duration-500"></div>
                        <p className="text-sm text-slate-500 font-normal leading-relaxed whitespace-pre-line tracking-tight">
                            {member.description}
                        </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Page;
