// src/components/about/MediaPartners.jsx
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import Marquee from "@/components/ui/marquee";

const mediaPartners = [
  "/assets/about/1.png",
  "/assets/about/2.png",
  "/assets/about/3.png",
  "/assets/about/4.png",
  "/assets/about/5.png",
  "/assets/about/6.png",
  "/assets/about/8.png",
  "/assets/about/9.png",
  "/assets/about/10.png",
  "/assets/about/11.png",
];

const PartnerLogo = ({ src, index }) => (
  <div className="flex items-center justify-center mx-8">
    <Image
      src={src}
      alt={`Media Partner ${index + 1}`}
      width={150}
      height={90}
      className="object-contain filter grayscale hover:grayscale-0 transition-all duration-300 ease-in-out"
    />
  </div>
);

export function MediaPartners() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          className="text-3xl font-bold text-zinc-900 mb-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          Trusted by Leading Platforms
        </motion.h2>
        <motion.p
          className="text-zinc-600 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Our initiatives are recognized and supported by key players in the
          architectural community.
        </motion.p>
        <div className="relative">
          <Marquee pauseOnHover className="[--duration:50s]">
            {mediaPartners.map((src, i) => (
              <PartnerLogo key={`marquee-1-${i}`} src={src} index={i} />
            ))}
          </Marquee>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-white"></div>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-white"></div>
        </div>
      </div>
    </section>
  );
}
