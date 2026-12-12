"use client";

import React, { useEffect, useState, useCallback } from "react";
import { useAuth } from "@/hooks/useAuth";
import DashboardSidebar, { UserMobileBottomNav, UserMobileNavDrawer } from "@/components/dashboard/DashboardSidebar";
import { motion } from "framer-motion";
import Loader from "@/components/blocks/Global/loader";
import { useRouter, usePathname } from "next/navigation";
import { MoreHorizontal } from "lucide-react";

const STORAGE_KEY = "dashboardSidebarCollapsed";

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = React.useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = React.useState(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === "true") {
        setCollapsed(true);
      }
    } catch {}
  }, []);

  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading) {
      if (!user) {
        router.replace("/auth/login");
      } else if (user.role === "admin") {
        router.replace("/admin/dashboard");
      }
    }
  }, [user, loading, router]);

  const handleCollapsedChange = useCallback((val) => {
    setCollapsed(val);
  }, []);

  if (loading || !user) {
    return <Loader />;
  }

  return (
    <div className="bg-[#f5f5f7] min-h-screen">
      <div className="flex flex-row items-start w-full">

        {/* ── Desktop Sidebar Spacer (reserves layout space) ───── */}
        <div className={`hidden lg:block flex-shrink-0 transition-all duration-300 ${collapsed ? "w-16" : "w-72"}`} />

        {/* ── Desktop Sidebar (Fixed to viewport, always full height) ─ */}
        <div className={`hidden lg:block fixed top-[80px] bottom-0 left-0 z-30 bg-[#0f0f11] transition-all duration-300 overflow-hidden ${collapsed ? "w-16" : "w-72"}`}>
          <DashboardSidebar
            user={user}
            isOpen={sidebarOpen}
            setIsOpen={setSidebarOpen}
            onCollapsedChange={handleCollapsedChange}
          />
        </div>

        {/* ── Main Content ──────────────────────────────────────── */}
        <div className="flex-1 min-w-0 flex flex-col">

          {/* ── Mobile Top Bar ──────────────────────────────────── */}
          <div className="lg:hidden sticky top-0 z-20 bg-[#f5f5f7]/80 backdrop-blur-md border-b border-gray-200/60 px-4 py-3 flex items-center gap-3">
            <button
              onClick={() => setMobileDrawerOpen(true)}
              className="flex items-center justify-center w-9 h-9 text-gray-600 rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all"
              aria-label="Open navigation"
            >
              <MoreHorizontal size={17} />
            </button>
            <h1 className="text-sm font-bold text-gray-900 truncate">My Dashboard</h1>
          </div>

          {/* ── Page Content ────────────────────────────────────── */}
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3 }}
            className="flex-1 pb-20 lg:pb-0"
          >
            {children}
          </motion.div>
        </div>
      </div>

      {/* ── Mobile Bottom Nav + Drawer ────────────────────────── */}
      <UserMobileBottomNav user={user} />
      <UserMobileNavDrawer
        user={user}
        isOpen={mobileDrawerOpen}
        setIsOpen={setMobileDrawerOpen}
      />
    </div>
  );
}