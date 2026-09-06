"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight, Trophy, Users, BookOpen, Award, Briefcase, Image as ImageIcon, Star, ExternalLink, Radio } from "lucide-react";

/* ─── Data ──────────────────────────────────────────────── */
const liveCompetitions = [
  {
    id: "sh2",
    title: "THE SOCIAL HUB 2.0",
    subtitle: "From museums to memorials, craft a place that unites & inspires",
    href: "/competitions/socialhub-2",
    date: "Live Now",
    icon: Users,
    logo: "/assets/competitions/socialhub-2/socialhub2_logo.png",
    status: "Live",
  },
];

const pastCompetitions = [
  { title: "ARCHITOPIA 2.0", href: "/competitions/architopia-2" },
  { title: "Student Project Awards 2025", href: "/competitions/student-project-awards-2025" },
  { title: "The Social Hub 1.0", href: "/competitions/socialhub" },
  { title: "ARCHIVEDA: Design Beyond Books", href: "/competitions/archiveda" },
  { title: "ARCHITOPIA 1.0", href: "/competitions/architopia" },
];

const featuredItems = [
  { title: "ARCHITOPIA 2.0", sub: "Dream Dwelling winners", href: "/featured/architopia-2", icon: Trophy },
  { title: "Student Project Awards 2025", sub: "Top student projects globally", href: "/featured/student-project-awards-2025", icon: Award },
  { title: "The Social Hub", sub: "Community-centric architecture", href: "/featured/socialhub", icon: Users },
  { title: "ARCHIVEDA", sub: "Library and learning spaces", href: "/featured/archiveda", icon: BookOpen },
  { title: "ARCHITOPIA", sub: "Residential architecture", href: "/featured/architopia", icon: Trophy },
];

const moreItems = [
  { title: "Wallpapers", sub: "Curated 4K & mobile architectural wallpapers", href: "/wallpapers", icon: ImageIcon, highlight: true },
  { title: "Nostalgia Radio", sub: "Architecture × music — vintage radio experience", href: "/nostalgic", icon: Radio },
  { title: "Certificate", sub: "Download your participation certificate", href: "/competitions/get-certificate", icon: Award },
  { title: "Gallery", sub: "Project highlights and shortlisted works", href: "/gallery", icon: ImageIcon },
  { title: "Career", sub: "Join the DiscoverArch team", href: "/career", icon: Briefcase },
  { title: "Jury Panel", sub: "Apply to evaluate future competitions", href: "/jury-panel", icon: Star },
];

/* ─── Panel width configs ───────────────────────────────── */
const PANEL_CONFIG = {
  competition: { width: 700 },
  featured:    { width: 600 },
  more:        { width: 560 },
};

/* ─── Simple nav link ──────────────────────────────────── */
function NavLink({ href, children, "data-tour-id": tourId, isNostalgicPage }) {
  const textCls = isNostalgicPage
    ? "text-white/80 hover:text-white hover:bg-white/10"
    : "text-slate-700 hover:text-slate-900 hover:bg-slate-100/70";
  return (
    <Link
      href={href}
      data-tour-id={tourId}
      className={`px-3.5 py-2 text-[14px] font-medium rounded-lg transition-all duration-200 ${textCls}`}
    >
      {children}
    </Link>
  );
}

/* ─── Dropdown trigger link ────────────────────────────── */
function NavTrigger({ label, isActive, onEnter, onLeave, tourId, isNostalgicPage }) {
  const baseCls = isNostalgicPage
    ? isActive ? "text-white bg-white/10" : "text-white/80 hover:text-white hover:bg-white/10"
    : isActive ? "text-slate-900 bg-slate-100/70" : "text-slate-700 hover:text-slate-900 hover:bg-slate-100/70";
  return (
    <button
      data-tour-id={tourId}
      onMouseEnter={onEnter}
      onMouseLeave={onLeave}
      className={`group flex items-center gap-1 px-3.5 py-2 text-[14px] font-medium rounded-lg transition-all duration-200 select-none ${baseCls}`}
    >
      {label}
      <ChevronDown
        className={`w-3.5 h-3.5 transition-transform duration-300 ${isActive ? "rotate-180 text-amber-400" : isNostalgicPage ? "text-white/40" : "text-slate-400"}`}
      />
    </button>
  );
}

/* ─── Status badge ────────────────────────────────────────── */
function StatusBadge({ status }) {
  if (status === "Coming Soon") {
    return (
      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-slate-100 text-slate-600 border border-slate-200 flex-shrink-0">
        Coming Soon
      </span>
    );
  }
  if (status === "Jury Evaluation") {
    return (
      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-orange-50 text-orange-600 border border-orange-100 flex-shrink-0">
        <span className="relative flex h-1.5 w-1.5 flex-shrink-0">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-orange-500" />
        </span>
        Jury
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider bg-red-50 text-red-600 border border-red-100 flex-shrink-0">
      <span className="relative flex h-1.5 w-1.5 flex-shrink-0">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500" />
      </span>
      Live
    </span>
  );
}

/* ─── Mega Panel: Competition ──────────────────────────── */
function CompetitionPanel() {
  return (
    <div className="p-6">
      <div className="grid grid-cols-3 gap-6">
        {/* Left — Active */}
        <div className="col-span-2">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400 mb-3">
            Active Now
          </p>
          <div className="grid grid-cols-2 gap-2.5 mb-5">
            {liveCompetitions.map((comp) => (
              <Link
                key={comp.id}
                href={comp.href}
                className="group flex flex-col gap-3 p-4 rounded-xl border border-slate-100 bg-slate-50 hover:border-emerald-200 hover:bg-emerald-50/40 transition-all duration-200"
              >
                <div className="flex items-start justify-between">
                  <div className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center flex-shrink-0 group-hover:border-emerald-200 transition-colors duration-200 p-1">
                    {comp.logo ? (
                      <img src={comp.logo} alt={comp.title} className="w-full h-full object-contain" />
                    ) : (
                      <comp.icon className="w-4 h-4 text-slate-500 group-hover:text-emerald-600 transition-colors duration-200" />
                    )}
                  </div>
                  <StatusBadge status={comp.status} />
                </div>
                <div>
                  <h4 className="text-[13px] font-bold text-slate-900 mb-0.5 group-hover:text-emerald-700 transition-colors duration-200">
                    {comp.title}
                  </h4>
                  <p className="text-[11px] text-slate-500 leading-relaxed mb-1.5">{comp.subtitle}</p>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    {comp.date}
                  </p>
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-emerald-600 opacity-0 group-hover:opacity-100 -mt-1 transition-all duration-200">
                  View Competition
                  <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-200" />
                </div>
              </Link>
            ))}
          </div>

          <div className="h-px bg-slate-100 mb-4" />

          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400 mb-2.5">
            Past Editions
          </p>
          <div className="grid grid-cols-2 gap-0.5">
            {pastCompetitions.map((comp) => (
              <Link
                key={comp.href}
                href={comp.href}
                className="group flex items-center gap-2 px-2.5 py-2 rounded-lg hover:bg-slate-50 transition-colors duration-200"
              >
                <div className="w-1 h-1 rounded-full bg-slate-300 flex-shrink-0 group-hover:bg-blue-500 transition-colors duration-200" />
                <span className="text-[13px] text-slate-600 group-hover:text-slate-900 transition-colors duration-200">
                  {comp.title}
                </span>
                <ArrowRight className="w-3 h-3 text-slate-300 opacity-0 group-hover:opacity-100 ml-auto transition-all duration-200" />
              </Link>
            ))}
          </div>
        </div>

        {/* Right — Context block */}
        <div className="col-span-1 flex flex-col">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400 mb-3">
            Why Compete?
          </p>
          <div className="flex-1 bg-slate-50 rounded-xl border border-slate-100 p-4">
            <div className="space-y-3">
              {[
                { n: "1,200+", l: "Students & Architects participated" },
                { n: "₹20,000", l: "Prize money this season" },
                { n: "18+", l: "Global media partners" },
              ].map((s) => (
                <div key={s.n} className="flex items-center justify-between py-2.5 border-b border-slate-100 last:border-0">
                  <span className="text-lg font-bold text-slate-900">{s.n}</span>
                  <span className="text-[11px] text-slate-400 text-right max-w-[100px] leading-tight">{s.l}</span>
                </div>
              ))}
            </div>
          </div>
          <Link
            href="/competitions"
            className="group mt-4 flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:gap-2.5 transition-all duration-200"
          >
            View all competitions
            <ArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
}

/* ─── Mega Panel: Featured ─────────────────────────────── */
const slideshowImages = [
  "/assets/competitions/architopia/winner/W1.png",
  "/assets/competitions/architopia/winner/W2.png",
  "/assets/competitions/architopia/winner/W3.png",
];

function FeaturedSlideshow() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % slideshowImages.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative w-full h-full min-h-[200px] rounded-xl overflow-hidden bg-slate-900 group">
      <AnimatePresence initial={false}>
        <motion.img
          key={index}
          src={slideshowImages[index]}
          alt="Featured Project"
          className="absolute inset-0 w-full h-full object-cover"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        />
      </AnimatePresence>
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-90" />
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <div className="flex items-center gap-2 mb-1.5">
          <Star className="w-3.5 h-3.5 text-blue-400" />
          <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-blue-400">
            Showcase
          </span>
        </div>
        <p className="text-white/90 text-sm font-semibold leading-tight">
          Architopia Winning Projects
        </p>
      </div>
    </div>
  );
}

function FeaturedPanel() {
  return (
    <div className="p-6">
      <div className="grid grid-cols-[1.5fr_auto_1fr] gap-6 h-full">
        {/* Left — Items */}
        <div className="flex flex-col justify-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400 mb-3">
            Winning Projects
          </p>
          <div className="grid grid-cols-1 gap-1">
            {featuredItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex items-center gap-3 px-3 py-3 rounded-xl border border-transparent hover:border-slate-100 hover:bg-slate-50 transition-all duration-200"
              >
                <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-50 group-hover:border-blue-100 border border-slate-100 transition-all duration-200">
                  <item.icon className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors duration-200" />
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-[13px] font-semibold text-slate-900 group-hover:text-blue-700 transition-colors duration-200 mb-0.5">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 leading-tight">{item.sub}</p>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-slate-300 opacity-0 group-hover:opacity-100 flex-shrink-0 transition-all duration-200" />
              </Link>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="flex justify-center py-2">
          <div className="w-px bg-slate-100 self-stretch" />
        </div>

        {/* Right — Slideshow */}
        <div className="flex flex-col">
          <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400 mb-3">
            Spotlight
          </p>
          <div className="flex-1">
            <FeaturedSlideshow />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Mega Panel: More ─────────────────────────────────── */
function MorePanel() {
  return (
    <div className="p-6">
      <p className="text-[10px] font-bold uppercase tracking-[0.28em] text-slate-400 mb-4">
        More from DiscoverArch
      </p>
      <div className="grid grid-cols-2 gap-2.5">
        {moreItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`group flex items-center gap-3 p-3.5 rounded-xl border transition-all duration-200 ${
              item.highlight
                ? "border-amber-200/60 bg-gradient-to-br from-amber-50/80 to-orange-50/60 hover:border-amber-300 hover:from-amber-50 hover:to-orange-100/60"
                : "border-slate-100 bg-slate-50/60 hover:border-blue-200 hover:bg-blue-50/40"
            }`}
          >
            <div className={`w-9 h-9 rounded-xl border flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
              item.highlight
                ? "bg-amber-100 border-amber-200 group-hover:bg-amber-200 group-hover:border-amber-300"
                : "bg-white border-slate-100 group-hover:border-blue-100 group-hover:bg-blue-50"
            }`}>
              <item.icon className={`w-4 h-4 transition-colors duration-200 ${
                item.highlight ? "text-amber-600 group-hover:text-amber-700" : "text-slate-400 group-hover:text-blue-600"
              }`} />
            </div>
            <div>
              <h4 className={`text-[13px] font-semibold mb-0.5 transition-colors duration-200 ${
                item.highlight ? "text-amber-800 group-hover:text-amber-900" : "text-slate-900 group-hover:text-blue-700"
              }`}>
                {item.title}
                {item.highlight && <span className="ml-1.5 text-[9px] font-bold uppercase tracking-wider px-1 py-0.5 rounded bg-amber-400/20 text-amber-700">New</span>}
              </h4>
              <p className="text-[11px] text-slate-400 leading-tight">{item.sub}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

/* ─── Main export ──────────────────────────────────────── */
export function NavigationItems({ scrolled = true, isNostalgicPage = false }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [panelOffset, setPanelOffset] = useState(0);
  const leaveTimer = useRef(null);
  const navRef = useRef(null);
  const panelTop = scrolled ? 58 : 74;

  const open = (id, e) => {
    clearTimeout(leaveTimer.current);
    setOpenMenu(id);

    // Calculate centered position relative to the trigger button
    if (e?.currentTarget && navRef.current) {
      const triggerRect = e.currentTarget.getBoundingClientRect();
      const panelWidth = PANEL_CONFIG[id]?.width ?? 560;
      const windowWidth = window.innerWidth;

      let left = triggerRect.left + triggerRect.width / 2 - panelWidth / 2;
      // Clamp so it doesn't go off screen
      const margin = 16;
      left = Math.max(margin, Math.min(left, windowWidth - panelWidth - margin));
      setPanelOffset(left);
    }
  };

  const close = () => {
    leaveTimer.current = setTimeout(() => setOpenMenu(null), 120);
  };

  const stayOpen = () => clearTimeout(leaveTimer.current);

  const closeNow = () => {
    clearTimeout(leaveTimer.current);
    setOpenMenu(null);
  };

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {openMenu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[38]"
            onClick={closeNow}
          />
        )}
      </AnimatePresence>

      <div className="relative z-[39]" ref={navRef}>
        {/* Nav bar */}
        <nav className="flex items-center gap-0.5">
          <NavLink href="/" isNostalgicPage={isNostalgicPage}>Home</NavLink>
          <NavLink href="/about" isNostalgicPage={isNostalgicPage}>About</NavLink>
          <NavLink href="/blog" data-tour-id="nav-blog" isNostalgicPage={isNostalgicPage}>Blog</NavLink>
          <NavLink href="/products" data-tour-id="nav-resources" isNostalgicPage={isNostalgicPage}>Resources</NavLink>

          <NavTrigger
            label="Competition"
            isActive={openMenu === "competition"}
            onEnter={(e) => open("competition", e)}
            onLeave={close}
            tourId="nav-competitions"
            isNostalgicPage={isNostalgicPage}
          />
          <NavTrigger
            label="Featured"
            isActive={openMenu === "featured"}
            onEnter={(e) => open("featured", e)}
            onLeave={close}
            tourId="nav-featured"
            isNostalgicPage={isNostalgicPage}
          />
          <NavLink href="/tools" data-tour-id="nav-tools" isNostalgicPage={isNostalgicPage}>Tools</NavLink>
          <NavTrigger
            label="More"
            isActive={openMenu === "more"}
            onEnter={(e) => open("more", e)}
            onLeave={close}
            tourId="nav-certificate"
            isNostalgicPage={isNostalgicPage}
          />
          <NavLink href="/contact" data-tour-id="nav-contact" isNostalgicPage={isNostalgicPage}>Contact</NavLink>
        </nav>

        {/* Floating dropdown panel */}
        <AnimatePresence>
          {openMenu && (
            <motion.div
              key={openMenu}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{ position: "fixed", top: panelTop, left: 0, right: 0, zIndex: 39 }}
              className="bg-white rounded-2xl border border-slate-200/80 shadow-[0_8px_40px_rgba(0,0,0,0.12),0_2px_8px_rgba(0,0,0,0.06)] overflow-hidden"
              onMouseEnter={stayOpen}
              onMouseLeave={close}
            >
              {/* Top accent line */}
              <div className="h-0.5 bg-gradient-to-r from-blue-500 via-blue-400 to-sky-400" />

              {openMenu === "competition" && <CompetitionPanel />}
              {openMenu === "featured"    && <FeaturedPanel />}
              {openMenu === "more"        && <MorePanel />}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

export default NavigationItems;
