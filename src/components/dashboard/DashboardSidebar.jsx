"use client";

import React from "react";
import {
  LogOut,
  User,
  Settings,
  FileUp,
  Package,
  LayoutDashboard,
  Users,
  BookOpen,
  Award,
  BadgeCheck,
  Bookmark,
} from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { Sheet, SheetContent } from "@/components/ui/sheet";

const adminNavItems = [
  { title: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { title: "Users", href: "/admin/users", icon: Users },
  { title: "Registrations", href: "/admin/registrations", icon: BadgeCheck },
  { title: "Courses", href: "/admin/courses", icon: BookOpen },
  { title: "Certificates", href: "/admin/certifications", icon: Award },
];

const userNavItems = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Profile", href: "/dashboard/profile", icon: User },
  { title: "My Products", href: "/dashboard/products", icon: Package },
  { title: "My Submissions", href: "/dashboard/submissions", icon: FileUp },
  { title: "My Favorites", href: "/dashboard/favorites", icon: Bookmark },
  { title: "Settings", href: "/dashboard/settings", icon: Settings },
];

const DashboardSidebar = ({ user, isOpen, setIsOpen }) => {
  const { logout } = useAuth();
  const pathname = usePathname();
  const navItems = user?.role === "admin" ? adminNavItems : userNavItems;

  // Add "Add Blog" for members
  if (user?.role === "member" && !navItems.find(item => item.href === "/dashboard/add-blog")) {
    navItems.splice(1, 0, { title: "Add Blog", href: "/dashboard/add-blog", icon: FileUp });
  }

  const getInitials = (name) => {
    if (!name) return "U";
    const names = name.split(" ");
    if (names.length > 1) {
      return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const fullName =
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") || user?.name;

  // --- LOGIC: Prioritize custom avatar, fallback to Vercel ---
  const avatarSrc =
    user?.avatarUrl || `https://avatar.vercel.sh/${user?.email || "user"}`;

  const NavButton = ({ item }) => (
    <Link href={item.href} onClick={() => setIsOpen(false)}>
      <div
        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all relative ${
          pathname === item.href
            ? "text-white"
            : "text-gray-400 hover:bg-gray-700 hover:text-white"
        }`}
      >
        {pathname === item.href && (
          <motion.div
            layoutId="active-pill"
            className="absolute inset-0 bg-blue-600 rounded-lg z-0"
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
          />
        )}
        <item.icon className="h-5 w-5 z-10" />
        <span className="z-10">{item.title}</span>
      </div>
    </Link>
  );

  const sidebarContent = (
    <>
      <div className="flex items-center gap-3 p-4 border-b border-gray-700/50">
        <div className="relative">
          <Avatar className="h-10 w-10 border border-gray-600">
            <AvatarImage
              src={avatarSrc}
              alt={fullName || "User Avatar"}
              className="object-cover"
            />
            <AvatarFallback className="bg-gray-800 text-gray-200">
              {getInitials(fullName)}
            </AvatarFallback>
          </Avatar>
          {/* --- OVERLAY: Only show if using default Vercel avatar (no custom image) --- */}
          {!user?.avatarUrl && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-full pointer-events-none">
              <User className="h-4 w-4 text-white/80" />
            </div>
          )}
        </div>

        <div className="overflow-hidden">
          <p
            className="font-semibold text-white text-sm truncate"
            title={fullName}
          >
            {fullName || user?.email}
          </p>
          <p className="text-xs text-gray-400 truncate" title={user?.email}>
            {user?.email}
          </p>
        </div>
      </div>

      <nav className="flex-grow p-4 space-y-2 overflow-y-auto">
        {navItems.map((item) => (
          <NavButton key={item.href} item={item} />
        ))}
      </nav>

      <div className="p-4 border-t border-gray-700">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-red-800/50 hover:text-white transition-colors"
        >
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>
    </>
  );

  return (
    <>
      {/* Desktop View */}
      <aside className="hidden lg:block h-full w-full">
        <div className="flex flex-col h-full bg-[#111827] text-gray-300 rounded-2xl overflow-hidden">
          {sidebarContent}
        </div>
      </aside>

      {/* Mobile Off-canvas View */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent
          side="left"
          className="p-0 w-72 border-r-0 bg-[#111827] text-gray-300 flex flex-col"
        >
          {sidebarContent}
        </SheetContent>
      </Sheet>
    </>
  );
};

export default DashboardSidebar;
