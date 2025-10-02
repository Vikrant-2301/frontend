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
} from "lucide-react";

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
      {scrolled && <div className="h-[40px]" />}
      <nav className="flex items-center justify-center">
        <div
          className={`fixed top-0 z-50 flex w-full justify-between items-center bg-[#f9fcff] px-4 shadow-md transition-all duration-500 ease-in-out ${
            scrolled
              ? "left-0 right-0 h-20 rounded-none"
              : "w-[95%] md:w-[85%] mt-2 rounded-full"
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
                  width={50}
                  height={50}
                  priority
                  unoptimized
                />
                <p className="font-semibold text-gray-800 hidden md:block">
                  DiscoverArch
                </p>
              </Link>
            </div>
            <div className="absolute left-1/2 hidden -translate-x-1/2 xl:block">
              <NavigationItems />
            </div>
          </div>

          {/* Right Group: Auth/Profile and Mobile Nav */}
          <div className="flex items-center">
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
                        {/* Fallback is now an icon overlay */}
                        <div className="absolute inset-0 flex items-center justify-center bg-black/10 rounded-full">
                          <User className="h-5 w-5 text-white/80" />
                        </div>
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
            {/* Switched from lg:hidden to xl:hidden */}
            <div className="xl:hidden flex justify-center items-center z-50">
              <MobileNav />
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
