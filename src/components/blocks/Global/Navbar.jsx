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
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="flex items-center justify-center">
      <div
        className={`fixed top-0 z-50 flex justify-between items-center bg-[#f9fcff] px-4 shadow-lg shadow-black-200/40 backdrop-blur-md
          ${
            scrolled
              ? "w-full left-0 right-0 mt-0 h-20 rounded-none transition-none"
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
            <p className="font-semibold"> DiscoverArch</p>
          </Link>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden lg:block">
          <NavigationItems />
        </div>

        {/* Desktop Auth/Profile Section */}
        <div className="hidden lg:flex space-x-4 items-center flex-nowrap">
          {session?.user ? (
            <Link href="/dashboard" className="flex items-center space-x-2">
              <Image
                src={session.user.image || "/assets/ui/default_avatar.png"}
                alt="User Avatar"
                width={36}
                height={36}
                className="rounded-full cursor-pointer border-2 border-gray-300 hover:border-blue-600 transition"
              />
              <span className="text-sm font-medium text-gray-700">
                {session.user.name?.split(" ")[0] || "User"}
              </span>
            </Link>
          ) : (
            <>
              <Link href="/auth/login">
                <button
                  type="button"
                  className="rounded-full px-3 py-2 text-sm font-semibold text-black shadow-sm whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  Log In
                </button>
              </Link>
              <Link href="/auth/signup">
                <button
                  type="button"
                  className="rounded-full bg-blue-900 px-3 py-2 text-sm font-semibold text-white hover:bg-black whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black"
                >
                  Sign Up
                </button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden flex justify-center items-center z-50">
          <MobileNav />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

// "use client";

// import Image from "next/image";
// import Link from "next/link";
// import { useEffect, useState } from "react";
// import { useSession } from "next-auth/react";
// import { NavigationItems } from "./NaviagtionItems";
// import MobileNav from "@/components/MobileNav/page";

// const SUBMISSION_DEADLINE = new Date("2025-06-28T23:59:00");

// const Navbar = () => {
//   const [scrolled, setScrolled] = useState(false);
//   const { data: session } = useSession();
//   const [timeLeft, setTimeLeft] = useState("");

//   // Scroll detection
//   useEffect(() => {
//     const handleScroll = () => {
//       setScrolled(window.scrollY > 10);
//     };
//     window.addEventListener("scroll", handleScroll);
//     return () => window.removeEventListener("scroll", handleScroll);
//   }, []);

//   // Countdown timer
//   useEffect(() => {
//     const updateCountdown = () => {
//       const now = new Date();
//       const diff = SUBMISSION_DEADLINE - now;

//       if (diff <= 0) {
//         setTimeLeft("Deadline Passed");
//         return;
//       }

//       const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
//       const minutes = Math.floor((diff / (1000 * 60)) % 60);
//       const seconds = Math.floor((diff / 1000) % 60);

//       setTimeLeft(`${hours}h ${minutes}m ${seconds}s remaining`);
//     };

//     updateCountdown();
//     const timer = setInterval(updateCountdown, 1000);
//     return () => clearInterval(timer);
//   }, []);

//   return (
//     <>
//       {/* Top padding for banner */}
//       {scrolled && <div className="h-[40px]" />}

//       {/* Navbar */}
//       <nav className="flex items-center justify-center">
//         <div
//           className={`fixed top-0 z-50 flex justify-between items-center bg-[#f9fcff] px-4 shadow-md
//           ${
//             scrolled
//               ? "w-full left-0 right-0 h-20 rounded-none"
//               : "w-[85%] mt-2 rounded-full transition-all duration-500 ease-in-out"
//           }`}
//         >
//           {/* Logo */}
//           <div className="flex space-x-8">
//             <Link href="/" className="flex items-center" id="logo">
//               <Image
//                 src="/assets/ui/logo_gif.gif"
//                 alt="logo"
//                 className="p-1.5"
//                 width={50}
//                 height={50}
//                 priority
//                 unoptimized
//               />
//               <p className="font-semibold text-gray-800">DiscoverArch</p>
//             </Link>
//           </div>

//           {/* Desktop Navigation */}
//           <div className="hidden lg:block">
//             <NavigationItems />
//           </div>

//           {/* Auth/Profile */}
//           <div className="hidden lg:flex space-x-4 items-center">
//             {session?.user ? (
//               <Link href="/dashboard" className="flex items-center space-x-2">
//                 <Image
//                   src={session.user.image || "/assets/ui/default_avatar.png"}
//                   alt="User Avatar"
//                   width={36}
//                   height={36}
//                   className="rounded-full border border-gray-300 hover:border-blue-600 transition"
//                 />
//                 <span className="text-sm text-gray-700">
//                   {session.user.name?.split(" ")[0] || "User"}
//                 </span>
//               </Link>
//             ) : (
//               <>
//                 <Link href="/auth/login">
//                   <button className="rounded-full px-3 py-2 text-sm font-medium text-black bg-white border border-gray-300 hover:bg-gray-100">
//                     Log In
//                   </button>
//                 </Link>
//                 <Link href="/auth/signup">
//                   <button className="rounded-full bg-blue-900 px-3 py-2 text-sm font-medium text-white hover:bg-black">
//                     Sign Up
//                   </button>
//                 </Link>
//               </>
//             )}
//           </div>

//           {/* Mobile Nav */}
//           <div className="lg:hidden flex justify-center items-center z-50">
//             <MobileNav />
//           </div>
//         </div>
//       </nav>

//       {/* Submission Banner */}
//       {scrolled && (
//         <a
//           href="https://docs.google.com/forms/d/e/1FAIpQLSddhb7eXAt__0KT8hli3-_NNqnupjeqVQx3uqHct7EbNbk9Tg/viewform?usp=header"
//           target="_blank"
//           rel="noopener noreferrer"
//           className="fixed top-20 left-0 w-full z-40 bg-gradient-to-r from-blue-600/80 via-green-500/80 to-blue-600/80 py-2 overflow-hidden group cursor-pointer backdrop-blur-sm"
//         >
//           <div
//             className="text-sm sm:text-base whitespace-nowrap px-4 animate-marquee group-hover:[animation-play-state:paused] tracking-wide"
//             style={{ animation: "marquee 18s linear infinite" }}
//           >
//             Submission Deadline Extended · {timeLeft} · Click here to submit ·
//             Submission Deadline Extended · {timeLeft}
//           </div>
//         </a>
//       )}

//       {/* Scoped marquee animation style */}
//       <style jsx>{`
//         @keyframes marquee {
//           0% {
//             transform: translateX(100%);
//           }
//           100% {
//             transform: translateX(-100%);
//           }
//         }
//       `}</style>
//     </>
//   );
// };

// export default Navbar;
