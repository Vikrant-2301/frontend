"use client";

import React, { useState, useEffect, createContext, useContext } from "react";
import {
  LogOut, LayoutDashboard, Users, Award, BadgeCheck, User, Shield,
  Newspaper, PenTool, MessageSquare, Mail, Megaphone, Trophy,
  PanelLeftClose, PanelLeftOpen, Image as ImageIcon, ScrollText,
  GraduationCap, BookOpen, ExternalLink, Compass, BarChart3,
} from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { AnimatePresence, motion } from "framer-motion";
import {
  Tooltip, TooltipContent, TooltipProvider, TooltipTrigger,
} from "@/components/ui/tooltip";

export const SidebarContext = createContext({ collapsed: false });
export const useSidebar = () => useContext(SidebarContext);

const adminNavItems = [
  { title: "Overview",      view: "home",           icon: LayoutDashboard, group: "main" },
  { title: "Users",         view: "users",          icon: Users,           group: "main" },
  { title: "Voting",        view: "voting",         icon: Trophy,          group: "main" },
  { title: "Competitions",  view: "competitions",   icon: Award,           group: "content" },
  { title: "Courses",       view: "courses",        icon: BookOpen,        group: "content" },
  { title: "Certificates",  view: "certifications", icon: ScrollText,      group: "content" },
  { title: "Registrations", view: "registrations",  icon: BadgeCheck,      group: "content" },
  { title: "Mentors",       view: "mentors",        icon: GraduationCap,   group: "content" },
  { title: "Wallpapers",    view: "wallpapers",     icon: ImageIcon,       group: "content" },
  { title: "Blog",          view: "blog",           icon: Newspaper,       group: "content" },
  { title: "Authors",       view: "authors",        icon: PenTool,         group: "content" },
  { title: "Messages",      view: "contacts",       icon: MessageSquare,   group: "comms" },
  { title: "Newsletter",    view: "newsletter",     icon: Mail,            group: "comms" },
  { title: "Notifications", view: "notifications",  icon: Megaphone,       group: "comms" },
  { title: "Next Comp Poll",view: "polls",          icon: BarChart3,       group: "comms" },
  { title: "Profile",       view: "profile",        icon: User,            group: "account" },
  { title: "Security",      view: "settings",       icon: Shield,          group: "account" },
];

const memberNavItems = [
  { title: "Overview",     view: "home",           icon: LayoutDashboard, group: "main" },
  { title: "Certificates", view: "certifications", icon: ScrollText,      group: "content" },
  { title: "Wallpapers",   view: "wallpapers",     icon: ImageIcon,       group: "content" },
  { title: "Blog",         view: "blog",           icon: Newspaper,       group: "content" },
  { title: "Authors",      view: "authors",        icon: PenTool,         group: "content" },
  { title: "Profile",      view: "profile",        icon: User,            group: "account" },
  { title: "Security",     view: "settings",       icon: Shield,          group: "account" },
];

const groupLabels = {
  main: "Workspace",
  content: "Publishing & Programs",
  comms: "Communications",
  account: "Account",
};

const getNavItems = (role) => (role === "admin" ? adminNavItems : memberNavItems);

const NavButton = ({ item, currentView, setCurrentView, collapsed, setIsOpen }) => {
  const isActive = currentView === item.view;

  const btn = (
    <button
      type="button"
      onClick={() => {
        setCurrentView(item.view);
        if (setIsOpen) setIsOpen(false);
      }}
      className={`relative w-full flex items-center gap-2.5 rounded-md text-[13px] font-medium transition-colors cursor-pointer
        ${collapsed ? "justify-center p-2" : "px-2.5 py-1.5"}
        ${isActive ? "bg-[#1D4ED8]/15 text-white" : "text-[#9CA3AF] hover:text-white hover:bg-white/[0.04]"}`}
    >
      {isActive && (
        <span className="absolute left-0 top-1 bottom-1 w-[3px] rounded-r bg-[#3B82F6]" />
      )}
      <item.icon className={`h-4 w-4 flex-shrink-0 ${isActive ? "text-[#60A5FA]" : "text-[#6B7280]"}`} />
      {!collapsed && <span className="truncate">{item.title}</span>}
    </button>
  );

  if (collapsed) {
    return (
      <Tooltip delayDuration={0}>
        <TooltipTrigger asChild>{btn}</TooltipTrigger>
        <TooltipContent side="right" className="bg-[#121417] text-white text-xs border-[#23272E]">
          {item.title}
        </TooltipContent>
      </Tooltip>
    );
  }

  return btn;
};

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
      <div className="flex flex-col h-full bg-[#121417] text-[#9CA3AF] select-none border-r border-[#23272E]">
        {/* Header */}
        <div
          className={`flex items-center border-b border-[#23272E] h-[52px] flex-shrink-0 ${
            collapsed ? "justify-center px-2" : "px-3.5 justify-between"
          }`}
        >
          {!collapsed && (
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-7 h-7 rounded-md bg-[#1D4ED8] flex items-center justify-center flex-shrink-0">
                <Compass className="w-4 h-4 text-white" />
              </div>
              <div className="min-w-0">
                <p className="font-raisah text-white font-semibold text-[13px] tracking-tight leading-none truncate">
                  DiscoverArch
                </p>
                <p className="text-[#6B7280] text-[11px] mt-0.5 capitalize truncate">
                  {user?.role === "admin" ? "Admin studio" : "Member studio"}
                </p>
              </div>
            </div>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="p-1.5 rounded-md text-[#6B7280] hover:text-white hover:bg-white/[0.06] transition-colors flex-shrink-0"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
        </div>

        {/* Navigation (fits cleanly in 100vh without internal scroll) */}
        <nav
          className={`flex-grow overflow-y-auto space-y-2.5 py-2.5 ${collapsed ? "px-2" : "px-2.5"}`}
          style={{ scrollbarWidth: "none" }}
        >
          {Object.entries(grouped).map(([group, items]) => (
            <div key={group}>
              {!collapsed ? (
                <p className="text-[11px] text-[#6B7280] font-medium px-2.5 mb-1">
                  {groupLabels[group]}
                </p>
              ) : (
                <div className="h-px bg-[#23272E] mx-1 mb-1.5" />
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

        {/* Footer */}
        <div className={`border-t border-[#23272E] py-2 space-y-0.5 flex-shrink-0 ${collapsed ? "px-2" : "px-2.5"}`}>
          {!collapsed && (
            <Link
              href="/"
              className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-[12px] font-medium text-[#9CA3AF] hover:bg-white/[0.04] hover:text-white transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#6B7280]" />
              <span>Visit website</span>
            </Link>
          )}
          {user?.role === "member" && !collapsed && (
            <Link
              href="/dashboard"
              className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-md text-[12px] font-medium text-[#9CA3AF] hover:bg-white/[0.04] hover:text-white transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#6B7280]" />
              <span>User portal</span>
            </Link>
          )}
          <button
            onClick={logout}
            className={`w-full flex items-center gap-2.5 rounded-md text-[12px] font-medium text-[#9CA3AF] hover:bg-red-500/10 hover:text-red-400 transition-colors ${
              collapsed ? "justify-center p-2" : "px-2.5 py-1.5"
            }`}
            title="Sign out"
          >
            <LogOut className="h-3.5 w-3.5" />
            {!collapsed && <span>Sign out</span>}
          </button>
        </div>
      </div>
    </TooltipProvider>
  );
};

export const MobileBottomNav = ({ user, currentView, setCurrentView }) => {
  const navItems = getNavItems(user?.role);

  const bottomItems = [
    navItems.find((i) => i.view === "home"),
    navItems.find((i) => i.view === "users"),
    navItems.find((i) => i.view === "registrations") || navItems.find((i) => i.view === "blog"),
    navItems.find((i) => i.view === "contacts") || navItems.find((i) => i.view === "notifications"),
    navItems.find((i) => i.view === "profile"),
  ].filter(Boolean);

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#121417]/95 backdrop-blur-md border-t border-[#23272E]">
      <div className="flex items-center justify-around px-2 py-1">
        {bottomItems.map((item) => {
          const isActive = currentView === item.view;
          return (
            <button
              key={item.view}
              onClick={() => setCurrentView(item.view)}
              className={`flex flex-col items-center gap-0.5 px-3 py-2 rounded-md flex-1 transition-colors ${
                isActive ? "text-[#60A5FA]" : "text-[#6B7280]"
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span className="text-[10px] font-medium">{item.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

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
            className="lg:hidden fixed inset-0 bg-black/60 z-[60] backdrop-blur-xs"
            onClick={() => setIsOpen(false)}
          />
          <motion.div
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className="lg:hidden fixed bottom-0 left-0 right-0 z-[70] bg-[#121417] rounded-t-2xl border-t border-[#23272E] max-h-[75vh] overflow-y-auto"
          >
            <div className="flex justify-center pt-3 pb-2">
              <div className="w-10 h-1 rounded-full bg-white/20" />
            </div>
            <div className="px-4 pb-2">
              <p className="text-[#9CA3AF] text-xs font-medium">All sections</p>
            </div>
            <div className="px-3 pb-8 grid grid-cols-3 gap-2">
              {navItems.map((item) => {
                const isActive = currentView === item.view;
                return (
                  <button
                    key={item.view}
                    onClick={() => {
                      setCurrentView(item.view);
                      setIsOpen(false);
                    }}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-lg transition-colors border ${
                      isActive
                        ? "bg-[#1D4ED8]/20 border-[#3B82F6]/40 text-white"
                        : "border-[#23272E] text-[#9CA3AF] hover:bg-white/[0.04]"
                    }`}
                  >
                    <item.icon className="w-4 h-4" />
                    <span className="text-[11px] font-medium text-center">{item.title}</span>
                  </button>
                );
              })}
              <button
                onClick={() => {
                  logout();
                  setIsOpen(false);
                }}
                className="flex flex-col items-center gap-1.5 p-3 rounded-lg border border-red-500/20 text-red-400 hover:bg-red-500/10 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-[11px] font-medium">Sign out</span>
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

const AdminSidebar = ({ user, currentView, setCurrentView }) => {
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("adminSidebarCollapsed") === "true";
    }
    return false;
  });

  useEffect(() => {
    localStorage.setItem("adminSidebarCollapsed", String(collapsed));
  }, [collapsed]);

  return (
    <SidebarContext.Provider value={{ collapsed }}>
      <aside
        className="hidden lg:flex flex-col h-full overflow-hidden transition-[width] duration-200"
        style={{ width: collapsed ? 60 : 232 }}
      >
        <SidebarContent
          user={user}
          currentView={currentView}
          setCurrentView={setCurrentView}
          collapsed={collapsed}
          setCollapsed={setCollapsed}
        />
      </aside>
    </SidebarContext.Provider>
  );
};

export default AdminSidebar;
