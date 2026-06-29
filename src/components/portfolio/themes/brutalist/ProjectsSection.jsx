// themes/brutalist/ProjectsSection.jsx
"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, ChevronLeft, ChevronRight, MapPin, Calendar } from "lucide-react";

function Lightbox({ images, startIndex, onClose }) {
  const [idx, setIdx] = useState(startIndex);
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/96 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button onClick={onClose} className="absolute top-4 right-4 w-10 h-10 border-2 border-white/30 flex items-center justify-center text-white hover:border-white transition-colors">
        <X className="w-5 h-5" />
      </button>
      <div className="relative max-w-5xl w-full" onClick={e => e.stopPropagation()}>
        <div className="aspect-video relative">
          <Image src={images[idx]} alt="" fill className="object-contain" />
        </div>
        {images.length > 1 && (
          <div className="absolute inset-y-0 inset-x-0 flex items-center justify-between pointer-events-none">
            <button onClick={() => setIdx(i => (i - 1 + images.length) % images.length)}
              className="pointer-events-auto w-10 h-10 ml-2 border-2 border-white/30 flex items-center justify-center text-white hover:border-white transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={() => setIdx(i => (i + 1) % images.length)}
              className="pointer-events-auto w-10 h-10 mr-2 border-2 border-white/30 flex items-center justify-center text-white hover:border-white transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
        <p className="text-center text-white/40 brut-mono text-xs mt-2">{idx + 1} / {images.length}</p>
      </div>
    </motion.div>
  );
}

function ProjectDrawer({ proj, onClose }) {
  const [lightboxIdx, setLightboxIdx] = useState(null);
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 z-40" onClick={onClose} />
      <motion.div
        initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className="fixed top-0 right-0 bottom-0 w-full max-w-2xl bg-white z-50 overflow-y-auto"
        style={{ borderLeft: "2.5px solid #0D0D0D" }}
      >
        <div className="sticky top-0 bg-white border-b-2 border-black/15 px-6 py-4 flex items-center justify-between">
          <div>
            {proj.category && <p className="brut-mono text-[10px] font-bold uppercase tracking-widest text-black/40">{proj.category}</p>}
            <h2 className="font-black text-xl mt-0.5">{proj.title}</h2>
          </div>
          <button onClick={onClose} className="p-2 border-2 border-black/20 hover:border-black transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {proj.images?.length > 0 && (
            <div>
              <div className="aspect-video overflow-hidden cursor-zoom-in border-2 border-black/15"
                onClick={() => setLightboxIdx(0)}>
                <Image src={proj.images[0]} alt={proj.title} width={700} height={400}
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-500" />
              </div>
              {proj.images.length > 1 && (
                <div className="flex gap-2 mt-2 overflow-x-auto pb-1">
                  {proj.images.slice(1).map((url, i) => (
                    <div key={i} className="w-20 h-20 flex-shrink-0 overflow-hidden cursor-zoom-in border-2 border-black/15"
                      onClick={() => setLightboxIdx(i + 1)}>
                      <Image src={url} alt="" width={80} height={80} className="object-cover w-full h-full" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            {[{ label: "Year", val: proj.year }, { label: "Location", val: proj.location },
              { label: "Client", val: proj.client }, { label: "Area", val: proj.area }]
              .filter(m => m.val).map(m => (
                <div key={m.label} className="bg-[#F5F5F0] border-2 border-black/10 p-3">
                  <p className="brut-mono text-[10px] font-bold uppercase tracking-wider text-black/40 mb-1">{m.label}</p>
                  <p className="font-black text-sm">{m.val}</p>
                </div>
              ))}
          </div>

          {proj.description && (
            <div>
              <p className="brut-mono text-[10px] font-bold uppercase tracking-widest text-black/40 mb-3">About</p>
              <p className="text-sm text-black/70 leading-relaxed whitespace-pre-wrap">{proj.description}</p>
            </div>
          )}

          {proj.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {proj.tags.map((t, i) => (
                <span key={i} className="brut-mono text-xs font-bold uppercase px-3 py-1.5 border-2 border-black/20 bg-[#FFD60A]">{t}</span>
              ))}
            </div>
          )}

          {proj.link && (
            <a href={proj.link} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-4 bg-black text-white font-black text-sm uppercase tracking-wider hover:bg-[#00D4FF] hover:text-black transition-colors border-2 border-black">
              <ExternalLink className="w-4 h-4" /> View Project
            </a>
          )}
        </div>
      </motion.div>

      <AnimatePresence>
        {lightboxIdx !== null && (
          <Lightbox images={proj.images} startIndex={lightboxIdx} onClose={() => setLightboxIdx(null)} />
        )}
      </AnimatePresence>
    </>
  );
}

export default function BrutalistProjectsSection({ projects, portfolio }) {
  const [activeProj, setActiveProj] = useState(null);
  const visible = projects?.filter(() => true) || [];
  if (!visible.length || portfolio?.showProjects === false) return null;

  return (
    <>
      <section id="projects" className="py-20 border-b-2 border-black/10">
        <div className="max-w-6xl mx-auto px-6">
          {/* Header */}
          <div className="text-center mb-16">
            <p style={{ fontFamily: "'Dancing Script', cursive", fontSize: "1.2rem" }}
              className="text-black/40 mb-3">explore my work!</p>
            <h2 className="font-black text-[clamp(3rem,10vw,7rem)] leading-none uppercase tracking-tighter">
              Featured<br/>Works
            </h2>
            <div className="inline-block mt-6 bg-[#FFD60A] px-6 py-3 text-sm font-bold max-w-xs text-center leading-snug"
              style={{ transform: "rotate(-0.5deg)" }}>
              A showcase of work driven by curiosity and craft.
            </div>
          </div>

          {/* Projects — alternating cyan / dark */}
          <div className="space-y-0">
            {visible.map((proj, i) => {
              const isDark = i % 2 !== 0;
              return (
                <motion.div
                  key={proj._id}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: 0.1 }}
                  className={`relative flex flex-col lg:flex-row cursor-pointer group border-b-2 border-black/15 ${isDark ? "brut-project-dark" : "brut-project-cyan"}`}
                  onClick={() => setActiveProj(proj)}
                >
                  {/* Label tab */}
                  <div className={`absolute top-0 left-0 px-4 py-2 border-b-2 border-r-2 ${isDark ? "border-white/20 bg-[#1a1a1a]" : "border-black/20 bg-[#00bde3]"}`}>
                    <span className="brut-mono text-[11px] font-black uppercase tracking-widest">
                      Project {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="flex-1 pt-16 pb-10 px-8 lg:px-12">
                    {proj.year && (
                      <p className="brut-mono text-xs font-bold text-current opacity-50 mb-3 flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
                        {proj.year}
                      </p>
                    )}
                    <h3 className="font-black text-[clamp(1.8rem,4vw,3rem)] leading-none mb-4">
                      {proj.title}
                    </h3>
                    {proj.description && (
                      <p className={`text-sm leading-relaxed max-w-md mb-8 ${isDark ? "text-white/60" : "text-black/70"}`}>
                        {proj.description.slice(0, 120)}{proj.description.length > 120 ? "…" : ""}
                      </p>
                    )}
                    <button className={`brut-mono text-xs font-black uppercase tracking-widest flex items-center gap-2 group-hover:gap-4 transition-all ${isDark ? "text-[#00D4FF]" : "text-black"}`}>
                      View Project <span>→</span>
                    </button>
                  </div>

                  {/* Image */}
                  {proj.coverImage && (
                    <div className="lg:w-1/2 aspect-[16/10] lg:aspect-auto relative border-t-2 lg:border-t-0 lg:border-l-2 border-black/20 overflow-hidden">
                      <Image src={proj.coverImage} alt={proj.title} fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className={`absolute top-3 right-3 px-3 py-1.5 border border-current brut-mono text-[10px] font-bold uppercase ${isDark ? "bg-black/80 text-white border-white/30" : "bg-white/90 text-black border-black/30"}`}>
                        🖼 IMAGE.JPG
                      </div>
                    </div>
                  )}

                  {/* Tags */}
                  {proj.tags?.length > 0 && (
                    <div className="absolute bottom-4 left-8 lg:left-12 flex gap-2">
                      {proj.tags.slice(0, 2).map((t, ti) => (
                        <span key={ti} className={`brut-mono text-[10px] font-black uppercase tracking-wider px-3 py-1 border-2 ${isDark ? "border-white/30 text-white" : "border-black/30 text-black"}`}>
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {activeProj && <ProjectDrawer proj={activeProj} onClose={() => setActiveProj(null)} />}
      </AnimatePresence>
    </>
  );
}
