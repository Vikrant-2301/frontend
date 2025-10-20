"use client";

import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion"; // motion is already imported
import gsap from "gsap";
import Link from "next/link";
import { createPortal } from "react-dom";
import {
  HamburgerMenuIcon,
  Cross1Icon,
  ChevronDownIcon,
} from "@radix-ui/react-icons";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

// --- Navigation Data ---
const pastCompetitions = [
  {
    title: "The Social Hub: Reimagining Community Spaces",
    href: "/competitions/socialhub",
  },
  {
    title: "ARCHIVEDA: Design Beyond Books",
    href: "/competitions/archiveda",
  },
  {
    title: "ARCHITOPIA: Architect's Dream House",
    href: "/competitions/architopia",
  },
];

const featured = [
  {
    title: "The Social Hub: Reimagining Community Spaces",
    href: "/featured/socialhub",
  },
  {
    title: "ARCHIVEDA: Design Beyond Books",
    href: "/featured/archiveda",
  },
  {
    title: "ARCHITOPIA: Architect's Dream House",
    href: "/featured/architopia",
  },
];

const more = [
  { title: "Certificate", href: "/competitions/get-certificate" },
  { title: "Gallery", href: "/gallery" },
  { title: "Career", href: "/career" },
];

// --- ADDITION 1: Copied DiyaNav component from Navbar ---
const DiyaNav = ({ className }) => (
  <motion.div
    className={`inline-block ${className}`} // Removed mx-1 for flex-col centering
    initial={{ opacity: 0, scale: 0.6, y: 5 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }} // Delayed for menu anim
    whileHover={{
      scale: 1.2,
      rotate: 3,
      filter: "drop-shadow(0 0 6px rgba(251, 191, 36, 0.8))",
    }}
  >
    <svg
      viewBox="0 0 100 100"
      className="w-full h-full filter drop-shadow-[0_0_5px_rgba(251,191,36,0.6)]"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <radialGradient
          id="diyaBaseGradient"
          cx="50%"
          cy="100%"
          r="70%"
          fx="50%"
          fy="100%"
        >
          <stop offset="0%" stopColor="#E8A317" />
          <stop offset="100%" stopColor="#FDB813" />
        </radialGradient>
        <linearGradient
          id="flameGradientNavEnhanced"
          x1="50%"
          y1="0%"
          x2="50%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#FFFACD" />
          <stop offset="40%" stopColor="#FFD700" />
          <stop offset="80%" stopColor="#FFA500" />
        </linearGradient>
      </defs>
      <path
        d="M15 75 C 25 95, 75 95, 85 75 Q 50 105, 15 75 Z"
        fill="url(#diyaBaseGradient)"
        stroke="#A0522D"
        strokeWidth="1"
      />
      <ellipse cx="50" cy="75" rx="35" ry="9" fill="#8B4513" />
      <motion.path
        d="M50 72 Q 58 50, 50 25 Q 42 50, 50 72 Z"
        fill="url(#flameGradientNavEnhanced)"
        initial={{ scaleY: 0.7, y: 5 }}
        animate={{ scaleY: [0.7, 1.15, 0.8, 1.1, 0.7], y: [5, 0, 3, -2, 5] }}
        transition={{
          duration: 1.4 + Math.random() * 0.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </svg>
  </motion.div>
);

// --- MobileNav Component ---
export default function MobileNav() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const overlayRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  // --- DYNAMIC COMPETITION STATUS LOGIC (FIXED) ---
  const competitionStatus = {
    isUpcoming: false,
    isLiveSoon: false,
    isLive: true,
  };

  // Combine static and dynamic data for the nav items
  const navItems = [
    { title: "Home", href: "/" },
    { title: "About", href: "/about" },
    { title: "Resources", href: "/products" },
    {
      title: "Competitions",
      children: [
        {
          title: "Student Project Awards 2025",
          href: "/competitions/student-project-awards-2025",
          ...competitionStatus, // Add dynamic status here
        },
        ...pastCompetitions,
      ],
    },
    { title: "Featured", children: featured },
    { title: "Tools", href: "/tools" },
    { title: "Contact", href: "/contact" },
    { title: "More", children: more },
  ];

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const body = document.body;
    if (isOpen) {
      gsap.fromTo(
        overlayRef.current,
        { y: "-100%" },
        { y: "0%", duration: 0.7, ease: "power3.out" }
      );
      body.style.overflow = "hidden";
    } else {
      gsap.to(overlayRef.current, {
        y: "-100%",
        duration: 0.6,
        ease: "power3.inOut",
        onComplete: () => (body.style.overflow = ""),
      });
    }
    return () => {
      body.style.overflow = "";
    };
  }, [isOpen]);

  const getInitials = (name) => {
    if (!name) return "U";
    const names = name.split(" ");
    return names.length > 1
      ? `${names[0][0]}${names[names.length - 1][0]}`
      : name[0];
  };

  const handleLogout = () => {
    logout();
    setIsOpen(false);
  };

  const toggleExpand = (title) => {
    setExpanded((prev) => (prev === title ? null : title));
  };

  // --- Badge component for status ---
  const Badge = ({ isLive, isLiveSoon, isUpcoming }) => {
    if (isLive) {
      return (
        <span className="px-2 py-0.5 text-xs bg-red-500 text-white rounded-full">
          Live
        </span>
      );
    }
    if (isLiveSoon) {
      return (
        <span className="px-2 py-0.5 text-xs bg-yellow-500 text-white rounded-full">
          Soon
        </span>
      );
    }
    if (isUpcoming) {
      return (
        <span className="px-2 py-0.5 text-xs bg-blue-500 text-white rounded-full">
          Upcoming
        </span>
      );
    }
    return null;
  };

  const renderOverlay = mounted
    ? createPortal(
        <AnimatePresence>
          {isOpen && (
            <motion.div
              ref={overlayRef}
              className="fixed inset-0 z-[9999] bg-black text-white flex flex-col"
            >
              <motion.button
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
                className="absolute top-6 right-6 text-white z-10"
                whileTap={{ scale: 0.9 }}
              >
                <Cross1Icon width={28} height={28} />
              </motion.button>

              {/* --- ADDITION 2: Modified wrapper for Logo + Diya --- */}
              <div className="absolute top-1/2 left-5 -translate-y-1/2 pointer-events-none flex flex-col items-center">
                <span
                  className="text-xl font-bold tracking-[0.2em] uppercase text-gray-500"
                  style={{ writingMode: "vertical-rl" }}
                >
                  DiscoverArch
                </span>
                {/* Added Diya component here */}
                <DiyaNav className="w-8 h-8 mt-2" />
              </div>

              <div className="flex-1 flex flex-col items-center justify-center gap-5 overflow-y-auto pt-20 pb-10 px-4">
                {navItems.map((item) => (
                  <div
                    key={item.title}
                    className="text-3xl font-light w-full max-w-xs flex flex-col items-center"
                  >
                    {item.href ? (
                      <Link
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className="hover:text-gray-300 transition-colors block py-1"
                      >
                        {item.title}
                      </Link>
                    ) : (
                      <div className="w-full text-center">
                        <button
                          onClick={() => toggleExpand(item.title)}
                          className="flex items-center justify-center w-full gap-2 hover:text-gray-300 transition-colors py-1"
                        >
                          <span>{item.title}</span>
                          <motion.span
                            animate={{
                              rotate: expanded === item.title ? 180 : 0,
                            }}
                            transition={{ duration: 0.3 }}
                          >
                            <ChevronDownIcon />
                          </motion.span>
                        </button>
                        <AnimatePresence>
                          {item.children && expanded === item.title && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.4, ease: "easeInOut" }}
                              className="mt-3 flex flex-col gap-3 text-lg text-gray-400"
                            >
                              {item.children.map((child) => (
                                <Link
                                  key={child.title}
                                  href={child.href}
                                  onClick={() => setIsOpen(false)}
                                  className="hover:text-white transition-colors flex items-center justify-center gap-2"
                                >
                                  {child.title}
                                  <Badge {...child} />
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="px-6 py-6 border-t border-gray-800">
                {user ? (
                  <div className="flex items-center justify-between">
                    <Link
                      href="/dashboard"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3"
                    >
                      <Avatar>
                        <AvatarImage src={user.avatarUrl} alt={user.name} />
                        <AvatarFallback>
                          {getInitials(user.name)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-sm">{user.name}</p>
                        <p className="text-xs text-gray-400">{user.email}</p>
                      </div>
                    </Link>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleLogout}
                      className="text-red-500 hover:text-red-400"
                    >
                      Logout
                    </Button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Link
                      href="/auth/login"
                      className="w-full"
                      onClick={() => setIsOpen(false)}
                    >
                      <Button
                        variant="outline"
                        className="w-full bg-transparent text-white border-gray-700 hover:bg-gray-900"
                      >
                        Log In
                      </Button>
                    </Link>
                    <Link
                      href="/auth/signup"
                      className="w-full"
                      onClick={() => setIsOpen(false)}
                    >
                      <Button variant="default" className="w-full">
                        Sign Up
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.getElementById("mobile-nav-root")
      )
    : null;

  return (
    <>
      <motion.button
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
        className="text-black"
        whileTap={{ scale: 0.9 }}
      >
        <HamburgerMenuIcon width={28} height={28} />
      </motion.button>
      {renderOverlay}
    </>
  );
}
