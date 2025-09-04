// src/app/team/page.jsx
"use client";

import Head from "next/head";
import { motion } from "framer-motion";
import { coreTeam, collegeReps } from "@/data/teamData";
import TeamMemberCard from "@/components/blocks/Home/TeamMemberCard";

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

const generateStructuredData = (teamMembers) => {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://discoverarch.org";
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "DiscoverArch",
    url: siteUrl,
    logo: `${siteUrl}/assets/ui/logo.png`,
    member: teamMembers.map((member) => ({
      "@type": "Person",
      name: member.name,
      jobTitle: member.role,
      image: `${siteUrl}${member.image}`,
      sameAs: member.socialLink || undefined,
    })),
  };
};

export default function TeamPage() {
  const allTeamMembers = [...coreTeam, ...collegeReps];

  return (
    <>
      <Head>
        <title>Our Team | The Creatives Behind DiscoverArch</title>
        <meta
          name="description"
          content="Meet the passionate core team and dedicated college representatives. We are a collective of innovators shaping the future of architecture."
        />
        <link rel="canonical" href="https://discoverarch.org/team" />
      </Head>

      <main className="bg-white font-sans">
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
                The Minds Behind the Mission
              </motion.h1>
              <motion.p
                variants={fadeInUp}
                className="mt-6 text-lg md:text-xl text-slate-300 max-w-3xl mx-auto"
              >
                A fusion of creativity, strategy, and passion, our team is
                dedicated to building a global stage for architectural talent.
              </motion.p>
            </motion.div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-white">
          <div className="container mx-auto px-6">
            <motion.div
              className="text-center mb-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInUp}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                Our Core Team
              </h2>
              <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
                The architects of our vision, driving the platform forward with
                expertise and dedication.
              </p>
            </motion.div>

            {/* UPDATED GRID for Core Team */}
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-x-8 gap-y-12"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
            >
              {coreTeam.map((member, i) => (
                <TeamMemberCard
                  key={member.name}
                  member={member}
                  index={i}
                  showRole={false}
                />
              ))}
            </motion.div>
          </div>
        </section>

        <section className="py-20 md:py-28 bg-slate-50 border-t border-slate-200">
          <div className="container mx-auto px-6">
            <motion.div
              className="text-center mb-16"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={fadeInUp}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                College Representatives
              </h2>
              <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
                Our enthusiastic ambassadors fostering the DiscoverArch spirit
                on campuses worldwide.
              </p>
            </motion.div>

            <motion.div
              className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-8 gap-y-12"
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.05 }}
            >
              {collegeReps.map((member, i) => (
                <TeamMemberCard
                  key={member.name}
                  member={member}
                  index={i}
                  showRole={true}
                />
              ))}
            </motion.div>
          </div>
        </section>
      </main>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(generateStructuredData(allTeamMembers)),
        }}
      />
    </>
  );
}
