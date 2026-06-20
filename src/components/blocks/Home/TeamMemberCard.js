// src/components/blocks/Home/TeamMemberCard.js
"use client";

import { motion } from "framer-motion";
import ProfileCard from "@/components/ProfileCard";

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

export default function TeamMemberCard({ member, index, showRole }) {
  const handleContactClick = () => {
    if (member.socialLink) {
      window.open(member.socialLink, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <motion.div
      variants={cardVariants}
      custom={index}
      className="w-full h-full flex items-center justify-center"
    >
      <div className="w-full max-w-sm">
        <ProfileCard
          name={member.name}
          title={showRole ? member.role : "Core Team"}
          handle={member.name.replace(/\s+/g, "").toLowerCase()}
          status={showRole ? "DCR" : "Core"}
          contactText="LinkedIn"
          avatarUrl={member.image}
          showUserInfo={true}
          enableTilt={true}
          enableMobileTilt={true}
          onContactClick={handleContactClick}
          behindGlowColor="rgba(125, 190, 255, 0.67)"
          behindGlowEnabled={true}
          innerGradient="linear-gradient(145deg,#60496e8c 0%,#71C4FF44 100%)"
          className="w-full"
        />
      </div>
    </motion.div>
  );
}