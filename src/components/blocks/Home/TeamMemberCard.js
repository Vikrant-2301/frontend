// src/components/blocks/Home/TeamMemberCard.js
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Linkedin } from "lucide-react";

// Animation for the card itself
const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.05,
      duration: 0.5,
      ease: "easeOut",
    },
  }),
};

// SVG Icon for LinkedIn
const LinkedInIcon = () => (
    <div className="bg-white/10 backdrop-blur-sm p-2 rounded-full group-hover:bg-white/20 transition-colors">
        <Linkedin className="h-5 w-5" />
    </div>
);

export default function TeamMemberCard({ member, index, showRole }) {
  const Component = member.socialLink ? "a" : "div";
  const componentProps = member.socialLink
    ? {
        href: member.socialLink,
        target: "_blank",
        rel: "noopener noreferrer",
        title: `View ${member.name}'s profile`,
      }
    : {};

    return (
        <motion.div
            variants={cardVariants}
            custom={index}
            className="w-full h-full"
        >
            <Component {...componentProps} className="group flex flex-col items-center text-center">
                <div
                    className="relative block w-full aspect-[4/5] rounded-xl overflow-hidden shadow-lg transition-shadow duration-300 hover:shadow-2xl"
                >
                    <Image
                        src={member.image}
                        alt={`Profile photo of ${member.name}`}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                        priority={index < 8}
                        className="object-cover object-center w-full h-full grayscale transition-all duration-500 ease-in-out group-hover:grayscale-0 group-hover:scale-105"
                    />

                    {/* SEO Role */}
                    <span className="sr-only">{member.role}</span>

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300" />

                    {showRole && (
                        <div className="absolute bottom-0 left-0 p-5 w-full text-white text-left">
                             <motion.div
                                className="flex items-center justify-between"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: 0.1 }}
                            >
                                <div>
                                    <h3 className="font-bold text-lg md:text-xl">{member.name}</h3>
                                    
                                </div>
                                {member.socialLink && <LinkedInIcon />}
                            </motion.div>
                        </div>
                    )}
                    
                    {!showRole && member.socialLink && (
                        <div className="absolute bottom-0 right-0 p-5 text-white">
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.3, delay: 0.1 }}
                            >
                                <LinkedInIcon />
                            </motion.div>
                        </div>
                    )}

                    <div className="absolute inset-0 border-2 border-transparent rounded-xl group-hover:border-white/20 transition-colors duration-300 pointer-events-none" />
                </div>
                
                {!showRole && (
                    <div className="mt-4 text-center">
                        <h3 className="font-bold text-slate-900 text-lg">{member.name}</h3>
                    </div>
                )}
            </Component>
        </motion.div>
    );
}