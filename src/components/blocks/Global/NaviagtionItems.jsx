"use client";

import * as React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

const competitions = [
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
    title: "ARCHITOPIA: Architect's Dream House",
    href: "/featured/architopia",
  },
];

export function NavigationItems() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <NavigationMenu>
      {/* Desktop Menu */}
      <div className="hidden md:flex">
        <NavigationMenuList>
          <NavigationMenuItem>
            <Link href="/" passHref>
              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                Home
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/about" passHref>
              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                About
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/products" passHref>
              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                Resources
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Competition</NavigationMenuTrigger>
            <NavigationMenuContent className="bg-white">
              <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px]">
                {competitions.map((competition) => (
                  <ListItem
                    key={competition.title}
                    title={competition.title}
                    href={competition.href}
                  />
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <NavigationMenuTrigger>Featured</NavigationMenuTrigger>
            <NavigationMenuContent className="bg-white">
              <ul className="grid gap-3 p-4 md:w-[400px] lg:w-[500px]">
                {featured.map((item) => (
                  <ListItem
                    key={item.title}
                    title={item.title}
                    href={item.href}
                  />
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/gallery" passHref>
              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                Gallery
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
          <NavigationMenuItem>
            <Link href="/contact" passHref>
              <NavigationMenuLink className={navigationMenuTriggerStyle()}>
                Contact
              </NavigationMenuLink>
            </Link>
          </NavigationMenuItem>
        </NavigationMenuList>
      </div>

      {/* Mobile Hamburger Menu */}
      <div className="flex md:hidden items-center">
        <button onClick={toggleMobileMenu} className="p-2">
          {isMobileMenuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
        </button>

        {/* Mobile Menu Items */}
        <div
          className={`fixed top-0 right-0 h-full w-full bg-white z-50 transition-transform duration-300 ${
            isMobileMenuOpen
              ? "transform translate-x-0"
              : "transform translate-x-44"
          }`}
        >
          <div className="flex justify-end p-4">
            <button
              onClick={toggleMobileMenu}
              className="text-gray-700"
              style={{ opacity: isMobileMenuOpen ? 1 : 0 }} // Make X button fade out when menu is closed
            >
              <HiX size={24} />
            </button>
          </div>
          <ul className="flex flex-col items-start space-y-4 p-6">
            <li>
              <Link href="/" passHref>
                <span onClick={toggleMobileMenu}>Home</span>
              </Link>
            </li>
            <li>
              <Link href="/about" passHref>
                <span onClick={toggleMobileMenu}>About</span>
              </Link>
            </li>
            <li>
              <Link href="/products" passHref>
                <span onClick={toggleMobileMenu}>Resources</span>
              </Link>
            </li>
            <li>
              <Link href="/competitions/archiveda" passHref>
                <span onClick={toggleMobileMenu}>ARCHIVEDA</span>
              </Link>
            </li>
            <li>
              <Link href="/competitions/architopia" passHref>
                <span onClick={toggleMobileMenu}>ARCHITOPIA</span>
              </Link>
            </li>
            <li>
              <Link href="/gallery" passHref>
                <span onClick={toggleMobileMenu}>Gallery</span>
              </Link>
            </li>
            <li>
              <Link href="/contact" passHref>
                <span onClick={toggleMobileMenu}>Contact</span>
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </NavigationMenu>
  );
}

const ListItem = React.forwardRef((props, ref) => {
  const { className, title, href, ...rest } = props;
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
            className
          )}
          href={href}
          {...rest}
        >
          <div className="text-sm font-medium leading-none">{title}</div>
        </Link>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
