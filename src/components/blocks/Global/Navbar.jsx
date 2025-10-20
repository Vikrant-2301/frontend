// src/components/blocks/Global/Navbar.jsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "@/hooks/useAuth";
import { NavigationItems } from "./NaviagtionItems";
import MobileNav from "@/components/MobileNav/page";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  User,
  LogOut,
  LayoutDashboard,
  Settings,
  ChevronDown,
  Megaphone,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion"; // Ensure motion is imported

// --- Small Diya Component for Navbar ---
const DiyaNav = ({ className }) => (
  <motion.div
    // FIX 2: Removed undefined 'size' variable from className
    className={`inline-block mx-1 ${className}`}
    initial={{ opacity: 0, scale: 0.6, y: 5 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
    whileHover={{
      scale: 1.2,
      rotate: 3,
      filter: "drop-shadow(0 0 6px rgba(251, 191, 36, 0.8))",
    }} // Stronger hover glow
  >
    <svg
      viewBox="0 0 100 100"
      className="w-full h-full filter drop-shadow-[0_0_5px_rgba(251,191,36,0.6)]" // Consistent amber glow
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Base with gradient */}
      <defs>
        <radialGradient
          id="diyaBaseGradient"
          cx="50%"
          cy="100%"
          r="70%"
          fx="50%"
          fy="100%"
        >
          <stop offset="0%" stopColor="#E8A317" /> {/* Darker inner */}
          <stop offset="100%" stopColor="#FDB813" /> {/* Lighter outer */}
        </radialGradient>
        <linearGradient
          id="flameGradientNavEnhanced"
          x1="50%"
          y1="0%"
          x2="50%"
          y2="100%"
        >
          <stop offset="0%" stopColor="#FFFACD" /> {/* Lighter yellow top */}
          <stop offset="40%" stopColor="#FFD700" /> {/* Gold mid */}
          <stop offset="80%" stopColor="#FFA500" /> {/* Orange base */}
        </linearGradient>
      </defs>
      <path
        d="M15 75 C 25 95, 75 95, 85 75 Q 50 105, 15 75 Z" // Slightly adjusted shape
        fill="url(#diyaBaseGradient)"
        stroke="#A0522D" // Added a subtle brown stroke
        strokeWidth="1"
      />
      <ellipse cx="50" cy="75" rx="35" ry="9" fill="#8B4513" />{" "}
      {/* Darker oil part */}
      {/* Flame */}
      <motion.path
        d="M50 72 Q 58 50, 50 25 Q 42 50, 50 72 Z" // Slightly taller, thinner flame
        fill="url(#flameGradientNavEnhanced)"
        initial={{ scaleY: 0.7, y: 5 }}
        animate={{ scaleY: [0.7, 1.15, 0.8, 1.1, 0.7], y: [5, 0, 3, -2, 5] }} // Add subtle Y movement
        transition={{
          duration: 1.4 + Math.random() * 0.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
    </svg>
  </motion.div>
);

// --- Moving Ribbon Component (keep existing) ---
const MovingRibbon = () => {
  // ... (keep existing ribbon logic) ...
  const [ribbonText, setRibbonText] = useState(
    "Registrations for the Student Project Awards 2025 are opening soon! Don't miss out!"
  );

  useEffect(() => {
    const targetDate = new Date("2025-10-12T15:00:00+05:30");
    const now = new Date();
    if (now >= targetDate) {
      setRibbonText(
        "Registrations for the Student Project Awards 2025 are now LIVE! Register today!"
      );
    }
  }, []);

  const marqueeText = Array(4).fill(ribbonText).join(" \u00A0 • \u00A0 ");

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: "-100%", opacity: 0 }}
        animate={{ y: "0%", opacity: 1 }}
        exit={{ y: "-100%", opacity: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-20 left-0 w-full h-12 bg-gradient-to-r from-blue-900/90 via-slate-900 to-blue-900/90 text-white flex items-center z-40 overflow-hidden shadow-lg"
      >
        <motion.div
          className="flex items-center whitespace-nowrap"
          initial={{ x: "0%" }}
          animate={{ x: "-100%" }}
          transition={{
            duration: 80,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <span className="flex items-center text-sm font-semibold px-24">
            <Megaphone className="w-5 h-5 mr-4 flex-shrink-0" />
            {marqueeText}
          </span>
          <span
            className="flex items-center text-sm font-semibold px-24"
            aria-hidden="true"
          >
            <Megaphone className="w-5 h-5 mr-4 flex-shrink-0" />
            {marqueeText}
          </span>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

// FIX 1: Moved helper function above the Navbar component to prevent ReferenceError
const getInitials = (name = "") => {
  const names = name.split(" ");
  if (names.length > 1) {
    return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
  }
  return name.substring(0, 2).toUpperCase();
};

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { user, logout } = useAuth();

  const fullName = user
    ? [user.firstName, user.lastName].filter(Boolean).join(" ") ||
      user.name ||
      user.email
    : "";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* FIX 4: Matched placeholder height 'h-12' to ribbon height */}
      {scrolled && <div className="h-12" />} {/* Placeholder for ribbon */}
      <nav className="flex items-center justify-center">
        <div
          className={`fixed top-0 z-50 flex w-full justify-between items-center bg-[#f9fcff] px-4 shadow-md transition-all duration-500 ease-in-out ${
            scrolled
              ? "left-0 right-0 h-20 rounded-none" // Height when scrolled
              : // FIX 3: Added 'h-18' (72px) for non-scrolled state
                "w-[95%] md:w-[85%] mt-2 rounded-full h-18" // Height when not scrolled
          }`}
        >
          {/* Left Group: Logo and Desktop Navigation */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center" id="logo">
                <Image
                  src="/assets/ui/logo_gif.gif"
                  alt="logo"
                  className="p-1.5"
                  width={scrolled ? 50 : 44} // Adjust size on scroll
                  height={scrolled ? 50 : 44} // Adjust size on scroll
                  priority
                  unoptimized
                  style={{ transition: "width 0.3s ease, height 0.3s ease" }} // Smooth transition
                />
                <p className="font-semibold text-gray-800 ">DiscoverArch</p>
                {/* *** ADDED DIYA HERE *** */}
                <DiyaNav className="ml-1 inline-block w-6 h-6" />
              </Link>
            </div>
            <div className="absolute left-1/2 hidden -translate-x-1/2 xl:block">
              <NavigationItems />
            </div>
          </div>

          {/* Right Group: Auth/Profile and Mobile Nav */}
          <div className="flex items-center">
            {/* --- Keep existing Auth/Profile Dropdown & Mobile Nav --- */}
            <div className="hidden xl:flex items-center gap-2">
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="relative h-10 w-auto flex items-center gap-2 px-2 group"
                    >
                      <Avatar className="h-9 w-9">
                        <AvatarImage
                          src={`https://avatar.vercel.sh/${user.email}`}
                          alt={fullName}
                        />
                        {/* Fallback with initials or icon */}
                        <AvatarFallback className="bg-slate-200 text-slate-600">
                          {fullName ? (
                            getInitials(fullName)
                          ) : (
                            <User size={18} />
                          )}
                        </AvatarFallback>
                      </Avatar>
                      <span className="font-semibold text-gray-800 hidden xl:inline truncate max-w-[150px]">
                        {fullName}
                      </span>
                      <ChevronDown className="h-4 w-4 text-gray-500 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none truncate">
                          {fullName}
                        </p>
                        <p className="text-xs leading-none text-muted-foreground truncate">
                          {user.email}
                        </p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <Link href="/dashboard">
                      <DropdownMenuItem>
                        <LayoutDashboard className="mr-2 h-4 w-4" />
                        <span>Dashboard</span>
                      </DropdownMenuItem>
                    </Link>
                    <Link href="/dashboard/profile">
                      <DropdownMenuItem>
                        <User className="mr-2 h-4 w-4" />
                        <span>Profile</span>
                      </DropdownMenuItem>
                    </Link>
                    <Link href="/dashboard/settings">
                      <DropdownMenuItem>
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Settings</span>
                      </DropdownMenuItem>
                    </Link>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <>
                  <Link href="/auth/login">
                    <Button
                      variant="ghost"
                      className="rounded-full px-4 py-2 text-sm font-medium text-black hover:bg-gray-100 transition"
                    >
                      Log In
                    </Button>
                  </Link>
                  <Link href="/auth/signup">
                    <Button className="rounded-full bg-blue-900 px-4 py-2 text-sm font-medium text-white hover:bg-black transition">
                      Sign Up
                    </Button>
                  </Link>
                </>
              )}
            </div>
            <div className="xl:hidden flex justify-center items-center z-50">
              <MobileNav />
            </div>
          </div>
        </div>
      </nav>
      {/* Conditionally render the ribbon when scrolled */}
      {scrolled && <MovingRibbon />}
    </>
  );
};

export default Navbar;
