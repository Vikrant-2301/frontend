"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import AboutSectionOne from "@/components/about/AboutSectionOne";
import MyTeam from "@/components/blocks/Home/team";

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <div className="relative h-[60vh] md:h-[80vh] overflow-hidden rounded-b-[50px]">
        <Image
          src="/assets/about/bg-about.png" // Ensure this image exists
          alt="About DiscoverArch Background"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/20 z-10" />{" "}
        {/* Adjusted gradient for better readability */}
        <div className="absolute inset-0 flex flex-col justify-center items-center text-white text-center px-4 z-20">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl md:text-6xl font-bold mb-4 text-white"
          >
            ABOUT US
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="max-w-2xl text-base md:text-lg text-white/90" // Slightly more opaque for better contrast
          >
            DiscoverArch is redefining how architecture is explored, shared, and
            celebrated.
          </motion.p>
        </div>
      </div>
      <AboutSectionOne />
    </>
  );
}
