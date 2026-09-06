"use client";

import React, { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "sonner";
import {
  Loader2,
  Trophy,
  Layout,
  Bell,
  Star,
  TrendingUp,
  ArrowRight,
  Calendar,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Award } from "lucide-react";

// Components
import MyCompetitionsCard from "./profile-widgets/MyCompetitionsCard";
import CalendarCard from "./profile-widgets/CalendarCard";
import NotificationsCard from "./profile-widgets/NotificationsCard";
import MyCertificatesCard from "./profile-widgets/MyCertificatesCard";

// API & Modals
import {
  fetchUserByEmail,
  fetchSheetRegistrations,
  fetchMyRegistrations,
} from "@/hooks/api";
import { fetchUserNotificationsLocal } from "@/hooks/adminLocalApi";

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
    endDate: "2026-06-15T23:59:00",
    resultDate: "2026-08-16T12:00:00",
    submissionLink: "https://forms.gle/iY8gERkDnCmeuNW46",
  },
  {
    _id: "socialhub-2",
    name: "Social Hub 2.0",
    slug: "socialhub-2",
    startDate: "2026-09-07T00:00:00",
    endDate: "2026-11-12T23:59:00",
    resultDate: "2026-12-01T12:00:00",
    submissionLink: "https://forms.gle/HU6abofnGRpLmepC9",
  },
];

// --- Fade-in tile ---
const FadeTile = ({ children, className = "", delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    className={className}
  >
    {children}
  </motion.div>
);

// --- Premium Quick Stat Card ---
const QuickStat = ({ icon: Icon, label, value, color, accentColor, delay }) => (
  <FadeTile delay={delay} className="group">
    <div
      className="relative bg-white rounded-2xl border border-gray-100 p-5 overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-default"
      style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
    >
      {/* Glow */}
      <div
        className="absolute top-0 right-0 w-20 h-20 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle, ${accentColor}20 0%, transparent 70%)`,
        }}
      />
      <div
        className={`w-9 h-9 rounded-xl flex items-center justify-center text-white mb-3 group-hover:scale-105 transition-transform duration-200 ${color}`}
      >
        <Icon className="w-4.5 h-4.5" size={18} />
      </div>
      <p className="text-2xl font-black text-gray-900 tabular-nums">{value}</p>
      <p className="text-xs text-gray-500 font-medium mt-0.5">{label}</p>
    </div>
  </FadeTile>
);

const ONBOARDING_SEEN_KEY = "da_onboarding_seen";

const UserDashboard = () => {
  const { user: authUser, loading: authLoading } = useAuth();
  const [userData, setUserData] = useState(null);
  const [competitions, setCompetitions] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [userRegistration, setUserRegistration] = useState(null);
  const [certificates, setCertificates] = useState([]);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (authLoading || !authUser?.email) {
        if (!authLoading) setDataLoading(false);
        return;
      }

      try {
        const [fetchedUserData, dbNotifications, dbRegistrations, certsResponse] =
          await Promise.all([
            fetchUserByEmail(authUser.email),
            fetchUserNotificationsLocal(authUser.email).catch(() => []),
            fetchMyRegistrations(authUser.email).catch(() => []),
            fetch(`/api/user-certificates?email=${encodeURIComponent(authUser.email)}`)
              .then(res => res.json())
              .catch(() => ({ certificates: [] })),
          ]);

        setUserData(fetchedUserData);
        const userCerts = Array.isArray(certsResponse?.certificates)
          ? certsResponse.certificates
          : Array.isArray(certsResponse)
          ? certsResponse
          : [];
        setCertificates(userCerts);

        const sortedNotifs = [...(dbNotifications || [])].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setNotifications(sortedNotifs);

        const dbComps = [];
        const regMap = {};

        if (dbRegistrations && dbRegistrations.length > 0) {
          dbRegistrations.forEach((reg) => {
            if (reg.competitionId) {
              dbComps.push(reg.competitionId);
              regMap[reg.competitionId._id] = reg.registrationData;
            }
          });
        }

        setCompetitions(dbComps);
        setUserRegistration(regMap);
        setDataLoading(false);

        fetchSheetRegistrations()
          .then((sheetRegistrations) => {
            const mySheetRegs = sheetRegistrations.filter(
              (reg) =>
                reg.Email &&
                reg.Email.toLowerCase().trim() ===
                  authUser.email.toLowerCase().trim()
            );

            if (mySheetRegs.length > 0) {
              setCompetitions((prevComps) => {
                let newComps = [...prevComps];
                mySheetRegs.forEach((reg) => {
                  const compNameStr = (
                    reg["Competition Name"] ||
                    reg["Competition"] ||
                    ""
                  ).toLowerCase();
                  let targetId = "spa-2025-static";
                  if (compNameStr.includes("architopia")) {
                    targetId = "architopia-2";
                  } else if (compNameStr.includes("social hub") || compNameStr.includes("socialhub")) {
                    targetId = "socialhub-2";
                  }
                  const hardcodedComp = hardcodedCompetitions.find(
                    (c) => c._id === targetId
                  );
                  if (hardcodedComp) {
                    const isAlreadyInDB = newComps.some(
                      (c) =>
                        c.slug === hardcodedComp.slug ||
                        c.name === hardcodedComp.name ||
                        c._id === hardcodedComp._id
                    );
                    if (!isAlreadyInDB) newComps.push(hardcodedComp);
                  }
                });
                return newComps;
              });

              setUserRegistration((prevMap) => {
                const newMap = { ...prevMap };
                mySheetRegs.forEach((reg) => {
                  const compNameStr = (
                    reg["Competition Name"] ||
                    reg["Competition"] ||
                    ""
                  ).toLowerCase();
                  let targetId = "spa-2025-static";
                  if (compNameStr.includes("architopia")) {
                    targetId = "architopia-2";
                  } else if (compNameStr.includes("social hub") || compNameStr.includes("socialhub")) {
                    targetId = "socialhub-2";
                  }
                  newMap[targetId] = reg;
                });
                return newMap;
              });
            }
          })
          .catch((err) => console.error("Sheet/Competitions fetch error", err));
      } catch (error) {
        console.error("Dashboard primary load failed", error);
        toast.error("Could not load profile.");
        setDataLoading(false);
      }
    };

    fetchDashboardData();
  }, [authUser, authLoading]);

  // Periodic notification refresh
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
      <div className="flex h-[80vh] items-center justify-center bg-[#f5f5f7]">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 text-blue-600 animate-spin" />
          <p className="text-sm text-gray-500 font-medium">Loading dashboard…</p>
        </div>
      </div>
    );
  }

  if (!userData) return null;

  const activeProjectsCount = competitions.filter((c) => {
    if (!c.endDate) return true;
    return new Date(c.endDate) > new Date();
  }).length;

  const unreadNotifCount = notifications.length;
  const firstName = userData.firstName || authUser?.email?.split("@")[0] || "there";

  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <>
    <div className="min-h-screen w-full bg-[#f5f5f7] font-sans">
      <div className="max-w-[1400px] mx-auto px-5 md:px-8 py-8 space-y-6">

        {/* ── HERO HEADER ── */}
        <FadeTile delay={0}>
          <div
            data-tour-id="dashboard-hero"
            className="relative bg-gradient-to-br from-[#1d1d1f] via-[#2a2a2e] to-[#0071e3] rounded-3xl overflow-hidden px-8 py-8 md:py-10"
          >
            {/* Background pattern */}
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: `radial-gradient(circle at 20% 50%, white 1.5px, transparent 1.5px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)`,
                backgroundSize: "40px 40px, 25px 25px",
              }}
            />
            {/* Glow orbs */}
            <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-1/3 w-40 h-40 bg-indigo-400/15 rounded-full blur-2xl" />

            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-5 h-5 rounded-md bg-blue-400/30 flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-blue-300" />
                  </div>
                  <span className="text-blue-300/80 text-xs font-semibold tracking-widest uppercase">
                    {today}
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                  Welcome back, <span className="text-blue-300">{firstName}</span> 👋
                </h1>
                <p className="text-white/50 mt-2 font-medium text-sm">
                  Here's what's happening with your architecture journey.
                </p>
              </div>

              {/* CTAs */}
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => {
                    if (typeof window !== "undefined") {
                      window.dispatchEvent(new Event("startGlobalTour"));
                    }
                  }}
                  className="flex items-center gap-1.5 bg-white/8 hover:bg-white/15 border border-white/15 text-white/70 hover:text-white text-xs font-semibold px-3.5 py-2.5 rounded-2xl backdrop-blur-sm transition-all duration-200 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
                  Take Tour
                </button>
                <Link href="/competitions">
                  <motion.div
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold px-5 py-3 rounded-2xl backdrop-blur-sm transition-colors cursor-pointer"
                  >
                    <Trophy className="w-4 h-4 text-blue-300" />
                    Browse Competitions
                    <ArrowRight className="w-4 h-4 text-white/60" />
                  </motion.div>
                </Link>
              </div>
            </div>
          </div>
        </FadeTile>

        {/* ── QUICK STATS ROW ── */}
        <div data-tour-id="stats-row" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <QuickStat
            icon={Layout}
            label="Active Projects"
            value={activeProjectsCount}
            color="bg-gradient-to-br from-[#0071e3] to-[#34aadc]"
            accentColor="#0071e3"
            delay={0.05}
          />
          <QuickStat
            icon={Trophy}
            label="Competitions Entered"
            value={competitions.length}
            color="bg-gradient-to-br from-[#ff9500] to-[#ffcc02]"
            accentColor="#ff9500"
            delay={0.1}
          />
          <QuickStat
            icon={Bell}
            label="Notifications"
            value={unreadNotifCount}
            color="bg-gradient-to-br from-[#ff375f] to-[#ff6b6b]"
            accentColor="#ff375f"
            delay={0.15}
          />
          <QuickStat
            icon={Star}
            label="Favorites"
            value={0}
            color="bg-gradient-to-br from-[#af52de] to-[#bf5af2]"
            accentColor="#af52de"
            delay={0.2}
          />
        </div>

        {/* ── MAIN BENTO GRID ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* LEFT: Competitions (spans 2 cols) */}
          <FadeTile delay={0.15} className="lg:col-span-2">
            <div
              data-tour-id="competitions-card"
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden h-full"
              style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
            >
              {/* Card Header */}
              <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0071e3] to-[#34aadc] flex items-center justify-center">
                    <Trophy className="w-4.5 h-4.5 text-white" size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">My Competitions</h3>
                    <p className="text-xs text-gray-400 font-medium">Track your entries & status</p>
                  </div>
                </div>
                <Link href="/competitions">
                  <button className="flex items-center gap-1 text-xs text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                    Browse <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </Link>
              </div>

              <div className="p-6">
                <MyCompetitionsCard
                  competitions={competitions}
                  registrationsMap={userRegistration}
                />
              </div>
            </div>
            
            {/* My Certificates */}
            <div
              data-tour-id="certificates-card"
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden h-full mt-6"
              style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
            >
              <div className="px-6 py-5 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#a78bfa] flex items-center justify-center">
                    <Award className="w-4.5 h-4.5 text-white" size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">My Certificates</h3>
                    <p className="text-xs text-gray-400 font-medium">Your achievements & awards</p>
                  </div>
                </div>
                <Link href="/competitions/get-certificate">
                  <button className="flex items-center gap-1 text-xs text-purple-600 font-semibold hover:text-purple-700 transition-colors">
                    Search <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </Link>
              </div>

              <div className="p-6">
                <MyCertificatesCard certificates={certificates} />
              </div>
            </div>
          </FadeTile>

          {/* RIGHT: Sidebar cards */}
          <div data-tour-id="notifications-card" className="flex flex-col gap-6">

            {/* Calendar */}
            <FadeTile delay={0.2}>
              <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
                style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
              >
                <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#34c759] to-[#30d158] flex items-center justify-center">
                    <Calendar className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm">Calendar</h3>
                </div>
                <CalendarCard />
              </div>
            </FadeTile>

            {/* Notifications */}
            <FadeTile delay={0.25}>
              <div
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
                style={{
                  boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                  maxHeight: "420px",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#ff375f] to-[#ff6b6b] flex items-center justify-center">
                    <Bell className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-sm">Notifications</h3>
                  {unreadNotifCount > 0 && (
                    <span className="ml-auto bg-red-100 text-red-600 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      {unreadNotifCount}
                    </span>
                  )}
                </div>
                <div className="flex-1 overflow-hidden">
                  <NotificationsCard notifications={notifications} />
                </div>
              </div>
            </FadeTile>

            {/* Quick links tile */}
            <FadeTile delay={0.3}>
              <div
                data-tour-id="quick-links"
                className="bg-white rounded-2xl border border-gray-100 p-5"
                style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
              >
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">Quick Links</p>
                <div className="space-y-1.5">
                  {[
                    { label: "My Profile", href: "/dashboard/profile", icon: TrendingUp },
                    { label: "My Submissions", href: "/dashboard/submissions", icon: Layout },
                    { label: "My Favorites", href: "/dashboard/favorites", icon: Star },
                  ].map(({ label, href, icon: Icon }) => (
                    <Link key={href} href={href}>
                      <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-gray-50 transition-colors group cursor-pointer">
                        <Icon className="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors" />
                        <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                          {label}
                        </span>
                        <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-gray-400 ml-auto" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </FadeTile>
          </div>
        </div>
      </div>
    </div>
    </>
  );
};

export default UserDashboard;
