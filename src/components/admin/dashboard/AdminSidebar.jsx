"use client";

import React, { useState, useEffect, createContext, useContext } from "react";
import {
  LogOut, LayoutDashboard, Users, FileText,
  Award, BadgeCheck, User, Shield, Newspaper, PenTool,
  MessageSquare, Mail, Megaphone, Trophy,
  Sparkles, PanelLeftClose, PanelLeftOpen,
  ChevronRight, Image as ImageIcon, ScrollText, GraduationCap,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { motion, AnimatePresence } from "framer-motion";
import {
  Tooltip, TooltipContent, TooltipProvider, TooltipTrigger,
} from "@/components/ui/tooltip";

// ── Sidebar Context ────────────────────────────────────────────────────────────
export const SidebarContext = createContext({ collapsed: false });
export const useSidebar = () => useContext(SidebarContext);

// ── Nav Config ─────────────────────────────────────────────────────────────────
const adminNavItems = [
  { title: "Overview",      view: "home",          icon: LayoutDashboard, group: "main" },
  { title: "Users",         view: "users",         icon: Users,           group: "main" },
  { title: "Voting",        view: "voting",        icon: Trophy,          group: "main" },
  { title: "Competitions",  view: "competitions",  icon: Award,           group: "content" },
  { title: "Certificates",  view: "certifications",icon: ScrollText,      group: "content" },
  { title: "Registrations", view: "registrations", icon: BadgeCheck,      group: "content" },
  { title: "Mentors",       view: "mentors",       icon: GraduationCap,   group: "content" },
  { title: "Wallpapers",    view: "wallpapers",    icon: ImageIcon,       group: "content" },
  { title: "Blog",          view: "blog",          icon: Newspaper,       group: "content" },
  { title: "Authors",       view: "authors",       icon: PenTool,         group: "content" },
  { title: "Messages",      view: "contacts",      icon: MessageSquare,   group: "comms" },
  { title: "Newsletter",    view: "newsletter",    icon: Mail,            group: "comms" },
  { title: "Notifications", view: "notifications", icon: Megaphone,       group: "comms" },
  { title: "My Profile",    view: "profile",       icon: User,            group: "account" },
  { title: "Security",      view: "settings",      icon: Shield,          group: "account" },
];

const memberNavItems = [
  { title: "Overview",     view: "home",           icon: LayoutDashboard, group: "main" },
  { title: "Certificates", view: "certifications", icon: ScrollText,      group: "content" },
  { title: "Wallpapers",   view: "wallpapers",     icon: ImageIcon,       group: "content" },
  { title: "Blog",         view: "blog",           icon: Newspaper,       group: "content" },
  { title: "Authors",      view: "authors",        icon: PenTool,         group: "content" },
  { title: "My Profile",   view: "profile",        icon: User,            group: "account" },
  { title: "Security",     view: "settings",       icon: Shield,          group: "account" },
];

const groupLabels = {
  main: "Dashboard", content: "Content", comms: "Communications", account: "Account",
};

const getNavItems = (role) => role === "admin" ? adminNavItems : memberNavItems;

// ── Single Nav Button ──────────────────────────────────────────────────────────
const NavButton = ({ item, currentView, setCurrentView, collapsed, setIsOpen }) => {
  const isActive = currentView === item.view;

  const btn = (
    <motion.div
      onClick={() => { setCurrentView(item.view); if (setIsOpen) setIsOpen(false); }}
      whileHover={{ x: collapsed ? 0 : 2 }}
      whileTap={{ scale: 0.97 }}
      className={`relative w-full flex items-center gap-3 rounded-xl text-sm font-medium transition-all duration-200 cursor-pointer group overflow-hidden
        ${collapsed ? "justify-center p-2.5" : "px-3 py-2.5"}
        ${isActive ? "text-white" : "text-slate-400 hover:text-slate-100"}`}
    >
      <AnimatePresence>
        {isActive && (
          <motion.div
            layoutId="admin-active-pill"
            className="absolute inset-0 bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-500 rounded-xl z-0 shadow-lg shadow-blue-500/20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ type: "spring", stiffness: 350, damping: 30 }}
          />
        )}
      </AnimatePresence>

      {!isActive && (
        <div className="absolute inset-0 rounded-xl bg-white/0 group-hover:bg-white/5 transition-colors duration-200" />
      )}

      <div className={`relative z-10 flex items-center justify-center w-7 h-7 rounded-lg flex-shrink-0 transition-all duration-200
        ${isActive ? "text-white" : "text-slate-400 group-hover:text-slate-200"}`}>
        <item.icon className="h-[17px] w-[17px]" />
      </div>

      {!collapsed && (
        <span className="z-10 relative flex-1 truncate">{item.title}</span>
      )}

      {!collapsed && isActive && (
        <ChevronRight className="z-10 w-3.5 h-3.5 text-white/50 ml-auto flex-shrink-0" />
      )}
    </motion.div>
  );

  if (collapsed) {
    return (
      <Tooltip delayDuration={0}>
        <TooltipTrigger asChild>{btn}</TooltipTrigger>
        <TooltipContent side="right" className="bg-gray-900 text-white text-xs border-gray-700">
          {item.title}
        </TooltipContent>
      </Tooltip>
    );
  }

  return btn;
};

// ── Sidebar Content (Desktop only) ────────────────────────────────────────────
const SidebarContent = ({ user, currentView, setCurrentView, collapsed, setCollapsed, setIsOpen }) => {
  const { logout } = useAuth();

  const navItems = getNavItems(user?.role);

  const grouped = navItems.reduce((acc, item) => {
    if (!acc[item.group]) acc[item.group] = [];
    acc[item.group].push(item);
    return acc;
  }, {});

  return (
    <TooltipProvider>
      <div className="flex flex-col h-full bg-[#0f0f11] text-slate-300 select-none">

        {/* ── Header: Logo + Title + Collapse Toggle ──────────────── */}
        <div className={`flex items-center border-b border-white/5 transition-all duration-300 ${collapsed ? "flex-col gap-2 py-3 px-2" : "px-4 py-3 gap-2.5"}`}>
          {/* Logo orb */}
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-blue-500/20">
            <Sparkles className="w-4 h-4 text-white" />
          </div>

          {/* Title — hidden when collapsed */}
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-white font-bold text-sm tracking-tight leading-none">DiscoverArch</p>
              <p className="text-slate-500 text-[10px] mt-0.5">Admin Console</p>
            </div>
          )}

          {/* Collapse toggle */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-lg text-slate-600 hover:text-slate-300 hover:bg-white/5 transition-colors flex-shrink-0"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? (
              <PanelLeftOpen className="w-4 h-4" />
            ) : (
              <PanelLeftClose className="w-4 h-4" />
            )}
          </button>
        </div>

        {/* ── Navigation ────────────────────────────────────────────────── */}
        <nav className={`flex-grow overflow-y-auto space-y-4 py-3 ${collapsed ? "px-2" : "px-3"}`}
          style={{ scrollbarWidth: "none" }}>
          {Object.entries(grouped).map(([group, items]) => (
            <div key={group}>
              {!collapsed && (
                <p className="text-[9px] uppercase tracking-[0.12em] text-slate-600 font-bold px-3 mb-1">
                  {groupLabels[group]}
                </p>
              )}
              {collapsed && (
                <div className="h-px bg-white/5 mx-1 mb-2" />
              )}
              <div className="space-y-0.5">
                {items.map((item) => (
                  <NavButton
                    key={item.view}
                    item={item}
                    currentView={currentView}
                    setCurrentView={setCurrentView}
                    collapsed={collapsed}
                    setIsOpen={setIsOpen}
                  />
                ))}
              </div>
            </div>
          ))}
        </nav>

        {/* ── Footer ────────────────────────────────────────────────────── */}
        <div className={`border-t border-white/5 py-2 ${collapsed ? "px-2" : "px-3"}`}>
          {collapsed ? (
            <Tooltip delayDuration={0}>
              <TooltipTrigger asChild>
                <motion.button
                  onClick={logout}
                  whileTap={{ scale: 0.95 }}
                  className="w-full flex justify-center p-2.5 rounded-xl text-slate-600 hover:bg-red-500/10 hover:text-red-400 transition-colors"
                >
                  <LogOut className="h-[17px] w-[17px]" />
                </motion.button>
              </TooltipTrigger>
              <TooltipContent side="right" className="bg-gray-900 text-white text-xs border-gray-700">
                Sign Out
              </TooltipContent>
            </Tooltip>
          ) : (
            <motion.button
              onClick={logout}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.97 }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-600 hover:bg-red-500/10 hover:text-red-400 transition-all duration-200 group"
            >
              <LogOut className="h-[17px] w-[17px] group-hover:scale-110 transition-transform" />
              <span>Sign Out</span>
            </motion.button>
          )}
        </div>
      </div>
    </TooltipProvider>
  );
};

// ── Mobile Bottom Nav ──────────────────────────────────────────────────────────
export const MobileBottomNav = ({ user, currentView, setCurrentView }) => {
  const { logout } = useAuth();
  const navItems = getNavItems(user?.role);

  // Pick the most important items for bottom nav (max 5)
  const bottomItems = [
    navItems.find(i => i.view === "home"),
    navItems.find(i => i.view === "users"),
    navItems.find(i => i.view === "registrations") || navItems.find(i => i.view === "blog"),
    navItems.find(i => i.view === "contacts") || navItems.find(i => i.view === "notifications"),
    navItems.find(i => i.view === "profile"),
  ].filter(Boolean);

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0f0f11]/95 backdrop-blur-xl border-t border-white/10 safe-area-pb">
      <div className="flex items-center justify-around px-2 py-1">
        {bottomItems.map((item) => {
          const isActive = currentView === item.view;
          return (
            <button
              key={item.view}
              onClick={() => setCurrentView(item.view)}
              className="flex flex-col items-center gap-0.5 px-3 py-2 rounded-xl flex-1 transition-all duration-200 relative group"
            >
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    layoutId="mobile-nav-pill"
                    className="absolute inset-0 bg-blue-500/15 rounded-xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </AnimatePresence>
              <item.icon className={`w-5 h-5 transition-colors duration-200 ${isActive ? "text-blue-400" : "text-slate-500"}`} />
              <span className={`text-[9px] font-semibold transition-colors duration-200 ${isActive ? "text-blue-400" : "text-slate-600"}`}>
                {item.title}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

// ── Mobile Top Nav (for "More" / full menu access on mobile) ──────────────────
export const MobileNavDrawer = ({ user, currentView, setCurrentView, isOpen, setIsOpen }) => {
  const { logout } = useAuth();
  const navItems = getNavItems(user?.role);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 350, damping: 35 }}
            className="lg:hidden fixed bottom-0 left-0 right-0 z-[70] bg-[#0f0f11] rounded-t-3xl border-t border-white/10 max-h-[75vh] overflow-y-auto"
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-white/20" />
            </div>
            <div className="px-4 pb-2 pt-1">
              <p className="text-slate-500 text-xs font-semibold uppercase tracking-wider">All Sections</p>
            </div>
            <div className="px-3 pb-8 grid grid-cols-3 gap-2">
              {navItems.map((item) => {
                const isActive = currentView === item.view;
                return (
                  <button
                    key={item.view}
                    onClick={() => { setCurrentView(item.view); setIsOpen(false); }}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-2xl transition-all duration-200 border ${
                      isActive
                        ? "bg-blue-500/20 border-blue-500/30 text-blue-400"
                        : "border-white/5 text-slate-400 hover:bg-white/5 hover:text-slate-200"
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="text-[10px] font-semibold leading-tight text-center">{item.title}</span>
                  </button>
                );
              })}
              <button
                onClick={() => { logout(); setIsOpen(false); }}
                className="flex flex-col items-center gap-1.5 p-3 rounded-2xl border border-red-500/20 text-red-400 hover:bg-red-500/10 transition-all duration-200"
              >
                <LogOut className="w-5 h-5" />
                <span className="text-[10px] font-semibold">Sign Out</span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

// ── Main Export ────────────────────────────────────────────────────────────────
const AdminSidebar = ({ user, currentView, setCurrentView, isOpen, setIsOpen }) => {
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("adminSidebarCollapsed") === "true";
    }
    return false;
  });

  useEffect(() => {
    localStorage.setItem("adminSidebarCollapsed", String(collapsed));
  }, [collapsed]);

  const handleSetCollapsed = (val) => {
    setCollapsed(val);
  };

  return (
    <SidebarContext.Provider value={{ collapsed }}>
      {/* ── Desktop Sidebar ─────────────────────────────────────── */}
      <motion.aside
        className="hidden lg:flex flex-col h-full overflow-hidden"
        animate={{ width: collapsed ? 64 : 256 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <SidebarContent
          user={user}
          currentView={currentView}
          setCurrentView={setCurrentView}
          collapsed={collapsed}
          setCollapsed={handleSetCollapsed}
        />
      </motion.aside>
    </SidebarContext.Provider>
  );
};

export default AdminSidebar;
