"use client";

import React, { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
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

  // Fuzzy email matching: strips dots/hyphens/underscores in local part
  const extractEmail = (str) => {
    if (!str || typeof str !== 'string') return '';
    const match = str.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
    return match ? match[0].toLowerCase().trim() : '';
  };

  const normalizeEmail = (email) => {
    if (!email) return '';
    const lower = email.toLowerCase().trim();
    const atIdx = lower.lastIndexOf('@');
    if (atIdx === -1) return lower;
    const local = lower.slice(0, atIdx).replace(/[.\-_]/g, '');
    const domain = lower.slice(atIdx + 1);
    return `${local}@${domain}`;
  };

  const emailsMatch = (a, b) => {
    if (!a || !b) return false;
    const cleanA = typeof a === 'string' ? a.toLowerCase().trim() : '';
    const cleanB = typeof b === 'string' ? b.toLowerCase().trim() : '';
    if (cleanA === cleanB) return true;

    const extA = extractEmail(cleanA);
    const extB = extractEmail(cleanB);
    if (extA && extB) {
      if (extA === extB) return true;
      if (normalizeEmail(extA) === normalizeEmail(extB)) return true;
    }
    if (extA && (extA === cleanB || normalizeEmail(extA) === normalizeEmail(cleanB))) return true;
    if (extB && (extB === cleanA || normalizeEmail(extB) === normalizeEmail(cleanA))) return true;

    if (cleanB && cleanA.includes(cleanB)) return true;
    if (cleanA && cleanB.includes(cleanA)) return true;

    return normalizeEmail(cleanA) === normalizeEmail(cleanB);
  };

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
  // Hardcoded constants for competitions as fallback
  const HARDCODED_COMPETITIONS = [
      {
        _id: "spa-2025-static",
        name: "Student Project Awards 2025",
        submissionLink: "https://docs.google.com/forms/d/e/1FAIpQLSc775eOC_Tpz3T7r5BXfmKIXGcfv_U0xYjYrO3QwEP0gFEplQ/viewform?usp=header"
      },
      {
        _id: "architopia-2",
        name: "ARCHITOPIA 2.0",
        submissionLink: "https://docs.google.com/forms/d/e/1FAIpQLSfg-fYqFP0mb23_944LdoeYwa4VswSLfkk7f7D5n-RSLAQlkw/viewform?usp=header"
      },
      {
        _id: "socialhub-2",
        name: "Social Hub 2.0",
        submissionLink: "https://forms.gle/HU6abofnGRpLmepC9"
      }
  ];

  const fetchData = useCallback(async () => {
    if (!user) return;
    setLoading(true);

    try {
      // Fetch all necessary data in parallel
      const [userProfile, allCompetitions, userNotifications, sheetRegistrations] =
        await Promise.all([
          fetchUserByEmail(user.email).catch(() => null),
          fetchAllCompetitions().catch(() => []),
          fetchUserNotifications(user.email).catch(() => []),
          fetchSheetRegistrations().catch(() => []),
        ]);

      // Filter sheet registrations for current user
      const userEmail = (user.email || '').toLowerCase().trim();
      const userSheetRegistrations = Array.isArray(sheetRegistrations)
        ? sheetRegistrations.filter((reg) => {
            const regEmail = (
              reg.Email ||
              reg.email ||
              reg["Email Address"] ||
              reg["Email ID"] ||
              reg["Student Email"] ||
              ""
            );

            if (emailsMatch(regEmail, userEmail)) return true;

            return Object.values(reg).some(
              (v) => typeof v === "string" && emailsMatch(v, userEmail)
            );
          })
        : [];

      // Construct registered competitions list
      const registeredCompetitions = [];

      if (userSheetRegistrations.length > 0) {
        userSheetRegistrations.forEach((reg) => {
           const compNameStr = (
             reg['Competition Name'] ||
             reg['Competition'] ||
             reg['competitionName'] ||
             reg['competition'] ||
             ''
           ).toLowerCase().trim();

           let targetName = "Social Hub 2.0";
           if (compNameStr.includes('architopia')) {
               targetName = "ARCHITOPIA 2.0";
           } else if (
             compNameStr.includes('social hub') ||
             compNameStr.includes('socialhub') ||
             compNameStr.includes('sovcial') ||
             compNameStr.includes('social')
           ) {
               targetName = "Social Hub 2.0";
           } else if (compNameStr.includes('spa') || compNameStr.includes('student project')) {
               targetName = "Student Project Awards 2025";
           }
           
           const matchedDbComp = allCompetitions.find(comp => comp.name.toLowerCase() === targetName.toLowerCase());
           
           const hardcodedComp = HARDCODED_COMPETITIONS.find(c => c.name === targetName);

           if (hardcodedComp && matchedDbComp) {
              matchedDbComp.submissionLink = hardcodedComp.submissionLink;
              if (!registeredCompetitions.some(c => c._id === matchedDbComp._id)) {
                  registeredCompetitions.push(matchedDbComp);
              }
           } else if (hardcodedComp) {
              if (!registeredCompetitions.some(c => c._id === hardcodedComp._id)) {
                  // Fallback push hardcoded shape
                  registeredCompetitions.push({
                      ...hardcodedComp,
                      startDate: targetName === "Social Hub 2.0" ? "2026-09-07T00:00:00" : new Date().toISOString(),
                      endDate: targetName === "Social Hub 2.0" ? "2026-11-12T23:59:59+05:30" : "2026-08-16T23:59:00",
                      resultDate: targetName === "Social Hub 2.0" ? "2027-01-31T23:59:59+05:30" : "2026-08-30T12:00:00",
                      status: "active"
                  });
              }
           }
        });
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
    <div className="h-[calc(100vh-80px)] bg-[#F0F5F3] flex overflow-hidden">
      <DashboardSidebar
        user={user}
        currentView={currentView}
        setCurrentView={setCurrentView}
        isOpen={sidebarOpen}
        setIsOpen={setSidebarOpen}
      />
      <div className="flex-1 flex flex-col h-full overflow-hidden">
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
