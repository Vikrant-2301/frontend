"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { createPortal } from "react-dom";
import {
  Menu,
  X,
  ChevronDown,
  LogOut,
  Home,
  Info,
  FileText,
  Package,
  Trophy,
  Star,
  PenTool,
  Mail,
  Grid,
  Vote,
  Sparkles,
  Radio,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// --- Navigation Data ---
const liveCompetitions = [
  {
    title: "THE SOCIAL HUB 2.0",
    subtitle: "From museums to memorials, craft a place that unites & inspires",
    href: "/competitions/socialhub-2",
    isLive: true,
    date: "Live Now",
  },
];

const pastCompetitions = [
  {
    title: "ARCHITOPIA 2.0",
    subtitle: "Dream Dwelling (Winners Announced)",
    href: "/competitions/architopia-2",
    date: "Concluded",
  },
  {
    title: "Student Project Awards 2025",
    subtitle: "Public Choice Awards",
    href: "/competitions/student-project-awards-2025",
    date: "Concluded",
  },
  {
    title: "The Social Hub 1.0",
    subtitle: "Reimagining Community Spaces",
    href: "/competitions/socialhub",
    date: "Concluded",
  },
  {
    title: "ARCHIVEDA",
    subtitle: "Design Beyond Books",
    href: "/competitions/archiveda",
    date: "Concluded",
  },
  {
    title: "ARCHITOPIA 1.0",
    subtitle: "Architect's Dream House",
    href: "/competitions/architopia",
    date: "Concluded",
  },
];

const featured = [
  {
    title: "ARCHITOPIA 2.0",
    subtitle: "Dream Dwelling Winners",
    href: "/featured/architopia-2",
  },
  {
    title: "Student Project Awards 2025",
    subtitle: "Top Student Projects Globally",
    href: "/featured/student-project-awards-2025",
  },
  {
    title: "The Social Hub",
    subtitle: "Community-Centric Architecture",
    href: "/featured/socialhub",
  },
  {
    title: "ARCHIVEDA",
    subtitle: "Library and Learning Spaces",
    href: "/featured/archiveda",
  },
  {
    title: "ARCHITOPIA",
    subtitle: "Residential Architecture",
    href: "/featured/architopia",
  },
];

const more = [
  {
    title: "🖼️ Wallpapers",
    subtitle: "Curated 4K & Mobile Wallpapers",
    href: "/wallpapers",
  },
  {
    title: "🎙️ Nostalgia Radio",
    subtitle: "Architecture × Music Experience",
    href: "/nostalgic",
  },
  {
    title: "Certificate",
    subtitle: "Download Participation Certificate",
    href: "/competitions/get-certificate",
  },
  {
    title: "Gallery",
    subtitle: "Project Highlights & Shortlisted Works",
    href: "/gallery",
  },
  {
    title: "Career",
    subtitle: "Join the DiscoverArch Team",
    href: "/career",
  },
  {
    title: "Jury Panel",
    subtitle: "Apply to Evaluate Competitions",
    href: "/jury-panel",
  },
];

// --- Animation Variants ---
const menuVariants = {
  open: {
    clipPath: "inset(0% 0% 0% 0% round 0px)",
    transition: {
      type: "tween",
      ease: [0.76, 0, 0.24, 1],
      duration: 0.5,
    },
  },
  closed: {
    clipPath: "inset(0% 0% 100% 100% round 0px)",
    transition: {
      type: "tween",
      ease: [0.76, 0, 0.24, 1],
      duration: 0.4,
      delay: 0.1,
    },
  },
};

const listVariants = {
  open: {
    transition: { staggerChildren: 0.04, delayChildren: 0.2 },
  },
  closed: {
    transition: { staggerChildren: 0.02, staggerDirection: -1 },
  },
};

const itemVariants = {
  open: {
    y: 0,
    opacity: 1,
    transition: { type: "spring", stiffness: 300, damping: 24 },
  },
  closed: {
    y: 20,
    opacity: 0,
    transition: { duration: 0.2 },
  },
};

export default function MobileNav() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const [mounted, setMounted] = useState(false);

  const navItems = [
    { title: "Home", href: "/", icon: Home },
    { title: "About", href: "/about", icon: Info },
    { title: "Blog", href: "/blog", icon: FileText, tourId: "nav-blog" },
    { title: "Resources", href: "/products", icon: Package, tourId: "nav-resources" },
    {
      title: "Competitions",
      icon: Trophy,
      tourId: "nav-competitions",
      children: [
        ...liveCompetitions,
        ...pastCompetitions,
      ],
    },
    { title: "Featured", icon: Star, children: featured, tourId: "nav-featured" },
    { title: "Tools", href: "/tools", icon: PenTool, tourId: "nav-tools" },
    { title: "Contact", href: "/contact", icon: Mail, tourId: "nav-contact" },
    { title: "More", icon: Grid, children: more, tourId: "nav-certificate" },
  ];

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    const handleClose = () => setIsOpen(false);
    window.addEventListener("openMobileNav", handleOpen);
    window.addEventListener("closeMobileNav", handleClose);
    return () => {
      window.removeEventListener("openMobileNav", handleOpen);
      window.removeEventListener("closeMobileNav", handleClose);
    };
  }, []);

  const getInitials = (name) => {
    if (!name) return "U";
    const names = name.split(" ");
    return names.length > 1
      ? `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase()
      : name[0].toUpperCase();
  };

  const avatarSrc =
    user?.avatarUrl || `https://avatar.vercel.sh/${user?.email || "user"}`;

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  const toggleExpand = (title) => {
    setExpanded((prev) => (prev === title ? null : title));
  };

  const renderOverlay = mounted
    ? createPortal(
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial="closed"
              animate="open"
              exit="closed"
              variants={menuVariants}
              className="fixed inset-0 z-[9999] bg-[#020817]/60 backdrop-blur-3xl w-full h-[100dvh] flex flex-col overflow-hidden origin-bottom-right shadow-2xl"
            >
              {/* Background Gradient & Mesh glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#020817]/80 via-blue-950/20 to-[#020817]/90 pointer-events-none" />
              <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-blue-600/10 blur-[120px] pointer-events-none" />

              {/* --- HEADER --- */}
              <div className="flex justify-between items-center px-8 py-6 z-20 border-b border-white/5 min-h-[68px]">
                <div className="flex items-center gap-3 opacity-90">
                  <div className="relative w-6 h-6">
                    <Image
                      src="/assets/ui/logo.png"
                      alt="DiscoverArch"
                      fill
                      className="object-contain invert"
                      unoptimized
                    />
                  </div>
                  <span className="text-base font-semibold tracking-widest text-white uppercase">
                    DiscoverArch
                  </span>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="text-white/80 hover:text-white hover:bg-white/10 rounded-full h-11 w-11 transition-colors"
                >
                  <X className="w-6 h-6" strokeWidth={1.5} />
                </Button>
              </div>

              {/* --- NAV CONTENT --- */}
              <div className="flex-1 overflow-y-auto overflow-x-hidden px-8 pt-6 pb-36 custom-scrollbar relative z-10">
                <motion.ul
                  variants={listVariants}
                  className="flex flex-col gap-1 mt-2"
                >
                  {navItems.map((item) => (
                    <motion.li
                      key={item.title}
                      variants={itemVariants}
                      className="w-full"
                      data-tour-id={item.tourId}
                    >
                      {item.children ? (
                        // --- Expandable Item ---
                        <div className="group">
                          <button
                            onClick={() => toggleExpand(item.title)}
                            className="flex items-center justify-between w-full text-left py-3 px-2 rounded-xl hover:bg-white/5 transition-colors duration-200"
                          >
                            <div className="flex items-center gap-4">
                              {/* Parent Icon */}
                              {item.icon && (
                                <item.icon
                                  className={cn(
                                    "w-6 h-6 transition-colors duration-300",
                                    expanded === item.title
                                      ? "text-blue-400"
                                      : "text-white/40 group-hover:text-white",
                                  )}
                                />
                              )}
                              <span
                                className={cn(
                                  "text-[26px] font-[300] tracking-[-0.02em] transition-all duration-300 ease-out leading-tight",
                                  expanded === item.title
                                    ? "text-blue-100 font-[400] translate-x-1"
                                    : "text-white/60 group-hover:text-white group-hover:translate-x-1",
                                )}
                              >
                                {item.title}
                              </span>
                            </div>
                            <motion.div
                              animate={{
                                rotate: expanded === item.title ? 180 : 0,
                              }}
                              transition={{ duration: 0.3 }}
                              className="p-1"
                            >
                              <ChevronDown className="w-5 h-5 text-white/50" />
                            </motion.div>
                          </button>

                          <AnimatePresence>
                            {expanded === item.title && (
                              <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                exit={{ height: 0, opacity: 0 }}
                                transition={{
                                  type: "spring",
                                  stiffness: 400,
                                  damping: 30,
                                }}
                                className="overflow-hidden border-l border-white/10 ml-[2.2rem] pl-4"
                              >
                                <div className="flex flex-col gap-3 py-3">
                                  {item.children.map((child) => (
                                    <Link
                                      key={child.title}
                                      href={child.href}
                                      onClick={() => setIsOpen(false)}
                                      className="group/child flex items-start gap-3 w-full justify-between"
                                    >
                                      {/* Left Side: Title & Subtitle */}
                                      <div className="flex flex-col">
                                        <span className="text-lg text-white/70 group-hover/child:text-white transition-all duration-200">
                                          {child.title}
                                        </span>
                                        {child.subtitle && (
                                          <span className="text-xs text-white/40 block mt-0.5 font-light">
                                            {child.subtitle}
                                          </span>
                                        )}
                                      </div>

                                      {/* Right Side: Status & Date */}
                                      <div className="flex flex-col items-end gap-1 ml-auto">
                                        {/* Status Badge */}
                                        {child.isVotingSoon && (
                                          <span className="px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 text-[10px] font-bold uppercase tracking-wider border border-amber-500/30 whitespace-nowrap shadow-[0_0_10px_rgba(245,158,11,0.2)]">
                                            Voting Ending Soon
                                          </span>
                                        )}
                                        {child.isJury && (
                                          <span className="px-2.5 py-0.5 rounded-full bg-orange-500/10 text-orange-400 text-[10px] font-bold uppercase tracking-wider border border-orange-500/30 whitespace-nowrap shadow-[0_0_10px_rgba(249,115,22,0.2)]">
                                            Jury Evaluation
                                          </span>
                                        )}
                                        {child.isComingSoon && (
                                          <span className="px-2.5 py-0.5 rounded-full bg-slate-800/50 text-slate-300 text-[10px] font-bold uppercase tracking-wider border border-slate-700 whitespace-nowrap">
                                            Coming Soon
                                          </span>
                                        )}
                                        {child.isLive && (
                                          <span className="px-2.5 py-0.5 rounded-full bg-red-500/10 text-red-400 text-[10px] font-bold uppercase tracking-wider border border-red-500/30 whitespace-nowrap flex items-center gap-1.5 shadow-[0_0_10px_rgba(239,68,68,0.2)]">
                                            <span className="relative flex h-1.5 w-1.5">
                                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-red-500"></span>
                                            </span>
                                            Live
                                          </span>
                                        )}

                                        {/* Date */}
                                        {child.date && (
                                          <span className="text-[10px] font-medium text-white/40 uppercase tracking-widest whitespace-nowrap">
                                            {child.date}
                                          </span>
                                        )}
                                      </div>
                                    </Link>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ) : (
                        // --- Standard Link ---
                        <Link
                          href={item.href}
                          onClick={() => setIsOpen(false)}
                          className="flex items-center gap-4 py-3 px-2 rounded-xl group hover:bg-white/5 transition-colors duration-200"
                        >
                          {item.icon && (
                            <item.icon
                              className="w-6 h-6 transition-colors duration-300"
                              style={item.isAI ? { color: "#a855f7" } : {}}
                              {...(!item.isAI ? { className: "w-6 h-6 text-white/40 group-hover:text-blue-400 transition-colors duration-300" } : {})}
                            />
                          )}
                          <span
                            className={`text-[26px] font-[300] tracking-[-0.02em] block transition-all duration-300 ease-out leading-tight ${
                              item.isAI
                                ? "font-[700] text-transparent bg-clip-text"
                                : "text-white/60 group-hover:text-white group-hover:translate-x-1"
                            }`}
                            style={item.isAI ? {
                              backgroundImage: "linear-gradient(135deg, #c084fc, #818cf8)",
                            } : {}}
                          >
                            {item.title}
                          </span>
                        </Link>
                      )}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              {/* --- FOOTER DOCK --- */}
              <div className="absolute bottom-0 left-0 w-full px-8 pt-6 pb-8 z-20 bg-gradient-to-t from-[#020817]/90 via-[#020817]/60 to-transparent">
                {user ? (
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="bg-[#020817]/40 backdrop-blur-2xl border border-white/5 p-3 rounded-2xl flex items-center justify-between shadow-[0_8px_40px_rgba(0,0,0,0.5)]"
                  >
                    <Link
                      href={user.role === "admin" ? "/admin/dashboard" : "/dashboard"}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3"
                    >
                      <Avatar className="h-10 w-10 border border-white/10">
                        <AvatarImage
                          src={avatarSrc}
                          alt={user.name}
                          className="object-cover"
                        />
                        <AvatarFallback className="text-slate-900 bg-white font-bold">
                          {getInitials(user.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div className="flex flex-col">
                        <span className="font-medium text-white text-sm leading-tight">
                          {user.name}
                        </span>
                        <span className="text-[10px] text-white/50 uppercase tracking-wider">
                          View Dashboard
                        </span>
                      </div>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleLogout}
                      className="text-red-400 hover:text-red-300 hover:bg-red-950/30 h-9 w-9 p-0 rounded-lg"
                    >
                      <LogOut className="w-4 h-4" />
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="grid grid-cols-2 gap-3"
                    data-tour-id="nav-auth"
                  >
                    <Link href="/auth/login" onClick={() => setIsOpen(false)}>
                      <Button
                        variant="outline"
                        className="w-full h-12 rounded-xl border-white/10 text-white bg-white/5 hover:bg-white/10 backdrop-blur-md transition-all duration-300"
                      >
                        Log In
                      </Button>
                    </Link>
                    <Link href="/auth/signup" onClick={() => setIsOpen(false)}>
                      <Button className="w-full h-12 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-semibold transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.3)]">
                        Sign Up
                      </Button>
                    </Link>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )
    : null;

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
        className="text-black p-1 hover:bg-gray-100 rounded-md transition-colors"
        whileTap={{ scale: 0.9 }}
      >
        <Menu className="w-7 h-7" />
      </motion.button>
      {renderOverlay}
    </>
  );
}
