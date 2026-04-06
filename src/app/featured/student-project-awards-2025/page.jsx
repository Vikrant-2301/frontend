// src/app/featured/student-project-awards-2025/page.jsx
"use client";

import Link from "next/link";
import Image from "next/image";
import featuredData from "@/components/featured/featuredData";
import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function StudentProjectAwardsFeatured() {
  const posts = featuredData?.studentProjectAwards ?? [];
  const [activeIndex, setActiveIndex] = useState(0);

  // Setup intersection observers to detect which image is currently "active" in the viewport
  useEffect(() => {
    const observers = [];
    posts.forEach((_, idx) => {
      const el = document.getElementById(`project-img-${idx}`);
      if (el) {
        const observer = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) {
              setActiveIndex(idx);
            }
          },
          { rootMargin: "-40% 0px -40% 0px", threshold: 0.1 }
        );
        observer.observe(el);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [posts]);

  // Date check for Winner Announcement
  const announcementDate = new Date("2026-04-10T00:00:00");
  const isLive = new Date() >= announcementDate;

  // If no posts, handle gracefully
  if (!posts.length) return null;

  const activePost = posts[activeIndex];

  return (
    <div className="bg-[#050505] text-zinc-200 font-sans selection:bg-blue-500/30 selection:text-blue-200 min-h-screen">
      
      {/* Background Ambient Glow */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-blue-900/10 blur-[150px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-900/10 blur-[150px]" />
      </div>

      <main className="relative z-10 w-full">
        
        {/* Navigation Bar */}
        <nav className="fixed top-0 w-full z-50 p-6 md:p-8 mix-blend-difference">
          <Link 
            href="/featured" 
            className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors duration-300 group font-light"
          >
            <ArrowLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
            <span>Back to Featured</span>
          </Link>
        </nav>

        {/* Hero Section */}
        <section className="relative min-h-[70vh] flex flex-col items-center justify-center text-center px-4 pt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-blue-500/80 tracking-[0.3em] uppercase text-sm mb-4 font-semibold">Competition Showcase</p>
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter text-white mb-6">
              Student Project Awards 2025
            </h1>
            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed">
              The premier annual showcase celebrating visionary student work in architecture and design.
            </p>
          </motion.div>
          {isLive && (
            <motion.div 
              animate={{ y: [0, 10, 0], opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-12 w-[1px] h-16 bg-gradient-to-b from-blue-500/50 to-transparent"
            />
          )}
        </section>

        {!isLive ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="container mx-auto px-4 pb-32 flex justify-center"
          >
            <div className="bg-white/5 border border-white/10 rounded-2xl p-8 md:p-12 text-center max-w-2xl backdrop-blur-sm">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">Results Awaited</h2>
              <p className="text-zinc-400 text-lg flex flex-col md:block">
                The featured entries and winners for the Student Project Awards 2025 will be officially revealed on 
                <span className="text-blue-400 font-semibold ml-1">10th April 2026</span>.
              </p>
            </div>
          </motion.div>
        ) : (
        <div className="container mx-auto px-4 lg:px-8 pb-32">
          {/* Main Content: Sticky Info (Left) + Scrolling Images (Right) */}
          <div className="lg:grid lg:grid-cols-12 lg:gap-16 relative">
            
            {/* STICKY SIDEBAR: Project Details (Hidden on mobile, shown on desktop) */}
            <div className="hidden lg:block lg:col-span-4 relative">
              <div className="sticky top-0 h-screen py-32 flex flex-col justify-center">
                
                {/* Progress Indicator */}
                <div className="w-full h-[2px] bg-white/10 mb-12 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-blue-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${((activeIndex + 1) / posts.length) * 100}%` }}
                    transition={{ ease: "easeInOut", duration: 0.3 }}
                  />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePost.slug || activeIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  >
                    <h2 className="text-3xl xl:text-4xl font-bold tracking-tight text-white mb-6 leading-tight">
                      {activePost.heading}
                    </h2>
                    
                    <div className="space-y-4 border-l border-white/10 pl-6 mb-12">
                      <div>
                        <p className="text-xs uppercase tracking-widest text-zinc-500 mb-1">Architects / Designers</p>
                        <p className="text-lg text-zinc-200">{activePost.studentName}</p>
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-widest text-zinc-500 mb-1">Institution</p>
                        <p className="text-lg text-zinc-200">{activePost.college}</p>
                      </div>
                    </div>

                    <Link 
                      href={`/featured/student-project-awards-2025/${activePost.slug}`}
                      className="inline-flex items-center gap-3 px-6 py-4 bg-white text-black font-semibold rounded-full hover:bg-blue-50 hover:scale-105 transition-all duration-300"
                    >
                      View Full Project
                      <ArrowUpRight className="w-5 h-5" />
                    </Link>
                  </motion.div>
                </AnimatePresence>
                
                {/* Counter */}
                <div className="absolute bottom-12 text-zinc-600 font-mono tracking-widest">
                  {(activeIndex + 1).toString().padStart(2, '0')} / {posts.length.toString().padStart(2, '0')}
                </div>
              </div>
            </div>

            {/* SCROLLING CONTENT: Massive Images */}
            <div className="lg:col-span-8 space-y-24 md:space-y-48 py-12 md:py-32">
              {posts.map((item, idx) => (
                <div key={item.slug ?? idx} id={`project-img-${idx}`} className="relative group">
                  
                  {/* Mobile Mobile/Tablet Details (Visible only on smaller screens) */}
                  <div className="lg:hidden mb-6">
                    <h2 className="text-2xl font-bold text-white mb-2">{item.heading}</h2>
                    <p className="text-zinc-400">{item.studentName}</p>
                    <p className="text-zinc-500 text-sm mt-1 mb-4">{item.college}</p>
                  </div>

                  {/* Image Container */}
                  <div className="relative w-full aspect-[4/3] md:aspect-[16/10] overflow-hidden rounded-[2rem] bg-zinc-900 border border-white/5">
                    <Image
                      src={item.imgSrc?.[0] || '/assets/ui/banner.png'}
                      alt={item.heading ?? "Project Render"}
                      fill
                      className="object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      priority={idx < 2}
                      unoptimized={true}
                    />
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center backdrop-blur-sm">
                       <Link 
                          href={`/featured/student-project-awards-2025/${item.slug}`}
                          className="px-8 py-4 bg-black/50 border border-white/20 text-white rounded-full backdrop-blur-md transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 font-medium tracking-wide hover:bg-white hover:text-black"
                        >
                          Explore Detail
                       </Link>
                    </div>
                  </div>
                  
                  {/* Mobile Link Fallback */}
                  <div className="lg:hidden mt-6">
                     <Link 
                        href={`/featured/student-project-awards-2025/${item.slug}`}
                        className="inline-flex w-full items-center justify-center gap-2 px-6 py-4 bg-white/10 text-white border border-white/20 font-semibold rounded-full hover:bg-white hover:text-black transition-all duration-300"
                      >
                        View Full Project
                        <ArrowUpRight className="w-5 h-5" />
                      </Link>
                  </div>

                </div>
              ))}
            </div>

          </div>
        </div>
        )}
      </main>
    </div>
  );
}
