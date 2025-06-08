"use client";

import Image from "next/image";
import { motion } from "framer-motion";

// Partner list
const mediaPartners = [
  { image: "/assets/about/1.png" },
  { image: "/assets/about/2.png" },
  { image: "/assets/about/3.png" },
  { image: "/assets/about/4.png" },
  { image: "/assets/about/5.png" },
  { image: "/assets/about/6.png" },
  { image: "/assets/about/8.png" },
  { image: "/assets/about/9.png" },
  { image: "/assets/about/10.png" },
  { image: "/assets/about/11.png" },
];

// Animation variants
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0 },
};

export default function MediaPartners() {
  return (
    <section
      id="media-partners"
      className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-200 py-4 px-4 flex flex-col items-center justify-center"
    >
      <h1 className="text-center max-w-lg mb-6 font-sans text-3xl font-bold leading-none tracking-tight text-gray-900 sm:text-4xl md:mx-auto">
        Our Media Partners
      </h1>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 w-full max-w-5xl px-2"
      >
        {mediaPartners.map((partner, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            className="flex items-center justify-center p-2"
          >
            <Image
              src={partner.image}
              alt={`Media Partner ${index + 1}`}
              width={160}
              height={100}
              loading="lazy"
              className="object-contain h-24 w-auto filter grayscale hover:grayscale-0 transition duration-300 ease-in-out"
            />
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
