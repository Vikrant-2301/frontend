"use client";

import dynamic from "next/dynamic";
import AboutManifesto from "@/components/about/v2/AboutManifesto";
import AboutEcosystem from "@/components/about/v2/AboutEcosystem";
import AboutValues from "@/components/about/v2/AboutValues";
import AboutPartnersMarquee from "@/components/about/v2/AboutPartnersMarquee";

const AboutStats = dynamic(() => import("./AboutStats"), { ssr: true });
const AboutTeam = dynamic(() => import("./AboutTeam"), { ssr: false });
const AboutTestimonials = dynamic(() => import("./AboutTestimonials"), { ssr: false });

/**
 * Home page About section using the same refined alternating Light ↔ Dark
 * architectural design system as /about, /team, /career, and /jury-panel.
 */
export default function AboutSectionOne() {
  return (
    <>
      <AboutManifesto />        {/* LIGHT — Editorial Manifesto & Timeline */}
      <AboutEcosystem />        {/* DARK  — 4-Pillar Bento w/ Beam & Spotlight */}
      <AboutValues />           {/* LIGHT — Core Principles & Parallax Frame */}
      <AboutStats />            {/* DARK  — Global Reach Stats & Globe */}
      <AboutPartnersMarquee />  {/* LIGHT — Global Media Partners Ribbon */}
      <AboutTeam />             {/* DARK Core Team + LIGHT College Reps */}
      <AboutTestimonials />     {/* DARK  — Community Testimonials */}
    </>
  );
}
