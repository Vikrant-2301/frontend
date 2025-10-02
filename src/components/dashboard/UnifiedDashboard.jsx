"use client";

import React, { useState, useEffect, useCallback } from "react";
import { toast } from "react-hot-toast";
import { useAuth } from "../../hooks/useAuth";
import {
  fetchAllCompetitions,
  fetchUserByEmail,
  fetchSheetRegistrations,
  fetchUserNotifications,
  fetchUsers,
  fetchRegistrations as fetchAdminRegistrations,
} from "../../hooks/api";

import Loader from "../blocks/Global/loader";
import DashboardSidebar from "./DashboardSidebar";
import DashboardHeader from "./DashboardHeader";
import { AnimatePresence, motion } from "framer-motion";

// Import all possible views
import UserDashboard from "./UserDashboard";
import MyProductsPanel from "./MyProductsPanel";
import SecurityPanel from "./SecurityPanel";
import MySubmissionsPanel from "./MySubmissionsPanel";
import AdminDashboard from "../admin/dashboard/AdminDashboard";

export default function UnifiedDashboard() {
  const { user, loading: authLoading } = useAuth();
  const [currentView, setCurrentView] = useState("profile");

  // This is now the single source of truth for all dashboard data
  const [dashboardData, setDashboardData] = useState({
    userProfile: null,
    registeredCompetitions: [],
    notifications: [],
    // Admin specific data
    admin: {
      users: [],
      registrations: [],
      allCompetitions: [],
      stats: {},
    },
  });

  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // As requested, we define the competition name and submission link here
  const SHEET_COMPETITION_NAME = "Student Project Awards 2025";
  const SUBMISSION_FORM_LINK =
    "https://docs.google.com/forms/d/e/1FAIpQLSc775eOC_Tpz3T7r5BXfmKIXGcfv_U0xYjYrO3QwEP0gFEplQ/viewform?usp=header";

  const fetchData = useCallback(async () => {
    if (!user) return;
    setLoading(true);

    try {
      // Fetch all necessary data in parallel
      const [userProfile, allCompetitions, sheetRegistrations, notifications] =
        await Promise.all([
          fetchUserByEmail(user.email),
          fetchAllCompetitions(),
          fetchSheetRegistrations(),
          fetchUserNotifications(),
        ]);

      let registeredCompetitions = [];
      const userSheetRegistration = sheetRegistrations.find(
        (reg) =>
          reg.Email && reg.Email.toLowerCase() === user.email.toLowerCase()
      );

      if (userSheetRegistration) {
        const matchedComp = allCompetitions.find(
          (comp) =>
            comp.name.toLowerCase() === SHEET_COMPETITION_NAME.toLowerCase()
        );

        if (matchedComp) {
          // Add the correct submission link to the competition object
          matchedComp.submissionLink = SUBMISSION_FORM_LINK;
          registeredCompetitions.push(matchedComp);
        }
      }

      const commonData = { userProfile, registeredCompetitions, notifications };

      // --- Admin-Specific Data Fetching ---
      if (user.role === "admin") {
        const [adminUsers, adminRegistrations] = await Promise.all([
          fetchUsers(),
          fetchAdminRegistrations(),
        ]);
        setDashboardData({
          ...commonData,
          admin: {
            users: adminUsers,
            registrations: adminRegistrations,
            allCompetitions: allCompetitions,
            stats: {
              users: adminUsers.length,
              regs: adminRegistrations.length,
              comps: allCompetitions.length,
            },
          },
        });
      } else {
        setDashboardData(commonData);
      }
    } catch (error) {
      console.error("Dashboard data fetching failed:", error);
      // We will no longer show a toast message here to prevent it from flashing
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) {
      fetchData();
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [user, authLoading, fetchData]);

  if (authLoading || loading) {
    return <Loader />;
  }

  // --- View Rendering Logic ---
  const renderUserView = () => {
    switch (currentView) {
      case "products":
        return <MyProductsPanel />;
      case "submission":
        // Pass the fetched data as a prop
        return (
          <MySubmissionsPanel
            registeredCompetitions={dashboardData.registeredCompetitions}
          />
        );
      case "security":
        return <SecurityPanel />;
      case "profile":
      default:
        // Pass all fetched data as a prop
        return <UserDashboard data={dashboardData} />;
    }
  };

  const renderAdminView = () => {
    // Placeholder for your admin dashboard logic
    return (
      <AdminDashboard
        stats={dashboardData.admin.stats}
        recentRegistrations={dashboardData.admin.registrations.slice(0, 5)}
      />
    );
  };

  return (
    <div className="min-h-screen bg-[#F0F5F3] flex">
      <DashboardSidebar
        user={user}
        currentView={currentView}
        setCurrentView={setCurrentView}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      <div className="flex-1 flex flex-col">
        <DashboardHeader user={user} onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              {user.role === "admin" ? renderAdminView() : renderUserView()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}
