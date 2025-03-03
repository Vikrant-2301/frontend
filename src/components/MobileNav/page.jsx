"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { HamburgerMenuIcon } from "@radix-ui/react-icons";

const currentCompetitions = [
  {
    title: "The Social Hub: Reimagining Community Spaces",
    href: "/competitions/socialhub",
  },
];

const pastCompetitions = [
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
    title: "ARCHIVEDA: Design Beyond Books",
    href: "/featured/archiveda",
  },
  {
    title: "ARCHITOPIA: Architect's Dream House",
    href: "/featured/architopia",
  },
];

const navItems = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Resources", href: "/products" },
  { title: "Certificate", href: "/competitions/get-certificate" },
  { title: "Gallery", href: "/gallery" },
  { title: "Contact", href: "/contact" },
];

function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const [showCompetitions, setShowCompetitions] = useState(false);
  const [showFeatured, setShowFeatured] = useState(false);
  const closeSheet = () => setIsOpen(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <button aria-label="Open Navigation Menu">
          <HamburgerMenuIcon className="w-6 h-6 mx-2" />
        </button>
      </SheetTrigger>
      <SheetContent>
        <div className="flex flex-col h-full">
          {/* Scrollable Navigation Section */}
          <div className="flex flex-col my-auto justify-center items-center w-full px-4 space-y-4 overflow-y-auto">
            {navItems.map((item, index) => (
              <div key={index} className="w-full">
                <div className="py-2 px-4 text-left w-full text-xl text-gray-800">
                  <Link href={item.href} onClick={closeSheet}>
                    {item.title}
                  </Link>
                </div>
              </div>
            ))}

            <div className="w-full">
              <div
                className="py-2 px-4 text-left w-full text-xl text-gray-800 cursor-pointer"
                onClick={() => setShowCompetitions(!showCompetitions)}
              >
                Competition
              </div>
              {showCompetitions && (
                <div className="pl-6 space-y-2">
                  {currentCompetitions.map((competition, index) => (
                    <div
                      key={index}
                      className="py-1 text-lg text-gray-600 hover:text-blue-950"
                    >
                      <Link href={competition.href} onClick={closeSheet}>
                        {competition.title}{" "}
                        <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                          LIVE
                        </span>
                      </Link>
                    </div>
                  ))}
                  {pastCompetitions.map((competition, index) => (
                    <div
                      key={index}
                      className="py-1 text-lg text-gray-600 hover:text-blue-950"
                    >
                      <Link href={competition.href} onClick={closeSheet}>
                        {competition.title}
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="w-full">
              <div
                className="py-2 px-4 text-left w-full text-xl text-gray-800 cursor-pointer"
                onClick={() => setShowFeatured(!showFeatured)}
              >
                Featured
              </div>
              {showFeatured && (
                <div className="pl-6 space-y-2">
                  {featured.map((item, index) => (
                    <div
                      key={index}
                      className="py-1 text-lg text-gray-600 hover:text-blue-950"
                    >
                      <Link href={item.href} onClick={closeSheet}>
                        {item.title}
                      </Link>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Login & Signup Buttons */}
            <div className="w-full flex flex-col items-center space-y-2 mt-4">
              <Link
                href="/auth/login"
                className="px-4 py-2 bg-blue-950 text-white rounded-lg w-full text-center"
              >
                Login
              </Link>
              <Link
                href="/auth/signup"
                className="px-4 py-2 bg-black text-white rounded-lg w-full text-center"
              >
                Signup
              </Link>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-auto text-center border-t py-2 text-sm text-gray-600">
            © {new Date().getFullYear()} All Rights Reserved
          </footer>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default MobileNav;
