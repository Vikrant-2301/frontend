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
  { title: "Voting", view: "voting", icon: Trophy },
  { title: "Competitions", view: "competitions", icon: Award },
  { title: "Registrations", view: "registrations", icon: BadgeCheck },
  { title: "Blog", view: "blog", icon: Newspaper },
  { title: "Authors", view: "authors", icon: PenTool },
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
      className={`relative w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer group overflow-hidden ${
        currentView === item.view
          ? "text-white shadow-lg shadow-blue-900/20"
          : "text-slate-400 hover:text-white hover:bg-white/5"
      }`}
    >
      {currentView === item.view && (
        <motion.div
          layoutId="active-pill"
          className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 z-0"
          initial={false}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
        />
      )}
      <item.icon className={`h-5 w-5 z-10 transition-colors duration-200 ${currentView === item.view ? "text-white" : "text-slate-400 group-hover:text-blue-400"}`} />
      <span className="z-10 relative">{item.title}</span>
      {currentView === item.view && (
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white/20 rounded-l-full blur-[2px]" />
      )}
    </div>
  );

  const sidebarContent = (
    <div className="flex flex-col h-full bg-gradient-to-b from-[#0f172a] via-[#1e293b] to-[#0f172a] text-slate-300">
      {/* Profile Section */}
      <div className="p-6 border-b border-slate-700/50 bg-slate-900/20 backdrop-blur-sm">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Avatar className="h-12 w-12 border-2 border-blue-500/30 shadow-md">
              <AvatarImage
                src={`https://avatar.vercel.sh/${user?.email}`}
                alt={fullName || "User Avatar"}
              />
              <AvatarFallback className="bg-slate-800 text-blue-400 font-bold">{getInitials(fullName)}</AvatarFallback>
            </Avatar>
            <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 rounded-full border-2 border-[#0f172a]" />
          </div>
          <div className="overflow-hidden">
            <p
              className="font-bold text-white text-base truncate tracking-tight"
              title={fullName}
            >
              {fullName || user?.email}
            </p>
            <p className="text-xs text-blue-400 truncate font-medium" title={user?.email}>
              {user?.email}
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-grow p-4 space-y-1.5 overflow-y-auto no-scrollbar">
        <style jsx global>{`
          .no-scrollbar::-webkit-scrollbar {
            display: none;
          }
          .no-scrollbar {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}</style>
        {getNavItems(user?.role).map((item) => (
          <NavButton key={item.view} item={item} />
        ))}
      </nav>

      {/* Logout Footer */}
      <div className="p-4 border-t border-slate-700/50 bg-slate-900/20 backdrop-blur-sm">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-400 hover:bg-red-500/10 hover:text-red-400 transition-all duration-200 group"
        >
          <LogOut className="h-5 w-5 group-hover:scale-110 transition-transform" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop View */}
      <aside className="hidden lg:block h-full w-full shadow-2xl shadow-blue-900/5 overflow-hidden border border-slate-700/30">
        {sidebarContent}
      </aside>

      {/* Mobile Off-canvas View */}
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetContent
          side="left"
          className="p-0 w-80 border-r-0 bg-[#0f172a] text-slate-300 flex flex-col"
        >
          {sidebarContent}
        </SheetContent>
      </Sheet>
    </>
  );
};

export default AdminSidebar;
