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

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 bg-slate-900 text-white overflow-hidden">
        {/* Abstract Background Elements */}
        <div className="absolute inset-0 bg-[url('/assets/ui/noise.png')] opacity-10 mix-blend-overlay pointer-events-none"></div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/4 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl pointer-events-none"></div>
        
        <div className="relative container mx-auto px-4 text-center z-10 max-w-4xl">
          <span className="inline-block py-1 px-3 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm font-medium mb-6 backdrop-blur-sm">
            Join the Panel
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight leading-tight">
            Distinguished <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">Jury Panel</span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Join a network of esteemed architects and designers. Help shape the future of architecture by evaluating groundbreaking ideas from students and professionals worldwide.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="https://forms.gle/YTodqCGaFeLVv5dB7" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-white text-slate-900 hover:bg-gray-100 hover:text-black px-8 py-6 rounded-full text-base font-bold shadow-xl shadow-blue-900/20 transition-all hover:scale-105 active:scale-95 group">
                Apply to be a Juror <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Info Section */}
      <section className="py-16 bg-gray-50 border-b border-gray-200">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 tracking-tight">Why Join Our Panel?</h2>
            <p className="text-gray-600 text-lg">Being a juror at DiscoverArch is a prestigious opportunity to mentor the next generation and network with industry leaders.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
             {[
                { title: "Review Innovative Projects", desc: "Evaluate cutting-edge designs from global talent." },
                { title: "Global Networking", desc: "Connect with architects and designers worldwide." },
                { title: "Certificate of Recognition", desc: "Receive official acknowledgement for your contribution." }
             ].map((item, i) => (
               <div key={i} className="flex flex-col items-center text-center p-8 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                 <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-6 h-6" />
                 </div>
                 <h3 className="font-bold text-gray-900 text-lg mb-2">{item.title}</h3>
                 <p className="text-gray-500 text-sm">{item.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* Previous Jury Section */}
      <section className="py-20 lg:py-24 container mx-auto px-4">
        <div className="text-center mb-16 lg:mb-24">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 tracking-tight">Previous Jury Members</h2>
          <div className="w-20 h-1.5 bg-blue-600 mx-auto rounded-full mb-6"></div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Meet the distinguished professionals who have graced our panels in past competitions, setting the standard for architectural excellence.
          </p>
        </div>

        <div className="space-y-24">
          {juryData.map((competition, idx) => (
            <div key={idx} className="relative">
                {/* Competition Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 border-b border-gray-100 pb-6">
                 <div>
                    <span className="text-blue-600 font-semibold tracking-widest text-xs uppercase mb-2 block">Competition Jury</span>
                    <h3 className="text-3xl font-bold text-slate-900">{competition.competition}</h3>
                 </div>
                 {/* Decorative Pill */}
                 <div className="hidden md:block px-4 py-1.5 bg-gray-50 border border-gray-200 rounded-full text-gray-500 text-xs font-semibold uppercase tracking-wider">
                    {competition.slug === 'architopia-2' ? 'Upcoming' : 'Past Panel'}
                 </div>
              </div>
              
              {/* Members Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                {competition.members.map((member, mIdx) => (
                  <div key={mIdx} className="group flex flex-col items-center text-center">
                    <div className="relative w-48 h-48 sm:w-56 sm:h-56 mb-6">
                        <div className="absolute inset-0 rounded-full border-2 border-gray-100 group-hover:border-blue-500/30 transition-colors duration-300"></div>
                        {/* Image Container with Circle Crop */}
                        <div className="relative w-full h-full rounded-full overflow-hidden bg-gray-100 shadow-lg group-hover:shadow-xl transition-all duration-300 transform group-hover:-translate-y-2">
                            {member.image ? (
                                <Image
                                src={member.image}
                                alt={member.name}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                            ) : (
                                <div className="flex items-center justify-center w-full h-full bg-slate-200 text-slate-400 font-bold text-2xl">
                                    {getInitials(member.name)}
                                </div>
                            )}
                        </div>
                         {/* Optional Badge */}
                         {/* <div className="absolute bottom-0 right-4 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs font-bold border-2 border-white shadow-sm">
                            J
                         </div> */}
                    </div>

                    <h4 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">{member.name}</h4>
                    <p className="text-sm text-gray-500 font-medium leading-relaxed max-w-[200px] mx-auto whitespace-pre-line">
                        {member.description}
                    </p>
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
