"use client";
import React, { useState } from "react";
import Link from "next/link";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { HamburgerMenuIcon } from "@radix-ui/react-icons";

const navItems = [
  { title: "Home", href: "/" },
  { title: "About", href: "/about" },
  { title: "Resources", href: "/products" },
  {
    title: "Competition",
    subItems: [
      {
        title: "ARCHIVEDA: Design Beyond Books",
        href: "/competitions/archiveda",
      },
      {
        title: "ARCHITOPIA: Architect's Dream House",
        href: "/competitions/architopia",
      },
    ],
  },
  {
    title: "Featured",
    subItems: [
      {
        title: "ARCHITOPIA: Architect's Dream House",
        href: "/featured/architopia",
      },
    ],
  },
  { title: "Gallery", href: "/gallery" },
  { title: "Contact", href: "/contact" },
];

function MobileNav() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [openSubMenuIndex, setOpenSubMenuIndex] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = (index) => {
    setActiveIndex(index);
    setOpenSubMenuIndex(openSubMenuIndex === index ? null : index);
  };

  const closeSheet = () => setIsOpen(false);

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <button onClick={() => setIsOpen(true)}>
          <HamburgerMenuIcon className="w-6 h-6 mx-2" />
        </button>
      </SheetTrigger>
      <SheetContent>
        <div className="flex flex-col h-[95vh]">
          <div className="flex flex-col h-full justify-between items-center">
            {/* Scrollable Navigation Section */}
            <div className="flex flex-col my-auto justify-center items-center w-full h-[400px] space-y-4 overflow-y-auto">
              {navItems.map((item, index) => (
                <div key={index} className="w-full">
                  <div
                    className={`py-2 px-4 text-left w-full text-xl cursor-pointer ${
                      activeIndex === index ? "text-blue-950" : "text-gray-800"
                    }`}
                    onClick={() => handleClick(index)}
                  >
                    {item.href ? (
                      <Link href={item.href} onClick={closeSheet}>
                        {item.title}
                      </Link>
                    ) : (
                      item.title
                    )}
                  </div>
                  {/* Sub-navigation items */}
                  {item.subItems && openSubMenuIndex === index && (
                    <div className="pl-6 space-y-2">
                      {item.subItems.map((subItem, subIndex) => (
                        <div
                          key={subIndex}
                          className="py-1 text-left text-lg text-gray-600 hover:text-blue-950 cursor-pointer"
                        >
                          <Link href={subItem.href} onClick={closeSheet}>
                            {subItem.title}
                          </Link>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Footer at the bottom */}
            <div className="mt-auto text-center">All Rights Reserved</div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default MobileNav;
