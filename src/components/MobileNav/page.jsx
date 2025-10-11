"use client";

import { useState, useRef, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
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

// --- MobileNav Component ---
export default function MobileNav() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const [expanded, setExpanded] = useState(null);
  const overlayRef = useRef(null);
  const [mounted, setMounted] = useState(false);

  // --- DYNAMIC COMPETITION STATUS LOGIC ---
  const [competitionStatus, setCompetitionStatus] = useState({
    isUpcoming: true,
    isLiveSoon: false,
    isLive: false,
  });

  useEffect(() => {
    const targetDate = new Date("2025-10-12T15:00:00+05:30"); // 3 PM IST

    const updateStatus = () => {
      const now = new Date();
      const diff = targetDate.getTime() - now.getTime();
      const hoursUntilLaunch = diff / (1000 * 60 * 60);

      if (diff <= 0) {
        setCompetitionStatus({
          isUpcoming: false,
          isLiveSoon: false,
          isLive: true,
        });
        if (timer) clearInterval(timer);
      } else if (hoursUntilLaunch <= 24) {
        setCompetitionStatus({
          isUpcoming: false,
          isLiveSoon: true,
          isLive: false,
        });
      } else {
        setCompetitionStatus({
          isUpcoming: true,
          isLiveSoon: false,
          isLive: false,
        });
      }
    };

    updateStatus();
    const timer = setInterval(updateStatus, 60000); // Check every minute

    return () => clearInterval(timer);
  }, []);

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

              <div className="absolute top-1/2 left-6 -translate-y-1/2 pointer-events-none">
                <span
                  className="text-xl font-bold tracking-[0.2em] uppercase text-gray-500"
                  style={{ writingMode: "vertical-rl" }}
                >
                  DiscoverArch
                </span>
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
