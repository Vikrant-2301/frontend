// src/components/admin/dashboard/AdminDashboardLayout.jsx
"use client";

import React, { useState, useEffect, useCallback } from "react";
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
  updateUser,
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
  fetchAdminRegistrationsDB, // IMPORT ADDED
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
import StatCard from "@/components/dashboard/StatCard";
import BlogTable from "@/components/admin/tables/BlogTable";
import AddBlogModal from "@/components/admin/modals/AddBlogModal";
import AuthorsTable from "@/components/admin/tables/AuthorsTable";
import AddAuthorModal from "@/components/admin/modals/AddAuthorModal";
import ViewAuthorModal from "@/components/admin/modals/ViewAuthorModal";
import { Button } from "@/components/ui/button";
import { SampleCharts } from "../charts/SampleCharts";
import ContactsTable from "../tables/ContactsTable";
import NewsletterTable from "../tables/NewsletterTable";
import NotificationsTable from "../tables/NotificationsTable";
import WallpapersTable from "../tables/WallpapersTable";
import AddNotificationModal from "../modals/AddNotificationModal";
import AdminVotingPage from "@/app/admin/dashboard/voting/page";
import GlobalSettingsCard from "@/components/dashboard/GlobalSettingsCard";

import {
  Loader2,
  Users,
  BookOpen,
  FileText,
  Award,
  BadgeCheck,
  MoreHorizontal,
  Newspaper,
  PenTool,
  MessageSquare,
  Mail,
  Megaphone,
  Bell,
  TrendingUp,
  Activity,
  Zap,
  RefreshCw,
  UserPlus,
  Eye,
  Shield,
  Database,
  Clock,
  CheckCircle2,
  AlertTriangle,
  BarChart3,
  Globe,
  Trophy,
  Image as ImageIcon,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

// The content area that switches between different views
const AdminContentArea = ({
  currentView,
  data,
  handlers,
  loading,
  role,
  fetchData,
}) => {
  // Local state for registration view selector
  const [regSource, setRegSource] = useState("all-db");

  if (loading && currentView !== "home") {
    return (
      <div className="flex h-full items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  switch (currentView) {
    case "users":
      return (
        <UsersTable
          usersData={data.users}
          handleDeleteUser={handlers.handleDeleteUser}
          loading={loading}
          isAdmin={role === "admin"}
          fetchData={fetchData}
        />
      );
    case "competitions":
      return (
        <CompetitionsTable
          competitionsData={data.competitions}
          handleDeleteCompetition={handlers.handleDeleteCompetition}
          onEdit={handlers.handleOpenEditCompetitionModal}
          handleOpenAddCompetitionModal={handlers.handleOpenAddCompetitionModal}
          loading={loading}
        />
      );
    case "registrations": {
      const dbList = data.dbRegistrations || [];
      const compCounts = new Map();
      dbList.forEach((r) => {
        const slug = r.competitionSlug || "other";
        const label = r.competitionName || slug;
        const prev = compCounts.get(slug) || { slug, label, count: 0 };
        prev.count += 1;
        compCounts.set(slug, prev);
      });
      const compOptions = Array.from(compCounts.values());

      const normalizeExternalReg = (r, idx) => ({
        _id: r._id || `${r.source || "ext"}-${idx}`,
        fullName: r.fullName || r.Name || r.name || r.Email?.split("@")[0] || "Unknown",
        email: r.email || r.Email || "N/A",
        phoneNumber: r.phoneNumber || r.Phone || r["Phone Number"] || "N/A",
        collegeName: r.collegeName || r["College Name"] || r.College || "N/A",
        course: r.course || r.Course || "N/A",
        academicYear: r.academicYear || r["Academic Year"] || "N/A",
        paymentId: r["Payment ID"] || r.paymentId || r.razorpay_payment_id || "N/A",
        competitionName: r["Competition Name"] || r.Competition || r.competitionName || "",
        registrationType: r.registrationType || "individual",
        teamMembers: r.teamMembers || [],
        createdAt: r.createdAt || r.Timestamp || new Date().toISOString(),
        source: r.source || "google-sheet",
        errorDetails: r.errorDetails || "",
        raw: r,
      });

      const legacyList = Array.isArray(data.registrations) ? data.registrations : [];
      const failedRegs = legacyList
        .filter((r) => r.source === "mongodb-failedregistration")
        .map(normalizeExternalReg);

      const selectedRows =
        regSource === "all-db"
          ? dbList
          : regSource === "failed"
          ? failedRegs
          : dbList.filter((r) => (r.competitionSlug || "other") === regSource);

      return (
        <div className="space-y-4">
             <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
                <h2 className="text-base font-bold text-gray-900">Registration Data</h2>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                    <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider flex-shrink-0">Source:</span>
                    <select 
                        value={regSource} 
                        onChange={(e) => setRegSource(e.target.value)}
                        className="flex-1 sm:flex-none p-2 px-3 text-sm border border-gray-200 rounded-xl bg-white shadow-sm focus:ring-2 focus:ring-blue-500 outline-none font-medium text-gray-700 min-w-0"
                    >
                        <option value="all-db">All Competitions (Database) — {dbList.length}</option>
                        {compOptions.map((opt) => (
                          <option key={opt.slug} value={opt.slug}>
                            {opt.label} (Database) — {opt.count}
                          </option>
                        ))}
                        {failedRegs.length > 0 && (
                          <option value="failed">Failed Registrations (Payment Sync) — {failedRegs.length}</option>
                        )}
                    </select>
                </div>
            </div>

            <RegistrationsTable
            registrationsData={selectedRows}
            competitions={data.competitions}
            onViewTeam={handlers.handleViewTeam}
            loading={loading}
            />
        </div>
      );
    }
    case "mentors":
      return (
        <MentorsTable
          mentorsData={data.mentors || []}
          loading={loading}
        />
      );
    case "courses":
      return (
        <CoursesTable
          coursesData={data.courses}
          handleDeleteCourse={handlers.handleDeleteCourse}
          onEdit={handlers.handleOpenEditCourseModal}
          handleOpenAddCourseModal={handlers.handleOpenAddCourseModal}
          loading={loading}
        />
      );
    case "posts":
      return (
        <PostsTable
          postsData={data.posts}
          handleDeletePost={handlers.handleDeletePost}
          loading={loading}
        />
      );
    case "blog":
      return (
        <BlogTable
          blogsData={data.blogs}
          onAdd={handlers.handleOpenAddBlogModal}
          onEdit={
            ["admin", "member"].includes(role)
              ? handlers.handleOpenEditBlogModal
              : undefined
          }
          onDelete={
            ["admin", "member"].includes(role)
              ? handlers.handleDeleteBlog
              : undefined
          }
          onApprove={role === "admin" ? handlers.handleApproveBlog : undefined}
          onReject={role === "admin" ? handlers.handleRejectBlog : undefined}
          loading={loading}
        />
      );
    case "authors":
      return (
        <AuthorsTable
          authorsData={data.authors}
          onView={handlers.handleViewAuthor}
          onEdit={
            ["admin", "member"].includes(role)
              ? handlers.handleOpenEditAuthorModal
              : undefined
          }
          onDelete={
            ["admin", "member"].includes(role)
              ? handlers.handleDeleteAuthor
              : undefined
          }
          onAdd={handlers.handleOpenAddAuthorModal}
          loading={loading}
        />
      );
    case "certifications":
      return (
        <CertificationsTable
          certificationsData={data.certifications}
          fetchCertifications={fetchData}
          handleDeleteCertification={handlers.handleDeleteCertification}
          handleOpenAddCertificationModal={handlers.handleOpenAddCertificationModal}
          handleOpenEditCertificationModal={handlers.handleOpenEditCertificationModal}
          loading={loading}
        />
      );

    case "contacts":
      return (
        <ContactsTable
          data={data.contacts}
          onDelete={handlers.handleDeleteContact}
          refreshData={fetchData}
        />
      );
    case "newsletter":
      return (
        <NewsletterTable
          data={data.subscribers}
          onDelete={handlers.handleDeleteSubscriber}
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
    case "profile":
      if (!data.adminProfile) return <Loader2 className="animate-spin" />;
      return (
        <div className="space-y-6">
          <ProfileHeader user={data.adminProfile} />
          <DetailedInfoCard
            user={data.adminProfile}
            onEdit={handlers.handleOpenEditProfileModal}
          />
        </div>
      );
    case "voting":
      return <AdminVotingPage />;
    case "wallpapers":
      return <WallpapersTable />;

    // ... existing cases ...
    case "settings":
      return <SecurityPanel />;
    case "home":
    default:
      return (
        <AdminHomeDashboard
          stats={data.stats}
          loading={loading}
          role={role}
          data={data}
          handlers={handlers}
          onNavigate={(view) => handlers.__setView && handlers.__setView(view)}
        />
      );
  }
};

// ── Quick Action Button ────────────────────────────────────────────────────────
const QuickActionBtn = ({ icon: Icon, label, color, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center gap-3 w-full px-4 py-3 rounded-xl border transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 group ${color}`}
  >
    <div className="w-8 h-8 rounded-lg bg-white/60 flex items-center justify-center flex-shrink-0 shadow-sm group-hover:scale-110 transition-transform">
      <Icon className="w-4 h-4" />
    </div>
    <span className="text-sm font-semibold">{label}</span>
  </button>
);

// ── System Health Item ─────────────────────────────────────────────────────────
const HealthItem = ({ label, status, detail }) => (
  <div className="flex items-center justify-between py-2.5 border-b border-gray-100 last:border-0">
    <div className="flex items-center gap-2.5">
      {status === "ok" ? (
        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
      ) : (
        <AlertTriangle className="w-4 h-4 text-amber-500 flex-shrink-0" />
      )}
      <span className="text-sm font-medium text-gray-700">{label}</span>
    </div>
    <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
      status === "ok" ? "bg-emerald-50 text-emerald-700" : "bg-amber-50 text-amber-700"
    }`}>
      {detail}
    </span>
  </div>
);

// ── Full-featured Admin Home Dashboard ────────────────────────────────────────
const AdminHomeDashboard = ({ stats, loading, role, data, handlers, onNavigate }) => {
  const now = new Date();
  const hour = now.getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const recentUsers = (data.users || []).slice(0, 5);
  const recentMessages = (data.contacts || []).slice(0, 4);
  const pendingBlogs = (data.blogs || []).filter(b => b.status === "pending").length;

  return (
    <div className="space-y-5">
      {/* ── Hero Banner ──────────────────────────────────────────── */}
      <div className="relative bg-gradient-to-br from-[#0f172a] via-[#1e293b] to-[#0f172a] rounded-2xl px-6 py-6 overflow-hidden">
        {/* Decorative orbs */}
        <div className="absolute top-0 right-0 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/3 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-48 h-48 bg-indigo-500/10 rounded-full blur-2xl translate-y-1/2 pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-blue-400/80 text-xs font-bold tracking-[0.15em] uppercase mb-1.5">
              DiscoverArch Admin Console
            </p>
            <h1 className="text-white text-2xl sm:text-3xl font-black tracking-tight">
              {greeting}, {role === "admin" ? "Admin" : "Member"} 👋
            </h1>
            <p className="text-slate-400 text-sm mt-1.5 max-w-md">
              Here's what's happening on your platform today.
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 flex-shrink-0">
            <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-3.5 py-2 rounded-xl">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
              <span className="text-emerald-400 text-xs font-bold">All Systems Live</span>
            </div>
            {pendingBlogs > 0 && (
              <button
                onClick={() => onNavigate("blog")}
                className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 px-3.5 py-2 rounded-xl hover:bg-amber-500/20 transition-colors"
              >
                <Bell className="w-3.5 h-3.5 text-amber-400" />
                <span className="text-amber-400 text-xs font-bold">{pendingBlogs} Pending Review</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Stat Cards ───────────────────────────────────────────── */}
      <AdminHomeStats stats={stats} loading={loading} />

      {/* ── Main Grid ────────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Analytics Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 overflow-hidden shadow-sm">
          <div className="px-5 pt-5 pb-1 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-gray-900">Platform Analytics</h3>
              <p className="text-xs text-gray-400 mt-0.5">User growth & activity trends</p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-blue-600 font-semibold bg-blue-50 px-3 py-1.5 rounded-lg">
              <BarChart3 className="w-3.5 h-3.5" />
              Live Data
            </div>
          </div>
          <SampleCharts users={data.users} />
        </div>

        {/* Quick Actions */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-blue-500" />
              <h3 className="text-sm font-bold text-gray-900">Quick Actions</h3>
            </div>
            <div className="space-y-2">
              <QuickActionBtn
                icon={UserPlus}
                label="Manage Users"
                color="bg-blue-50 text-blue-700 border-blue-100 hover:border-blue-300"
                onClick={() => onNavigate("users")}
              />
              <QuickActionBtn
                icon={Newspaper}
                label="Blog Posts"
                color="bg-orange-50 text-orange-700 border-orange-100 hover:border-orange-300"
                onClick={() => onNavigate("blog")}
              />
              <QuickActionBtn
                icon={BadgeCheck}
                label="Registrations"
                color="bg-rose-50 text-rose-700 border-rose-100 hover:border-rose-300"
                onClick={() => onNavigate("registrations")}
              />
              <QuickActionBtn
                icon={Megaphone}
                label="Send Notification"
                color="bg-amber-50 text-amber-700 border-amber-100 hover:border-amber-300"
                onClick={() => onNavigate("notifications")}
              />
              <QuickActionBtn
                icon={Trophy}
                label="Voting Panel"
                color="bg-purple-50 text-purple-700 border-purple-100 hover:border-purple-300"
                onClick={() => onNavigate("voting")}
              />
              <QuickActionBtn
                icon={ImageIcon}
                label="Wallpapers Vault"
                color="bg-cyan-50 text-cyan-700 border-cyan-100 hover:border-cyan-300"
                onClick={() => onNavigate("wallpapers")}
              />
            </div>
          </div>

          {/* System Health */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-3">
              <Activity className="w-4 h-4 text-emerald-500" />
              <h3 className="text-sm font-bold text-gray-900">System Health</h3>
            </div>
            <HealthItem label="API Server" status="ok" detail="Operational" />
            <HealthItem label="Database" status="ok" detail="Connected" />
            <HealthItem label="Auth Service" status="ok" detail="Active" />
            <HealthItem label="Media CDN" status="ok" detail="Online" />
            {pendingBlogs > 0 && (
              <HealthItem label="Blog Reviews" status="warn" detail={`${pendingBlogs} pending`} />
            )}
          </div>
        </div>
      </div>

      {/* ── Bottom Row ───────────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

        {/* Recent Users */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-500" />
              <h3 className="text-sm font-bold text-gray-900">Recent Users</h3>
            </div>
            <button
              onClick={() => onNavigate("users")}
              className="text-xs font-semibold text-blue-600 hover:text-blue-800 transition-colors px-2.5 py-1 rounded-lg hover:bg-blue-50"
            >
              View all →
            </button>
          </div>
          {loading ? (
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-10 bg-gray-100 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : recentUsers.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-6">No users yet</p>
          ) : (
            <div className="space-y-2.5">
              {recentUsers.map((u, i) => {
                const name = [u.firstName, u.lastName].filter(Boolean).join(" ") || u.email;
                return (
                  <div key={u._id || i} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors group">
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                      {name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 truncate">{name}</p>
                      <p className="text-xs text-gray-400 truncate">{u.email}</p>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${
                      u.role === "admin" ? "bg-blue-100 text-blue-700" :
                      u.role === "member" ? "bg-purple-100 text-purple-700" :
                      "bg-gray-100 text-gray-600"
                    }`}>
                      {u.role || "user"}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Messages */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-indigo-500" />
              <h3 className="text-sm font-bold text-gray-900">Recent Messages</h3>
            </div>
            <button
              onClick={() => onNavigate("contacts")}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors px-2.5 py-1 rounded-lg hover:bg-indigo-50"
            >
              View all →
            </button>
          </div>
          {loading ? (
            <div className="space-y-3">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="h-14 bg-gray-100 rounded-xl animate-pulse" />
              ))}
            </div>
          ) : recentMessages.length === 0 ? (
            <p className="text-sm text-gray-400 text-center py-6">No messages yet</p>
          ) : (
            <div className="space-y-2.5">
              {recentMessages.map((msg, i) => (
                <div key={msg._id || i} className="p-3 rounded-xl border border-gray-100 bg-gray-50/60 hover:bg-gray-100/60 transition-colors">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-semibold text-gray-800">{msg.name || msg.email || "Anonymous"}</p>
                    <span className="text-[10px] text-gray-400">
                      {msg.createdAt ? new Date(msg.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : ""}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 line-clamp-1">{msg.message || msg.subject || "No message"}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ── Stats Summary Row ─────────────────────────────────────── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: "Total Competitions", value: stats.competitions || 0, icon: Award, color: "text-purple-600 bg-purple-50", onClick: () => onNavigate("competitions") },
          { label: "Newsletter Subs", value: stats.subs || 0, icon: Mail, color: "text-cyan-600 bg-cyan-50", onClick: () => onNavigate("newsletter") },
          { label: "Blog Authors", value: stats.authors || 0, icon: PenTool, color: "text-emerald-600 bg-emerald-50", onClick: () => onNavigate("authors") },
          { label: "Total Certifications", value: stats.certs || 0, icon: Globe, color: "text-rose-600 bg-rose-50", onClick: () => onNavigate("certifications") },
        ].map(({ label, value, icon: Icon, color, onClick }) => (
          <button
            key={label}
            onClick={onClick}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-col gap-2 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 text-left group"
          >
            <div className={`w-8 h-8 rounded-xl flex items-center justify-center ${color} group-hover:scale-110 transition-transform`}>
              <Icon className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xl font-black text-gray-900 tabular-nums">{value}</p>
              <p className="text-xs text-gray-500 font-medium leading-tight mt-0.5">{label}</p>
            </div>
          </button>
        ))}
      </div>

      {/* ── Global Settings ───────────────────────────────────────── */}
      {role === "admin" && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-5 pt-4 pb-2 border-b border-gray-100 flex items-center gap-2">
            <Shield className="w-4 h-4 text-gray-500" />
            <h3 className="text-sm font-bold text-gray-900">Global Settings</h3>
          </div>
          <GlobalSettingsCard />
        </div>
      )}
    </div>
  );
};

// The main layout for the admin dashboard
export default function AdminDashboardLayout() {
  const { user, loading: authLoading } = useAuth();
  const isPrivileged = user?.role === "admin" || user?.role === "member";
  const router = useRouter();
  const [currentView, setCurrentView] = useState("home");
  const [data, setData] = useState({
    users: [],
    courses: [],
    posts: [],
    blogs: [],
    authors: [],
    certifications: [],
    contacts: [],
    subscribers: [],
    registrations: [],
    competitions: [],
    dbRegistrations: [], // Added this
    mentors: [],
    legacyUsers: [],
    stats: {},
    adminProfile: null,
  });
  const [loading, setLoading] = useState(true);

  // --- Modals State ---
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
  const [isAddNotificationModalOpen, setIsAddNotificationModalOpen] =
    useState(false);
  const [approvingPendingId, setApprovingPendingId] = useState(null);

  // --- Competition Modal State ---
  const [isAddCompetitionModalOpen, setIsAddCompetitionModalOpen] =
    useState(false);
  const [competitionForm, setCompetitionForm] = useState({
    mode: "add",
    data: null,
  });

  const fetchData = useCallback(async () => {
    if (!user?.email) return;
    setLoading(true);
    try {
      const results = await Promise.allSettled([
        fetchUsers(),
        fetchCourses(),
        fetchPosts(),
        fetchCertifications(),
        fetchSheetRegistrations(),
        fetchUserByEmail(user.email),
        fetchAdminBlogs(),
        fetchAuthors(),
        fetchAdminContacts(),
        fetchAdminSubscribers(),
        fetchAdminNotifications(),
        fetchPendingBlogs(),
        fetchAllCompetitions(),
        fetchAdminRegistrationsDB(), // Added fetch
        fetchAdminMentors(),
        fetchAdminLegacyUsers(),
      ]);
      const get = (i, def = []) =>
        results[i]?.status === "fulfilled" ? results[i].value : def;
      const users = get(0, []);
      const courses = get(1, []);
      const posts = get(2, []);
      const certs = get(3, []);
      const failedAndLocalRegs = get(4, []);
      const adminProfile =
        results[5]?.status === "fulfilled" ? results[5].value : null;
      const blogs = get(6, []);
      const authors = get(7, []);
      const contacts = get(8, []);
      const subscribers = get(9, []);
      const notifications = get(10, []);
      const pendingBlogs = get(11, []);
      const competitions = get(12, []);
      const dbRegsVal = get(13, []); // Get DB registrations
      const mentors = get(14, []);
      const legacyUsers = get(15, []);

      // Normalize DB registrations
      // Normalize and Group DB registrations by Payment ID
      const allDbRegs = (Array.isArray(dbRegsVal) ? dbRegsVal : []).map(reg => {
            const d = reg.registrationData || {};
            const getVal = (keys) => {
                for (const k of keys) {
                    if (d[k]) return d[k];
                    const foundKey = Object.keys(d).find(dk => dk.toLowerCase() === k.toLowerCase());
                    if (foundKey) return d[foundKey];
                }
                return 'N/A';
            };

            const rawCompName = reg.competitionId?.name || getVal(['Competition Name', 'Competition']);
            const compName = rawCompName && rawCompName !== 'N/A' ? rawCompName : 'Legacy / Unlinked';
            const compSlug =
              reg.competitionId?.slug ||
              (reg.competitionId?._id ? String(reg.competitionId._id) : null) ||
              compName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') ||
              'legacy-unlinked';

            return {
                _id: reg._id,
                fullName: getVal(['Name', 'Participant Name', 'Full Name', 'Name of the Participant']) !== 'N/A' ? getVal(['Name', 'Participant Name', 'Full Name', 'Name of the Participant']) : (reg.userEmail?.split('@')[0] || 'Unknown'),
                email: reg.userEmail || getVal(['Email', 'Email Address']),
                phoneNumber: getVal(['Phone', 'Phone Number', 'Mobile', 'Contact', 'PHONE.NO.']),
                collegeName: getVal(['College', 'Institute', 'University', 'College Name', 'Name of the College / University']),
                course: getVal(['Course', 'Degree', 'Program']),
                academicYear: getVal(['Year', 'Academic Year', 'Batch']),
                nationality: getVal(['Nationality', 'Country']),
                paymentId: getVal(['Payment ID', 'Transaction ID', 'Payment Reference Number', 'PAYMENT ID']),
                archicode: d.archicode || null,
                registrationType: 'individual',
                teamMembers: [],
                raw: d,
                createdAt: reg.createdAt,
                competitionSlug: compSlug,
                competitionName: compName,
            };
        });

      // Group by Competition + Payment ID
      const groupedRegs = {};
      const individualRegs = [];

      allDbRegs.forEach(reg => {
          if (reg.paymentId && reg.paymentId !== 'N/A') {
              const groupKey = `${reg.competitionSlug || 'other'}::${reg.paymentId}`;
              if (!groupedRegs[groupKey]) {
                  groupedRegs[groupKey] = [];
              }
              groupedRegs[groupKey].push(reg);
          } else {
              individualRegs.push(reg);
          }
      });

      const dbRegistrations = [
          ...individualRegs,
          ...Object.values(groupedRegs).map(group => {
              if (group.length === 1) return group[0];
              
              // Sort group to find a "leader" or just take the first one
              // We'll take the first one as the main entry and add others as team members
              const mainReg = { ...group[0] };
              mainReg.registrationType = 'team';
              mainReg.teamMembers = group.map(m => ({
                  name: m.fullName,
                  email: m.email,
                  phone: m.phoneNumber,
                  college: m.collegeName,
                  role: 'Member' // You could infer this if data allows
              }));
              // Update the main reg's name to indicate it's a team if preferred, or keep as is
              // mainReg.fullName = `${mainReg.fullName} + ${group.length - 1} others`; 
              return mainReg;
          })
      ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));


      const regs = Array.isArray(failedAndLocalRegs) ? failedAndLocalRegs : [];

      const mergedBlogs = [
        ...blogs,
        ...pendingBlogs.map((pb) => ({
          ...pb,
          status: "pending",
          source: "pending-local",
          author: null,
        })),
      ];
      const activeEmails = new Set(
        (Array.isArray(users) ? users : []).map((u) => String(u.email || "").toLowerCase().trim())
      );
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

      const mappedLegacyUsers = (Array.isArray(legacyUsers) ? legacyUsers : [])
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
      const combinedUsers = [...(Array.isArray(users) ? users : []), ...mappedLegacyUsers];

      setData({
        users: combinedUsers,
        courses,
        posts,
        blogs: mergedBlogs,
        authors,
        certifications: certs,
        registrations: regs,
        dbRegistrations, // Add to state
        mentors,
        legacyUsers,
        competitions,
        adminProfile,
        contacts,
        subscribers,
        notifications,
        stats: {
          users: combinedUsers.length,
          courses: courses.length,
          posts: posts.length,
          blogs: mergedBlogs.length,
          authors: authors.length,
          certs: certs.length,
          regs: regs.length,
          messages: contacts.length,
          subs: subscribers.length,
          notifs: notifications.length,
          competitions: competitions.length,
        },
      });
    } catch (error) {
      // Partial data loaded; avoid crashing the dashboard
      toast.error(
        "Some dashboard data failed to load, showing available data.",
      );
    } finally {
      setLoading(false);
    }
  }, [user]);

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
        fetchData();
      }
    }
  }, [user, authLoading, router, fetchData, isPrivileged]);

  const createDeleteHandler = (deleteFunc, itemName) => async (id) => {
    if (window.confirm(`Are you sure you want to delete this ${itemName}?`)) {
      await toast.promise(deleteFunc(id), {
        loading: `Deleting ${itemName}...`,
        success: `${itemName} deleted!`,
        error: `Failed to delete ${itemName}.`,
      });
      fetchData();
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
    fetchData();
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
      // If author not provided and we're updating, omit author to keep existing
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
    fetchData();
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
    fetchData();
  };

  const handleRejectBlog = async (post) => {
    await toast.promise(updateBlog(post._id, { status: "rejected" }), {
      loading: "Rejecting post...",
      success: "Post rejected",
      error: "Failed to reject",
    });
    fetchData();
  };

  // --- NEW AUTHOR HANDLERS ---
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
    fetchData();
  };

  const handleViewAuthor = async (authorId) => {
    setIsViewAuthorModalOpen(true);
    setViewAuthorLoading(true);
    try {
      const authorData = await fetchAuthorById(authorId);
      setViewAuthor(authorData);
    } catch (err) {
      toast.error("Failed to fetch author details.");
      setIsViewAuthorModalOpen(false);
    } finally {
      setViewAuthorLoading(false);
    }
  };
  // --- END NEW AUTHOR HANDLERS ---

  const handleCertSubmit = async (formData) => {
    const action = certForm.mode === "add"
      ? addCertification(formData)
      : updateCertification(certForm.data._id, formData);

    await toast.promise(action, {
      loading: certForm.mode === "add" ? "Adding certificate..." : "Updating certificate...",
      success: certForm.mode === "add" ? "Certificate added!" : "Certificate updated!",
      error: certForm.mode === "add" ? "Failed to add certificate." : "Failed to update certificate.",
    });
    setIsAddCertModalOpen(false);
    fetchData();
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
    fetchData();
    setIsAddCompetitionModalOpen(false);
  };

  const handleOpenAddCompetitionModal = () => {
    setCompetitionForm({ mode: "add", data: null });
    setIsAddCompetitionModalOpen(true);
  };

  const handleOpenEditCompetitionModal = (competition) => {
    setCompetitionForm({ mode: "edit", data: competition });
    setIsAddCompetitionModalOpen(true);
  };

  const handleDeleteCompetition = createDeleteHandler(
    deleteCompetition,
    "competition",
  );

  const handlers = {
    handleDeleteUser: createDeleteHandler(deleteUser, "user"),
    handleDeleteCourse: createDeleteHandler(deleteCourse, "course"),
    handleDeletePost: createDeleteHandler(deletePost, "post"),
    handleDeleteCertification: createDeleteHandler(
      deleteCertification,
      "certificate",
    ),
    handleDeleteBlog: createDeleteHandler(deleteBlog, "blog post"),
    handleApproveBlog,
    handleRejectBlog,
    handleDeleteAuthor: createDeleteHandler(deleteAuthor, "author"),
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
    // --- ADD AUTHOR MODAL HANDLERS ---
    handleOpenAddAuthorModal: () => {
      setAuthorForm({ mode: "add", data: null });
      setIsAddAuthorModalOpen(true);
    },
    handleOpenEditAuthorModal: (author) => {
      setAuthorForm({ mode: "edit", data: author });
      setIsAddAuthorModalOpen(true);
    },
    handleViewAuthor,
    // --- END AUTHOR HANDLERS ---
    handleOpenEditCourseModal: (course) => {
      setCourseForm({ mode: "edit", data: course });
      setIsAddCourseModalOpen(true);
    },
    handleOpenAddCourseModal: () => {
      setCourseForm({ mode: "add", data: null });
      setIsAddCourseModalOpen(true);
    },
    handleOpenEditProfileModal: () => setIsEditProfileModalOpen(true),
    handleDeleteContact: createDeleteHandler(deleteAdminContact, "message"),
    handleDeleteSubscriber: createDeleteHandler(
      deleteAdminSubscriber,
      "subscriber",
    ),
    handleOpenAddNotificationModal: () => setIsAddNotificationModalOpen(true),
    handleDeleteNotification: createDeleteHandler(
      deleteNotification,
      "notification",
    ),
    handleOpenAddCompetitionModal,
    handleOpenEditCompetitionModal,
    handleDeleteCompetition,
  };

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Expose setCurrentView to handlers for navigation from home
  handlers.__setView = setCurrentView;


  const viewTitles = {
    home: "Overview", users: "Users", voting: "Voting",
    competitions: "Competitions", registrations: "Registrations", mentors: "Mentors",
    blog: "Blog Posts", authors: "Authors", contacts: "Messages",
    newsletter: "Newsletter", notifications: "Notifications",
    profile: "My Profile", settings: "Security",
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
    <div className="h-[calc(100vh-80px)] bg-[#f5f5f7] flex overflow-hidden">
      {/* ── Sidebar ───────────────────────────────────────────────── */}
      <div className="hidden lg:block flex-shrink-0 h-full z-30 overflow-hidden border-r border-gray-200/60">
        <AdminSidebar
          user={user}
          currentView={currentView}
          setCurrentView={setCurrentView}
          isOpen={sidebarOpen}
          setIsOpen={setSidebarOpen}
        />
      </div>

      {/* ── Main Content ──────────────────────────────────────────── */}
      <div className="flex-1 min-w-0 flex flex-col h-full overflow-hidden">

        {/* ── Top Bar ───────────────────────────────────────────── */}
        <div className="flex-shrink-0 z-20 bg-[#f5f5f7]/80 backdrop-blur-md border-b border-gray-200/60 px-4 py-3 flex items-center gap-3">
          {/* Mobile: open drawer */}
          <button
            onClick={() => setMobileDrawerOpen(true)}
            className="lg:hidden flex items-center justify-center w-9 h-9 text-gray-600 rounded-xl bg-white border border-gray-200 shadow-sm hover:shadow-md transition-all"
            aria-label="Open navigation"
          >
            <MoreHorizontal size={17} />
          </button>

          {/* Page title breadcrumb */}
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <div className="hidden sm:flex items-center gap-1.5">
              <span className="text-xs text-gray-400 font-medium">Admin</span>
              <span className="text-gray-300">/</span>
            </div>
            <h1 className="text-sm font-bold text-gray-900 truncate">
              {viewTitles[currentView] || currentView}
            </h1>
          </div>

          {/* Right: status dot only */}
          <div className="flex items-center gap-1.5 ml-auto flex-shrink-0">
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 bg-emerald-50 border border-emerald-200/60 rounded-lg">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wide">Live</span>
            </div>
          </div>
        </div>

        {/* ── Page Content ──────────────────────────────────────── */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 pb-24 lg:pb-6">
          <AdminContentArea
            currentView={currentView}
            data={data}
            handlers={handlers}
            loading={loading}
            role={user.role}
            fetchData={fetchData}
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
            },
          );
          setIsAddNotificationModalOpen(false);
          fetchData();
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
      {/* --- RENDER NEW MODALS --- */}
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
      {/* --- END NEW MODALS --- */}

      {data.adminProfile && (
        <EditProfileModal
          isOpen={isEditProfileModalOpen}
          onClose={() => setIsEditProfileModalOpen(false)}
          user={data.adminProfile}
          onProfileUpdate={handleProfileUpdate}
        />
      )}

      {/* ── Mobile Bottom Nav ─────────────────────────────────── */}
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

// Premium stat card with animated counter
const AnimatedNumber = ({ value }) => {
  const [display, setDisplay] = React.useState(0);
  React.useEffect(() => {
    if (!value) return;
    let start = 0;
    const end = parseInt(value, 10);
    if (start === end) return;
    const duration = 800;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start = Math.min(start + step, end);
      setDisplay(start);
      if (start >= end) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [value]);
  return <>{display}</>;
};

// The stats component for the dashboard home
const AdminHomeStats = ({ stats, loading }) => {
  const statCards = [
    {
      title: "Total Users",
      key: "users",
      icon: Users,
      gradient: "from-[#0071e3] to-[#34aadc]",
      bg: "bg-blue-50",
      text: "text-blue-600",
      accent: "#0071e3",
    },
    {
      title: "Blog Posts",
      key: "blogs",
      icon: Newspaper,
      gradient: "from-[#ff6b35] to-[#f7931e]",
      bg: "bg-orange-50",
      text: "text-orange-600",
      accent: "#ff6b35",
    },
    {
      title: "Authors",
      key: "authors",
      icon: PenTool,
      gradient: "from-[#34c759] to-[#30d158]",
      bg: "bg-emerald-50",
      text: "text-emerald-600",
      accent: "#34c759",
    },
    {
      title: "Certifications",
      key: "certs",
      icon: Award,
      gradient: "from-[#af52de] to-[#bf5af2]",
      bg: "bg-purple-50",
      text: "text-purple-600",
      accent: "#af52de",
    },
    {
      title: "Registrations",
      key: "regs",
      icon: BadgeCheck,
      gradient: "from-[#ff375f] to-[#ff6b6b]",
      bg: "bg-rose-50",
      text: "text-rose-600",
      accent: "#ff375f",
    },
    {
      title: "Messages",
      key: "messages",
      icon: MessageSquare,
      gradient: "from-[#5e5ce6] to-[#7d7aff]",
      bg: "bg-indigo-50",
      text: "text-indigo-600",
      accent: "#5e5ce6",
    },
    {
      title: "Newsletter",
      key: "subs",
      icon: Mail,
      gradient: "from-[#00c7be] to-[#32ade6]",
      bg: "bg-cyan-50",
      text: "text-cyan-600",
      accent: "#00c7be",
    },
    {
      title: "Notifications",
      key: "notifs",
      icon: Megaphone,
      gradient: "from-[#ff9500] to-[#ffcc02]",
      bg: "bg-amber-50",
      text: "text-amber-600",
      accent: "#ff9500",
    },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="h-36 bg-white rounded-2xl animate-pulse border border-gray-100" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3">
      {statCards.map(({ key, title, icon: Icon, gradient, bg, text, accent }) => (
        <div
          key={key}
          className="group relative bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 overflow-hidden p-5 cursor-default"
          style={{ boxShadow: `0 1px 3px rgba(0,0,0,0.06)` }}
        >
          {/* Subtle corner glow on hover */}
          <div
            className="absolute top-0 right-0 w-24 h-24 rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{ background: `radial-gradient(circle, ${accent}18 0%, transparent 70%)` }}
          />

          {/* Icon */}
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center text-white shadow-md mb-4 group-hover:scale-105 transition-transform duration-200`}>
            <Icon className="w-5 h-5" />
          </div>

          {/* Label */}
          <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">{title}</p>

          {/* Number */}
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-gray-900 tracking-tight tabular-nums">
              <AnimatedNumber value={stats[key] || 0} />
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};
