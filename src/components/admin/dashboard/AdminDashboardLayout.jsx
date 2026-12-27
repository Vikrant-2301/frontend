// src/components/admin/dashboard/AdminDashboardLayout.jsx
"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import { toast } from "sonner";
import {
  fetchUsers,
  deleteUser,
  fetchCourses,
  addCourse,
  updateCourse,
  deleteCourse,
  fetchPosts,
  deletePost,
  fetchCertifications,
  addCertification,
  updateCertification,
  deleteCertification,
  fetchSheetRegistrations,
  fetchUserByEmail,
  fetchAdminBlogs,
  createBlog,
  updateBlog,
  deleteBlog,
  fetchAuthors,
  addAuthor,
  updateAuthor,
  deleteAuthor,
  fetchAuthorById,
  fetchAllCompetitions,
  addCompetition,
  updateCompetition,
  deleteCompetition,
  fetchAdminRegistrationsDB,
  fetchBackendHealth,
} from "@/hooks/api";

import {
  fetchAdminContacts,
  deleteAdminContact,
  fetchAdminSubscribers,
  deleteAdminSubscriber,
  fetchAdminNotifications,
  createNotification,
  deleteNotification,
  fetchPendingBlogs,
  deletePendingBlog,
  createPendingBlog,
  fetchAdminMentors,
  fetchAdminLegacyUsers,
  fetchCompetitionPolls,
  deleteCompetitionPoll,
} from "@/hooks/adminLocalApi";

import AdminSidebar, { MobileBottomNav, MobileNavDrawer } from "@/components/admin/dashboard/AdminSidebar";
import UsersTable from "@/components/admin/tables/UsersTable";
import RegistrationsTable from "@/components/admin/tables/RegistrationsTable";
import MentorsTable from "@/components/admin/tables/MentorsTable";
import CoursesTable from "@/components/admin/tables/CoursesTable";
import PostsTable from "@/components/admin/tables/PostsTable";
import CertificationsTable from "@/components/admin/tables/CertificationsTable";
import CompetitionsTable from "@/components/admin/tables/CompetitionsTable";
import TeamMembersModal from "@/components/admin/modals/TeamMembersModal";
import AddCourseModal from "@/components/admin/modals/AddCourseModal";
import AddCertificationModal from "@/components/admin/modals/AddCertificationModal";
import AddCompetitionModal from "@/components/admin/modals/AddCompetitionModal";
import ProfileHeader from "@/components/dashboard/profile-widgets/ProfileHeader";
import DetailedInfoCard from "@/components/dashboard/profile-widgets/DetailedInfoCard";
import EditProfileModal from "@/components/dashboard/profile-widgets/EditProfileModal";
import SecurityPanel from "@/components/dashboard/SecurityPanel";
import BlogTable from "@/components/admin/tables/BlogTable";
import AddBlogModal from "@/components/admin/modals/AddBlogModal";
import AuthorsTable from "@/components/admin/tables/AuthorsTable";
import AddAuthorModal from "@/components/admin/modals/AddAuthorModal";
import ViewAuthorModal from "@/components/admin/modals/ViewAuthorModal";
import {
  SparklineMini,
  UserGrowthAreaChart,
  UserRolePieChart,
  ContentStatusPieChart,
  CompetitionRegistrationsBarChart,
  PlatformEcosystemBarChart,
  RegistrationTypePieChart,
  SupportTicketsPieChart,
} from "../charts/SampleCharts";
import {
  AdminCalendarWidget,
  AdminRemindersWidget,
  AdminNotificationsWidget,
} from "./AdminOverviewWidgets";
import ContactsTable from "../tables/ContactsTable";
import NewsletterTable from "../tables/NewsletterTable";
import NotificationsTable from "../tables/NotificationsTable";
import PollResponsesTable from "../tables/PollResponsesTable";
import WallpapersTable from "../tables/WallpapersTable";
import AddNotificationModal from "../modals/AddNotificationModal";
import AdminVotingPage from "@/app/admin/dashboard/voting/page";
import GlobalSettingsCard from "@/components/dashboard/GlobalSettingsCard";

import {
  Loader2,
  Users,
  BadgeCheck,
  MoreHorizontal,
  Newspaper,
  MessageSquare,
  Bell,
  Activity,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Trophy,
  Check,
  X,
  ArrowUpRight,
  PieChart as PieChartIcon,
  BarChart3,
  TrendingUp,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

// ── Helpers ────────────────────────────────────────────────────────────────────
const parseLegacyDate = (raw, fallback) => {
  if (!raw) return fallback;
  const s = String(raw).trim();
  const m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/);
  if (m) {
    const [, dd, mm, yyyy, hh = "0", min = "0", ss = "0"] = m;
    const d = new Date(Number(yyyy), Number(mm) - 1, Number(dd), Number(hh), Number(min), Number(ss));
    if (!Number.isNaN(d.getTime())) return d.toISOString();
  }
  const parsed = new Date(s);
  return Number.isNaN(parsed.getTime()) ? fallback : parsed.toISOString();
};

const normalizeDbRegistrations = (dbRegsVal) => {
  const allDbRegs = (Array.isArray(dbRegsVal) ? dbRegsVal : []).map((reg) => {
    const d = reg.registrationData || {};
    const getVal = (keys) => {
      for (const k of keys) {
        if (d[k]) return d[k];
        const foundKey = Object.keys(d).find((dk) => dk.toLowerCase() === k.toLowerCase());
        if (foundKey) return d[foundKey];
      }
      return "N/A";
    };

    const rawCompName = reg.competitionId?.name || getVal(["Competition Name", "Competition"]);
    const compName = rawCompName && rawCompName !== "N/A" ? rawCompName : "Legacy / Unlinked";
    const compSlug =
      reg.competitionId?.slug ||
      (reg.competitionId?._id ? String(reg.competitionId._id) : null) ||
      compName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") ||
      "legacy-unlinked";

    return {
      _id: reg._id,
      fullName:
        getVal(["Name", "Participant Name", "Full Name", "Name of the Participant"]) !== "N/A"
          ? getVal(["Name", "Participant Name", "Full Name", "Name of the Participant"])
          : reg.userEmail?.split("@")[0] || "Unknown",
      email: reg.userEmail || getVal(["Email", "Email Address"]),
      phoneNumber: getVal(["Phone", "Phone Number", "Mobile", "Contact", "PHONE.NO."]),
      collegeName: getVal(["College", "Institute", "University", "College Name", "Name of the College / University"]),
      course: getVal(["Course", "Degree", "Program"]),
      academicYear: getVal(["Year", "Academic Year", "Batch"]),
      nationality: getVal(["Nationality", "Country"]),
      paymentId: getVal(["Payment ID", "Transaction ID", "Payment Reference Number", "PAYMENT ID"]),
      archicode: d.archicode || null,
      registrationType: "individual",
      teamMembers: [],
      raw: d,
      createdAt: reg.createdAt,
      competitionSlug: compSlug,
      competitionName: compName,
    };
  });

  const groupedRegs = {};
  const individualRegs = [];

  allDbRegs.forEach((reg) => {
    if (reg.paymentId && reg.paymentId !== "N/A") {
      const groupKey = `${reg.competitionSlug || "other"}::${reg.paymentId}`;
      if (!groupedRegs[groupKey]) groupedRegs[groupKey] = [];
      groupedRegs[groupKey].push(reg);
    } else {
      individualRegs.push(reg);
    }
  });

  return [
    ...individualRegs,
    ...Object.values(groupedRegs).map((group) => {
      if (group.length === 1) return group[0];
      const mainReg = { ...group[0] };
      mainReg.registrationType = "team";
      mainReg.teamMembers = group.map((m) => ({
        name: m.fullName,
        email: m.email,
        phone: m.phoneNumber,
        college: m.collegeName,
        role: "Member",
      }));
      return mainReg;
    }),
  ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
};

const combineUsersAndLegacy = (users, legacyUsers) => {
  const safeUsers = Array.isArray(users) ? users : [];
  const activeEmails = new Set(
    safeUsers.map((u) => String(u.email || "").toLowerCase().trim())
  );
  const mappedLegacy = (Array.isArray(legacyUsers) ? legacyUsers : [])
    .filter((lu) => lu.email && !activeEmails.has(lu.email.toLowerCase().trim()))
    .map((lu) => {
      const parts = String(lu.fullName || "").trim().split(/\s+/);
      return {
        _id: lu._id,
        firstName: parts[0] || lu.email.split("@")[0],
        lastName: parts.slice(1).join(" "),
        email: lu.email,
        username: lu.username !== "N/A" ? lu.username : undefined,
        phoneNumber: lu.phoneNumber !== "N/A" ? lu.phoneNumber : "",
        role: lu.role || "user",
        currentLocation: lu.currentLocation !== "N/A" ? lu.currentLocation : "",
        professionalTitle: lu.professionalTitle !== "N/A" ? lu.professionalTitle : "",
        nameOfOrganisation: lu.organization !== "N/A" ? lu.organization : "",
        createdAt: parseLegacyDate(lu.registeredAt, lu.createdAt || new Date().toISOString()),
        isLegacyUser: true,
      };
    });
  return [...safeUsers, ...mappedLegacy];
};

// ── Content Area ───────────────────────────────────────────────────────────────
const AdminContentArea = ({
  currentView,
  data,
  handlers,
  viewLoading,
  role,
  refreshCurrentView,
  health,
}) => {
  const [regSource, setRegSource] = useState("all-db");

  switch (currentView) {
    case "users":
      return (
        <UsersTable
          usersData={data.users}
          handleDeleteUser={handlers.handleDeleteUser}
          loading={viewLoading && data.users.length === 0}
          isAdmin={role === "admin"}
          fetchData={refreshCurrentView}
        />
      );
    case "competitions":
      return (
        <CompetitionsTable
          competitions={data.competitions}
          onAdd={handlers.handleOpenAddCompetitionModal}
          onEdit={handlers.handleOpenEditCompetitionModal}
          onDelete={handlers.handleDeleteCompetition}
          loading={viewLoading && data.competitions.length === 0}
        />
      );
    case "registrations": {
      const uniqueDbCompetitions = Array.from(
        new Map(
          (data.dbRegistrations || [])
            .filter((r) => r.competitionSlug && r.competitionName)
            .map((r) => [r.competitionSlug, { slug: r.competitionSlug, name: r.competitionName }])
        ).values()
      );
      const selectedDbComp = uniqueDbCompetitions.find((c) => c.slug === regSource);
      const activeRegData =
        regSource === "all-db"
          ? data.dbRegistrations || []
          : regSource === "sheets"
          ? data.registrations || []
          : (data.dbRegistrations || []).filter((r) => r.competitionSlug === regSource);

      return (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={() => setRegSource("all-db")}
                className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
                  regSource === "all-db"
                    ? "bg-gray-900 text-white shadow-sm"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                All Database ({(data.dbRegistrations || []).length})
              </button>
              {uniqueDbCompetitions.map((comp) => {
                const count = (data.dbRegistrations || []).filter(
                  (r) => r.competitionSlug === comp.slug
                ).length;
                return (
                  <button
                    key={comp.slug}
                    onClick={() => setRegSource(comp.slug)}
                    className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
                      regSource === comp.slug
                        ? "bg-gray-900 text-white shadow-sm"
                        : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                    }`}
                  >
                    {comp.name} ({count})
                  </button>
                );
              })}
              <button
                onClick={() => setRegSource("sheets")}
                className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all ${
                  regSource === "sheets"
                    ? "bg-gray-900 text-white shadow-sm"
                    : "text-gray-500 hover:text-gray-900 hover:bg-gray-100"
                }`}
              >
                Google Sheets / Failed ({(data.registrations || []).length})
              </button>
            </div>
            <span className="text-[11px] font-semibold text-gray-400">
              {regSource === "all-db"
                ? "MongoDB Live Registrations"
                : regSource === "sheets"
                ? "Legacy Google Sheets & Failed Attempts"
                : selectedDbComp?.name}
            </span>
          </div>
          <RegistrationsTable
            registrationsData={activeRegData}
            onViewTeam={handlers.handleViewTeam}
            loading={viewLoading && activeRegData.length === 0}
          />
        </div>
      );
    }
    case "mentors":
      return (
        <MentorsTable
          mentorsData={data.mentors}
          loading={viewLoading && data.mentors.length === 0}
          refreshData={refreshCurrentView}
        />
      );
    case "courses":
      return (
        <CoursesTable
          coursesData={data.courses}
          handleDeleteCourse={handlers.handleDeleteCourse}
          handleEditCourse={handlers.handleOpenEditCourseModal}
          handleAddCourse={handlers.handleOpenAddCourseModal}
          loading={viewLoading && data.courses.length === 0}
        />
      );
    case "posts":
      return (
        <PostsTable
          postsData={data.posts}
          handleDeletePost={handlers.handleDeletePost}
          loading={viewLoading && data.posts.length === 0}
        />
      );
    case "blog":
      return (
        <BlogTable
          blogsData={data.blogs}
          onAdd={
            ["admin", "member"].includes(role) ? handlers.handleOpenAddBlogModal : undefined
          }
          onEdit={
            ["admin", "member"].includes(role) ? handlers.handleOpenEditBlogModal : undefined
          }
          onDelete={role === "admin" ? handlers.handleDeleteBlog : undefined}
          onApprove={role === "admin" ? handlers.handleApproveBlog : undefined}
          onReject={role === "admin" ? handlers.handleRejectBlog : undefined}
          loading={viewLoading && data.blogs.length === 0}
        />
      );
    case "authors":
      return (
        <AuthorsTable
          authorsData={data.authors}
          onAdd={
            ["admin", "member"].includes(role) ? handlers.handleOpenAddAuthorModal : undefined
          }
          onEdit={
            ["admin", "member"].includes(role) ? handlers.handleOpenEditAuthorModal : undefined
          }
          onDelete={role === "admin" ? handlers.handleDeleteAuthor : undefined}
          onView={handlers.handleViewAuthor}
        />
      );
    case "certifications":
      return (
        <CertificationsTable
          certificationsData={data.certifications}
          handleDeleteCertification={handlers.handleDeleteCertification}
          handleAddCertification={handlers.handleOpenAddCertificationModal}
          handleEditCertification={handlers.handleOpenEditCertificationModal}
          fetchCertifications={refreshCurrentView}
          loading={viewLoading && data.certifications.length === 0}
        />
      );
    case "contacts":
      return (
        <ContactsTable
          data={data.contacts}
          onDelete={handlers.handleDeleteContact}
          refreshData={refreshCurrentView}
          loading={viewLoading && data.contacts.length === 0}
        />
      );
    case "newsletter":
      return (
        <NewsletterTable
          data={data.subscribers}
          onDelete={handlers.handleDeleteSubscriber}
          refreshData={refreshCurrentView}
        />
      );
    case "notifications":
      return (
        <NotificationsTable
          data={data.notifications}
          onAdd={handlers.handleOpenAddNotificationModal}
          onDelete={handlers.handleDeleteNotification}
        />
      );
    case "polls":
      return (
        <PollResponsesTable
          pollData={data.polls}
          onDelete={handlers.handleDeletePoll}
          loading={viewLoading && !(data.polls?.responses?.length)}
        />
      );
    case "profile":
      return (
        <div className="space-y-4">
          {data.adminProfile ? (
            <>
              <ProfileHeader user={data.adminProfile} onEdit={handlers.handleOpenEditProfileModal} />
              <DetailedInfoCard
                user={data.adminProfile}
                onEdit={handlers.handleOpenEditProfileModal}
              />
            </>
          ) : (
            <div className="h-48 bg-white rounded-lg animate-pulse border border-[#E5E5E0]" />
          )}
        </div>
      );
    case "voting":
      return <AdminVotingPage />;
    case "wallpapers":
      return <WallpapersTable />;
    case "settings":
      return <SecurityPanel />;
    case "home":
    default:
      return (
        <AdminHomeDashboard
          loading={viewLoading}
          role={role}
          data={data}
          handlers={handlers}
          health={health}
          onRefresh={refreshCurrentView}
          onNavigate={(view) => handlers.__setView && handlers.__setView(view)}
        />
      );
  }
};

// ── System Health Row ──────────────────────────────────────────────────────────
const HealthItem = ({ label, status, detail }) => (
  <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
    <div className="flex items-center gap-2 min-w-0">
      {status === "ok" ? (
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
      ) : (
        <AlertTriangle className="w-3.5 h-3.5 text-amber-500 flex-shrink-0" />
      )}
      <span className="text-xs font-medium text-gray-700 truncate">{label}</span>
    </div>
    <span
      className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${
        status === "ok"
          ? "bg-emerald-50 text-emerald-700"
          : "bg-amber-50 text-amber-700"
      }`}
    >
      {detail}
    </span>
  </div>
);

// ── Redesigned Bento Overview Dashboard ────────────────────────────────────────
const AdminHomeDashboard = ({
  loading,
  role,
  data,
  handlers,
  health,
  onRefresh,
  onNavigate,
}) => {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const recentUsers = (data.users || []).slice(0, 5);
  const recentMessages = (data.contacts || []).slice(0, 4);
  const pendingBlogList = (data.blogs || []).filter((b) => b.status === "pending");
  const openMessagesCount = (data.contacts || []).filter(
    (c) => c.status?.toLowerCase() === "open"
  ).length;
  const activeUsersCount = (data.users || []).filter((u) => !u.isLegacyUser).length;
  const teamRegsCount = (data.dbRegistrations || []).filter(
    (r) => r.registrationType === "team"
  ).length;

  const isBackendHealthy = health?.status === "ok";
  const isDbConnected = health?.database === "connected" || (isBackendHealthy && !health?.database);

  const kpiCards = [
    {
      title: "Total users",
      value: data.users?.length || 0,
      sub: `${activeUsersCount} active accounts`,
      icon: Users,
      color: "#1D4ED8",
      bg: "bg-[#1D4ED8]/10 text-[#1D4ED8]",
      view: role === "admin" ? "users" : "profile",
      spark: [{ v: 12 }, { v: 18 }, { v: 16 }, { v: 24 }, { v: 29 }, { v: data.users?.length || 32 }],
    },
    {
      title: "Registrations",
      value: data.dbRegistrations?.length || data.registrations?.length || 0,
      sub: `${teamRegsCount} team entries`,
      icon: BadgeCheck,
      color: "#0D9488",
      bg: "bg-[#0D9488]/10 text-[#0D9488]",
      view: role === "admin" ? "registrations" : "home",
      spark: [{ v: 4 }, { v: 9 }, { v: 7 }, { v: 14 }, { v: 18 }, { v: data.dbRegistrations?.length || 20 }],
    },
    {
      title: "Blog & editorial",
      value: data.blogs?.length || 0,
      sub: `${pendingBlogList.length} pending review`,
      icon: Newspaper,
      color: "#D97706",
      bg: "bg-[#D97706]/10 text-[#D97706]",
      view: "blog",
      spark: [{ v: 3 }, { v: 5 }, { v: 4 }, { v: 8 }, { v: 7 }, { v: data.blogs?.length || 10 }],
    },
    {
      title: "Audience & support",
      value: (data.subscribers?.length || 0) + (data.contacts?.length || 0),
      sub: `${openMessagesCount} open tickets`,
      icon: MessageSquare,
      color: "#4F46E5",
      bg: "bg-[#4F46E5]/10 text-[#4F46E5]",
      view: role === "admin" ? "contacts" : "home",
      spark: [{ v: 6 }, { v: 8 }, { v: 11 }, { v: 10 }, { v: 15 }, { v: (data.subscribers?.length || 0) + 12 }],
    },
  ];

  return (
    <div className="space-y-4 w-full min-w-0">
      {/* Studio Overview Header */}
      <div className="bg-white rounded-lg border border-[#E5E5E0] px-5 py-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h1 className="text-[#111315] text-xl font-semibold tracking-tight truncate">
              {greeting}, {role === "admin" ? "Admin" : "Member"}
            </h1>
            <span className="text-[11px] px-2 py-0.5 rounded bg-[#F7F7F5] border border-[#E5E5E0] text-[#5C626B] font-medium capitalize">
              {role}
            </span>
          </div>
          <p className="text-xs text-[#5C626B] mt-0.5">
            Live platform metrics, editorial queues, schedules, and module controls.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
          <div
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border text-xs font-medium ${
              isBackendHealthy
                ? "bg-emerald-50 border-emerald-200 text-[#0D9488]"
                : "bg-amber-50 border-amber-200 text-[#D97706]"
            }`}
          >
            <span className={`w-1.5 h-1.5 rounded-full ${isBackendHealthy ? "bg-[#0D9488]" : "bg-[#D97706]"}`} />
            {isBackendHealthy ? `API live (${health?.latencyMs || "—"} ms)` : "Checking API"}
          </div>

          {pendingBlogList.length > 0 && (
            <button
              onClick={() => onNavigate("blog")}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-amber-50 border border-amber-200 text-[#D97706] text-xs font-medium hover:bg-amber-100 transition-colors"
            >
              <Bell className="w-3.5 h-3.5" />
              {pendingBlogList.length} pending
            </button>
          )}

          <button
            onClick={onRefresh}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#111315] hover:bg-black text-white text-xs font-medium transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Row 1: 4 Sparkline KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
        {kpiCards.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <button
              key={kpi.title}
              onClick={() => onNavigate(kpi.view)}
              className="bg-white rounded-lg border border-[#E5E5E0] hover:border-[#1D4ED8]/40 p-4 text-left transition-colors flex items-center justify-between gap-3 min-w-0"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-2">
                  <div className={`w-6 h-6 rounded flex items-center justify-center ${kpi.bg}`}>
                    <Icon className="w-3.5 h-3.5" />
                  </div>
                  <span className="text-xs font-medium text-[#5C626B] truncate">
                    {kpi.title}
                  </span>
                </div>
                <p className="text-2xl font-bold text-[#111315] tabular-nums leading-none">
                  {kpi.value}
                </p>
                <p className="text-xs text-[#5C626B] mt-1.5 truncate">
                  {kpi.sub}
                </p>
              </div>
              <SparklineMini data={kpi.spark} color={kpi.color} id={kpi.title.replace(/[^a-zA-Z0-9]/g, "")} />
            </button>
          );
        })}
      </div>

      {/* Row 2: Area Chart + 2 Donut Pie Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-4">
        <div className="md:col-span-2 xl:col-span-6 bg-white rounded-lg border border-[#E5E5E0] p-4 sm:p-5 min-w-0">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-[14px] font-semibold text-[#111315] flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-[#1D4ED8]" />
                User growth velocity
              </h3>
              <p className="text-xs text-[#5C626B]">6-month active and legacy signups</p>
            </div>
            <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#F7F7F5] border border-[#E5E5E0] text-[#111315] tabular-nums">
              {data.users?.length || 0} total
            </span>
          </div>
          <UserGrowthAreaChart users={data.users} />
        </div>

        <div className="xl:col-span-3 bg-white rounded-lg border border-[#E5E5E0] p-4 sm:p-5 min-w-0">
          <div className="mb-2">
            <h3 className="text-[14px] font-semibold text-[#111315] flex items-center gap-1.5">
              <PieChartIcon className="w-4 h-4 text-[#4F46E5]" />
              Role distribution
            </h3>
            <p className="text-xs text-[#5C626B]">Users, members, and admins</p>
          </div>
          <UserRolePieChart users={data.users} />
        </div>

        <div className="xl:col-span-3 bg-white rounded-lg border border-[#E5E5E0] p-4 sm:p-5 min-w-0">
          <div className="mb-2">
            <h3 className="text-[14px] font-semibold text-[#111315] flex items-center gap-1.5">
              <PieChartIcon className="w-4 h-4 text-[#0D9488]" />
              Editorial pipeline
            </h3>
            <p className="text-xs text-[#5C626B]">Published, pending, and draft</p>
          </div>
          <ContentStatusPieChart blogs={data.blogs} />
        </div>
      </div>

      {/* Row 3: Bar Charts + Live System Telemetry */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-5 bg-white rounded-lg border border-[#E5E5E0] p-4 sm:p-5 min-w-0">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-[14px] font-semibold text-[#111315] flex items-center gap-1.5">
                <Trophy className="w-4 h-4 text-[#D97706]" />
                Registrations by competition
              </h3>
              <p className="text-xs text-[#5C626B]">Top competitions by entry volume</p>
            </div>
            {role === "admin" && (
              <button
                onClick={() => onNavigate("registrations")}
                className="text-xs font-medium text-[#1D4ED8] hover:underline"
              >
                View all
              </button>
            )}
          </div>
          <CompetitionRegistrationsBarChart dbRegistrations={data.dbRegistrations} />
        </div>

        <div className="xl:col-span-4 bg-white rounded-lg border border-[#E5E5E0] p-4 sm:p-5 min-w-0">
          <div className="mb-3">
            <h3 className="text-[14px] font-semibold text-[#111315] flex items-center gap-1.5">
              <BarChart3 className="w-4 h-4 text-[#1D4ED8]" />
              Platform ecosystem
            </h3>
            <p className="text-xs text-[#5C626B]">Programs, certificates, and community records</p>
          </div>
          <PlatformEcosystemBarChart
            competitions={data.competitions}
            certifications={data.certifications}
            courses={data.courses}
            authors={data.authors}
            subscribers={data.subscribers}
            contacts={data.contacts}
          />
        </div>

        <div className="md:col-span-2 xl:col-span-3 bg-white rounded-lg border border-[#E5E5E0] p-4 sm:p-5 min-w-0 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[14px] font-semibold text-[#111315] flex items-center gap-1.5">
                <Activity className="w-4 h-4 text-[#0D9488]" />
                System telemetry
              </h3>
              {health?.uptimeSeconds != null && (
                <span className="text-[11px] font-medium text-[#5C626B] tabular-nums">
                  Up {Math.floor(health.uptimeSeconds / 60)}m
                </span>
              )}
            </div>
            <HealthItem
              label="Backend API"
              status={isBackendHealthy ? "ok" : "warn"}
              detail={isBackendHealthy ? `${health?.latencyMs || "—"} ms` : "Offline"}
            />
            <HealthItem
              label="MongoDB cluster"
              status={isDbConnected ? "ok" : "warn"}
              detail={isDbConnected ? "Connected" : health?.database || "Checking"}
            />
            <HealthItem
              label="Blog reviews"
              status={pendingBlogList.length > 0 ? "warn" : "ok"}
              detail={pendingBlogList.length > 0 ? `${pendingBlogList.length} pending` : "Clear"}
            />
            <HealthItem
              label="Support inbox"
              status={openMessagesCount > 0 ? "warn" : "ok"}
              detail={openMessagesCount > 0 ? `${openMessagesCount} open` : "Clear"}
            />
          </div>

          <div className="grid grid-cols-2 gap-2 pt-3 mt-3 border-t border-[#E5E5E0]">
            <button
              onClick={() => onNavigate("voting")}
              className="flex items-center justify-between px-2.5 py-1.5 rounded-md bg-[#F7F7F5] hover:bg-[#EFEFEA] border border-[#E5E5E0] text-[#111315] text-xs font-medium transition-colors"
            >
              Voting <ArrowUpRight className="w-3.5 h-3.5 text-[#5C626B]" />
            </button>
            <button
              onClick={() => onNavigate("wallpapers")}
              className="flex items-center justify-between px-2.5 py-1.5 rounded-md bg-[#F7F7F5] hover:bg-[#EFEFEA] border border-[#E5E5E0] text-[#111315] text-xs font-medium transition-colors"
            >
              Wallpapers <ArrowUpRight className="w-3.5 h-3.5 text-[#5C626B]" />
            </button>
          </div>
        </div>
      </div>

      {/* Row 4: Calendar, Reminders, Notifications */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-4 min-w-0">
          <AdminCalendarWidget competitions={data.competitions} />
        </div>
        <div className="xl:col-span-4 min-w-0">
          <AdminRemindersWidget />
        </div>
        <div className="md:col-span-2 xl:col-span-4 min-w-0">
          <AdminNotificationsWidget
            notifications={data.notifications}
            onBroadcast={role === "admin" ? handlers.handleOpenAddNotificationModal : undefined}
            onViewAll={role === "admin" ? () => onNavigate("notifications") : undefined}
          />
        </div>
      </div>

      {/* Row 5: Entry Format & Support Pie Charts + Queues */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-12 gap-4">
        <div className="xl:col-span-3 bg-white rounded-lg border border-[#E5E5E0] p-4 sm:p-5 min-w-0">
          <h3 className="text-[14px] font-semibold text-[#111315]">Entry format</h3>
          <p className="text-xs text-[#5C626B] mb-2">Individual vs team</p>
          <RegistrationTypePieChart dbRegistrations={data.dbRegistrations} />
        </div>

        <div className="xl:col-span-3 bg-white rounded-lg border border-[#E5E5E0] p-4 sm:p-5 min-w-0">
          <h3 className="text-[14px] font-semibold text-[#111315]">Support breakdown</h3>
          <p className="text-xs text-[#5C626B] mb-2">Open, replied, and closed</p>
          <SupportTicketsPieChart contacts={data.contacts} />
        </div>

        {/* Pending Blogs */}
        <div className="xl:col-span-3 bg-white rounded-lg border border-[#E5E5E0] p-4 sm:p-5 min-w-0">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[14px] font-semibold text-[#111315]">Pending blogs</h3>
            <button
              onClick={() => onNavigate("blog")}
              className="text-xs font-medium text-[#1D4ED8] hover:underline"
            >
              Manage
            </button>
          </div>
          {pendingBlogList.length === 0 ? (
            <p className="text-xs text-[#8B919A] text-center py-6">All blog submissions reviewed.</p>
          ) : (
            <div className="space-y-2">
              {pendingBlogList.slice(0, 4).map((post, i) => (
                <div
                  key={post._id || i}
                  className="p-2.5 rounded-md border border-amber-200 bg-amber-50/40 flex items-center justify-between gap-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#111315] truncate">{post.title}</p>
                    <p className="text-[11px] text-[#5C626B] truncate">
                      {post.author?.name || post.submittedBy || "Member submission"}
                    </p>
                  </div>
                  {role === "admin" && (
                    <div className="flex items-center gap-1 flex-shrink-0">
                      <button
                        onClick={() => handlers.handleApproveBlog(post)}
                        className="p-1.5 rounded bg-emerald-100 text-[#0D9488] hover:bg-emerald-200"
                        title="Approve"
                      >
                        <Check className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => handlers.handleRejectBlog(post)}
                        className="p-1.5 rounded bg-red-100 text-[#DC2626] hover:bg-red-200"
                        title="Reject"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Users */}
        <div className="xl:col-span-3 bg-white rounded-lg border border-[#E5E5E0] p-4 sm:p-5 min-w-0">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[14px] font-semibold text-[#111315]">Recent users</h3>
            {role === "admin" && (
              <button
                onClick={() => onNavigate("users")}
                className="text-xs font-medium text-[#1D4ED8] hover:underline"
              >
                View all
              </button>
            )}
          </div>
          {recentUsers.length === 0 ? (
            <p className="text-xs text-[#8B919A] text-center py-6">No users loaded yet</p>
          ) : (
            <div className="divide-y divide-[#F1F1EC]">
              {recentUsers.slice(0, 4).map((u, i) => {
                const name = [u.firstName, u.lastName].filter(Boolean).join(" ") || u.email;
                return (
                  <div key={u._id || i} className="flex items-center gap-2.5 py-2 first:pt-0 last:pb-0">
                    <div className="w-7 h-7 rounded-md bg-[#111315] flex items-center justify-center text-white text-[11px] font-semibold flex-shrink-0">
                      {name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-semibold text-[#111315] truncate">{name}</p>
                      <p className="text-[11px] text-[#5C626B] truncate">{u.email}</p>
                    </div>
                    <span
                      className={`text-[10px] font-medium px-2 py-0.5 rounded border flex-shrink-0 capitalize ${
                        u.role === "admin"
                          ? "bg-blue-50 text-[#1D4ED8] border-blue-200"
                          : u.role === "member"
                          ? "bg-purple-50 text-purple-700 border-purple-200"
                          : "bg-[#F7F7F5] text-[#5C626B] border-[#E5E5E0]"
                      }`}
                    >
                      {u.role || "user"}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Row 6: Recent Support Messages */}
      {recentMessages.length > 0 && (
        <div className="bg-white rounded-lg border border-[#E5E5E0] p-4 sm:p-5 min-w-0">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-[14px] font-semibold text-[#111315]">Latest support inbox</h3>
            {role === "admin" && (
              <button
                onClick={() => onNavigate("contacts")}
                className="text-xs font-medium text-[#1D4ED8] hover:underline"
              >
                Open inbox
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {recentMessages.map((msg, i) => (
              <div
                key={msg._id || i}
                className="p-3 rounded-md border border-[#E5E5E0] bg-[#F7F7F5]"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-semibold text-[#111315] truncate">
                    {msg.name || msg.email || "Anonymous"}
                  </p>
                  <span
                    className={`text-[10px] font-medium px-1.5 py-0.5 rounded capitalize ${
                      msg.status === "open"
                        ? "bg-amber-100 text-[#D97706]"
                        : msg.status === "replied"
                        ? "bg-blue-100 text-[#1D4ED8]"
                        : "bg-gray-200 text-[#5C626B]"
                    }`}
                  >
                    {msg.status || "open"}
                  </span>
                </div>
                <p className="text-xs text-[#5C626B] line-clamp-1 mt-1">
                  {msg.subject || msg.message || "No subject"}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Row 7: Website Module Controls */}
      {role === "admin" && <GlobalSettingsCard />}
    </div>
  );
};

const ADMIN_CACHE_KEY = "da_admin_cache_v1";

const INITIAL_ADMIN_DATA = {
  users: [],
  courses: [],
  posts: [],
  blogs: [],
  authors: [],
  certifications: [],
  contacts: [],
  subscribers: [],
  notifications: [],
  registrations: [],
  competitions: [],
  dbRegistrations: [],
  mentors: [],
  legacyUsers: [],
  polls: { responses: [], summary: { total: 0, breakdown: [] } },
  adminProfile: null,
};

// ── Main Layout with Incremental Streaming Data Engine ─────────────────────────
export default function AdminDashboardLayout() {
  const { user, loading: authLoading } = useAuth();
  const isPrivileged = user?.role === "admin" || user?.role === "member";
  const router = useRouter();
  const [currentView, setCurrentView] = useState("home");

  const [data, setData] = useState(() => {
    if (typeof window !== "undefined") {
      try {
        const cached = sessionStorage.getItem(ADMIN_CACHE_KEY);
        if (cached) return { ...INITIAL_ADMIN_DATA, ...JSON.parse(cached) };
      } catch {}
    }
    return INITIAL_ADMIN_DATA;
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(
        ADMIN_CACHE_KEY,
        JSON.stringify({
          users: data.users.slice(0, 100),
          blogs: data.blogs,
          competitions: data.competitions,
          certifications: data.certifications,
          contacts: data.contacts,
          subscribers: data.subscribers,
          notifications: data.notifications,
          authors: data.authors,
          courses: data.courses,
          dbRegistrations: data.dbRegistrations.slice(0, 100),
        })
      );
    } catch {}
  }, [data]);

  const [viewLoading, setViewLoading] = useState(false);
  const [health, setHealth] = useState({ status: "checking", database: "checking" });
  const loadedSlicesRef = useRef(new Set());

  // Modals State
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState([]);
  const [isAddCourseModalOpen, setIsAddCourseModalOpen] = useState(false);
  const [isAddCertModalOpen, setIsAddCertModalOpen] = useState(false);
  const [certForm, setCertForm] = useState({ mode: "add", data: null });
  const [isEditProfileModalOpen, setIsEditProfileModalOpen] = useState(false);
  const [courseForm, setCourseForm] = useState({ mode: "add", data: null });
  const [isAddBlogModalOpen, setIsAddBlogModalOpen] = useState(false);
  const [blogForm, setBlogForm] = useState({ mode: "add", data: null });
  const [isAddAuthorModalOpen, setIsAddAuthorModalOpen] = useState(false);
  const [authorForm, setAuthorForm] = useState({ mode: "add", data: null });
  const [isViewAuthorModalOpen, setIsViewAuthorModalOpen] = useState(false);
  const [viewAuthor, setViewAuthor] = useState(null);
  const [viewAuthorLoading, setViewAuthorLoading] = useState(false);
  const [isAddNotificationModalOpen, setIsAddNotificationModalOpen] = useState(false);
  const [approvingPendingId, setApprovingPendingId] = useState(null);
  const [isAddCompetitionModalOpen, setIsAddCompetitionModalOpen] = useState(false);
  const [competitionForm, setCompetitionForm] = useState({ mode: "add", data: null });

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Incremental slice loader: updates state as soon as each slice resolves
  const loadSlices = useCallback(
    async (slices, force = false) => {
      if (!user?.email) return;
      const needed = force
        ? slices
        : slices.filter((s) => !loadedSlicesRef.current.has(s));

      if (needed.length === 0) return;
      setViewLoading(true);

      const runners = [];

      if (needed.includes("users")) {
        runners.push(
          Promise.all([
            fetchUsers().catch(() => []),
            fetchAdminLegacyUsers().catch(() => []),
          ]).then(([usersRes, legacyRes]) => {
            loadedSlicesRef.current.add("users");
            const safeLegacy = Array.isArray(legacyRes) ? legacyRes : [];
            setData((prev) => ({
              ...prev,
              legacyUsers: safeLegacy,
              users: combineUsersAndLegacy(usersRes, safeLegacy),
            }));
          })
        );
      }

      if (needed.includes("blogs")) {
        runners.push(
          Promise.all([
            fetchAdminBlogs().catch(() => []),
            fetchPendingBlogs().catch(() => []),
          ]).then(([b, pb]) => {
            loadedSlicesRef.current.add("blogs");
            const safeB = Array.isArray(b) ? b : [];
            const safePb = Array.isArray(pb) ? pb : [];
            setData((prev) => ({
              ...prev,
              blogs: [
                ...safeB,
                ...safePb.map((item) => ({
                  ...item,
                  status: "pending",
                  source: "pending-local",
                  author: null,
                })),
              ],
            }));
          })
        );
      }

      if (needed.includes("dbRegistrations")) {
        runners.push(
          fetchAdminRegistrationsDB()
            .catch(() => [])
            .then((res) => {
              loadedSlicesRef.current.add("dbRegistrations");
              setData((prev) => ({ ...prev, dbRegistrations: normalizeDbRegistrations(res) }));
            })
        );
      }

      if (needed.includes("sheetRegistrations")) {
        runners.push(
          fetchSheetRegistrations()
            .catch(() => [])
            .then((res) => {
              loadedSlicesRef.current.add("sheetRegistrations");
              setData((prev) => ({ ...prev, registrations: Array.isArray(res) ? res : [] }));
            })
        );
      }

      const simpleSlice = (sliceName, fn, fieldName) => {
        if (!needed.includes(sliceName)) return;
        runners.push(
          fn()
            .catch(() => [])
            .then((res) => {
              loadedSlicesRef.current.add(sliceName);
              setData((prev) => ({
                ...prev,
                [fieldName]: Array.isArray(res) ? res : [],
              }));
            })
        );
      };

      simpleSlice("authors", fetchAuthors, "authors");
      simpleSlice("competitions", fetchAllCompetitions, "competitions");
      simpleSlice("contacts", fetchAdminContacts, "contacts");
      simpleSlice("subscribers", fetchAdminSubscribers, "subscribers");
      simpleSlice("notifications", fetchAdminNotifications, "notifications");
      simpleSlice("certifications", fetchCertifications, "certifications");
      simpleSlice("courses", fetchCourses, "courses");
      simpleSlice("posts", fetchPosts, "posts");
      simpleSlice("mentors", fetchAdminMentors, "mentors");

      if (needed.includes("polls")) {
        runners.push(
          fetchCompetitionPolls()
            .catch(() => ({ responses: [], summary: { total: 0, breakdown: [] } }))
            .then((res) => {
              loadedSlicesRef.current.add("polls");
              setData((prev) => ({
                ...prev,
                polls: res || { responses: [], summary: { total: 0, breakdown: [] } },
              }));
            })
        );
      }

      if (needed.includes("profile")) {
        runners.push(
          fetchUserByEmail(user.email)
            .catch(() => null)
            .then((res) => {
              loadedSlicesRef.current.add("profile");
              if (res) setData((prev) => ({ ...prev, adminProfile: res }));
            })
        );
      }

      await Promise.allSettled(runners);
      setViewLoading(false);
    },
    [user]
  );

  const getSlicesForView = useCallback(
    (view) => {
      switch (view) {
        case "home":
          return user?.role === "admin"
            ? ["users", "blogs", "competitions", "dbRegistrations", "contacts", "certifications", "subscribers", "authors", "courses", "notifications"]
            : ["blogs", "authors", "certifications"];
        case "users":
          return ["users"];
        case "competitions":
          return ["competitions"];
        case "registrations":
          return ["dbRegistrations", "sheetRegistrations"];
        case "mentors":
          return ["mentors"];
        case "courses":
          return ["courses"];
        case "posts":
          return ["posts"];
        case "blog":
          return ["blogs", "authors"];
        case "authors":
          return ["authors"];
        case "certifications":
          return ["certifications"];
        case "contacts":
          return ["contacts"];
        case "newsletter":
          return ["subscribers"];
        case "notifications":
          return ["notifications", "users"];
        case "polls":
          return ["polls"];
        case "profile":
          return ["profile"];
        default:
          return [];
      }
    },
    [user?.role]
  );

  const checkHealth = useCallback(async () => {
    const start = performance.now();
    try {
      const res = await fetchBackendHealth();
      const latencyMs = Math.round(performance.now() - start);
      setHealth({ ...res, latencyMs });
    } catch {
      setHealth({ status: "error", database: "unknown" });
    }
  }, []);

  useEffect(() => {
    if (!authLoading) {
      if (!user) {
        if (typeof window !== "undefined") {
          const rt = window.location.pathname + window.location.search;
          sessionStorage.setItem("returnTo", rt);
        }
        router.replace("/auth/login");
      } else if (!isPrivileged) {
        router.replace("/dashboard");
      } else {
        loadSlices(getSlicesForView(currentView));
        checkHealth();
      }
    }
  }, [user, authLoading, router, isPrivileged, currentView, getSlicesForView, loadSlices, checkHealth]);

  const refreshCurrentView = useCallback(() => {
    loadSlices(getSlicesForView(currentView), true);
    if (currentView === "home") checkHealth();
  }, [currentView, getSlicesForView, loadSlices, checkHealth]);

  const createDeleteHandler = (deleteFunc, itemName, sliceName) => async (id) => {
    if (window.confirm(`Are you sure you want to delete this ${itemName}?`)) {
      await toast.promise(deleteFunc(id), {
        loading: `Deleting ${itemName}...`,
        success: `${itemName} deleted!`,
        error: `Failed to delete ${itemName}.`,
      });
      loadSlices([sliceName], true);
    }
  };

  const handleViewTeam = (team) => {
    setSelectedTeam(team);
    setIsTeamModalOpen(true);
  };

  const handleCourseSubmit = async (formData) => {
    const action =
      courseForm.mode === "add"
        ? addCourse(formData)
        : updateCourse(courseForm.data.courseId, formData);
    await toast.promise(action, {
      loading: `${courseForm.mode === "add" ? "Adding" : "Updating"} course...`,
      success: `Course ${courseForm.mode === "add" ? "added" : "updated"}!`,
      error: `Failed to ${courseForm.mode} course.`,
    });
    setIsAddCourseModalOpen(false);
    loadSlices(["courses"], true);
  };

  const handleBlogSubmit = async (formData) => {
    const payload = {
      ...formData,
      author: formData.author,
      status:
        user.role === "member" && blogForm.mode === "add"
          ? "pending"
          : formData.status,
    };
    if (user.role === "admin") {
      const requiresAuthor =
        approvingPendingId ||
        payload.status === "published" ||
        blogForm.mode === "add";
      if (requiresAuthor && !payload.author) {
        toast.error("Select an author before publishing.");
        return;
      }
      if (!payload.author && blogForm.mode === "edit") {
        delete payload.author;
      }
    }
    let action;
    if (approvingPendingId) {
      action = createBlog(payload);
    } else if (blogForm.mode === "add") {
      action =
        user.role === "member"
          ? createPendingBlog(payload)
          : createBlog(payload);
    } else {
      action = updateBlog(blogForm.data._id, payload);
    }
    await toast.promise(action, {
      loading: `${blogForm.mode === "add" ? "Creating" : "Updating"} post...`,
      success: `Blog post ${blogForm.mode === "add" ? "created" : "updated"}!`,
      error: (err) =>
        err.response?.data?.error || `Failed to ${blogForm.mode} post.`,
    });
    setIsAddBlogModalOpen(false);
    if (approvingPendingId) {
      await deletePendingBlog(approvingPendingId);
      setApprovingPendingId(null);
    }
    loadSlices(["blogs"], true);
  };

  const handleApproveBlog = async (post) => {
    if (post.source === "pending-local") {
      setBlogForm({ mode: "add", data: post });
      setApprovingPendingId(post._id);
      setIsAddBlogModalOpen(true);
      return;
    }
    if (!post.author) {
      setBlogForm({ mode: "edit", data: post });
      setIsAddBlogModalOpen(true);
      return;
    }
    await toast.promise(updateBlog(post._id, { status: "published" }), {
      loading: "Approving post...",
      success: "Post approved and published",
      error: "Failed to approve",
    });
    loadSlices(["blogs"], true);
  };

  const handleRejectBlog = async (post) => {
    const action =
      post?.source === "pending-local"
        ? deletePendingBlog(post._id)
        : updateBlog(post._id, { status: "rejected" });
    await toast.promise(action, {
      loading: "Rejecting post...",
      success: "Post rejected",
      error: "Failed to reject",
    });
    loadSlices(["blogs"], true);
  };

  const handleDeleteBlog = async (postOrId) => {
    const isObj = postOrId && typeof postOrId === "object";
    const id = isObj ? postOrId._id : postOrId;
    const isPendingLocal = isObj && postOrId.source === "pending-local";
    if (window.confirm("Are you sure you want to delete this blog post?")) {
      await toast.promise(
        isPendingLocal ? deletePendingBlog(id) : deleteBlog(id),
        {
          loading: "Deleting blog post...",
          success: "Blog post deleted!",
          error: "Failed to delete blog post.",
        }
      );
      loadSlices(["blogs"], true);
    }
  };

  const handleAuthorSubmit = async (formData) => {
    const action =
      authorForm.mode === "add"
        ? addAuthor(formData)
        : updateAuthor(authorForm.data._id, formData);
    await toast.promise(action, {
      loading: `${authorForm.mode === "add" ? "Adding" : "Updating"} author...`,
      success: `Author ${authorForm.mode === "add" ? "added" : "updated"}!`,
      error: `Failed to ${authorForm.mode} author.`,
    });
    setIsAddAuthorModalOpen(false);
    loadSlices(["authors"], true);
  };

  const handleViewAuthor = async (authorId) => {
    setIsViewAuthorModalOpen(true);
    setViewAuthorLoading(true);
    try {
      const authorData = await fetchAuthorById(authorId);
      setViewAuthor(authorData);
    } catch {
      toast.error("Failed to fetch author details.");
      setIsViewAuthorModalOpen(false);
    } finally {
      setViewAuthorLoading(false);
    }
  };

  const handleCertSubmit = async (formData) => {
    const action =
      certForm.mode === "add"
        ? addCertification(formData)
        : updateCertification(certForm.data._id, formData);

    await toast.promise(action, {
      loading: certForm.mode === "add" ? "Adding certificate..." : "Updating certificate...",
      success: certForm.mode === "add" ? "Certificate added!" : "Certificate updated!",
      error: certForm.mode === "add" ? "Failed to add certificate." : "Failed to update certificate.",
    });
    setIsAddCertModalOpen(false);
    loadSlices(["certifications"], true);
  };

  const handleProfileUpdate = (updatedAdminData) => {
    setData((prev) => ({ ...prev, adminProfile: updatedAdminData }));
  };

  const handleCompetitionSubmit = async (formData) => {
    const action =
      competitionForm.mode === "add"
        ? addCompetition(formData)
        : updateCompetition(competitionForm.data._id, formData);
    await toast.promise(action, {
      loading:
        competitionForm.mode === "add"
          ? "Adding competition..."
          : "Updating competition...",
      success:
        competitionForm.mode === "add"
          ? "Competition added successfully!"
          : "Competition updated successfully!",
      error:
        competitionForm.mode === "add"
          ? "Failed to add competition."
          : "Failed to update competition.",
    });
    loadSlices(["competitions"], true);
    setIsAddCompetitionModalOpen(false);
  };

  const handlers = {
    handleDeleteUser: createDeleteHandler(deleteUser, "user", "users"),
    handleDeleteCourse: createDeleteHandler(deleteCourse, "course", "courses"),
    handleDeletePost: createDeleteHandler(deletePost, "post", "posts"),
    handleDeleteCertification: createDeleteHandler(deleteCertification, "certificate", "certifications"),
    handleDeleteBlog,
    handleApproveBlog,
    handleRejectBlog,
    handleDeleteAuthor: createDeleteHandler(deleteAuthor, "author", "authors"),
    handleViewTeam,
    handleOpenAddCertificationModal: () => {
      setCertForm({ mode: "add", data: null });
      setIsAddCertModalOpen(true);
    },
    handleOpenEditCertificationModal: (cert) => {
      setCertForm({ mode: "edit", data: cert });
      setIsAddCertModalOpen(true);
    },
    handleOpenAddBlogModal: () => {
      setBlogForm({ mode: "add", data: null });
      setIsAddBlogModalOpen(true);
    },
    handleOpenEditBlogModal: (blog) => {
      setBlogForm({ mode: "edit", data: blog });
      setIsAddBlogModalOpen(true);
    },
    handleOpenAddAuthorModal: () => {
      setAuthorForm({ mode: "add", data: null });
      setIsAddAuthorModalOpen(true);
    },
    handleOpenEditAuthorModal: (author) => {
      setAuthorForm({ mode: "edit", data: author });
      setIsAddAuthorModalOpen(true);
    },
    handleViewAuthor,
    handleOpenEditCourseModal: (course) => {
      setCourseForm({ mode: "edit", data: course });
      setIsAddCourseModalOpen(true);
    },
    handleOpenAddCourseModal: () => {
      setCourseForm({ mode: "add", data: null });
      setIsAddCourseModalOpen(true);
    },
    handleOpenEditProfileModal: () => setIsEditProfileModalOpen(true),
    handleDeleteContact: createDeleteHandler(deleteAdminContact, "message", "contacts"),
    handleDeleteSubscriber: createDeleteHandler(deleteAdminSubscriber, "subscriber", "subscribers"),
    handleOpenAddNotificationModal: () => setIsAddNotificationModalOpen(true),
    handleDeleteNotification: createDeleteHandler(deleteNotification, "notification", "notifications"),
    handleDeletePoll: createDeleteHandler(deleteCompetitionPoll, "poll response", "polls"),
    handleOpenAddCompetitionModal: () => {
      setCompetitionForm({ mode: "add", data: null });
      setIsAddCompetitionModalOpen(true);
    },
    handleOpenEditCompetitionModal: (competition) => {
      setCompetitionForm({ mode: "edit", data: competition });
      setIsAddCompetitionModalOpen(true);
    },
    handleDeleteCompetition: createDeleteHandler(deleteCompetition, "competition", "competitions"),
    __setView: setCurrentView,
  };

  const viewTitles = {
    home: "Overview",
    users: "Users",
    voting: "Voting",
    competitions: "Competitions",
    courses: "Courses",
    certifications: "Certificates",
    registrations: "Registrations",
    mentors: "Mentors",
    wallpapers: "Wallpapers",
    blog: "Blog Posts",
    authors: "Authors",
    contacts: "Messages",
    newsletter: "Newsletter",
    notifications: "Notifications",
    polls: "Next Competition Poll",
    profile: "My Profile",
    settings: "Security",
  };

  if (authLoading || !user || !isPrivileged) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#f5f5f7]">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-blue-600" />
          <p className="text-sm text-gray-500 font-medium">Loading admin console…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-40 bg-[#F7F7F5] flex overflow-hidden">
      {/* Sidebar */}
      <div className="hidden lg:block flex-shrink-0 h-full z-30 overflow-hidden">
        <AdminSidebar
          user={user}
          currentView={currentView}
          setCurrentView={setCurrentView}
          isOpen={sidebarOpen}
          setIsOpen={setSidebarOpen}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col h-full overflow-hidden">
        {/* Top Bar (52px) */}
        <div className="flex-shrink-0 h-[52px] z-20 bg-white border-b border-[#E5E5E0] px-4 flex items-center gap-3">
          <button
            onClick={() => setMobileDrawerOpen(true)}
            className="lg:hidden flex items-center justify-center w-8 h-8 text-[#111315] rounded-md bg-[#F7F7F5] border border-[#E5E5E0]"
            aria-label="Open navigation"
          >
            <MoreHorizontal size={16} />
          </button>

          <div className="flex items-center gap-2 min-w-0 flex-1">
            <div className="hidden sm:flex items-center gap-1.5">
              <span className="text-xs text-[#5C626B] font-medium capitalize">
                {user.role === "admin" ? "Admin" : "Member"}
              </span>
              <span className="text-[#D1D5DB]">/</span>
            </div>
            <h1 className="text-[13px] font-semibold text-[#111315] truncate">
              {viewTitles[currentView] || currentView}
            </h1>
            {viewLoading && (
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#1D4ED8] flex-shrink-0" />
            )}
          </div>

          <div className="flex items-center gap-2 ml-auto flex-shrink-0">
            <button
              onClick={refreshCurrentView}
              className="flex items-center gap-1.5 px-2.5 py-1 bg-[#F7F7F5] hover:bg-[#EFEFEA] border border-[#E5E5E0] rounded-md text-xs font-medium text-[#111315] transition-colors"
              title="Refresh current view"
            >
              <RefreshCw className={`w-3 h-3 ${viewLoading ? "animate-spin" : ""}`} />
              <span className="hidden sm:inline">Refresh</span>
            </button>

            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 border border-emerald-200 rounded-md">
              <span className="w-1.5 h-1.5 bg-[#0D9488] rounded-full" />
              <span className="text-[11px] font-medium text-[#0D9488]">Live</span>
            </div>
          </div>
        </div>

        {/* ── Single Scrollable Body ────────────────────────────── */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-5 pb-24 lg:pb-6">
          <AdminContentArea
            currentView={currentView}
            data={data}
            handlers={handlers}
            viewLoading={viewLoading}
            role={user.role}
            refreshCurrentView={refreshCurrentView}
            health={health}
          />
        </div>
      </div>

      <TeamMembersModal
        isOpen={isTeamModalOpen}
        onClose={() => setIsTeamModalOpen(false)}
        teamMembers={selectedTeam}
      />
      <AddCourseModal
        isOpen={isAddCourseModalOpen}
        onClose={() => setIsAddCourseModalOpen(false)}
        onSubmit={handleCourseSubmit}
        initialData={courseForm.data}
        mode={courseForm.mode}
      />
      <AddCertificationModal
        isOpen={isAddCertModalOpen}
        onClose={() => setIsAddCertModalOpen(false)}
        onSubmit={handleCertSubmit}
        initialData={certForm.data}
        mode={certForm.mode}
      />
      <AddBlogModal
        isOpen={isAddBlogModalOpen}
        onClose={() => setIsAddBlogModalOpen(false)}
        onSubmit={handleBlogSubmit}
        initialData={blogForm.data}
        mode={blogForm.mode}
      />
      <AddNotificationModal
        isOpen={isAddNotificationModalOpen}
        onClose={() => setIsAddNotificationModalOpen(false)}
        onSubmit={async (form) => {
          await toast.promise(
            createNotification({ ...form, createdBy: user?.email }),
            {
              loading: "Sending notification...",
              success: "Notification sent",
              error: "Failed to send notification",
            }
          );
          setIsAddNotificationModalOpen(false);
          loadSlices(["notifications"], true);
        }}
        users={data.users}
      />
      <AddCompetitionModal
        isOpen={isAddCompetitionModalOpen}
        onClose={() => setIsAddCompetitionModalOpen(false)}
        onSubmit={handleCompetitionSubmit}
        initialData={competitionForm.data}
        mode={competitionForm.mode}
      />
      <AddAuthorModal
        isOpen={isAddAuthorModalOpen}
        onClose={() => setIsAddAuthorModalOpen(false)}
        onSubmit={handleAuthorSubmit}
        initialData={authorForm.data}
        mode={authorForm.mode}
      />
      <ViewAuthorModal
        isOpen={isViewAuthorModalOpen}
        onClose={() => setIsViewAuthorModalOpen(false)}
        author={viewAuthor}
        loading={viewAuthorLoading}
      />

      {data.adminProfile && (
        <EditProfileModal
          isOpen={isEditProfileModalOpen}
          onClose={() => setIsEditProfileModalOpen(false)}
          user={data.adminProfile}
          onProfileUpdate={handleProfileUpdate}
        />
      )}

      <MobileBottomNav
        user={user}
        currentView={currentView}
        setCurrentView={setCurrentView}
      />
      <MobileNavDrawer
        user={user}
        currentView={currentView}
        setCurrentView={setCurrentView}
        isOpen={mobileDrawerOpen}
        setIsOpen={setMobileDrawerOpen}
      />
    </div>
  );
}
