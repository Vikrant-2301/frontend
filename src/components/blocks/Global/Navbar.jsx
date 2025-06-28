"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useSession } from "next-auth/react";
import { NavigationItems } from "./NaviagtionItems";
import MobileNav from "@/components/MobileNav/page";

// Submission Deadline: 11:59 PM IST on 28 June 2025 = 2025-06-28T17:29:59Z
const deadline = new Date("2025-06-28T17:29:59Z");
// Switch message at 7:00 AM IST on 29 June 2025 = 2025-06-29T01:30:00Z
const messageSwitchTime = new Date("2025-06-29T01:30:00Z");

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const { data: session } = useSession();
  const [timeLeft, setTimeLeft] = useState("");
  const [afterDeadline, setAfterDeadline] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();

      if (now >= messageSwitchTime) {
        setAfterDeadline(true);
        return;
      }

      const diff = deadline - now;

      if (diff <= 0) {
        setTimeLeft("Deadline Passed");
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      const formatted =
        (days > 0 ? `${days}d ` : "") +
        `${hours}h ${minutes}m ${seconds}s remaining`;

      setTimeLeft(formatted);
    };

    updateCountdown();
    const timer = setInterval(updateCountdown, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      {scrolled && <div className="h-[40px]" />}

      {/* Navbar */}
      <nav className="flex items-center justify-center">
        <div
          className={`fixed top-0 z-50 flex justify-between items-center bg-[#f9fcff] px-4 shadow-md ${
            scrolled
              ? "w-full left-0 right-0 h-20 rounded-none"
              : "w-[85%] mt-2 rounded-full transition-all duration-500 ease-in-out"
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
                  <button className="rounded-full px-3 py-2 text-sm font-medium text-black bg-white border border-gray-300 hover:bg-gray-100">
                    Log In
                  </button>
                </Link>
                <Link href="/auth/signup">
                  <button className="rounded-full bg-blue-900 px-3 py-2 text-sm font-medium text-white hover:bg-black">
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

      {/* Submission Banner */}
      {scrolled && (
        <div className="fixed top-20 left-0 w-full z-40 bg-gradient-to-r from-blue-600/80 via-green-500/80 to-blue-600/80 py-2 backdrop-blur-sm">
          {afterDeadline ? (
            <div
              className="relative text-sm sm:text-base text-white font-semibold whitespace-nowrap px-4 tracking-wide animate-marquee will-change-transform drop-shadow-md"
              style={{ animation: "marquee 20s linear infinite" }}
            >
              🎉 Thank you for your incredible submissions to The Social Hub ·
              Submissions are now closed · Final Jury on 12th July 2025, live on
              YouTube · Shortlisted participants will be contacted via email ·
              Follow us on Instagram and YouTube @discoverarch for updates! 🎉
              &nbsp;&nbsp;&nbsp;
            </div>
          ) : (
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSddhb7eXAt__0KT8hli3-_NNqnupjeqVQx3uqHct7EbNbk9Tg/viewform?usp=header"
              target="_blank"
              rel="noopener noreferrer"
              className="block group cursor-pointer relative"
            >
              <div
                className="relative text-sm sm:text-base text-white font-semibold whitespace-nowrap px-4 tracking-wide animate-marquee will-change-transform drop-shadow-md"
                style={{ animation: "marquee 20s linear infinite" }}
              >
                📣 Submission Deadline Extended · {timeLeft} · Deadline: 28 June
                2025, 11:59 PM IST (UTC+5:30) · Click here to submit ·{" "}
                {timeLeft} · Deadline: 28 June 2025, 11:59 PM IST (UTC+5:30)
                &nbsp;&nbsp;&nbsp;
              </div>
            </a>
          )}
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
      `}</style>
    </>
  );
};

export default Navbar;
