// src/components/dashboard/UnifiedDashboard.jsx
"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard/app-sidebar";
// Updated import path
import AdminDashboardContent from "@/components/admin/dashboard/AdminDashboardContent";
import UserDashboardContent from "@/components/dashboard/Index";
import Loader from "@/components/blocks/Global/loader";

export default function UnifiedDashboard() {
  const { user, loading, logout } = useAuth();
  const [currentView, setCurrentView] = useState(null);

  useEffect(() => {
    if (user) {
      setCurrentView(user.role === "admin" ? "home" : "profile");
    }
  }, [user]);

  if (loading || !user || !currentView) {
    return <Loader />;
  }

  return (
    <SidebarProvider>
      <div className="flex min-h-screen bg-zinc-50/50 dark:bg-zinc-900/50">
        <AppSidebar
          user={user}
          currentView={currentView}
          setCurrentView={setCurrentView}
          onLogout={logout}
        />
        <main className="flex-1 overflow-y-auto">
          {user.role === "admin" ? (
            <AdminDashboardContent currentView={currentView} />
          ) : (
            <UserDashboardContent currentView={currentView} />
          )}
        </main>
      </div>
    </SidebarProvider>
  );
}
