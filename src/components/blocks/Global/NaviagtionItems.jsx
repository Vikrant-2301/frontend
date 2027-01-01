"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ArrowRight, Trophy, Users, BookOpen, Award, Briefcase, Image as ImageIcon, Star, ExternalLink } from "lucide-react";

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
  { title: "Jobs & Hiring", sub: "Architecture vacancies & verified hiring", href: "/jobs", icon: Briefcase, tag: "Live" },
  { title: "Wallpapers", sub: "Curated 4K & mobile architectural wallpapers", href: "/wallpapers", icon: ImageIcon, tag: "4K" },
  { title: "Certificate", sub: "Download your participation certificate", href: "/competitions/get-certificate", icon: Award },
  { title: "Gallery", sub: "YouTube video archives & talks", href: "/gallery", icon: ImageIcon },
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
    <div className="p-5 sm:p-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left — Active + Past Editions */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-400 mb-3">
              Active Now
            </p>
            <div className="space-y-2.5">
              {liveCompetitions.map((comp) => (
                <Link
                  key={comp.id}
                  href={comp.href}
                  className="group flex flex-col sm:flex-row sm:items-center gap-4 p-4 sm:p-5 rounded-2xl border border-slate-200/80 bg-slate-50/70 hover:border-blue-200 hover:bg-blue-50/35 transition-all duration-200"
                >
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center flex-shrink-0 p-1.5 shadow-sm">
                    {comp.logo ? (
                      <img src={comp.logo} alt={comp.title} className="w-full h-full object-contain" />
                    ) : (
                      <comp.icon className="w-5 h-5 text-slate-600 group-hover:text-blue-600 transition-colors" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <h4 className="text-sm font-semibold text-slate-900 group-hover:text-blue-700 transition-colors">
                        {comp.title}
                      </h4>
                      <StatusBadge status={comp.status} />
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      {comp.subtitle}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 self-start sm:self-center rounded-full bg-white border border-slate-200 group-hover:bg-[#02091a] group-hover:border-[#02091a] group-hover:text-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors flex-shrink-0">
                    View <ArrowRight className="w-3 h-3" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-400 mb-2.5">
              Past Editions
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1">
              {pastCompetitions.map((comp) => (
                <Link
                  key={comp.href}
                  href={comp.href}
                  className="group flex items-center gap-2.5 px-3 py-2 rounded-xl hover:bg-slate-50 transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-slate-300 group-hover:bg-blue-500 flex-shrink-0 transition-colors" />
                  <span className="text-[13px] font-medium text-slate-600 group-hover:text-slate-900 truncate transition-colors">
                    {comp.title}
                  </span>
                  <ArrowRight className="w-3 h-3 text-slate-300 group-hover:text-blue-600 opacity-0 group-hover:opacity-100 ml-auto flex-shrink-0 transition-all" />
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Right — Dark Architectural Benefits Card (No prize money) */}
        <div className="lg:col-span-5 relative overflow-hidden rounded-2xl bg-[#02091a] text-white p-5 sm:p-6 flex flex-col justify-between border border-white/10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full"
            style={{
              background:
                "radial-gradient(circle, rgba(59,130,246,0.24) 0%, transparent 70%)",
              filter: "blur(28px)",
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />
          <div className="relative z-10">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-blue-400 mb-4">
              Why Compete?
            </p>
            <div className="space-y-3">
              {[
                { title: "Global Jury Recognition", sub: "Reviewed by leading architects & scholars" },
                { title: "18+ Media Publications", sub: "Get featured across design platforms" },
                { title: "Verified Certificates", sub: "Official credentials for your portfolio & CV" },
                { title: "Real-World Briefs", sub: "Build standout work beyond studio classes" },
              ].map((benefit) => (
                <div
                  key={benefit.title}
                  className="flex items-start gap-2.5 pb-2.5 border-b border-white/10 last:border-0 last:pb-0"
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                  <div>
                    <p className="text-[12.5px] font-semibold text-white leading-tight">
                      {benefit.title}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                      {benefit.sub}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <Link
            href="/competitions"
            className="relative z-10 mt-5 inline-flex items-center justify-center gap-1.5 rounded-full bg-white text-[#02091a] hover:bg-blue-50 px-4 py-2 text-xs font-semibold transition-colors"
          >
            View all competitions
            <ArrowRight className="w-3.5 h-3.5" />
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
    <div className="p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-400">
          Winning Editions
        </p>
        <Link
          href="/featured"
          className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline"
        >
          View archive <ArrowRight className="w-3 h-3" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {featuredItems.map((item, idx) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-center gap-3.5 p-3.5 rounded-2xl border border-slate-200/70 bg-slate-50/60 hover:border-blue-200 hover:bg-white hover:shadow-[0_10px_28px_-14px_rgba(37,99,235,0.16)] transition-all duration-200"
          >
            <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center flex-shrink-0 group-hover:bg-[#02091a] group-hover:border-[#02091a] transition-colors">
              <item.icon className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <h4 className="text-[13px] font-semibold text-slate-900 group-hover:text-blue-700 truncate transition-colors">
                  {item.title}
                </h4>
                {idx === 0 && (
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-slate-100 border border-slate-200/80 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-600 flex-shrink-0">
                    <span className="w-1 h-1 rounded-full bg-blue-500" />
                    Latest
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-500 truncate mt-0.5">{item.sub}</p>
            </div>
            <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-blue-600 opacity-0 group-hover:opacity-100 flex-shrink-0 transition-all" />
          </Link>
        ))}

        {/* Clean 6th Balance Tile */}
        <Link
          href="/featured"
          className="group flex items-center justify-between gap-3 p-3.5 rounded-2xl border border-slate-200/80 bg-[#02091a] text-white hover:bg-blue-950 transition-colors"
        >
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-blue-300">
              All Shortlisted Works
            </p>
            <h4 className="text-[13px] font-semibold text-white mt-0.5">
              Browse featured projects
            </h4>
          </div>
          <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-[#02091a] transition-colors flex-shrink-0">
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </Link>
      </div>
    </div>
  );
}

/* ─── Mega Panel: More ─────────────────────────────────── */
function MorePanel() {
  return (
    <div className="p-5 sm:p-6">
      <div className="flex items-center justify-between mb-4">
        <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-slate-400">
          More from DiscoverArch
        </p>
        <span className="text-[11px] text-slate-400">Explore tools &amp; community</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
        {moreItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group flex items-start gap-3 p-3.5 rounded-2xl border border-slate-200/70 bg-slate-50/60 hover:border-blue-200 hover:bg-white hover:shadow-[0_10px_28px_-14px_rgba(37,99,235,0.18)] transition-all duration-200"
          >
            <div className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 group-hover:border-blue-600 transition-colors">
              <item.icon className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h4 className="text-[13px] font-semibold text-slate-900 group-hover:text-blue-700 truncate transition-colors">
                  {item.title}
                </h4>
                {item.tag && (
                  <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-slate-100 border border-slate-200/80 text-[9px] font-semibold uppercase tracking-[0.12em] text-slate-600 flex-shrink-0">
                    <span className="w-1 h-1 rounded-full bg-blue-500" />
                    {item.tag}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-500 leading-snug mt-0.5 line-clamp-2">
                {item.sub}
              </p>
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

        {/* Floating centered glass mega-dropdown panel */}
        <AnimatePresence>
          {openMenu && (
            <motion.div
              key={openMenu}
              initial={{ opacity: 0, y: -10, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.985 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              style={{ position: "fixed", top: panelTop + 8, left: 0, right: 0, zIndex: 39 }}
              className="mx-auto w-[min(calc(100vw-2rem),860px)] bg-white/95 backdrop-blur-2xl rounded-3xl border border-slate-200/80 shadow-[0_32px_90px_-20px_rgba(2,9,26,0.22),0_0_0_1px_rgba(15,23,42,0.04)] overflow-hidden"
              onMouseEnter={stayOpen}
              onMouseLeave={close}
            >
              {/* Refined hairline top accent */}
              <div className="h-[1.5px] bg-gradient-to-r from-[#02091a] via-blue-500 to-slate-200" />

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
