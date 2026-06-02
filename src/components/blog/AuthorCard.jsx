// src/components/blog/AuthorCard.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Facebook, Twitter, Instagram, Linkedin, ArrowUpRight } from "lucide-react";

const getInitials = (name) => {
  if (!name) return "DA";
  const names = name.split(" ");
  return names.length > 1
    ? `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase()
    : name.slice(0, 2).toUpperCase();
};

export const AuthorCard = ({ author }) => {
  if (!author) return null;
  const avatarSrc = author.image || `https://avatar.vercel.sh/${author.name}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mt-16 relative overflow-hidden rounded-2xl"
      style={{ background: "#02091a" }}
    >
      {/* Decorative glow */}
      <div
        className="absolute top-0 right-0 w-56 h-56 pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(29,78,216,0.2) 0%, transparent 70%)",
          transform: "translate(30%,-30%)",
        }}
      />
      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px"
        style={{ background: "linear-gradient(90deg,transparent,rgba(29,78,216,0.6),transparent)" }}
      />

      <div className="relative z-10 p-8 flex flex-col sm:flex-row gap-6 items-start">
        {/* Avatar */}
        <div className="shrink-0">
          <Avatar className="h-20 w-20 border-2" style={{ borderColor: "rgba(29,78,216,0.4)" }}>
            <AvatarImage src={avatarSrc} alt={author.name} />
            <AvatarFallback
              className="text-xl font-bold"
              style={{ background: "rgba(29,78,216,0.15)", color: "#60a5fa" }}
            >
              {getInitials(author.name)}
            </AvatarFallback>
          </Avatar>
        </div>

        {/* Info */}
        <div className="flex-1">
          {/* Label */}
          <div className="flex items-center gap-2 mb-3">
            <div className="w-4 h-px" style={{ background: "#3b82f6" }} />
            <span className="text-[9px] font-bold tracking-[0.24em] uppercase text-blue-400">About the Author</span>
          </div>
          <h4 className="text-xl font-bold text-white mb-2">{author.name}</h4>
          <p className="text-slate-400 text-sm leading-relaxed font-light">
            {author.description || "Contributing author and architectural thinker at DiscoverArch. Passionate about design, community, and the future of the built environment."}
          </p>

          {/* Social Links */}
          {author.socials && (author.socials.facebook || author.socials.twitter || author.socials.instagram || author.socials.linkedin) && (
            <div className="flex items-center gap-4 mt-4">
              {author.socials.facebook && (
                <a href={author.socials.facebook} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-500 transition-colors">
                  <Facebook className="w-4 h-4" />
                </a>
              )}
              {author.socials.twitter && (
                <a href={author.socials.twitter} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-400 transition-colors">
                  <Twitter className="w-4 h-4" />
                </a>
              )}
              {author.socials.instagram && (
                <a href={author.socials.instagram} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-pink-500 transition-colors">
                  <Instagram className="w-4 h-4" />
                </a>
              )}
              {author.socials.linkedin && (
                <a href={author.socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-blue-600 transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
