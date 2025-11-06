// src/app/jury/page.jsx
"use client";

import Head from "next/head";
import { motion } from "framer-motion";
import { juryData } from "@/data/juryData";
import TeamMemberCard from "@/components/blocks/Home/TeamMemberCard"; // Re-using your team card component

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

export default function JuryPage() {
  return (
    <>
      <Head>
        <title>Our Jury | Esteemed Panel at DiscoverArch</title>
        <meta
          name="description"
          content="Meet the distinguished jury members who have evaluated our competitions, including The Social Hub, ArchiVeda, and more."
        />
        <link rel="canonical" href="https://discoverarch.org/jury" />
      </Head>

      <main className="bg-white font-sans">
        {/* --- Hero Section --- */}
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
                Esteemed Jury Panel
              </motion.h1>
              <motion.p
                variants={fadeInUp}
                className="mt-6 text-lg md:text-xl text-slate-300 max-w-3xl mx-auto"
              >
                We are honored to have our competitions judged by a panel of
                distinguished architects, academics, and industry leaders.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {/* --- Jury Sections per Competition --- */}
        {juryData.map((competition, compIndex) => (
          <section
            key={competition.slug}
            className={`py-20 md:py-28 ${
              compIndex % 2 === 0
                ? "bg-white"
                : "bg-slate-50 border-t border-slate-200"
            }`}
          >
            <div className="container mx-auto px-6">
              <motion.div
                className="text-center mb-16"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeInUp}
              >
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                  {competition.competition}
                </h2>
                <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
                  The panel for the {competition.competition} competition.
                </p>
              </motion.div>

              <motion.div
                className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-8 gap-y-12"
                variants={staggerContainer}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.05 }}
              >
                {competition.members.map((member, i) => (
                  <TeamMemberCard
                    key={member.name}
                    member={{ ...member, role: member.description }} // Adapt jury data to team card props
                    index={i}
                    showRole={true} // This will show the description
                  />
                ))}
              </motion.div>
            </div>
          </section>
        ))}
      </main>
    </>
  );
}
