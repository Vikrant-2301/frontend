// src/components/portfolio/themes/minimal/ProjectsSection.jsx
"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function MinimalProjectsSection({ portfolio, projects }) {
  const publishedProjects = projects?.filter(p => p.status === "published") || [];
  const [activeCategory, setActiveCategory] = useState("All");

  if (!publishedProjects.length || portfolio?.showProjects === false) return null;

  // Extract unique categories
  const categories = ["All", ...Array.from(new Set(
    publishedProjects.flatMap(p => p.categories || [])
  ))].filter(Boolean);

  // Filter projects
  const filtered = activeCategory === "All"
    ? publishedProjects
    : publishedProjects.filter(p => p.categories?.includes(activeCategory));

  return (
    <section id="projects" className="py-32 bg-[#111] relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        
        {/* Header & Filters */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/30 mb-4">Selected Work</p>
            <h2 className="text-4xl lg:text-5xl font-black text-white">Projects</h2>
          </motion.div>

          {categories.length > 1 && (
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-wrap gap-2"
            >
              {categories.map((cat) => (
                <button key={cat} onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-bold transition-all ${
                    activeCategory === cat
                      ? "bg-white text-black"
                      : "bg-white/5 text-white/50 hover:bg-white/10 hover:text-white"
                  }`}>
                  {cat}
                </button>
              ))}
            </motion.div>
          )}
        </div>

        {/* Project Grid */}
        <motion.div layout className="grid gap-6 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {filtered.map((proj, i) => (
              <motion.div
                key={proj._id || i}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative overflow-hidden rounded-[2rem] bg-[#0a0a0a] ${
                  i === 0 && filtered.length % 2 !== 0 ? "md:col-span-2 md:aspect-[2/1]" : "aspect-square md:aspect-[4/5]"
                }`}
              >
                <Link href={`/p/${proj.slug}`} className="block w-full h-full outline-none">
                  {/* Background Image */}
                  {proj.coverImage ? (
                    <div className="absolute inset-0">
                      <Image
                        src={proj.coverImage}
                        alt={proj.title}
                        fill
                        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      {/* Dark overlay */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
                    </div>
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
                  )}

                  {/* Content */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500 ease-out">
                      {proj.categories?.[0] && (
                        <span className="inline-block px-3 py-1 mb-4 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-bold text-white uppercase tracking-wider">
                          {proj.categories[0]}
                        </span>
                      )}
                      <div className="flex items-end justify-between gap-4">
                        <div>
                          <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2">{proj.title}</h3>
                          {proj.subtitle && (
                            <p className="text-sm text-white/60 line-clamp-1">{proj.subtitle}</p>
                          )}
                        </div>
                        <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center shrink-0 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-500 ease-out">
                          <ArrowUpRight className="w-5 h-5" />
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
