// src/components/admin/dashboard/AdminSidebar.jsx
"use client";

import React from "react";
import {
  LogOut,
  LayoutDashboard,
  Users,
  BookOpen,
  FileText,
  Award,
  BadgeCheck,
  User,
  Shield,
  Newspaper,
  PenTool,
  MessageSquare,
  Mail,
  Megaphone,
  Trophy,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { motion } from "framer-motion";
import { Sheet, SheetContent } from "@/components/ui/sheet";

// Updated navigation items to include Profile and Settings
const adminNavItems = [
  { title: "Home", view: "home", icon: LayoutDashboard },
  { title: "Users", view: "users", icon: Users },
  { title: "Competitions", view: "competitions", icon: Trophy },
  { title: "Registrations", view: "registrations", icon: BadgeCheck },
  { title: "Courses", view: "courses", icon: BookOpen },
  { title: "Blog", view: "blog", icon: Newspaper },
  { title: "Authors", view: "authors", icon: PenTool },
  { title: "User Posts", view: "posts", icon: FileText },
  { title: "Certificates", view: "certifications", icon: Award },
  { title: "Profile", view: "profile", icon: User },
  { title: "Settings", view: "settings", icon: Shield },
  { title: "Messages", view: "contacts", icon: MessageSquare },
  { title: "Newsletter", view: "newsletter", icon: Mail },
  { title: "Notifications", view: "notifications", icon: Megaphone },
];

const memberNavItems = [
  { title: "Home", view: "home", icon: LayoutDashboard },
  { title: "Blog", view: "blog", icon: Newspaper },
  { title: "Authors", view: "authors", icon: PenTool },
  { title: "User Posts", view: "posts", icon: FileText },
  { title: "Profile", view: "profile", icon: User },
  { title: "Settings", view: "settings", icon: Shield },
];

const getNavItems = (role) =>
  role === "admin" ? adminNavItems : memberNavItems;

const AdminSidebar = ({
  user,
  currentView,
  setCurrentView,
  isOpen,
  setIsOpen,
}) => {
  const { logout } = useAuth();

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

  const NavButton = ({ item }) => (
    <div
      onClick={() => {
        setCurrentView(item.view);
        setIsOpen(false);
      }}
      className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-semibold transition-all relative cursor-pointer ${
        currentView === item.view
          ? "text-white"
          : "text-gray-400 hover:bg-gray-700 hover:text-white"
      }`}
    >
      {currentView === item.view && (
        <motion.div
          layoutId="active-pill"
          className="absolute inset-0 bg-blue-600 rounded-lg z-0"
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      )}
      <item.icon className="h-5 w-5 z-10" />
      <span className="z-10">{item.title}</span>
    </div>
  );

  const sidebarContent = (
    <>
      <div className="flex items-center gap-3 p-4 border-b border-gray-700/50">
        <Avatar className="h-10 w-10">
          <AvatarImage
            src={`https://avatar.vercel.sh/${user?.email}`}
            alt={fullName || "User Avatar"}
          />
          <AvatarFallback>{getInitials(fullName)}</AvatarFallback>
        </Avatar>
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
        {getNavItems(user?.role).map((item) => (
          <NavButton key={item.view} item={item} />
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

export default AdminSidebar;
