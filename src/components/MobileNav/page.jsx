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
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// --- Navigation Data ---
const pastCompetitions = [
  {
    title: "The Social Hub",
    subtitle: "Reimagining Community Spaces",
    href: "/competitions/socialhub",
  },
  {
    title: "ARCHIVEDA",
    subtitle: "Design Beyond Books",
    href: "/competitions/archiveda",
  },
  {
    title: "ARCHITOPIA",
    subtitle: "Architect's Dream House",
    href: "/competitions/architopia",
  },
];

const featured = [
  {
    title: "ARCHITOPIA 2.0",
    subtitle: "Dream Dwelling",
    href: "/competitions/architopia-2",
    isLive: true,
    date: "Closing: Aug 16, 2026",
  },
  { title: "The Social Hub", href: "/featured/socialhub" },
  { title: "ARCHIVEDA", href: "/featured/archiveda" },
  { title: "ARCHITOPIA", href: "/featured/architopia" },
];

const more = [
  { title: "Certificate", href: "/competitions/get-certificate" },
  { title: "Gallery", href: "/gallery" },
  { title: "Career", href: "/career" },
  { title: "Jury Panel", href: "/jury-panel" },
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

  // UPDATED: Competition Status
  const spaStatus = {
    isUpcoming: false,
    isLiveSoon: false,
    isLive: false,
    isVotingSoon: true,
  };

  const navItems = [
    { title: "Home", href: "/", icon: Home },
    { title: "About", href: "/about", icon: Info },
    { title: "Blog", href: "/blog", icon: FileText },
    { title: "Resources", href: "/products", icon: Package },
    { title: "Voting", href: "/voting", icon: Vote },
    {
      title: "Competitions",
      icon: Trophy,
      children: [
        {
          title: "ARCHITOPIA 2.0",
          subtitle: "Dream Dwelling",
          href: "/competitions/architopia-2",
          isLive: true,
          date: "Closing: Aug 16, 2026",
        },
        {
          title: "Student Project Awards 2025",
          subtitle: "Register Now",
          href: "/competitions/student-project-awards-2025",
          ...spaStatus,
          date: "Mar 8, 2026",
        },
        ...pastCompetitions,
      ],
    },
    { title: "Featured", icon: Star, children: featured },
    { title: "Tools", href: "/tools", icon: PenTool },
    { title: "Contact", href: "/contact", icon: Mail },
    { title: "More", icon: Grid, children: more },
  ];

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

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
              className="fixed inset-0 z-[9999] bg-slate-950 w-full h-[100dvh] flex flex-col overflow-hidden origin-bottom-right"
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-slate-950 to-blue-950/40 pointer-events-none" />

              {/* --- HEADER --- */}
              <div className="flex justify-between items-center px-6 py-4 z-20 border-b border-white/5">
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
                  className="text-white hover:bg-white/10 rounded-full h-10 w-10 transition-colors"
                >
                  <X className="w-6 h-6" />
                </Button>
              </div>

              {/* --- NAV CONTENT --- */}
              <div className="flex-1 overflow-y-auto overflow-x-hidden px-6 pb-32 custom-scrollbar relative z-10">
                <motion.ul
                  variants={listVariants}
                  className="flex flex-col gap-2 mt-6"
                >
                  {navItems.map((item) => (
                    <motion.li
                      key={item.title}
                      variants={itemVariants}
                      className="w-full"
                    >
                      {item.children ? (
                        // --- Expandable Item ---
                        <div className="group">
                          <button
                            onClick={() => toggleExpand(item.title)}
                            className="flex items-center justify-between w-full text-left py-2"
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
                                  "text-3xl font-light tracking-tight transition-all duration-200",
                                  expanded === item.title
                                    ? "text-blue-100 font-normal"
                                    : "text-white/60 group-hover:text-white",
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
                                className="overflow-hidden border-l-2 border-white/10 ml-[1.15rem] pl-6"
                              >
                                <div className="flex flex-col gap-4 py-4">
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
                                          <span className="px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-bold uppercase tracking-wider border border-amber-500/30 whitespace-nowrap">
                                            Voting Ending Soon
                                          </span>
                                        )}
                                        {child.isComingSoon && (
                                          <span className="px-2 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider border border-red-500/30 whitespace-nowrap">
                                            Coming Soon
                                          </span>
                                        )}
                                        {child.isLive && (
                                          <span className="px-2 py-0.5 rounded-full bg-red-500 text-white text-[10px] font-bold uppercase tracking-wider border border-red-500/30 whitespace-nowrap flex items-center gap-1.5">
                                            <span className="relative flex h-2 w-2">
                                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-300 opacity-75"></span>
                                              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-400"></span>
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
                          className="flex items-center gap-4 py-2 group"
                        >
                          {item.icon && (
                            <item.icon className="w-6 h-6 text-white/40 group-hover:text-blue-400 transition-colors duration-300" />
                          )}
                          <span className="text-3xl font-light text-white/60 group-hover:text-white transition-all duration-200 ease-out block">
                            {item.title}
                          </span>
                        </Link>
                      )}
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              {/* --- FOOTER DOCK --- */}
              <div className="absolute bottom-0 left-0 w-full p-6 z-20">
                {user ? (
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="bg-slate-900/80 backdrop-blur-md border border-white/10 p-3 rounded-xl flex items-center justify-between shadow-2xl"
                  >
                    <Link
                      href="/dashboard"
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
                  >
                    <Link href="/auth/login" onClick={() => setIsOpen(false)}>
                      <Button
                        variant="outline"
                        className="w-full h-12 border-white/20 text-white bg-transparent hover:bg-white/10"
                      >
                        Log In
                      </Button>
                    </Link>
                    <Link href="/auth/signup" onClick={() => setIsOpen(false)}>
                      <Button className="w-full h-12 bg-white text-slate-950 hover:bg-gray-200 font-bold">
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
