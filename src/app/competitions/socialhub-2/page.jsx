import React from "react";
import PageOne from "@/components/competitions/socialhub-2/PageOne";
import Countdown from "@/components/competitions/socialhub-2/Countdown";
import MarqueeTicker from "@/components/competitions/socialhub-2/MarqueeTicker";
import IGBCBanner from "@/components/competitions/socialhub-2/IGBCBanner";
import AnimatedStats from "@/components/competitions/socialhub-2/AnimatedStats";
import TimelineBar from "@/components/competitions/socialhub-2/Timeline";
import PageTwo from "@/components/competitions/socialhub-2/PageTwo";
import PageThree from "@/components/competitions/socialhub-2/PageThree";
import HowItWorks from "@/components/competitions/socialhub-2/HowItWorks";
import { Jury } from "@/components/competitions/socialhub-2/Jury";
import JuryVideo from "@/components/competitions/socialhub-2/JuryVideo";
import PageFour from "@/components/competitions/socialhub-2/PageFour";
import Testimonials from "@/components/competitions/socialhub-2/Testimonials";
import PastEntries from "@/components/competitions/socialhub-2/PastEntries";
import Resources from "@/components/competitions/socialhub-2/Resources";
import FAQ from "@/components/competitions/socialhub-2/Faq";
import StickyNav from "@/components/competitions/socialhub-2/StickyNav";

export const metadata = {
  title: "The Social Hub 2.0: Reimagining Community Spaces | Architecture Competition",
  description:
    "Join The Social Hub 2.0 international architecture competition. From museums to memorials, craft a place that unites and inspires with sustainable design and compelling storytelling.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/socialhub-2`,
  },
  openGraph: {
    title: "The Social Hub 2.0 | DiscoverArch",
    description:
      "Join The Social Hub 2.0 architecture competition. Reimagining community spaces, craft meaningful socio-cultural hubs and win prizes worth ₹20,000 INR.",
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
    <div className="relative min-h-screen text-slate-900 selection:bg-emerald-800 selection:text-white">
      {/* Schema.org Structured Event Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Event",
            name: "The Social Hub 2.0: Reimagining Community Spaces",
            startDate: "2026-09-04T00:00:00Z",
            endDate: "2026-11-07T23:59:59Z",
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
            location: {
              "@type": "VirtualLocation",
              url: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/competitions/socialhub-2`,
            },
            image: [
              `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/assets/ui/socialhub.png`,
            ],
            description: "Join The Social Hub 2.0, an international architecture competition to design socio-cultural community spaces rooted in heritage and sustainability.",
            organizer: {
              "@type": "Organization",
              name: "DiscoverArch",
              url: process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org",
            },
          }),
        }}
      />

      {/* Sticky section navigator */}
      <StickyNav />

      {/* ── Page Flow ── */}
      <main className="relative z-10">

        {/* 1. Hero */}
        <PageOne />

        {/* 2. Live countdown to next deadline */}
        <Countdown />

        {/* 3. Scrolling info ticker strip */}
        <MarqueeTicker />

        {/* 4. IGBC green building framework */}
        <IGBCBanner />

        {/* 5. Season 1.0 animated statistics */}
        <AnimatedStats />

        {/* 6. Competition milestone timeline */}
        <TimelineBar />

        {/* 7. Prizes & accolades */}
        <PageTwo />

        {/* 8. Design brief, typologies & judging */}
        <PageThree />

        {/* 9. How to enter — 5-step process */}
        <HowItWorks />

        {/* 10. Jury panel portraits */}
        <Jury />

        {/* 11. Past jury session YouTube recording */}
        <JuryVideo />

        {/* 12. Rules & registration fees */}
        <PageFour />

        {/* 13. Participant testimonials carousel */}
        <Testimonials />

        {/* 14. Season 1.0 winners gallery */}
        <PastEntries />

        {/* 15. Downloadable resources & links */}
        <Resources />

        {/* 16. FAQ */}
        <FAQ />

      </main>
    </div>
  );
}
