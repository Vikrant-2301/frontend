"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import {
  Loader2,
  Trophy,
  Layout,
} from "lucide-react";
import { motion } from "framer-motion";

// Components
import MyCompetitionsCard from "./profile-widgets/MyCompetitionsCard";
import CalendarCard from "./profile-widgets/CalendarCard";
import NotificationsCard from "./profile-widgets/NotificationsCard";

// API & Modals
import { fetchUserByEmail, fetchSheetRegistrations, fetchMyRegistrations } from "@/hooks/api";
import {
  fetchUserNotificationsLocal,
} from "@/hooks/adminLocalApi";

const hardcodedCompetitions = [
  {
    _id: "spa-2025-static",
    name: "Student Project Awards 2025",
    slug: "student-project-award-2025",
    startDate: "2025-10-12T03:00:00",
    endDate: "2026-01-20T23:59:00",
    resultDate: "2026-04-10T12:00:00",
  },
  {
    _id: "architopia-2",
    name: "Architopia 2.0",
    slug: "architopia-2",
    startDate: "2026-02-28T00:00:00",
    endDate: "2026-06-05T23:59:00", // Submission Deadline
    resultDate: "2026-08-16T12:00:00", 
    submissionLink: "https://forms.gle/iY8gERkDnCmeuNW46"
  }
];

// --- High Visibility Tile ---
const BentoTile = ({ children, className, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay }}
    className={`bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all duration-200 rounded-xl overflow-hidden ${className}`}
  >
    {children}
  </motion.div>
);

// --- Stat Widget with High Contrast ---
const StatWidget = ({ title, value, icon: Icon, color }) => (
  <div className="p-6 h-full flex flex-col justify-between relative overflow-hidden group">
    <div
      className={`absolute right-4 top-4 p-3 rounded-xl opacity-10 group-hover:scale-110 transition-transform ${color}`}
    >
      <Icon size={40} />
    </div>
    <div
      className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color} bg-opacity-10 text-opacity-100`}
    >
      <Icon size={24} className={color.replace("bg-", "text-")} />
    </div>
    <div>
      <h3 className="text-3xl font-extrabold text-gray-900">{value}</h3>
      <p className="text-sm font-semibold text-gray-500 mt-1">{title}</p>
    </div>
  </div>
);

const UserDashboard = () => {
  const { user: authUser, loading: authLoading } = useAuth();
  const [userData, setUserData] = useState(null);
  const [competitions, setCompetitions] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [userRegistration, setUserRegistration] = useState(null);
  const [dataLoading, setDataLoading] = useState(true);

  // --- Logic ---
  useEffect(() => {
    const fetchDashboardData = async () => {
      if (authLoading || !authUser?.email) {
        if (!authLoading) setDataLoading(false);
        return;
      }
      
      // 1. Fast Load: User Data & DB Registrations
      try {
        const [fetchedUserData, dbNotifications, dbRegistrations] = await Promise.all([
          fetchUserByEmail(authUser.email),
          fetchUserNotificationsLocal(authUser.email).catch(() => []),
          fetchMyRegistrations(authUser.email).catch(() => [])
        ]);

        setUserData(fetchedUserData);
        
        const sortedNotifs = [...(dbNotifications || [])].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
        );
        setNotifications(sortedNotifs);

        // Process DB Registrations immediately
        const dbComps = [];
        const regMap = {}; // Map compId -> registrationData

        if (dbRegistrations && dbRegistrations.length > 0) {
            dbRegistrations.forEach(reg => {
                if (reg.competitionId) {
                    dbComps.push(reg.competitionId);
                    // Store the registration data mapped by competition ID (or slug)
                    // We'll use the competition _id as key
                    regMap[reg.competitionId._id] = reg.registrationData;
                }
            });
        }
        
        // Update state with fast data first
        setCompetitions(dbComps);
        setUserRegistration(regMap); // Now storing a MAP of registrations, not just one
        setDataLoading(false); // UI is ready!

        // 2. Slow Load: Legacy Sheet Data (Background)
        fetchSheetRegistrations()
          .then(sheetRegistrations => {
            const mySheetRegs = sheetRegistrations.filter(
                (reg) =>
                  reg.Email &&
                  reg.Email.toLowerCase().trim() ===
                    authUser.email.toLowerCase().trim(),
              );

            if (mySheetRegs.length > 0) {
                setCompetitions(prevComps => {
                     let newComps = [...prevComps];
                     
                     mySheetRegs.forEach(reg => {
                        // Check if it's Architopia 2 or SPA 2025 based on the Competition Name column or lack thereof
                        const compNameStr = (reg['Competition Name'] || reg['Competition'] || '').toLowerCase();
                        let targetId = "spa-2025-static";
                        if (compNameStr.includes('architopia')) {
                            targetId = "architopia-2";
                        }
                        
                        const hardcodedComp = hardcodedCompetitions.find(c => c._id === targetId);
                        
                        // Prevent duplicates and add to competitions state
                        if (hardcodedComp) {
                           const isAlreadyInDB = newComps.some(c => c.slug === hardcodedComp.slug || c.name === hardcodedComp.name || c._id === hardcodedComp._id);
                           if (!isAlreadyInDB) {
                               newComps.push(hardcodedComp);
                           }
                        }
                     });
                     
                     return newComps;
                });
                
                setUserRegistration(prevMap => {
                     const newMap = { ...prevMap };
                     mySheetRegs.forEach(reg => {
                        const compNameStr = (reg['Competition Name'] || reg['Competition'] || '').toLowerCase();
                        let targetId = 'spa-2025-static';
                        if (compNameStr.includes('architopia')) {
                            targetId = 'architopia-2';
                        }
                        newMap[targetId] = reg;
                     });
                     return newMap;
                });
            }
          })
          .catch(err => console.error("Sheet/Competitions fetch error", err));

      } catch (error) {
        console.error("Dashboard primary load failed", error);
        toast.error("Could not load profile.");
        setDataLoading(false);
      }
    };
    fetchDashboardData();
  }, [authUser, authLoading]);

  // Periodic Notification Update
  useEffect(() => {
    if (!authLoading && authUser?.email) {
      const id = setInterval(async () => {
        try {
          const latest = await fetchUserNotificationsLocal(authUser.email);
          latest.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
          setNotifications(latest);
        } catch {}
      }, 10000);
      return () => clearInterval(id);
    }
  }, [authLoading, authUser]);

  if (authLoading || dataLoading) {
    return (
      <div className="flex h-[80vh] items-center justify-center bg-gray-50">
        <Loader2 className="w-10 h-10 text-violet-600 animate-spin" />
      </div>
    );
  }

  if (!userData) return null;

  // Filter Active Projects based on End Date
  const activeProjectsCount = competitions.filter(c => {
      if (!c.endDate) return true; // Assume active if no end date
      return new Date(c.endDate) > new Date();
  }).length;

  return (
    <div className="min-h-screen w-full bg-gray-50/80 p-6 md:p-8 font-sans text-gray-900">
      <div className="max-w-[1400px] mx-auto space-y-8">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              Welcome back, {userData.firstName} 👋
            </h1>
            <p className="text-gray-600 mt-1 font-medium">
              Here is your daily activity overview.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right hidden md:block">
              <p className="text-xs text-gray-500 font-bold uppercase tracking-wider">
                Today
              </p>
              <p className="text-sm font-bold text-gray-900">
                {new Date().toLocaleDateString(undefined, {
                  weekday: "long",
                  day: "numeric",
                  month: "long",
                })}
              </p>
            </div>
          </div>
        </div>

        {/* DASHBOARD GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN (Main Content) */}
          <div className="lg:col-span-2 space-y-8">
             {/* My Competitions Section */}
             <div className="bg-white border border-gray-200 shadow-sm rounded-xl overflow-hidden">
                <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between bg-white">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-violet-50 text-violet-600 rounded-lg">
                      <Trophy size={20} />
                    </div>
                    <h3 className="font-bold text-lg text-gray-900">
                      My Competitions
                    </h3>
                  </div>
                </div>
                <div className="p-6 bg-gray-50/30">
                  <MyCompetitionsCard
                    competitions={competitions}
                    registrationsMap={userRegistration}
                  />
                </div>
              </div>
          </div>

          {/* RIGHT COLUMN (Sidebar) */}
          <div className="space-y-6">
            
            {/* Active Projects Stat Card */}
            <BentoTile className="bg-white p-0">
               <StatWidget
                 title="Active Projects"
                 value={activeProjectsCount}
                 icon={Layout}
                 color="bg-orange-500 text-orange-600"
               />
            </BentoTile>

            {/* Calendar */}
            <BentoTile className="h-auto">
              <CalendarCard />
            </BentoTile>

            {/* Notifications */}
            <BentoTile className="h-[400px]">
              <NotificationsCard notifications={notifications} />
            </BentoTile>
          </div>

        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
