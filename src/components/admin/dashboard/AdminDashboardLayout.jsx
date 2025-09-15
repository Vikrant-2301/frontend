// src/components/admin/dashboard/AdminDashboardLayout.jsx
"use client";

import React, { useState, useEffect, useCallback } from "react";
import { toast } from "react-hot-toast";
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
  deleteCertification,
  fetchRegistrations,
} from "@/hooks/api";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/dashboard/app-sidebar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import UsersTable from "@/components/admin/tables/UsersTable";
import RegistrationsTable from "@/components/admin/tables/RegistrationsTable";
import TeamMembersModal from "@/components/admin/modals/TeamMembersModal";
import {
  Loader2,
  Users,
  BookOpen,
  FileText,
  Award,
  BadgeCheck,
} from "lucide-react";

// The content area that switches between different views
const AdminContentArea = ({ currentView, data, handlers, loading }) => {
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
        />
      );
    case "registrations":
      return (
        <RegistrationsTable
          registrationsData={data.registrations}
          onViewTeam={handlers.handleViewTeam}
          loading={loading}
        />
      );
    case "home":
    default:
      return <AdminHomeStats stats={data.stats} loading={loading} />;
  }
};

// The main layout for the admin dashboard
export default function AdminDashboardLayout() {
  const [currentView, setCurrentView] = useState("home");
  const [data, setData] = useState({
    users: [],
    courses: [],
    posts: [],
    certifications: [],
    registrations: [],
    stats: {},
  });
  const [loading, setLoading] = useState(true);
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState([]);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [users, courses, posts, certs, regs] = await Promise.all([
        fetchUsers(),
        fetchCourses(),
        fetchPosts(),
        fetchCertifications(),
        fetchRegistrations(),
      ]);
      setData({
        users,
        courses,
        posts,
        certifications: certs,
        registrations: regs,
        stats: {
          users: users.length,
          courses: courses.length,
          posts: posts.length,
          certs: certs.length,
          regs: regs.length,
        },
      });
    } catch (error) {
      toast.error("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const handleDeleteUser = async (id) => {
    if (window.confirm("Are you sure?")) {
      await toast.promise(deleteUser(id), {
        loading: "Deleting user...",
        success: "User deleted!",
        error: "Failed to delete user.",
      });
      fetchData();
    }
  };

  const handleViewTeam = (team) => {
    setSelectedTeam(team);
    setIsTeamModalOpen(true);
  };

  const handlers = { handleDeleteUser, handleViewTeam };

  return (
    <SidebarProvider>
      <div className="min-h-screen lg:flex">
        <AppSidebar currentView={currentView} setCurrentView={setCurrentView} />
        <SidebarInset className="min-h-[calc(100vh-80px)] w-full p-4 md:p-6 lg:p-8">
          <header className="flex items-center justify-between mb-6">
            <h1 className="text-3xl font-bold capitalize">{currentView}</h1>
            <SidebarTrigger className="lg:hidden" />
          </header>
          <AdminContentArea
            currentView={currentView}
            data={data}
            handlers={handlers}
            loading={loading}
          />
        </SidebarInset>
      </div>
      <TeamMembersModal
        isOpen={isTeamModalOpen}
        onClose={() => setIsTeamModalOpen(false)}
        teamMembers={selectedTeam}
      />
    </SidebarProvider>
  );
}

// The stats component for the dashboard home
const AdminHomeStats = ({ stats, loading }) => {
  const statCards = [
    { title: "Total Users", key: "users", icon: Users, color: "text-blue-500" },
    {
      title: "Total Courses",
      key: "courses",
      icon: BookOpen,
      color: "text-green-500",
    },
    {
      title: "Total Posts",
      key: "posts",
      icon: FileText,
      color: "text-yellow-500",
    },
    {
      title: "Total Certifications",
      key: "certs",
      icon: Award,
      color: "text-purple-500",
    },
    {
      title: "Total Registrations",
      key: "regs",
      icon: BadgeCheck,
      color: "text-pink-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {statCards.map(({ key, title, icon: Icon, color }) => (
        <Card key={key}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{title}</CardTitle>
            <Icon className={`h-5 w-5 ${color}`} />
          </CardHeader>
          <CardContent>
            {loading ? (
              <div className="h-8 w-1/2 animate-pulse rounded-md bg-gray-200" />
            ) : (
              <div className="text-2xl font-bold">{stats[key]}</div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};
