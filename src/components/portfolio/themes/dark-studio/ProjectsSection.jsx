// themes/dark-studio/ProjectsSection.jsx
"use client";
import React, { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react";

function Lightbox({ images, startIndex, onClose }) {
  const [idx, setIdx] = useState(startIndex);
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/98 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <button onClick={onClose} className="absolute top-4 right-4 w-10 h-10 border border-white/20 flex items-center justify-center text-white hover:border-white/50 transition-colors">
        <X className="w-5 h-5" />
      </button>
      <div className="relative max-w-5xl w-full" onClick={e => e.stopPropagation()}>
        <div className="aspect-video relative">
          <Image src={images[idx]} alt="" fill className="object-contain" />
        </div>
        {images.length > 1 && (
          <div className="absolute inset-y-0 inset-x-0 flex items-center justify-between pointer-events-none">
            <button onClick={() => setIdx(i => (i - 1 + images.length) % images.length)}
              className="pointer-events-auto w-10 h-10 ml-2 border border-white/20 flex items-center justify-center text-white hover:border-white/50 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button onClick={() => setIdx(i => (i + 1) % images.length)}
              className="pointer-events-auto w-10 h-10 mr-2 border border-white/20 flex items-center justify-center text-white hover:border-white/50 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}
        <p className="text-center text-white/30 text-xs mt-2">{idx + 1} / {images.length}</p>
      </div>
    </motion.div>
  );
}

function ProjectDrawer({ proj, onClose }) {
  const [lightboxIdx, setLightboxIdx] = useState(null);
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/70 z-40" onClick={onClose} />
      <motion.div
        initial={{ x: "100%" }} animate={{ x: 0 }} exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className="fixed top-0 right-0 bottom-0 w-full max-w-2xl z-50 overflow-y-auto"
        style={{ background: "#0E0E0E", borderLeft: "1px solid rgba(255,255,255,0.08)" }}
      >
        <div className="sticky top-0 px-7 py-5 flex items-center justify-between"
          style={{ background: "#0E0E0E", borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          <div>
            {proj.category && <p className="text-[10px] font-medium uppercase tracking-[0.25em] text-white/30">{proj.category}</p>}
            <h2 className="ds-serif font-semibold text-2xl italic text-white/90 mt-0.5">{proj.title}</h2>
          </div>
          <button onClick={onClose} className="p-2 border border-white/10 hover:border-white/25 transition-colors">
            <X className="w-4 h-4 text-white/50" />
          </button>
        </div>

        <div className="p-7 space-y-7">
          {proj.images?.length > 0 && (
            <div>
              <div className="aspect-video overflow-hidden cursor-zoom-in border border-white/5"
                onClick={() => setLightboxIdx(0)}>
                <Image src={proj.images[0]} alt={proj.title} width={700} height={400}
                  className="object-cover w-full h-full hover:scale-105 transition-transform duration-700 grayscale hover:grayscale-0" />
              </div>
              {proj.images.length > 1 && (
                <div className="flex gap-2 mt-2 overflow-x-auto pb-1">
                  {proj.images.slice(1).map((url, i) => (
                    <div key={i} className="w-20 h-20 flex-shrink-0 overflow-hidden cursor-zoom-in border border-white/5"
                      onClick={() => setLightboxIdx(i + 1)}>
                      <Image src={url} alt="" width={80} height={80} className="object-cover w-full h-full grayscale hover:grayscale-0" />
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
                <div key={m.label} className="ds-card p-3.5">
                  <p className="text-[10px] uppercase tracking-wider text-white/25 mb-1">{m.label}</p>
                  <p className="font-medium text-sm text-white/70">{m.val}</p>
                </div>
              ))}
          </div>

          {proj.description && (
            <div>
              <p className="text-[10px] uppercase tracking-widest text-white/25 mb-3">About</p>
              <p className="text-sm text-white/50 leading-relaxed whitespace-pre-wrap">{proj.description}</p>
            </div>
          )}

          {proj.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {proj.tags.map((t, i) => (
                <span key={i} className="ds-tag">{t}</span>
              ))}
            </div>
          )}

          {proj.link && (
            <a href={proj.link} target="_blank" rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 py-4 bg-[#C9A84C] text-black font-semibold text-sm tracking-wider hover:bg-[#E5C06A] transition-colors">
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

export default function DarkStudioProjectsSection({ projects, portfolio }) {
  const [activeProj, setActiveProj] = useState(null);
  const visible = projects?.filter(() => true) || [];
  if (!visible.length || portfolio?.showProjects === false) return null;

  return (
    <>
      <section id="projects" className="py-24 ds-border border-x-0 border-t-0">
        <div className="max-w-6xl mx-auto px-8">
          <div className="flex items-center gap-4 mb-16">
            <span className="ds-divider" />
            <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-white/30">Portfolio</span>
          </div>

          <h2 className="ds-serif font-bold text-[clamp(2.5rem,6vw,5rem)] leading-tight text-white/90 mb-16">
            Selected Work
          </h2>

          {/* Featured first project full-width */}
          {visible[0] && (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="mb-6 cursor-pointer group"
              onClick={() => setActiveProj(visible[0])}
            >
              <div className="relative aspect-[16/7] overflow-hidden border border-white/5">
                {visible[0].coverImage ? (
                  <Image src={visible[0].coverImage} alt={visible[0].title} fill
                    className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-white/10 text-5xl">🏛</div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 p-8">
                  {visible[0].category && (
                    <span className="ds-tag mb-3 block w-fit">{visible[0].category}</span>
                  )}
                  <h3 className="ds-serif font-bold text-4xl text-white italic mb-2">{visible[0].title}</h3>
                  {visible[0].description && (
                    <p className="text-white/50 text-sm max-w-md leading-relaxed line-clamp-2">{visible[0].description}</p>
                  )}
                </div>
                <div className="absolute top-4 right-4 text-[10px] font-medium uppercase tracking-widest text-white/40">
                  01 / {visible.length}
                </div>
              </div>
            </motion.div>
          )}

          {/* Remaining projects grid */}
          {visible.length > 1 && (
            <div className="grid sm:grid-cols-2 gap-4">
              {visible.slice(1).map((proj, i) => (
                <motion.div
                  key={proj._id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="cursor-pointer group"
                  onClick={() => setActiveProj(proj)}
                >
                  <div className="relative aspect-[4/3] overflow-hidden border border-white/5 mb-4">
                    {proj.coverImage ? (
                      <Image src={proj.coverImage} alt={proj.title} fill
                        className="object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700" />
                    ) : (
                      <div className="w-full h-full bg-white/5 flex items-center justify-center text-white/10 text-3xl">🏛</div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <span className="text-[10px] font-medium uppercase tracking-widest text-white/40">
                        {String(i + 2).padStart(2, "0")} / {visible.length}
                      </span>
                    </div>
                  </div>
                  <div>
                    {proj.category && (
                      <p className="text-[10px] uppercase tracking-widest text-white/30 mb-1.5">{proj.category}</p>
                    )}
                    <h3 className="ds-serif font-semibold text-xl italic text-white/80 group-hover:text-white transition-colors">{proj.title}</h3>
                    {proj.year && <p className="text-xs text-white/30 mt-1">{proj.year}</p>}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {activeProj && <ProjectDrawer proj={activeProj} onClose={() => setActiveProj(null)} />}
      </AnimatePresence>
    </>
  );
}
