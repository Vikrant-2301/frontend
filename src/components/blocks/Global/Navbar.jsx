"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { NavigationItems } from "./NaviagtionItems";
import MobileNav from "@/components/MobileNav/page";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { data: session } = useSession();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {scrolled && <div className="h-[40px]" />}

      {/* Navbar */}
      <nav className="flex items-center justify-center">
        <div
          className={`fixed top-0 z-50 flex justify-between items-center bg-[#f9fcff] px-4 shadow-md transition-all duration-500 ease-in-out ${
            scrolled
              ? "w-full left-0 right-0 h-20 rounded-none"
              : "w-[85%] mt-2 rounded-full"
          }`}
        >
          {/* Logo */}
          <div className="flex space-x-8">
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
              <p className="font-semibold text-gray-800">DiscoverArch</p>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:block">
            <NavigationItems />
          </div>

          {/* Auth/Profile */}
          <div className="hidden lg:flex space-x-4 items-center">
            {session?.user ? (
              <Link href="/dashboard" className="flex items-center space-x-2">
                <Image
                  src={session.user.image || "/assets/ui/default_avatar.png"}
                  alt="User Avatar"
                  width={36}
                  height={36}
                  className="rounded-full border border-gray-300 hover:border-blue-600 transition"
                />
                <span className="text-sm text-gray-700">
                  {session.user.name?.split(" ")[0] || "User"}
                </span>
              </Link>
            ) : (
              <>
                <Link href="/auth/login">
                  <button className="rounded-full px-3 py-2 text-sm font-medium text-black bg-white border border-gray-300 hover:bg-gray-100 transition">
                    Log In
                  </button>
                </Link>
                <Link href="/auth/signup">
                  <button className="rounded-full bg-blue-900 px-3 py-2 text-sm font-medium text-white hover:bg-black transition">
                    Sign Up
                  </button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Nav */}
          <div className="lg:hidden flex justify-center items-center z-50">
            <MobileNav />
          </div>
        </div>
      </nav>

      {/* Elegant Ribbon / Marquee */}
      {scrolled && (
        <div className="fixed top-20 left-0 w-full z-40 bg-gradient-to-r from-blue-800/90 via-blue-600/90 to-blue-800/90 py-2 backdrop-blur-md shadow-md">
          <div className="relative overflow-hidden">
            {/* Gradient Fades at Edges */}
            <div className="absolute left-0 top-0 w-10 h-full bg-gradient-to-r from-blue-800 via-blue-800/50 to-transparent z-10" />
            <div className="absolute right-0 top-0 w-10 h-full bg-gradient-to-l from-blue-800 via-blue-800/50 to-transparent z-10" />

            {/* Text Marquee */}
            <div
              className="flex text-sm sm:text-base text-white font-medium whitespace-nowrap tracking-wide animate-marquee px-4"
              style={{ animation: "marquee 25s linear infinite" }}
            >
              🎉 The results for The Social Hub have been published! Check them
              out in the{" "}
              <Link
                href="/featured"
                className="underline underline-offset-2 font-bold hover:text-yellow-300 mx-1"
              >
                Featured Section
              </Link>{" "}
              · Thank you to all participants and jury members · Stay tuned on
              Instagram and YouTube @discoverarch for updates · &nbsp;
            </div>
          </div>
        </div>
      )}

      {/* Marquee Animation */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(100%);
          }
          100% {
            transform: translateX(-100%);
          }
        }
        .animate-marquee {
          display: inline-block;
        }
      `}</style>
    </>
  );
};

export default Navbar;
