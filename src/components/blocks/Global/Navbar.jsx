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
import { motion, AnimatePresence } from "framer-motion";

import { useRouter, usePathname } from "next/navigation";
import { Menu } from "lucide-react";

// --- Enhanced Moving Ribbon with Dynamic Text ---
const MovingRibbon = () => {
    // ... (Keep existing Ribbon logic)
    // Default state updated to "Voting Soon" message
  const [ribbonText, setRibbonText] = useState(
    "Submissions Closed! Public Voting starts on March 8th. Sign up now to vote!",
  );

  useEffect(() => {
    // --- UPDATED LOGIC ---
    // Target: Voting Start Date - March 8, 2026 at 00:00 IST
    const votingStartDate = new Date("2026-03-08T00:00:00+05:30");
    const now = new Date(); // Gets the user's current local time

    // Calculate the difference in milliseconds
    const diffTime = votingStartDate.getTime() - now.getTime();

    if (diffTime > 0) {
      // If Voting has NOT started yet
      // Calculate remaining days (rounding up to the nearest full day)
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        setRibbonText(
          "Submissions Closed! Public Voting starts TOMORROW (March 8th)! Sign up now to allow voting!",
        );
      } else {
        setRibbonText(
          `Submissions Closed! Public Voting starts in ${diffDays} days (March 8th). Sign up to vote for your favorite projects!`,
        );
      }
    } else {
      // It's after March 8th - Voting is LIVE
      setRibbonText(
        "Public Voting is NOW LIVE! Log in to cast your vote for the Student Project Awards 2025!",
      );
    }
    // --- END OF UPDATED LOGIC ---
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

const Navbar = () => {
  const pathname = usePathname();
  // Check if we are on a dashboard route
  const isDashboard = pathname?.startsWith("/dashboard") || pathname?.startsWith("/admin/dashboard");
  
  // If on dashboard, always treat as "scrolled" (fixed top, full width)
  const [scrolled, setScrolled] = useState(isDashboard);
  const { user, logout } = useAuth();

  const fullName = user
    ? [user.firstName, user.lastName].filter(Boolean).join(" ") ||
      user.name ||
      user.email
    : "";

  // --- NEW: Helper to get the correct avatar URL ---
  const avatarSrc =
    user?.avatarUrl || `https://avatar.vercel.sh/${user?.email || "user"}`;

  useEffect(() => {
    // If on dashboard, we don't need scroll listener
    if (isDashboard) {
        setScrolled(true);
        return;
    }

    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isDashboard]);

  return (
    <>
      {/* Scroll spacer only if NOT on dashboard (dashboard has its own padding) */}
      {!isDashboard && scrolled && <div className="h-[40px]" />}
      
      <nav className="flex items-center justify-center">
        <div
          className={`fixed top-0 z-50 flex w-full justify-between items-center bg-gray-100/[0.99] px-4 shadow-md transition-all duration-500 ease-in-out ${
            scrolled
              ? "left-0 right-0 h-20 rounded-none"
              : "w-[90%] md:w-[95%] mt-4 rounded-lg h-16 mx-auto"
          }`}
        >
          {/* Left Group */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center" id="logo">
                <Image
                  src="/assets/ui/logo_gif.gif"
                  alt="logo"
                  className="p-1.5"
                  width={50}
                  height={50}
                  priority
                  unoptimized
                />
                <p className="font-semibold text-gray-800 ">DiscoverArch</p>
              </Link>
            </div>
            <div className="absolute left-1/2 hidden -translate-x-1/2 xl:block">
              <NavigationItems />
            </div>
          </div>

          {/* Right Group */}
          <div className="flex items-center">
            <div className="hidden xl:flex items-center gap-2">
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="relative h-10 w-auto flex items-center gap-2 px-2 group"
                    >
                      <Avatar className="h-9 w-9 bg-white border border-gray-200">
                        {/* --- UPDATE: Use dynamic avatarSrc --- */}
                        <AvatarImage
                          src={avatarSrc}
                          alt={fullName}
                          className="object-cover"
                        />
                        <AvatarFallback>{fullName.charAt(0)}</AvatarFallback>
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
                    <Button className="rounded-full bg-blue-950 px-4 py-2 text-sm font-medium text-white hover:bg-black transition">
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
      {/* Conditionally render the ribbon when scrolled AND NOT on dashboard */}
      {scrolled && !isDashboard && <MovingRibbon />}
    </>
  );
};

export default Navbar;
