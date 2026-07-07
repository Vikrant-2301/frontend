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
import styled from "styled-components";

// --- AI Orb Button (UIVerse morphing orb — compact) ---
const OrbWrapper = styled.div`
  position: relative;
  width: 32px;
  height: 32px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;

  .orb {
    position: absolute;
    left: 50%;
    top: 50%;
    transform-origin: left top;
    transform: scale(1) translate(-50%, -50%);
    width: 32px;
    height: 32px;
    display: flex;
    transition: all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    cursor: pointer;
    z-index: 999999;
    filter: drop-shadow(0 0 3px rgba(255,255,255,0.6))
      drop-shadow(0 0 8px rgba(29, 78, 216, 0.5))
      drop-shadow(0 0 4px rgba(14, 165, 233, 0.4));
  }

  .orb:hover {
    transform: scale(1.2) translate(-50%, -50%);
    filter: drop-shadow(0 0 5px rgba(255,255,255,0.9))
      drop-shadow(0 0 12px rgba(29, 78, 216, 0.65))
      drop-shadow(0 3px 16px rgba(14, 165, 233, 0.45));
  }

  .orb:active {
    transform: scale(0.92) translate(-50%, -50%);
  }

  /* Logo inside the orb — sits on top of the ball, centered */
  .orb-logo {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 14px;
    height: 14px;
    object-fit: contain;
    filter: invert(1);
    z-index: 9999;
    pointer-events: none;
  }

  .ball {
    display: flex;
    width: 32px;
    height: 32px;
    flex-shrink: 0;
    border-radius: 50%;
    background-color: #1d4ed8;
    filter: url(#gooey-sm);
    animation: circle2 4.2s ease-in-out infinite;
  }

  @keyframes circle2 {
    0%   { transform: scale(1.4); }
    15%  { transform: scale(1.43); }
    30%  { transform: scale(1.38); }
    45%  { transform: scale(1.34); }
    60%  { transform: scale(1.37); }
    85%  { transform: scale(1.43); }
    100% { transform: scale(1.4); }
  }

  .container-lines {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 50px;
    height: 50px;
    background-image: radial-gradient(
      ellipse at center,
      rgba(255, 255, 255, 0.75) 15%,
      #1e40af 50%
    );
    clip-path: polygon(
      50% 25%, 65% 30%, 75% 42%, 75% 58%, 65% 70%,
      50% 75%, 35% 70%, 26% 58%, 25% 42%, 35% 30%
    );
    animation: animation-ball 15s both ease infinite;
    pointer-events: none;
  }

  @keyframes animation-ball {
    2%  { clip-path: polygon(50% 25%, 50% 0, 75% 42%, 75% 58%, 65% 70%, 50% 75%, 35% 70%, 26% 58%, 25% 42%, 50% 0); }
    4%  { clip-path: polygon(50% 25%, 70% 0, 75% 42%, 85% 66%, 65% 100%, 50% 75%, 35% 100%, 15% 65%, 25% 42%, 30% 0); }
    6%  { clip-path: polygon(50% 25%, 50% 15%, 75% 42%, 75% 58%, 65% 70%, 50% 75%, 35% 70%, 26% 58%, 25% 42%, 50% 15%); }
    7%, 59% { clip-path: polygon(50% 25%, 100% 12%, 75% 42%, 85% 66%, 65% 70%, 50% 75%, 35% 70%, 15% 65%, 25% 42%, 0 12%); }
    9%, 57% { clip-path: polygon(50% 25%, 50% 0, 75% 42%, 75% 58%, 65% 70%, 50% 75%, 35% 70%, 26% 58%, 25% 42%, 50% 0); }
    12%, 55%, 61% { clip-path: polygon(50% 25%, 65% 30%, 75% 42%, 75% 58%, 65% 70%, 50% 75%, 35% 70%, 26% 58%, 25% 42%, 35% 30%); }
  }

  .container-rings {
    aspect-ratio: 1;
    border-radius: 50%;
    position: absolute;
    inset: 0;
    perspective: 8rem;
  }

  .container-rings::before,
  .container-rings::after {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: 50%;
    border: 3px solid transparent;
    mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
    background: linear-gradient(white, #1d4ed8, #0ea5e9, #38bdf8, lightyellow) border-box;
    mask-composite: exclude;
  }

  .container-rings::before { animation: ring180 10s linear infinite; }
  .container-rings::after  { animation: ring90  10s linear infinite; }

  @keyframes ring180 {
    0%   { transform: rotateY(180deg) rotateX(180deg) rotateZ(180deg); }
    50%  { transform: rotateY(360deg) rotateX(360deg) rotateZ(360deg) scale(1.1); }
    100% { transform: rotateY(540deg) rotateX(540deg) rotateZ(540deg); }
  }

  @keyframes ring90 {
    0%   { transform: rotateY(90deg) rotateX(90deg) rotateZ(90deg); }
    50%  { transform: rotateY(270deg) rotateX(270deg) rotateZ(270deg) scale(1.1); }
    100% { transform: rotateY(450deg) rotateX(450deg) rotateZ(450deg); }
  }
`;

function AIOrb() {
  return (
    <OrbWrapper>
      <Link href="/ai" className="orb" title="DiscoverArch AI">
        {/* Inverted logo centered over the orb */}
        <img
          src="/assets/ui/logo.png"
          alt="AI"
          className="orb-logo"
        />

        {/* The morphing orb ball */}
        <div className="ball">
          <div className="container-lines" />
          <div className="container-rings" />
        </div>

        {/* Gooey SVG filter (unique id so it doesn't clash) */}
        <svg style={{ pointerEvents: "none", position: "absolute", width: 0, height: 0 }}>
          <filter id="gooey-sm">
            <feGaussianBlur in="SourceGraphic" stdDeviation={3} />
            <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -10" />
          </filter>
        </svg>
      </Link>
    </OrbWrapper>
  );
}



// --- Premium Top Information Strip ---
const PremiumTopStrip = ({ isVisible }) => {
  const [stripText, setStripText] = useState(
    "STUDENT PROJECT AWARDS 2025 • Winners Announced! Check out the winning projects! • ARCHITOPIA 2.0 IS LIVE! • Submit your Dream Dwelling project today!",
  );

  useEffect(() => {
    setStripText("STUDENT PROJECT AWARDS 2025 • Winners Announced! Check out the winning projects! • ARCHITOPIA 2.0 IS LIVE! • Submit your Dream Dwelling project today!");
  }, []);

  // return (
  //   <AnimatePresence>
  //     {isVisible && (
  //       <motion.div
  //         initial={{ y: "-100%", opacity: 0 }}
  //         animate={{ y: "0%", opacity: 1 }}
  //         exit={{ y: "-100%", opacity: 0 }}
  //         transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
  //         className="fixed top-16 left-0 w-full h-[36px] md:h-[40px] bg-gradient-to-r from-slate-950 via-[#0a192f] to-slate-950 backdrop-blur-md border-b border-white/5 text-white flex items-center z-[40] shadow-md overflow-hidden"
  //       >
  //         {/* Mobile: Marquee scrolling */}
  //         <div className="flex md:hidden w-full overflow-hidden relative">
  //           <div
  //             className="flex items-center animate-marquee whitespace-nowrap"
  //             style={{ "--duration": "18s", "--gap": "0px" }}
  //           >
  //             <Megaphone className="w-3 h-3 mx-4 text-blue-400 flex-shrink-0" />
  //             <span className="text-[10px] font-semibold tracking-widest text-blue-50/90 uppercase pr-8">{stripText}</span>
  //             <Megaphone className="w-3 h-3 mx-4 text-blue-400 flex-shrink-0" />
  //             <span className="text-[10px] font-semibold tracking-widest text-blue-50/90 uppercase pr-8">{stripText}</span>
  //           </div>
  //         </div>
  //         {/* Desktop: Centered static text */}
  //         <div className="hidden md:flex items-center justify-center w-full gap-2.5 text-xs font-semibold tracking-widest text-blue-50/90 uppercase px-4">
  //           <Megaphone className="w-3.5 h-3.5 text-blue-400 flex-shrink-0" />
  //           <span>{stripText}</span>
  //         </div>
  //       </motion.div>
  //     )}
  //   </AnimatePresence>
  // );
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
          className={`fixed z-50 flex w-full justify-between items-center px-4 md:px-6 transition-all duration-500 ease-in-out bg-white/90 backdrop-blur-[40px] backdrop-saturate-[1.8] border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.06)] ${
            scrolled
              ? `${!isDashboard ? "top-0 h-[64px]" : "top-0 left-0 right-0 h-[80px]"} rounded-none border-t-0 border-l-0 border-r-0`
              : `${!isDashboard ? "top-4 w-[calc(100%-2rem)] md:w-[95%] h-[64px] rounded-lg" : "w-[calc(100%-2rem)] md:w-[95%] mt-4 h-[64px] rounded-lg"} mx-auto`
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
              <NavigationItems scrolled={scrolled} />
            </div>
          </div>

          {/* Right Group */}
          <div className="flex items-center gap-3">
            {/* AI Orb — always visible */}
            <AIOrb />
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
                <div data-tour-id="nav-auth" className="flex items-center gap-2">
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
                </div>
              )}
            </div>
            <div className="xl:hidden flex justify-center items-center z-50">
              <MobileNav />
            </div>
            </div>
        </div>
      </nav>
      {/* Conditionally render the ribbon when scrolled AND NOT on dashboard */}
      {!isDashboard && <PremiumTopStrip isVisible={scrolled} />}
    </>
  );
};

export default Navbar;
