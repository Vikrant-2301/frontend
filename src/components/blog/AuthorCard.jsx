// src/components/blog/AuthorCard.jsx
"use client";
import React from "react";
import { motion } from "framer-motion";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Facebook, Twitter, Instagram, Linkedin, ArrowUpRight, Award, Feather } from "lucide-react";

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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-3xl bg-white border border-slate-200/90 p-8 sm:p-10 shadow-[0_4px_24px_rgba(0,0,0,0.03)]"
    >
      {/* Top subtle blue accent */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-600 to-indigo-600" />

      <div className="flex flex-col sm:flex-row gap-6 items-start">
        {/* Avatar */}
        <div className="shrink-0">
          <Avatar className="h-20 w-20 ring-4 ring-blue-50 border-2 border-slate-200">
            <AvatarImage src={avatarSrc} alt={author.name} className="object-cover" />
            <AvatarFallback
              className="text-xl font-bold bg-gradient-to-br from-blue-600 to-indigo-700 text-white"
            >
              {getInitials(author.name)}
            </AvatarFallback>
          </Avatar>
        </div>

        {/* Info */}
        <div className="flex-1">
          {/* Label */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-black tracking-[0.24em] uppercase text-blue-600 flex items-center gap-1.5">
              <Feather size={12} /> Editorial Author
            </span>
          </div>

          <h4 className="text-xl font-black text-slate-900 mb-2.5 tracking-tight">{author.name}</h4>
          
          <p className="text-slate-600 text-sm leading-relaxed font-normal mb-5">
            {author.description || "Contributing author and architectural thinker at DiscoverArch. Dedicated to exploring spatial theory, emerging design technologies, and historical built environments."}
          </p>

          {/* Social Links */}
          {author.socials && (author.socials.facebook || author.socials.twitter || author.socials.instagram || author.socials.linkedin) && (
            <div className="flex items-center gap-2.5 pt-4 border-t border-slate-100">
              <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 mr-1">Connect:</span>
              {author.socials.twitter && (
                <a href={author.socials.twitter} target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-slate-50 hover:bg-sky-50 text-slate-500 hover:text-sky-500 transition-colors border border-slate-200" title="Twitter / X">
                  <Twitter className="w-3.5 h-3.5" />
                </a>
              )}
              {author.socials.linkedin && (
                <a href={author.socials.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-slate-50 hover:bg-blue-50 text-slate-500 hover:text-blue-600 transition-colors border border-slate-200" title="LinkedIn">
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
              )}
              {author.socials.instagram && (
                <a href={author.socials.instagram} target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-slate-50 hover:bg-pink-50 text-slate-500 hover:text-pink-500 transition-colors border border-slate-200" title="Instagram">
                  <Instagram className="w-3.5 h-3.5" />
                </a>
              )}
              {author.socials.facebook && (
                <a href={author.socials.facebook} target="_blank" rel="noopener noreferrer" className="p-2 rounded-xl bg-slate-50 hover:bg-indigo-50 text-slate-500 hover:text-indigo-600 transition-colors border border-slate-200" title="Facebook">
                  <Facebook className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
