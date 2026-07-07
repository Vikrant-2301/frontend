import React from "react";
import Link from "next/link";
import { Sparkles, ArrowLeft } from "lucide-react";
import PageOne from "@/components/competitions/socialhub-2/PageOne";
import TimelineBar from "@/components/competitions/socialhub-2/Timeline";
import PageTwo from "@/components/competitions/socialhub-2/PageTwo";
import PageThree from "@/components/competitions/socialhub-2/PageThree";
import PageFour from "@/components/competitions/socialhub-2/PageFour";
import HowItWorks from "@/components/competitions/socialhub-2/HowItWorks";
import { Jury } from "@/components/competitions/socialhub-2/Jury";
import Faq from "@/components/competitions/socialhub-2/Faq";
import PastEntries from "@/components/competitions/socialhub-2/PastEntries";

export const metadata = {
  title: "The Social Hub 2.0: Reimagining Community Spaces | Architecture Competition",
  description:
    "Join The Social Hub 2.0, an architecture competition to design inclusive community spaces. Foster interaction, cultural exchange, and growth through innovative design.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/socialhub-2`,
  },
  openGraph: {
    title: "The Social Hub 2.0 | DiscoverArch",
    description:
      "Join The Social Hub 2.0, a premier architecture competition. Design inclusive community spaces and win exciting prizes.",
    url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/socialhub-2`,
    type: "website",
    images: [
      {
        url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/assets/ui/socialhub.png`,
        width: 1200,
        height: 630,
        alt: "The Social Hub 2.0 Competition",
      },
    ],
  },
};

export default function SocialHub2Page() {
  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Event",
            name: "The Social Hub 2.0",
            startDate: "2025-03-11T00:00:00Z",
            endDate: "2025-07-30T23:59:59Z",
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode:
              "https://schema.org/OnlineEventAttendanceMode",
            location: {
              "@type": "VirtualLocation",
              url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/socialhub-2`,
            },
            image: [
              `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/assets/ui/socialhub.png`,
            ],
            description:
              "Join The Social Hub 2.0, a premier architecture competition for community spaces.",
            organizer: {
              "@type": "Organization",
              name: "DiscoverArch",
              url:
                process.env.NEXT_PUBLIC_SITE_URL ||
                "https://www.discoverarch.org",
            },
          }),
        }}
      />

      {/* Container that restricts height to viewport so user can see footer right below */}
      <div className="relative w-full h-[85vh] min-h-[600px] overflow-hidden">
        
        {/* Overlay */}
        <div className="absolute inset-0 z-40 bg-[#02091a]/85 backdrop-blur-[24px] flex flex-col items-center justify-center p-4 pt-24 md:pt-28 overflow-hidden">
          
          {/* Subtle grid pattern in the background of the overlay */}
          <div className="absolute inset-0 pointer-events-none opacity-[0.03]" style={{
            backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg,rgba(255,255,255,1) 1px,transparent 1px)",
            backgroundSize: "72px 72px",
          }} />
          
          {/* Top highlight line */}
          <div className="absolute top-0 left-0 right-0 h-px"
            style={{ background: "linear-gradient(90deg,transparent,rgba(29,78,216,0.5),transparent)" }} />

          {/* Premium Glass Card */}
          <div 
            className="relative w-full max-w-xl mx-auto p-6 sm:p-10 md:p-14 rounded-3xl flex flex-col items-center text-center transform hover:scale-[1.02] transition-transform duration-500 overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.5)]"
            style={{
              borderColor: "rgba(255,255,255,0.07)",
              background: "rgba(255,255,255,0.025)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
          >
            {/* Subtle glow inside the card */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[80%] h-[120px] rounded-full pointer-events-none"
              style={{ background: "radial-gradient(circle, rgba(37,99,235,0.15) 0%, transparent 70%)" }} />

            <div className="w-20 h-20 bg-blue-900/30 rounded-full border border-blue-500/30 flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(37,99,235,0.2)] relative">
               <Sparkles className="w-8 h-8 text-blue-400" />
               <div className="absolute inset-0 rounded-full animate-ping opacity-20 border border-blue-400" />
            </div>

            <div className="flex items-center gap-2 mb-5">
               <div className="w-4 h-px bg-blue-600" />
               <span className="text-[10px] font-bold tracking-[0.26em] uppercase text-blue-400">Social Hub 2.0</span>
               <div className="w-4 h-px bg-blue-600" />
            </div>

            <h3 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-5 leading-tight">
              Coming <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Soon</span>
            </h3>
            
            <p className="text-sm md:text-base text-slate-400 leading-relaxed font-light mb-10 max-w-md">
              We are preparing an extraordinary architectural experience. The brief, jury, and registration details for The Social Hub 2.0 will be unlocked shortly. Stay tuned!
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full justify-center">
              <div className="px-8 py-3.5 bg-white/5 border border-white/10 text-slate-300 rounded-full text-sm font-semibold tracking-wide flex items-center justify-center w-full sm:w-auto min-w-[160px]">
                 Releasing Soon
              </div>
              <Link
                href="/competitions"
                className="group inline-flex items-center justify-center gap-2.5 px-8 py-3.5 bg-blue-600 hover:bg-blue-500 text-white rounded-full text-sm font-semibold tracking-wide transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] w-full sm:w-auto min-w-[160px]"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-300" />
                Go Back
              </Link>
            </div>
          </div>
        </div>

        {/* The rest of the page - it's rendered but cut off by overflow-hidden so the page isn't huge */}
        <div className="pointer-events-none select-none absolute top-0 left-0 w-full opacity-30">
          <PageOne />
          <TimelineBar />
          <PageTwo />
          <PastEntries />
          <PageThree />
          <Jury />
          <PageFour />
          <HowItWorks />
          <Faq />
        </div>
      </div>
    </div>
  );
}
