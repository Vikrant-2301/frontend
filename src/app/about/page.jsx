"use client";

import Head from "next/head";
import Image from "next/image";
import { motion } from "framer-motion";
import AboutSectionOne from "@/components/about/AboutSectionOne";

// --- Animation Variants (Same as Jury Page) ---
const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

// --- Grid Pattern Component (Same as Jury Page) ---
const GridPattern = () => (
  <svg
    aria-hidden="true"
    className="absolute inset-0 h-full w-full fill-gray-400/30 stroke-gray-400/30 [mask-image:radial-gradient(100%_100%_at_top_right,white,transparent)]"
  >
    <defs>
      <pattern
        id="grid-pattern"
        width="80"
        height="80"
        patternUnits="userSpaceOnUse"
        x="100%"
        y="-1"
        patternTransform="translate(0 -1)"
      >
        <path d="M.5 80V.5H80" fill="none" />
      </pattern>
    </defs>
    <rect
      width="100%"
      height="100%"
      strokeWidth={0}
      fill="url(#grid-pattern)"
    />
  </svg>
);

export default function AboutPage() {
  return (
    <>
      <Head>
        <title>About Us | DiscoverArch</title>
        <meta
          name="description"
          content="DiscoverArch is redefining how architecture is explored, shared, and celebrated through a global collective."
        />
        <link rel="canonical" href="https://discoverarch.org/about" />
      </Head>

      <main className="bg-white font-sans">
        {/* --- Hero Section (Dark Style like Jury Page) --- */}
        <section className="relative bg-slate-900 text-white py-28 md:py-40 text-center overflow-hidden">
          <GridPattern />
          <div className="container mx-auto px-6 relative z-10">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
            >
              <motion.h1
                variants={fadeInUp}
                className="text-4xl md:text-6xl font-extrabold tracking-tight"
              >
                About Us
              </motion.h1>
              <motion.p
                variants={fadeInUp}
                className="mt-6 text-lg md:text-xl text-slate-300 max-w-3xl mx-auto"
              >
                DiscoverArch is redefining how architecture is explored, shared,
                and celebrated.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* --- Content Sections --- */}

        {/* The Text Content */}
        <AboutSectionOne />
      </main>
    </>
  );
}
