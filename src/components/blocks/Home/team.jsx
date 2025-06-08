"use client";

import Image from "next/image";
import Link from "next/link";
import Head from "next/head";
import { motion } from "framer-motion";

// Animation Config
const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i = 1) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.05,
      duration: 0.4,
      ease: "easeOut",
    },
  }),
};

// Core Team Data
const coreTeamMembers = [
  { name: "Pratham Garg", image: "/assets/team/Pratham_1.jpg" },
  { name: "Vikrant Yadav", image: "/assets/team/Vikrant_1.png" },
  { name: "Rinku Pradhan", image: "/assets/team/rinku.jpg" },
  { name: "Tania Rajput", image: "/assets/team/Tania_1.jpg" },
  { name: "Omm Dhal Mahapatra", image: "/assets/team/omm.jpg" },
  { name: "Gaurav Pal", image: "/assets/team/gaurav (2).jpeg" },
  { name: "Raghav Bamral", image: "/assets/team/Raghav.jpg" },
];

// College Representatives
const collegeReps = [
  {
    name: "Madhan Raj",
    image: "/assets/team/dcr/Madhan Raj.jpg",
    link: "http://www.linkedin.com/in/madhan-raj-b79811266",
  },
  {
    name: "Garv Gupta",
    image: "/assets/team/dcr/Garv Gupta.jpg",
    link: "https://www.linkedin.com/in/garv-gupta-125b282b5",
  },
  {
    name: "Mini Praba",
    image: "/assets/team/dcr/Mini Praba.JPG",
    link: "https://in.linkedin.com/in/minipraba-g-a84231277",
  },
  {
    name: "Ishika Saxena",
    image: "/assets/team/dcr/Ishika Saxena.jpg",
    link: "https://www.linkedin.com/in/ishika-saxena-79596a332",
  },
  {
    name: "Nikita Bagoria",
    image: "/assets/team/dcr/Nikita Bagoria.jpeg",
    link: "https://www.linkedin.com/in/nikita-bagoria-075866240",
  },
  {
    name: "Jiya Ghai",
    image: "/assets/team/dcr/Jiya Ghai.jpg",
    link: "https://www.linkedin.com/in/jiya-ghai-31ba742a9",
  },
  {
    name: "Mehar sultana",
    image: "/assets/team/dcr/Mehar Sultana.jpg",
    link: "",
  },
  {
    name: "Saransh Sharma",
    image: "/assets/team/dcr/Saransh Sharma.png",
    link: "https://www.linkedin.com/in/saransh-sharma-a5a296218/",
  },
  { name: "Priyanshu", image: "/assets/team/dcr/Priyanshu.jpg", link: "" },
  {
    name: "Mohammad Fouad Akkad",
    image: "/assets/team/dcr/Mohammad Fouad.jpg",
    link: "https://www.linkedin.com/in/mohammad-fouad-akkad-028754279/",
  },
  {
    name: "Modeshzwar S",
    image: "/assets/team/dcr/Modeshzwar.jpeg",
    link: "https://www.linkedin.com/in/modeshzwar-s-986893310/",
  },
];

// Core Team Card
const CoreTeamCard = ({ member, index }) => (
  <motion.div
    className="relative group aspect-square overflow-hidden shadow-sm"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    custom={index}
    variants={fadeInUp}
  >
    <Image
      src={member.image}
      alt={member.name}
      fill
      priority={index < 2} // Only first 2 images are priority
      className="object-cover grayscale"
    />
    <div className="absolute bottom-0 w-full bg-black bg-opacity-50 py-2 px-1 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <p className="text-white text-sm font-medium">{member.name}</p>
    </div>
  </motion.div>
);

// College Rep Card
const CollegeRepCard = ({ member, index }) => (
  <motion.a
    href={member.link || "#"}
    target="_blank"
    rel="noopener noreferrer"
    title={`View ${member.name}'s LinkedIn`}
    className="relative group aspect-square overflow-hidden shadow-sm"
    initial="hidden"
    whileInView="visible"
    viewport={{ once: true }}
    custom={index}
    variants={fadeInUp}
  >
    <Image
      src={member.image}
      alt={member.name}
      fill
      loading="lazy" // All reps are lazy, no priority
      className="object-cover grayscale"
    />
    <div className="absolute bottom-0 w-full bg-black bg-opacity-50 py-2 px-1 text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
      <p className="text-white text-sm font-medium">{member.name}</p>
    </div>
  </motion.a>
);

// SEO Structured Data
const generateStructuredData = (members) => ({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "DiscoverArch",
  url: "https://discoverarch.org",
  description: "A community of passionate architects and designers.",
  member: members.map((member) => ({
    "@type": "Person",
    name: member.name,
    url: member.link || "",
    image: `https://discoverarch.org${member.image}`,
  })),
});

const MyTeam = () => {
  return (
    <>
      <Head>
        <title>Meet Our Team - DiscoverArch</title>
        <meta
          name="description"
          content="Meet the passionate team behind DiscoverArch."
        />
        <meta
          name="keywords"
          content="DiscoverArch Team, Architecture, Designers, College Reps"
        />
        <meta name="author" content="DiscoverArch" />
        <meta property="og:title" content="Meet Our Team - DiscoverArch" />
        <meta
          property="og:description"
          content="Get to know the people behind DiscoverArch."
        />
        <meta
          property="og:image"
          content="https://discoverarch.org/og-team-image.jpg"
        />
        <meta property="og:url" content="https://discoverarch.org/team" />
        <meta property="og:type" content="website" />
        <link rel="canonical" href="https://discoverarch.org/team" />
      </Head>

      <section className="px-2 py-16 mx-auto max-w-screen-xl sm:px-4 lg:px-6 lg:py-24">
        <section className="mb-16">
          <h3 className="text-3xl font-bold text-gray-800 mb-8 text-center">
            Our Team
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-2">
            {coreTeamMembers.map((member, i) => (
              <CoreTeamCard key={member.name} member={member} index={i} />
            ))}
          </div>
        </section>

        <section>
          <h3 className="text-2xl font-semibold text-gray-800 mb-6 text-center">
            College Representatives
          </h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-7 gap-2">
            {collegeReps.map((member, i) => (
              <CollegeRepCard key={member.name} member={member} index={i} />
            ))}
          </div>
        </section>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            generateStructuredData([...coreTeamMembers, ...collegeReps])
          ),
        }}
      />
    </>
  );
};

export default MyTeam;
