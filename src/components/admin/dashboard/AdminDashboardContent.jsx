// src/components/admin/dashboard/AdminDashboardContent.jsx
"use client";

import React, { useState, useEffect, useCallback, Fragment } from "react";
import Image from "next/image";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { Dialog, Transition } from "@headlessui/react";
import {
  Users,
  LayoutDashboard,
  BookOpen,
  FileText,
  Award,
  BadgeCheck,
  LogOut,
  Menu,
  X,
  PlusCircle,
} from "lucide-react";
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
import UsersTable from "@/components/admin/tables/UsersTable";
import CoursesTable from "@/components/admin/tables/CoursesTable";
import PostsTable from "@/components/admin/tables/PostsTable";
import CertificationsTable from "@/components/admin/tables/CertificationsTable";
import RegistrationsTable from "@/components/admin/tables/RegistrationsTable";
import AddCourseModal from "@/components/admin/modals/AddCourseModal";
import AddCertificationModal from "@/components/admin/modals/AddCertificationModal";
import TeamMembersModal from "@/components/admin/modals/TeamMembersModal";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Loader2 } from "lucide-react";

// --- MAIN ADMIN DASHBOARD LAYOUT ---
export default function AdminDashboardLayout() {
  const { user, logout } = useAuth();
  const [currentView, setCurrentView] = useState("home");
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  // Data states
  const [usersData, setUsersData] = useState([]);
  const [coursesData, setCoursesData] = useState([]);
  const [postsData, setPostsData] = useState([]);
  const [certificationsData, setCertificationsData] = useState([]);
  const [registrationsData, setRegistrationsData] = useState([]);
  const [loading, setLoading] = useState(true);

  // Modal and form states
  const [isAddCourseModalOpen, setIsAddCourseModalOpen] = useState(false);
  const [isAddCertModalOpen, setIsAddCertModalOpen] = useState(false);
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState([]);
  const [courseForm, setCourseForm] = useState({ mode: "add", data: null });

  const navItems = [
    { title: "Home", view: "home", icon: LayoutDashboard },
    { title: "Users", view: "users", icon: Users },
    { title: "Courses", view: "courses", icon: BookOpen },
    { title: "Posts", view: "posts", icon: FileText },
    { title: "Certificates", view: "certifications", icon: Award },
    { title: "Registrations", view: "registrations", icon: BadgeCheck },
  ];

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
      setUsersData(users);
      setCoursesData(courses);
      setPostsData(posts);
      setCertificationsData(certs);
      setRegistrationsData(regs);
    } catch (error) {
      toast.error("Failed to load dashboard data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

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

  const handleCertSubmit = async (formData) => {
    await toast.promise(addCertification(formData), {
      loading: "Adding certificate...",
      success: "Certificate added!",
      error: "Failed to add certificate.",
    });
    setIsAddCertModalOpen(false);
    fetchData();
  };

  const createDeleteHandler = (deleteFunc, itemName) => async (id) => {
    if (window.confirm(`Are you sure you want to delete this ${itemName}?`)) {
      await toast.promise(deleteFunc(id), {
        loading: `Deleting ${itemName}...`,
        success: `${itemName} deleted successfully!`,
        error: `Failed to delete ${itemName}.`,
      });
      fetchData();
    }
  };

  const handleDeleteUser = createDeleteHandler(deleteUser, "user");
  const handleDeleteCourse = createDeleteHandler(deleteCourse, "course");
  const handleDeletePost = createDeleteHandler(deletePost, "post");
  const handleDeleteCertification = createDeleteHandler(
    deleteCertification,
    "certificate"
  );

  const renderContent = () => {
    if (loading && currentView !== "home")
      return (
        <div className="flex justify-center items-center h-full">
          <Loader2 className="animate-spin text-blue-600 h-8 w-8" />
        </div>
      );

    switch (currentView) {
      case "home":
        return (
          <AdminHomeStats
            stats={{
              users: usersData.length,
              courses: coursesData.length,
              posts: postsData.length,
              certs: certificationsData.length,
              regs: registrationsData.length,
            }}
            loading={loading}
          />
        );
      case "users":
        return (
          <UsersTable
            usersData={usersData}
            handleDeleteUser={handleDeleteUser}
          />
        );
      case "courses":
        return (
          <CoursesTable
            coursesData={coursesData}
            handleDeleteCourse={handleDeleteCourse}
            onEdit={(course) => {
              setCourseForm({ mode: "edit", data: course });
              setIsAddCourseModalOpen(true);
            }}
          />
        );
      case "posts":
        return (
          <PostsTable
            postsData={postsData}
            handleDeletePost={handleDeletePost}
          />
        );
      case "certifications":
        return (
          <CertificationsTable
            certificationsData={certificationsData}
            handleDeleteCertification={handleDeleteCertification}
          />
        );
      case "registrations":
        return (
          <RegistrationsTable
            registrationsData={registrationsData}
            onViewTeam={(team) => {
              setSelectedTeam(team);
              setIsTeamModalOpen(true);
            }}
          />
        );
      default:
        return (
          <AdminHomeStats
            stats={{
              users: usersData.length,
              courses: coursesData.length,
              posts: postsData.length,
              certs: certificationsData.length,
              regs: registrationsData.length,
            }}
            loading={loading}
          />
        );
    }
  };

  const userInitials =
    (user.firstName?.charAt(0) || "") +
    (user.lastName?.charAt(0) || user.email.charAt(0) || "A").toUpperCase();

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-gray-900 text-gray-200">
      <div className="p-4 border-b border-gray-700">
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/assets/ui/logo_gif.gif"
            alt="Logo"
            width={32}
            height={32}
            unoptimized
          />
          <h2 className="text-xl font-bold text-white">DiscoverArch</h2>
        </Link>
      </div>
      <nav className="flex-grow p-4 space-y-2">
        {navItems.map((item) => (
          <button
            key={item.view}
            onClick={() => {
              setCurrentView(item.view);
              setSidebarOpen(false);
            }}
            className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              currentView === item.view
                ? "bg-blue-600 text-white"
                : "hover:bg-gray-700 hover:text-white"
            }`}
          >
            <item.icon className="h-5 w-5" />
            <span>{item.title}</span>
          </button>
        ))}
      </nav>
      <div className="p-4 border-t border-gray-700">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium hover:bg-red-600 hover:text-white transition-colors"
        >
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 flex">
      <aside className="hidden lg:block w-64 flex-shrink-0">
        <SidebarContent />
      </aside>
      <Transition.Root show={isSidebarOpen} as={Fragment}>
        <Dialog
          as="div"
          className="relative z-50 lg:hidden"
          onClose={setSidebarOpen}
        >
          <Transition.Child
            as={Fragment}
            enter="transition-opacity ease-linear duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="transition-opacity ease-linear duration-300"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/50" />
          </Transition.Child>
          <div className="fixed inset-0 flex">
            <Transition.Child
              as={Fragment}
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-x-full"
              enterTo="translate-x-0"
              leave="transition ease-in-out duration-300 transform"
              leaveFrom="translate-x-0"
              leaveTo="-translate-x-full"
            >
              <Dialog.Panel className="relative mr-16 flex w-full max-w-xs flex-1">
                <SidebarContent />
              </Dialog.Panel>
            </Transition.Child>
          </div>
        </Dialog>
      </Transition.Root>

      <div className="flex-1 flex flex-col w-0">
        <header className="bg-white dark:bg-gray-800 shadow-sm p-4 flex items-center justify-between lg:justify-end sticky top-0 z-40">
          <button
            onClick={() => setSidebarOpen(true)}
            className="lg:hidden text-gray-600 dark:text-gray-300"
          >
            <Menu className="h-6 w-6" />
          </button>
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-700 dark:text-gray-200 hidden sm:inline">
              {user.firstName} {user.lastName}
            </span>
            <Avatar className="h-9 w-9">
              <AvatarImage
                src={`https://avatar.vercel.sh/${user.email}`}
                alt={user.firstName || "Admin"}
              />
              <AvatarFallback>{userInitials}</AvatarFallback>
            </Avatar>
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold capitalize">{currentView}</h1>
            {currentView === "courses" && (
              <Button
                onClick={() => {
                  setCourseForm({ mode: "add", data: null });
                  setIsAddCourseModalOpen(true);
                }}
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Course
              </Button>
            )}
            {currentView === "certifications" && (
              <Button
                onClick={() => {
                  setIsAddCertModalOpen(true);
                }}
              >
                <PlusCircle className="mr-2 h-4 w-4" />
                Add Certificate
              </Button>
            )}
          </div>
          {renderContent()}
        </main>
      </div>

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
      />
      <TeamMembersModal
        isOpen={isTeamModalOpen}
        onClose={() => setIsTeamModalOpen(false)}
        teamMembers={selectedTeam}
      />
    </div>
  );
}

// --- STATS COMPONENT FOR HOME VIEW ---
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
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {statCards.map(({ key, title, icon: Icon, color }) => (
        <Card key={key} className="p-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-gray-500">{title}</h3>
            <Icon className={`h-6 w-6 ${color}`} />
          </div>
          {loading ? (
            <div className="h-8 w-1/2 bg-gray-200 rounded animate-pulse mt-2"></div>
          ) : (
            <p className="text-3xl font-bold mt-2">{stats[key]}</p>
          )}
        </Card>
      ))}
    </div>
  );
};
