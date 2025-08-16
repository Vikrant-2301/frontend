// src/app/featured/socialhub/page.jsx
"use client";

import Link from "next/link";
import Image from "next/image";
import featuredData from "@/components/featured/featuredData";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef, useLayoutEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

export default function SocialhubFeatured() {
  const posts = featuredData?.socialhub ?? [];
  const sectionRef = useRef(null);
  const trackRef = useRef(null);

  const [distance, setDistance] = useState(0);
  const SCROLL_SPEED = 2.2;

  useLayoutEffect(() => {
    const measure = () => {
      const section = sectionRef.current;
      const track = trackRef.current;
      if (!section || !track) return;

      const viewportW = window.innerWidth;
      const totalX = Math.max(track.scrollWidth - viewportW, 0);
      setDistance(totalX);

      const sectionHeight = totalX * SCROLL_SPEED + window.innerHeight;
      section.style.height = `${Math.max(
        sectionHeight,
        window.innerHeight + 1
      )}px`;
    };

    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("orientationchange", measure);
    return () => {
      window.removeEventListener("resize", measure);
      window.removeEventListener("orientationchange", measure);
    };
  }, [posts.length]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  const progressToUnit = useTransform(scrollYProgress, [0, 1], [0, -1]);
  const xRaw = useTransform(progressToUnit, (v) => v * distance);
  const x = useSpring(xRaw, { stiffness: 140, damping: 30, mass: 0.3 });

  return (
    <div className="bg-gradient-to-b from-sky-50 via-white to-sky-100 text-slate-900">
      {/* Hero */}
      <section className="relative flex flex-col items-center justify-center min-h-[90vh] overflow-hidden pt-32 pb-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 text-center px-4"
        >
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-slate-900">
            FEATURED WORKS
          </h1>
          <h2 className="mt-4 text-3xl md:text-5xl font-bold bg-gradient-to-r from-sky-500 to-blue-600 bg-clip-text text-transparent">
            THE SOCIAL HUB
          </h2>
          <p className="mt-6 text-lg md:text-xl text-slate-700 max-w-2xl mx-auto leading-relaxed">
            A curated gallery of{" "}
            <span className="font-semibold text-sky-600">
              visionary student projects
            </span>{" "}
            redefining the future of community spaces and design.
          </p>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            className="mt-12 text-slate-500 flex flex-col items-center"
          >
            <span>Scroll to Explore</span>
            <div className="w-px h-8 bg-slate-400/40 mt-2" />
          </motion.div>
        </motion.div>
      </section>

      {/* 🔹 Desktop Horizontal Scroll Showcase */}
      <section ref={sectionRef} className="relative hidden lg:block">
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          <motion.div
            ref={trackRef}
            style={{ x }}
            className="flex items-stretch gap-6 md:gap-10 will-change-transform px-4 md:px-8"
          >
            {posts.map((item, idx) => (
              <motion.div
                key={item.slug ?? idx}
                className="group relative h-[62vh] md:h-[66vh] flex-shrink-0 w-[85vw] sm:w-[70vw] md:w-[55vw] xl:w-[45vw] 2xl:w-[40vw]"
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.6,
                  ease: "easeOut",
                  delay: idx * 0.05,
                }}
                viewport={{ root: sectionRef, amount: 0.2, once: true }}
              >
                <Link
                  href={`/featured/socialhub/${item.slug}`}
                  className="block h-full"
                >
                  <div className="relative w-full h-full rounded-2xl overflow-hidden bg-white/75 backdrop-blur-md border border-sky-100 shadow-[0_10px_30px_rgba(2,132,199,0.08)] transition-all duration-500 ease-out group-hover:shadow-[0_20px_60px_rgba(2,132,199,0.18)] group-hover:-translate-y-1">
                    <Image
                      src={item.imgSrc?.[0]}
                      alt={item.heading ?? "Project"}
                      fill
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                      sizes="(max-width: 640px) 85vw, (max-width: 768px) 70vw, (max-width: 1280px) 55vw, (max-width: 1536px) 45vw, 40vw"
                      priority={idx < 2}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/25 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-5 md:p-7 text-white">
                      <h3 className="text-2xl md:text-[1.65rem] font-bold leading-tight line-clamp-2">
                        {item.heading}
                      </h3>
                      <div className="border-b border-sky-300/70 w-16 my-3" />
                      <p className="text-[0.95rem] font-semibold line-clamp-1">
                        {item.studentName}
                      </p>
                      <p className="text-sm text-slate-200/90 line-clamp-1">
                        {item.college}
                      </p>
                      <div className="mt-5 flex items-center gap-2 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500 ease-out">
                        <span className="text-sky-300 font-semibold">
                          View Project
                        </span>
                        <ArrowRight className="w-5 h-5 text-sky-300" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 🔹 Mobile Vertical Grid */}
      <section className="lg:hidden px-4 pb-16 grid grid-cols-1 gap-8">
        {posts.map((item, idx) => (
          <div
            key={item.slug ?? idx}
            className="bg-white/75 backdrop-blur-md border border-sky-100 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
          >
            <Link href={`/featured/socialhub/${item.slug}`}>
              <div className="relative w-full h-60 sm:h-72">
                <Image
                  src={item.imgSrc?.[0]}
                  alt={item.heading ?? "Project"}
                  fill
                  className="object-cover"
                  priority={idx < 2}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/25 to-transparent" />
              </div>
              <div className="p-5">
                <h3 className="text-xl font-bold">{item.heading}</h3>
                <p className="text-slate-600 mt-2">{item.studentName}</p>
                <p className="text-sm text-sky-600">{item.college}</p>
              </div>
            </Link>
          </div>
        ))}
      </section>
    </div>
  );
}
