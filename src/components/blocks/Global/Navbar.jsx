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
  ShoppingBag,
  ShieldCheck,
  Trophy,
  Sparkles,
  Package,
  FolderArchive,
  LayoutTemplate,
  Bookmark,
  FileUp,
  Crown,
  Vote,
  Briefcase,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import CartDrawer from "@/components/cart/CartDrawer";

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
          style={{ width: "14px", height: "14px", objectFit: "contain" }}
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

const Navbar = ({ isNostalgicPage = false }) => {
  const pathname = usePathname();
  // Check if we are on a dashboard route
  const isDashboard = pathname?.startsWith("/dashboard") || pathname?.startsWith("/admin/dashboard") || pathname?.startsWith("/company/dashboard");
  
  // If on dashboard, always treat as "scrolled" (fixed top, full width)
  const [scrolled, setScrolled] = useState(isDashboard || isNostalgicPage);
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState(false);
  const { user, logout } = useAuth();
  const { cart, cartCount } = useCart();

  const cartCheckoutLink = cart.length > 0 ? `/checkout/${cart[cart.length - 1].id}` : "/checkout/tree brush set";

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
      {/* Scroll spacer only if NOT on dashboard/nostalgic (they manage their own layout) */}
      {!isDashboard && !isNostalgicPage && scrolled && <div className="hidden md:block h-[40px]" />}
      
      <nav className="flex items-center justify-center">
        <div
          className={`fixed z-50 flex justify-between items-center transition-all duration-500 ease-out ${
            isNostalgicPage
              ? "top-0 w-full h-[64px] rounded-none border-l-0 border-r-0 border-t-0 px-4 md:px-6"
              : `bg-white/90 backdrop-blur-[40px] backdrop-saturate-[1.8] border border-white/70 ${
                  scrolled
                    ? `${
                        !isDashboard
                          ? "top-3 md:top-0 w-[calc(100%-2rem)] sm:w-[calc(100%-3rem)] md:w-full h-[54px] md:h-[64px] rounded-full md:rounded-none md:border-t-0 md:border-l-0 md:border-r-0 shadow-[0_10px_32px_rgba(2,9,26,0.18)] md:shadow-[0_4px_24px_rgba(0,0,0,0.07)] px-5 md:px-6"
                          : "top-0 left-0 right-0 w-full h-[80px] rounded-none border-t-0 border-l-0 border-r-0 shadow-[0_4px_24px_rgba(0,0,0,0.07)] px-4 md:px-6"
                      }`
                    : `${
                        !isDashboard
                          ? "top-3.5 md:top-4 w-[calc(100%-2rem)] sm:w-[calc(100%-3rem)] md:w-[95%] h-[54px] md:h-[64px] rounded-full md:rounded-2xl"
                          : "w-[calc(100%-2rem)] sm:w-[calc(100%-3rem)] md:w-[95%] mt-3.5 md:mt-4 h-[54px] md:h-[64px] rounded-full md:rounded-2xl"
                      } mx-auto shadow-[0_10px_36px_rgba(2,9,26,0.20)] px-5 md:px-6`
                }`
          }`}
          style={isNostalgicPage ? {
            background: "var(--radio-nav-bg, rgba(25,12,3,0.88))",
            borderBottom: "1px solid var(--radio-nav-border, rgba(200,130,60,0.2))",
            backdropFilter: "blur(40px) saturate(1.5)",
            WebkitBackdropFilter: "blur(40px) saturate(1.5)",
            boxShadow: "0 4px 30px rgba(0,0,0,0.5), 0 1px 0 var(--radio-nav-border, rgba(200,130,60,0.15))",
            transition: "background 0.8s ease, border-color 0.8s ease, box-shadow 0.8s ease",
          } : {}}
        >
          {/* Left Group */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <Link href="/" className="flex items-center gap-1" id="logo">
                {/* Temporarily hidden GIF logo
                <Image
                  src="/assets/ui/logo_gif.gif"
                  alt="logo"
                  className="p-1 md:p-1.5"
                  width={46}
                  height={46}
                  priority
                  unoptimized
                />
                */}
                <div className="inline-flex flex-col justify-center leading-none w-fit">
                  <p className={`font-raisah font-semibold tracking-tight leading-[0.88] text-xl sm:text-[22px] ${isNostalgicPage ? "text-white" : "text-gray-800"}`}>discoverarch</p>
                  <span
                    aria-label="Proudly Indian"
                    className="w-full flex items-center justify-between uppercase font-bold mt-[1px] select-none"
                    style={{ fontSize: "0.62rem", lineHeight: 1 }}
                  >
                    {"PROUDLY INDIAN".split("").map((ch, idx) => {
                      const color =
                        idx < 5
                          ? "#FF9933"
                          : idx < 9
                          ? isNostalgicPage
                            ? "#CBD5E1"
                            : "#64748B"
                          : "#138808";
                      return (
                        <span key={idx} style={{ color }}>
                          {ch === " " ? "\u00A0" : ch}
                        </span>
                      );
                    })}
                  </span>
                </div>
              </Link>
            </div>
            <span className="hidden md:inline-flex items-center gap-1.5 ml-3 px-2.5 py-1 rounded-full bg-blue-50/90 border border-blue-200/80 text-[10.5px] font-semibold tracking-wide text-blue-800 select-none">
              <Sparkles className="w-3 h-3 text-blue-600" />
              Happy New Year 2027
            </span>
            <div className="absolute left-1/2 hidden -translate-x-1/2 xl:block">
              <NavigationItems scrolled={scrolled} isNostalgicPage={isNostalgicPage} />
            </div>
          </div>

          {/* Right Group */}
          <div className="flex items-center gap-2 md:gap-3">
            <div className="hidden xl:flex items-center gap-2">
              {user ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="relative h-10 w-auto flex items-center gap-2 px-2.5 rounded-full hover:bg-slate-100/80 transition-all group outline-none"
                    >
                      <Avatar className="h-8 w-8 bg-slate-100 border border-slate-200">
                        <AvatarImage
                          src={avatarSrc}
                          alt={fullName}
                          className="object-cover"
                        />
                        <AvatarFallback className="text-xs font-bold text-slate-700">{fullName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="font-semibold text-slate-800 text-xs hidden xl:inline truncate max-w-[130px]">
                        {fullName}
                      </span>
                      <ChevronDown className="h-3.5 w-3.5 text-slate-400 transition-transform duration-200 group-data-[state=open]:rotate-180" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent
                    className="w-[340px] p-3 rounded-3xl border border-slate-200/80 bg-white/95 backdrop-blur-2xl shadow-[0_32px_80px_-18px_rgba(15,23,42,0.22)]"
                    align="end"
                    sideOffset={scrolled ? 16 : 20}
                    forceMount
                  >
                    {/* Dark Architectural Identity Card (matches Mega Panel featured tile) */}
                    <div className="relative overflow-hidden rounded-2xl bg-[#02091a] p-3.5 text-white mb-3">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-[0.06]"
                        style={{
                          backgroundImage:
                            "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
                          backgroundSize: "24px 24px",
                        }}
                      />
                      <div className="relative z-10 flex items-center gap-3">
                        <Avatar className="h-10 w-10 border border-white/20 bg-white/10 shrink-0">
                          <AvatarImage src={avatarSrc} alt={fullName} className="object-cover" />
                          <AvatarFallback className="text-xs font-bold text-white bg-blue-600">{fullName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between gap-2">
                            <p className="text-[13px] font-semibold text-white truncate">{fullName}</p>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-[9px] font-semibold uppercase tracking-[0.14em] text-blue-200 shrink-0">
                              <span className="w-1 h-1 rounded-full bg-blue-400" />
                              {user.role === "admin" ? "Admin" : user.role === "company" ? "Studio" : "Member"}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-400 truncate mt-0.5">{user.email}</p>
                        </div>
                      </div>
                    </div>

                    {/* Section Header */}
                    <div className="flex items-center justify-between px-1 mb-2">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                        {user.role === "admin" ? "Admin Workspace" : user.role === "company" ? "Studio Workspace" : "My Workspace"}
                      </p>
                      <span className="text-[10px] text-slate-400">Quick access</span>
                    </div>

                    {/* Architectural Tile Items (matching MorePanel & FeaturedPanel) */}
                    <div className="space-y-1.5">
                      {(user.role === "admin"
                        ? [
                            { href: "/admin/dashboard", title: "Admin Dashboard", sub: "Users, jobs, competitions & analytics", icon: LayoutDashboard },
                            { href: "/admin/dashboard/voting", title: "Voting & Awards", sub: "Manage public voting & jury scores", icon: Vote },
                            { href: "/jobs", title: "Jobs & Hiring Board", sub: "View live studio openings & firms", icon: Briefcase },
                            { href: "/dashboard/submissions", title: "My Submissions", sub: "Competition entries & certificates", icon: FileUp },
                          ]
                        : user.role === "company"
                        ? [
                            { href: "/company/dashboard", title: "Company Dashboard", sub: "Post jobs, review applicants & studio profile", icon: LayoutDashboard },
                            { href: "/jobs", title: "Public Jobs Board", sub: "Browse all live architecture roles", icon: Briefcase },
                            { href: "/firms", title: "Verified Studios", sub: "View studio profiles & employee reviews", icon: ShieldCheck },
                          ]
                        : [
                            { href: "/dashboard", title: "Dashboard", sub: "Overview, entries & activity", icon: LayoutDashboard },
                            { href: "/dashboard/portfolio", title: "My Portfolio", sub: "Edit your public Archilo showcase", icon: LayoutTemplate },
                            { href: "/dashboard/jobs", title: "Jobs & Applications", sub: "Track steps, saved roles & ratings", icon: Briefcase },
                            { href: "/dashboard/submissions", title: "My Submissions", sub: "Competition entries & certificates", icon: FileUp },
                          ]
                      ).map((item) => {
                        const Icon = item.icon;
                        return (
                          <Link key={item.href} href={item.href} className="block">
                            <DropdownMenuItem className="group cursor-pointer flex items-center gap-3 p-2.5 rounded-2xl border border-slate-200/70 bg-slate-50/60 hover:border-blue-200 hover:bg-white hover:shadow-[0_10px_28px_-14px_rgba(37,99,235,0.16)] focus:bg-white transition-all duration-200">
                              <div className="w-9 h-9 rounded-xl bg-white border border-slate-200/80 flex items-center justify-center shrink-0 group-hover:bg-[#02091a] group-hover:border-[#02091a] transition-colors">
                                <Icon className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-[13px] font-semibold text-slate-900 group-hover:text-blue-700 truncate transition-colors">
                                  {item.title}
                                </p>
                                <p className="text-[11px] text-slate-500 truncate">{item.sub}</p>
                              </div>
                            </DropdownMenuItem>
                          </Link>
                        );
                      })}
                    </div>

                    {/* Compact Footer Actions */}
                    <div className="mt-3 pt-2.5 border-t border-slate-100 grid grid-cols-3 gap-1.5">
                      <Link href="/dashboard/profile" className="block">
                        <DropdownMenuItem className="cursor-pointer justify-center rounded-xl py-2 px-2 text-[11px] font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 transition-colors">
                          <User className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                          Profile
                        </DropdownMenuItem>
                      </Link>
                      <DropdownMenuItem
                        onClick={() => setIsCartDrawerOpen(true)}
                        className="cursor-pointer justify-center rounded-xl py-2 px-2 text-[11px] font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100/80 transition-colors"
                      >
                        <ShoppingBag className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                        Cart{cartCount > 0 ? ` (${cartCount})` : ""}
                      </DropdownMenuItem>
                      <DropdownMenuItem
                        onClick={logout}
                        className="cursor-pointer justify-center rounded-xl py-2 px-2 text-[11px] font-semibold text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors"
                      >
                        <LogOut className="w-3.5 h-3.5 mr-1.5 text-red-500" />
                        Log Out
                      </DropdownMenuItem>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <div data-tour-id="nav-auth" className="flex items-center gap-2">
                  <Link href="/auth/login">
                    <Button
                      variant="ghost"
                      className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                        isNostalgicPage
                          ? "text-white/75 hover:bg-white/10 hover:text-white"
                          : "text-black hover:bg-gray-100"
                      }`}
                    >
                      Log In
                    </Button>
                  </Link>
                  <Link href="/auth/signup">
                    <Button
                      className={`rounded-full px-4 py-2 text-sm font-medium text-white transition ${
                        isNostalgicPage
                          ? "hover:opacity-90"
                          : "bg-blue-950 hover:bg-black"
                      }`}
                      style={isNostalgicPage ? {
                        background: "var(--radio-nav-accent, #c27c3e)",
                        boxShadow: "0 4px 16px var(--radio-nav-border, rgba(200,130,60,0.3))",
                      } : {}}
                    >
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
      {/* Conditionally render the ribbon when scrolled AND NOT on dashboard/nostalgic */}
      {!isDashboard && !isNostalgicPage && <PremiumTopStrip isVisible={scrolled} />}

      {/* Cart Drawer Slide-Over */}
      <CartDrawer isOpen={isCartDrawerOpen} onClose={() => setIsCartDrawerOpen(false)} />
    </>
  );
};

export default Navbar;
