"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import {
  Menu,
  X,
  LogOut,
  ArrowUpRight,
  ChevronDown,
  LayoutDashboard,
  Sparkles,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const NAV_SEQUENCE = [
  { idx: "01", title: "Home", href: "/" },
  { idx: "02", title: "About", href: "/about" },
  { idx: "03", title: "Blog", href: "/blog" },
  { idx: "04", title: "Resources", href: "/products" },
  {
    idx: "05",
    title: "Competitions",
    key: "competitions",
    children: [
      { title: "The Social Hub 2.0", href: "/competitions/socialhub-2", tag: "Live" },
      { title: "Architopia 2.0", href: "/competitions/architopia-2" },
      { title: "Student Project Awards 2025", href: "/competitions/student-project-awards-2025" },
      { title: "The Social Hub 1.0", href: "/competitions/socialhub" },
      { title: "ARCHIVEDA", href: "/competitions/archiveda" },
      { title: "All Competitions", href: "/competitions" },
    ],
  },
  {
    idx: "06",
    title: "Featured",
    key: "featured",
    children: [
      { title: "Architopia 2.0", href: "/featured/architopia-2", tag: "Latest" },
      { title: "Student Project Awards 2025", href: "/featured/student-project-awards-2025" },
      { title: "The Social Hub", href: "/featured/socialhub" },
      { title: "ARCHIVEDA", href: "/featured/archiveda" },
      { title: "All Shortlisted Projects", href: "/featured" },
    ],
  },
  {
    idx: "07",
    title: "Explore",
    key: "explore",
    children: [
      { title: "Jobs & Hiring", href: "/jobs", tag: "Soon" },
      { title: "Wallpapers", href: "/wallpapers", tag: "4K" },
      { title: "Gallery — Video Archives", href: "/gallery" },
      { title: "Certificates", href: "/competitions/get-certificate" },
      { title: "Team", href: "/team" },
      { title: "Career", href: "/career" },
      { title: "Jury Panel", href: "/jury-panel" },
    ],
  },
  { idx: "08", title: "Contact", href: "/contact" },
];

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [openKey, setOpenKey] = useState(null);
  const [mounted, setMounted] = useState(false);
  const pathname = usePathname() || "/";
  const { user, logout } = useAuth();

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setOpenKey(null);
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const fullName = user
    ? [user.firstName, user.lastName].filter(Boolean).join(" ") || user.name || user.email
    : "";
  const avatarSrc = user?.avatarUrl || `https://avatar.vercel.sh/${user?.email || "user"}`;

  const overlay = (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[140] xl:hidden flex flex-col overflow-hidden bg-[#02091a] text-white"
          role="dialog"
          aria-modal="true"
        >
          {/* Ambient cobalt diagonal shaft matching Footer */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-1/3 left-[-20%] w-[140%] h-[160%]"
            style={{
              background:
                "linear-gradient(90deg, transparent 22%, rgba(59,130,246,0.12) 48%, rgba(147,197,253,0.16) 52%, transparent 78%)",
              transform: "rotate(-22deg)",
              filter: "blur(46px)",
            }}
          />

          {/* Fine 56px Architectural Grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between px-5 sm:px-7 py-4 border-b border-white/10 flex-shrink-0">
            <div className="flex items-center gap-2.5">
              <Link
                href="/"
                onClick={() => setIsOpen(false)}
                className="font-raisah text-2xl font-semibold tracking-tight text-white"
              >
                discoverarch
              </Link>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  window.dispatchEvent(new CustomEvent("da:open-new-year-popup"));
                }}
                className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-0.5 text-[10px] font-semibold text-amber-200 cursor-pointer"
              >
                <Sparkles className="w-2.5 h-2.5 text-amber-300" /> 2027
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close navigation menu"
              className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white hover:text-[#02091a] flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <X className="w-4.5 h-4.5" />
            </button>
          </div>

          {/* Single Unified Numbered Editorial List */}
          <nav className="relative z-10 flex-1 overflow-y-auto overscroll-contain px-5 sm:px-7 py-4">
            {NAV_SEQUENCE.map((item, i) => {
              const hasChildren = Boolean(item.children);
              const expanded = hasChildren && openKey === item.key;
              const isActive = !hasChildren && pathname === item.href;

              return (
                <motion.div
                  key={item.idx}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.03 * i, duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className="border-b border-white/[0.08]"
                >
                  {hasChildren ? (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setOpenKey((prev) => (prev === item.key ? null : item.key))
                        }
                        className="group w-full flex items-baseline justify-between py-3 text-left cursor-pointer"
                      >
                        <div className="flex items-baseline gap-4">
                          <span
                            className={`text-[10px] font-mono tracking-[0.2em] ${
                              expanded ? "text-blue-400" : "text-slate-500"
                            }`}
                          >
                            {item.idx}
                          </span>
                          <span
                            className={`text-[28px] sm:text-4xl font-semibold tracking-tight transition-colors ${
                              expanded
                                ? "text-white"
                                : "text-white/65 group-hover:text-white"
                            }`}
                          >
                            {item.title}
                          </span>
                        </div>
                        <ChevronDown
                          className={`w-5 h-5 self-center transition-transform duration-200 ${
                            expanded ? "rotate-180 text-blue-400" : "text-white/35"
                          }`}
                        />
                      </button>

                      <AnimatePresence initial={false}>
                        {expanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                            className="overflow-hidden"
                          >
                            <div className="ml-8 mb-3.5 pl-4 border-l border-blue-400/35 space-y-0.5">
                              {item.children.map((child) => (
                                <Link
                                  key={child.href}
                                  href={child.href}
                                  onClick={() => setIsOpen(false)}
                                  className="flex items-center justify-between gap-2 py-2 text-[15px] font-medium text-slate-300 hover:text-white transition-colors"
                                >
                                  <span className="truncate">{child.title}</span>
                                  {child.tag && (
                                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/[0.08] text-[9px] font-semibold uppercase tracking-[0.14em] text-blue-200 flex-shrink-0">
                                      {child.tag === "Live" && (
                                        <span className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                                      )}
                                      {child.tag}
                                    </span>
                                  )}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="group flex items-baseline justify-between py-3"
                    >
                      <div className="flex items-baseline gap-4">
                        <span
                          className={`text-[10px] font-mono tracking-[0.2em] ${
                            isActive ? "text-blue-400" : "text-slate-500"
                          }`}
                        >
                          {item.idx}
                        </span>
                        <span
                          className={`text-[28px] sm:text-4xl font-semibold tracking-tight transition-colors ${
                            isActive
                              ? "text-white"
                              : "text-white/65 group-hover:text-white"
                          }`}
                        >
                          {item.title}
                        </span>
                      </div>
                      <span className="flex items-center gap-2 self-center">
                        {isActive && <span className="w-2 h-2 rounded-full bg-blue-400" />}
                        <ArrowUpRight className="w-5 h-5 text-white/30 group-hover:text-white transition-colors" />
                      </span>
                    </Link>
                  )}
                </motion.div>
              );
            })}
          </nav>

          {/* Pinned Bottom Auth Bar */}
          <div className="relative z-10 border-t border-white/10 bg-[#02091a]/90 backdrop-blur-xl px-5 sm:px-7 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] flex-shrink-0">
            {user ? (
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Avatar className="h-9 w-9 border border-white/20">
                    <AvatarImage src={avatarSrc} alt={fullName} />
                    <AvatarFallback className="text-xs font-bold bg-blue-600 text-white">
                      {fullName.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white truncate">{fullName}</p>
                    <p className="text-[10px] text-slate-400 truncate">{user.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Link
                    href={user.role === "admin" ? "/admin/dashboard" : "/dashboard"}
                    onClick={() => setIsOpen(false)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-white text-[#02091a] px-3.5 py-2 text-xs font-semibold"
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" /> Panel
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      logout();
                      setIsOpen(false);
                    }}
                    aria-label="Log Out"
                    className="w-9 h-9 rounded-full border border-white/15 bg-white/[0.06] text-red-300 flex items-center justify-center cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <Link
                  href="/auth/login"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center justify-center rounded-full border border-white/20 bg-white/[0.06] text-white py-3 text-sm font-semibold hover:bg-white/15 transition-colors"
                >
                  Log In
                </Link>
                <Link
                  href="/auth/signup"
                  onClick={() => setIsOpen(false)}
                  className="inline-flex items-center justify-center rounded-full bg-white text-[#02091a] py-3 text-sm font-semibold hover:bg-blue-100 transition-colors"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
        className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/80 bg-white/80 text-slate-800 shadow-sm hover:bg-slate-100 transition-colors cursor-pointer"
      >
        <Menu className="h-4.5 w-4.5" />
      </button>

      {mounted && createPortal(overlay, document.body)}
    </>
  );
}
