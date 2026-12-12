"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useAuth } from "@/hooks/useAuth";
import {
  Trophy,
  Layout,
  Bell,
  Star,
  TrendingUp,
  ArrowRight,
  Calendar,
  ChevronRight,
  Sparkles,
  Award,
  LayoutTemplate,
  FileText,
  ShieldCheck,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";

// Components
import MyCompetitionsCard from "./profile-widgets/MyCompetitionsCard";
import CalendarCard from "./profile-widgets/CalendarCard";
import NotificationsCard from "./profile-widgets/NotificationsCard";
import MyCertificatesCard from "./profile-widgets/MyCertificatesCard";

// API
import { fetchUserByEmail, fetchMyRegistrations } from "@/hooks/api";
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
    endDate: "2026-11-20T23:59:59+05:30",
    resultDate: "2027-01-31T23:59:59+05:30",
    submissionLink: "https://forms.gle/HU6abofnGRpLmepC9",
  },
];

const FadeTile = ({ children, className = "", delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.3, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
    className={className}
  >
    {children}
  </motion.div>
);

const QuickStat = ({ icon: Icon, label, value, color, accentColor, delay, loading }) => (
  <FadeTile delay={delay} className="group">
    <div
      className="relative bg-white rounded-2xl border border-gray-100 p-4 sm:p-5 overflow-hidden hover:shadow-md hover:-translate-y-0.5 transition-all duration-300 cursor-default"
      style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
    >
      <div
        className="absolute top-0 right-0 w-20 h-20 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(circle, ${accentColor}20 0%, transparent 70%)` }}
      />
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-white mb-3 group-hover:scale-105 transition-transform duration-200 ${color}`}>
        <Icon size={18} />
      </div>
      {loading ? (
        <div className="h-7 w-12 bg-gray-100 rounded-lg animate-pulse mb-1" />
      ) : (
        <p className="text-2xl font-black text-gray-900 tabular-nums">{value}</p>
      )}
      <p className="text-xs text-gray-500 font-medium mt-0.5">{label}</p>
    </div>
  </FadeTile>
);

const UserDashboard = () => {
  const { user: authUser, loading: authLoading } = useAuth();
  const [userData, setUserData] = useState(null);
  const [competitions, setCompetitions] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [userRegistration, setUserRegistration] = useState({});
  const [certificates, setCertificates] = useState([]);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (authLoading || !authUser?.email) {
        if (!authLoading) setDataLoading(false);
        return;
      }

      // Immediately hydrate userData from authUser so shell & profile meter render at 0ms
      setUserData((prev) => prev || authUser);

      try {
        const token =
          typeof window !== "undefined"
            ? localStorage.getItem("jwtToken") || sessionStorage.getItem("jwtToken")
            : null;
        const authHeaders =
          token && token !== "undefined" && token !== "null"
            ? { Authorization: `Bearer ${token}` }
            : {};

        const [fetchedUserData, dbNotifications, dbRegistrations, certsResponse] =
          await Promise.all([
            fetchUserByEmail(authUser.email).catch(() => authUser),
            fetchUserNotificationsLocal(authUser.email).catch(() => []),
            fetchMyRegistrations(authUser.email).catch(() => []),
            fetch(`/api/user-certificates?email=${encodeURIComponent(authUser.email)}`, {
              headers: authHeaders,
            })
              .then((res) => res.json())
              .catch(() => ({ certificates: [] })),
          ]);

        if (fetchedUserData) setUserData(fetchedUserData);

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
              const comp = reg.competitionId;
              const matchedHardcoded = hardcodedCompetitions.find(
                (c) =>
                  c._id === comp._id ||
                  c.slug === comp.slug ||
                  c.name?.toLowerCase() === (comp.name || "").toLowerCase()
              );

              const mergedComp = {
                ...comp,
                submissionLink:
                  comp.submissionLink ||
                  matchedHardcoded?.submissionLink ||
                  "https://forms.gle/HU6abofnGRpLmepC9",
                endDate:
                  comp.endDate ||
                  matchedHardcoded?.endDate ||
                  "2026-11-20T23:59:59+05:30",
              };

              dbComps.push(mergedComp);
              if (reg.competitionId._id) regMap[reg.competitionId._id] = reg.registrationData;
              if (reg.competitionId.slug) regMap[reg.competitionId.slug] = reg.registrationData;
              if (reg.competitionId.name) regMap[reg.competitionId.name] = reg.registrationData;
            }
          });
        }

        setCompetitions(dbComps);
        setUserRegistration(regMap);
      } catch (error) {
        console.error("Dashboard load error:", error);
      } finally {
        setDataLoading(false);
      }
    };

    fetchDashboardData();
  }, [authUser, authLoading]);

  // Lighter 60s notification refresh
  useEffect(() => {
    if (!authLoading && authUser?.email) {
      const id = setInterval(async () => {
        try {
          const latest = await fetchUserNotificationsLocal(authUser.email);
          latest.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
          setNotifications(latest);
        } catch {}
      }, 60000);
      return () => clearInterval(id);
    }
  }, [authLoading, authUser]);

  const profileCompletion = useMemo(() => {
    const u = userData || authUser || {};
    const fields = [
      u.firstName,
      u.lastName,
      u.username,
      u.professionalTitle,
      u.currentLocation,
      u.bio,
      u.nameOfOrganisation,
      u.phoneNumber,
    ];
    const filled = fields.filter((f) => Boolean(String(f || "").trim())).length;
    return Math.round((filled / fields.length) * 100);
  }, [userData, authUser]);

  const activeUser = userData || authUser || {};
  const firstName = activeUser.firstName || activeUser.email?.split("@")[0] || "there";
  const isMember = activeUser.role === "member";

  const activeProjectsCount = competitions.filter((c) => {
    if (!c.endDate) return true;
    return new Date(c.endDate) > new Date();
  }).length;

  const favoritesCount =
    (activeUser.savedBlogPosts?.length || 0) + (activeUser.savedTools?.length || 0);

  const unreadNotifCount = notifications.length;

  const today = new Date().toLocaleDateString(undefined, {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen w-full bg-[#f5f5f7] font-sans">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-8 py-6 sm:py-8 space-y-6">
        {/* ── HERO HEADER ── */}
        <FadeTile delay={0}>
          <div
            data-tour-id="dashboard-hero"
            className="relative bg-gradient-to-br from-[#1d1d1f] via-[#24262d] to-[#0071e3] rounded-3xl overflow-hidden px-6 py-7 sm:px-8 sm:py-9"
          >
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 50%, white 1.5px, transparent 1.5px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
                backgroundSize: "40px 40px, 25px 25px",
              }}
            />
            <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
            <div className="absolute bottom-0 left-1/3 w-40 h-40 bg-indigo-400/15 rounded-full blur-2xl" />

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div>
                <div className="flex items-center gap-2 mb-2 flex-wrap">
                  <div className="w-5 h-5 rounded-md bg-blue-400/30 flex items-center justify-center">
                    <Sparkles className="w-3 h-3 text-blue-300" />
                  </div>
                  <span className="text-blue-300/80 text-xs font-semibold tracking-widest uppercase">
                    {today}
                  </span>
                  {isMember && (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-purple-500/25 border border-purple-400/30 text-purple-200 text-[10px] font-bold uppercase tracking-wider">
                      <ShieldCheck className="w-3 h-3" /> Member
                    </span>
                  )}
                </div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
                  Welcome back, <span className="text-blue-300">{firstName}</span>
                </h1>
                <p className="text-white/60 mt-1.5 font-medium text-xs sm:text-sm max-w-xl">
                  Track your competitions, certificates, portfolio, and notifications in one place.
                </p>
              </div>

              <div className="flex items-center gap-2.5 flex-wrap">
                <button
                  onClick={() => {
                    if (typeof window !== "undefined") {
                      window.dispatchEvent(new Event("startGlobalTour"));
                    }
                  }}
                  className="flex items-center gap-1.5 bg-white/10 hover:bg-white/15 border border-white/15 text-white/80 hover:text-white text-xs font-semibold px-3.5 py-2.5 rounded-2xl backdrop-blur-sm transition-all cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
                  Take Tour
                </button>
                <Link href="/dashboard/portfolio">
                  <div className="flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-2xl backdrop-blur-sm transition-colors cursor-pointer">
                    <LayoutTemplate className="w-4 h-4 text-emerald-300" />
                    My Portfolio
                  </div>
                </Link>
                <Link href="/competitions">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-2 bg-white text-gray-900 hover:bg-blue-50 text-xs sm:text-sm font-bold px-4 py-2.5 rounded-2xl transition-colors cursor-pointer shadow-sm"
                  >
                    <Trophy className="w-4 h-4 text-blue-600" />
                    Browse Competitions
                    <ArrowRight className="w-4 h-4 text-gray-500" />
                  </motion.div>
                </Link>
              </div>
            </div>
          </div>
        </FadeTile>

        {/* ── MEMBER EDITORIAL STUDIO BANNER (for Member role) ── */}
        {isMember && (
          <FadeTile delay={0.05}>
            <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-4 sm:p-5 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm font-bold">Member Editorial Workspace</p>
                  <p className="text-xs text-purple-100">
                    Publish articles, manage authors, or open the Member Console.
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                <Link
                  href="/dashboard/add-blog"
                  className="px-3.5 py-2 rounded-xl bg-white text-purple-700 text-xs font-bold hover:bg-purple-50 transition-colors"
                >
                  Write Blog Post
                </Link>
                <Link
                  href="/admin/dashboard"
                  className="px-3.5 py-2 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs font-bold transition-colors"
                >
                  Open Member Console →
                </Link>
              </div>
            </div>
          </FadeTile>
        )}

        {/* ── QUICK STATS ROW ── */}
        <div data-tour-id="stats-row" className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <QuickStat
            icon={Layout}
            label="Active Competitions"
            value={activeProjectsCount}
            color="bg-gradient-to-br from-[#0071e3] to-[#34aadc]"
            accentColor="#0071e3"
            delay={0.05}
            loading={dataLoading}
          />
          <QuickStat
            icon={Trophy}
            label="Total Entered"
            value={competitions.length}
            color="bg-gradient-to-br from-[#ff9500] to-[#ffcc02]"
            accentColor="#ff9500"
            delay={0.1}
            loading={dataLoading}
          />
          <QuickStat
            icon={Award}
            label="Certificates"
            value={certificates.length}
            color="bg-gradient-to-br from-[#34c759] to-[#30d158]"
            accentColor="#34c759"
            delay={0.15}
            loading={dataLoading}
          />
          <QuickStat
            icon={Star}
            label="Saved Favorites"
            value={favoritesCount}
            color="bg-gradient-to-br from-[#af52de] to-[#bf5af2]"
            accentColor="#af52de"
            delay={0.2}
            loading={dataLoading}
          />
        </div>

        {/* ── PROFILE COMPLETION BAR (if < 100%) ── */}
        {profileCompletion < 100 && (
          <FadeTile delay={0.12}>
            <div className="bg-white rounded-2xl border border-gray-100 p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-bold text-gray-900">
                      Profile Completion
                    </span>
                  </div>
                  <span className="text-xs font-black text-blue-600 tabular-nums">
                    {profileCompletion}%
                  </span>
                </div>
                <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full transition-all duration-500"
                    style={{ width: `${profileCompletion}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500">
                  Complete your profile to unlock your public architect portfolio and speed up competition registrations.
                </p>
              </div>
              <Link
                href="/dashboard/profile?edit=true"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-gray-900 hover:bg-black text-white text-xs font-bold rounded-xl transition-colors flex-shrink-0"
              >
                Complete Profile
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </FadeTile>
        )}

        {/* ── MAIN BENTO GRID ── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* LEFT: Competitions & Certificates */}
          <FadeTile delay={0.15} className="lg:col-span-2 flex flex-col gap-6">
            <div
              data-tour-id="competitions-card"
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
              style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
            >
              <div className="px-5 sm:px-6 py-4 sm:py-5 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#0071e3] to-[#34aadc] flex items-center justify-center">
                    <Trophy className="text-white" size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">My Competitions</h3>
                    <p className="text-xs text-gray-400 font-medium">Track your entries & submission links</p>
                  </div>
                </div>
                <Link href="/competitions">
                  <button className="flex items-center gap-1 text-xs text-blue-600 font-semibold hover:text-blue-700 transition-colors">
                    Browse <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </Link>
              </div>

              <div className="p-5 sm:p-6">
                {dataLoading ? (
                  <div className="space-y-3">
                    <div className="h-20 bg-gray-100 rounded-xl animate-pulse" />
                    <div className="h-20 bg-gray-100 rounded-xl animate-pulse" />
                  </div>
                ) : (
                  <MyCompetitionsCard
                    competitions={competitions}
                    registrationsMap={userRegistration}
                  />
                )}
              </div>
            </div>

            <div
              data-tour-id="certificates-card"
              className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
              style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
            >
              <div className="px-5 sm:px-6 py-4 sm:py-5 border-b border-gray-100 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#8b5cf6] to-[#a78bfa] flex items-center justify-center">
                    <Award className="text-white" size={18} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-base">My Certificates</h3>
                    <p className="text-xs text-gray-400 font-medium">Your achievements & awards</p>
                  </div>
                </div>
                <Link href="/competitions/get-certificate">
                  <button className="flex items-center gap-1 text-xs text-purple-600 font-semibold hover:text-purple-700 transition-colors">
                    Verify <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </Link>
              </div>

              <div className="p-5 sm:p-6">
                {dataLoading ? (
                  <div className="h-20 bg-gray-100 rounded-xl animate-pulse" />
                ) : (
                  <MyCertificatesCard certificates={certificates} />
                )}
              </div>
            </div>
          </FadeTile>

          {/* RIGHT: Sidebar cards */}
          <div data-tour-id="notifications-card" className="flex flex-col gap-6 lg:sticky lg:top-6">
            <FadeTile delay={0.2}>
              <div
                className="bg-white rounded-2xl border border-gray-100 overflow-hidden"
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

            <FadeTile delay={0.3}>
              <div
                data-tour-id="quick-links"
                className="bg-white rounded-2xl border border-gray-100 p-5"
                style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
              >
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-3">
                  Quick Links
                </p>
                <div className="space-y-1.5">
                  {[
                    { label: "My Profile", href: "/dashboard/profile", icon: TrendingUp },
                    { label: "My Portfolio", href: "/dashboard/portfolio", icon: LayoutTemplate },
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
  );
};

export default UserDashboard;
