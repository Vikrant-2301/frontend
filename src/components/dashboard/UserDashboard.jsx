"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import {
  Loader2,
  Sparkles,
  PenTool,
  Trophy,
  Zap,
  Layout,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";

// Components
import MyCompetitionsCard from "./profile-widgets/MyCompetitionsCard";
import CalendarCard from "./profile-widgets/CalendarCard";
import NotificationsCard from "./profile-widgets/NotificationsCard";
import { Button } from "@/components/ui/button";

// API & Modals
import { fetchUserByEmail, fetchSheetRegistrations, fetchMyRegistrations } from "@/hooks/api";
import {
  createPendingBlog,
  fetchUserNotificationsLocal,
} from "@/hooks/adminLocalApi";
import AddBlogModal from "@/components/admin/modals/AddBlogModal";

const hardcodedCompetition = {
  _id: "spa-2025-static",
  name: "Student Project Awards 2025",
  startDate: "2025-10-12T03:00:00",
  endDate: "2026-01-20T23:59:00",
  resultDate: "2026-04-10T12:00:00",
};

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
  const [isAddBlogModalOpen, setIsAddBlogModalOpen] = useState(false);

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
            const sheetReg = sheetRegistrations.find(
                (reg) =>
                  reg.Email &&
                  reg.Email.toLowerCase().trim() ===
                    authUser.email.toLowerCase().trim(),
              );

            if (sheetReg) {
                setCompetitions(prevComps => {
                     const isSpa2025InDB = prevComps.some(c => c.slug === 'student-project-award-2025' || c.name === "Student Project Awards 2025");
                     if (!isSpa2025InDB) {
                         return [...prevComps, hardcodedCompetition];
                     }
                     return prevComps;
                });
                
                setUserRegistration(prevMap => {
                     // Add sheet reg to map (using hardcoded ID)
                     return { ...prevMap, [hardcodedCompetition._id]: sheetReg };
                });
            }
          })
          .catch(err => console.error("Sheet fetch error", err));

      } catch (error) {
        console.error("Dashboard primary load failed", error);
        toast.error("Could not load profile.");
        setDataLoading(false);
      }
    };
    fetchDashboardData();
  }, [authUser, authLoading]);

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

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-4 gap-6">
          {/* 1. CTA Card (Dark Theme for Contrast) */}
          <BentoTile className="md:col-span-2 bg-[#1e1b4b] text-white border-[#1e1b4b] relative overflow-hidden group">
            <div className="absolute right-0 top-0 w-64 h-64 bg-violet-600 rounded-full blur-[80px] opacity-20 group-hover:opacity-30 transition-opacity"></div>
            <div className="p-8 h-full flex flex-col justify-center relative z-10">
              <div className="flex items-start gap-3 mb-4">
                <span className="bg-violet-500/20 text-violet-200 border border-violet-500/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Creator Studio
                </span>
              </div>
              <h2 className="text-2xl font-bold mb-3 leading-tight">
                Share your expertise with the community.
              </h2>
              <p className="text-indigo-100 text-sm mb-6 max-w-md font-medium leading-relaxed">
                Publish your architectural research and projects on
                DiscoverArch. Get featured and recognized.
              </p>
              <Button
                onClick={() => setIsAddBlogModalOpen(true)}
                className="w-fit bg-white text-indigo-950 hover:bg-indigo-50 border-0 font-bold shadow-lg"
              >
                <PenTool className="mr-2 h-4 w-4" /> Start Writing
              </Button>
            </div>
          </BentoTile>

          {/* 2. Stat: Active Projects */}
          <BentoTile delay={0.1}>
            <StatWidget
              title="Active Projects"
              value={competitions.length}
              icon={Layout}
              color="bg-orange-500 text-orange-600" // Pass base color class
            />
          </BentoTile>

          {/* 3. Stat: Profile Views */}
          <BentoTile delay={0.2}>
            <StatWidget
              title="Total Views"
              value="2.4k"
              icon={Zap}
              color="bg-blue-500 text-blue-600"
            />
          </BentoTile>

          {/* 4. Main Content: Competitions (Spans 3 cols) */}
          <BentoTile className="md:col-span-3 min-h-[450px]" delay={0.3}>
            <div className="flex flex-col h-full">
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
              <div className="p-6 bg-gray-50/30 flex-1">
                <MyCompetitionsCard
                  competitions={competitions}
                  registrationsMap={userRegistration}
                />
              </div>
            </div>
          </BentoTile>

          {/* 5. Sidebar Stack */}
          <div className="md:col-span-1 space-y-6">
            <BentoTile className="h-auto" delay={0.4}>
              <CalendarCard />
            </BentoTile>

            <BentoTile className="h-[400px]" delay={0.5}>
              <NotificationsCard notifications={notifications} />
            </BentoTile>
          </div>
        </div>
      </div>

      <AddBlogModal
        isOpen={isAddBlogModalOpen}
        onClose={() => setIsAddBlogModalOpen(false)}
        onSubmit={async (formData) => {
          const payload = {
            ...formData,
            status: "pending",
            submittedBy: authUser?.email,
          };
          await toast.promise(createPendingBlog(payload), {
            loading: "Submitting...",
            success: "Submitted successfully",
            error: "Submission failed",
          });
          setIsAddBlogModalOpen(false);
        }}
        initialData={null}
        mode="add"
      />
    </div>
  );
};

export default UserDashboard;
