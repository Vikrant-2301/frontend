// src/components/portfolio/themes/minimal/NavbarSection.jsx
"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ExternalLink } from "lucide-react";

const NAV_LINKS = [
  { label: "About",    href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Work",     href: "#projects" },
  { label: "Skills",   href: "#skills" },
  { label: "Contact",  href: "#contact" },
];

export default function MinimalNavbar({ portfolio, userProfile }) {
  const [scrolled,   setScrolled]   = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active,     setActive]     = useState("");

  const fullName = [userProfile?.firstName, userProfile?.lastName].filter(Boolean).join(" ") || "Portfolio";
  const initials = fullName.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
      const sections = NAV_LINKS.map(l => l.href.slice(1));
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 140) { setActive(`#${id}`); break; }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (e, href) => {
    e.preventDefault(); setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#0a0a0a]/90 backdrop-blur-2xl border-b border-white/[0.06]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between">
          {/* Brand */}
          <a href="#hero" onClick={e => scrollTo(e, "#hero")} className="flex items-center gap-3 group">
            {userProfile?.avatarUrl || userProfile?.profilePic ? (
              <div className="w-8 h-8 rounded-full overflow-hidden ring-2 ring-white/10 group-hover:ring-white/30 transition-all">
                <Image
                  src={userProfile.avatarUrl || userProfile.profilePic}
                  alt={fullName} width={32} height={32}
                  className="object-cover w-full h-full"
                />
              </div>
            ) : (
              <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black text-xs font-black">
                {initials}
              </div>
            )}
            <span className="font-bold text-white text-sm tracking-tight hidden sm:block">{fullName}</span>
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(link => (
              <a key={link.href} href={link.href} onClick={e => scrollTo(e, link.href)}
                className={`relative px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150 ${
                  active === link.href
                    ? "text-white"
                    : "text-white/50 hover:text-white"
                }`}>
                {active === link.href && (
                  <motion.div layoutId="nav-pill"
                    className="absolute inset-0 bg-white/10 rounded-lg"
                    transition={{ type: "spring", stiffness: 500, damping: 40 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            ))}
            {userProfile?.socialLinks?.linkedin && (
              <a href={userProfile.socialLinks.linkedin} target="_blank" rel="noopener noreferrer"
                className="ml-3 flex items-center gap-1.5 px-4 py-2 bg-white text-black text-sm font-bold rounded-lg hover:bg-white/90 transition-colors">
                LinkedIn <ExternalLink className="w-3 h-3" />
              </a>
            )}
          </div>

          {/* Mobile button */}
          <button onClick={() => setMobileOpen(v => !v)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-white/10 transition-colors text-white">
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="fixed top-[68px] left-0 right-0 z-40 bg-[#111]/95 backdrop-blur-2xl border-b border-white/10 px-6 py-5">
            <div className="flex flex-col gap-1 max-w-7xl mx-auto">
              {NAV_LINKS.map(link => (
                <a key={link.href} href={link.href} onClick={e => scrollTo(e, link.href)}
                  className={`px-4 py-3 text-sm font-semibold rounded-xl transition-colors ${
                    active === link.href ? "bg-white/10 text-white" : "text-white/60 hover:bg-white/5 hover:text-white"
                  }`}>
                  {link.label}
                </a>
              ))}
              {userProfile?.socialLinks?.linkedin && (
                <a href={userProfile.socialLinks.linkedin} target="_blank" rel="noopener noreferrer"
                  className="mt-3 flex items-center justify-center gap-2 px-4 py-3 bg-white text-black text-sm font-bold rounded-xl">
                  LinkedIn <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
