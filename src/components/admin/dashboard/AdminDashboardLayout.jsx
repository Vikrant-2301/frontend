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
  deleteCertification,
  fetchRegistrations,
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
} from "@/hooks/adminLocalApi";

import AdminSidebar from "@/components/admin/dashboard/AdminSidebar";
import UsersTable from "@/components/admin/tables/UsersTable";
import RegistrationsTable from "@/components/admin/tables/RegistrationsTable";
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
  Menu,
  Newspaper,
  PenTool,
  MessageSquare,
  Mail,
  Megaphone,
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
  const [regSource, setRegSource] = useState("student-project-award-2025");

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
    case "registrations":
      return (
        <div className="space-y-4">
             <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                <h2 className="text-lg font-semibold text-gray-800">Registration Data</h2>
                <div className="flex items-center gap-3">
                    <span className="text-sm font-medium text-gray-500">Source:</span>
                    <select 
                        value={regSource} 
                        onChange={(e) => setRegSource(e.target.value)}
                        className="p-2 text-sm border border-gray-300 rounded-md bg-white shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    >
                        <option value="student-project-award-2025">Student Project Award 2025 (Database) - {data.dbRegistrations?.filter(r => r.competitionSlug === 'student-project-award-2025').length || 0}</option>
                        <option value="the-social-hub">The Social Hub (Database) - {data.dbRegistrations?.filter(r => r.competitionSlug === 'the-social-hub').length || 0}</option>
                        <option value="archi-veda">ArchiVeda (Database) - {data.dbRegistrations?.filter(r => r.competitionSlug === 'archi-veda').length || 0}</option>
                        <option value="sheet">Legacy Registrations (Sheet) - {data.registrations?.length || 0}</option>
                    </select>
                </div>
            </div>

            <RegistrationsTable
            registrationsData={
                regSource === 'sheet' 
                ? data.registrations 
                : (data.dbRegistrations || []).filter(r => r.competitionSlug === regSource)
            }
            competitions={data.competitions}
            onViewTeam={handlers.handleViewTeam}
            loading={loading}
            />
        </div>
      );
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
          handleDeleteCertification={handlers.handleDeleteCertification}
          handleOpenAddCertificationModal={
            handlers.handleOpenAddCertificationModal
          }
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

    // ... existing cases ...
    case "settings":
      return <SecurityPanel />;
    case "home":
    default:
      return (
        <>
          <AdminHomeStats stats={data.stats} loading={loading} />
          <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2">
              <SampleCharts users={data.users} />
            </div>
            <div>
              <GlobalSettingsCard />
            </div>
          </div>
        </>
      );
  }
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
    stats: {},
    adminProfile: null,
  });
  const [loading, setLoading] = useState(true);

  // --- Modals State ---
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState([]);
  const [isAddCourseModalOpen, setIsAddCourseModalOpen] = useState(false);
  const [isAddCertModalOpen, setIsAddCertModalOpen] = useState(false);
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
        fetchRegistrations(),
        fetchUserByEmail(user.email),
        fetchAdminBlogs(),
        fetchAuthors(),
        fetchAdminContacts(),
        fetchAdminSubscribers(),
        fetchAdminNotifications(),
        fetchPendingBlogs(),
        fetchAllCompetitions(),
        fetchAdminRegistrationsDB(), // Added fetch
      ]);
      const get = (i, def = []) =>
        results[i]?.status === "fulfilled" ? results[i].value : def;
      const users = get(0, []);
      const courses = get(1, []);
      const posts = get(2, []);
      const certs = get(3, []);
      const regs = get(4, []);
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
                registrationType: 'individual',
                teamMembers: [],
                raw: d,
                createdAt: reg.createdAt,
                competitionSlug: reg.competitionId?.slug
            };
        });

      // Group by Payment ID
      const groupedRegs = {};
      const individualRegs = [];

      allDbRegs.forEach(reg => {
          if (reg.paymentId && reg.paymentId !== 'N/A') {
              if (!groupedRegs[reg.paymentId]) {
                  groupedRegs[reg.paymentId] = [];
              }
              groupedRegs[reg.paymentId].push(reg);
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


      const mergedBlogs = [
        ...blogs,
        ...pendingBlogs.map((pb) => ({
          ...pb,
          status: "pending",
          source: "pending-local",
          author: null,
        })),
      ];
      setData({
        users,
        courses,
        posts,
        blogs: mergedBlogs,
        authors,
        certifications: certs,
        registrations: regs,
        dbRegistrations, // Add to state
        competitions,
        adminProfile,
        contacts,
        subscribers,
        notifications,
        stats: {
          users: users.length,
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
    await toast.promise(addCertification(formData), {
      loading: "Adding certificate...",
      success: "Certificate added!",
      error: "Failed to add certificate.",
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
    handleOpenAddCertificationModal: () => setIsAddCertModalOpen(true),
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

  if (authLoading || !user || !isPrivileged) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  const NAVBAR_HEIGHT = "80px";

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex flex-row items-start gap-0 w-full">
        <aside className="hidden lg:block w-72 flex-shrink-0 sticky top-[80px] h-[calc(100vh-80px)] dropdown-scrollbar overflow-y-auto">
          <AdminSidebar
            user={user}
            currentView={currentView}
            setCurrentView={setCurrentView}
            isOpen={sidebarOpen}
            setIsOpen={setSidebarOpen}
          />
        </aside>

        <div className="flex-1 min-w-0">
          <div className="lg:hidden mb-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex items-center gap-2 text-gray-600 font-semibold p-2 rounded-md hover:bg-gray-100"
            >
              <Menu size={20} />
              Admin Menu
            </button>
          </div>
          <AdminContentArea
            currentView={currentView}
            data={data}
            handlers={handlers}
            loading={loading}
            role={user.role}
            fetchData={fetchData} // <-- **PROP IS PASSED HERE**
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
    </div>
  );
}

// The stats component for the dashboard home, now using the StatCard component
const AdminHomeStats = ({ stats, loading }) => {
  const statCards = [
    {
      title: "Total Users",
      key: "users",
      icon: Users,
      color: "from-blue-500 to-cyan-400",
      bg: "bg-blue-50",
    },
    {
      title: "Total Blog Posts",
      key: "blogs",
      icon: Newspaper,
      color: "from-orange-500 to-amber-400",
      bg: "bg-orange-50",
    },
    {
      title: "Total Authors",
      key: "authors",
      icon: PenTool,
      color: "from-emerald-500 to-teal-400",
      bg: "bg-emerald-50",
    },
    {
      title: "Total Certifications",
      key: "certs",
      icon: Award,
      color: "from-violet-500 to-purple-400",
      bg: "bg-purple-50",
    },
    {
      title: "Total Registrations",
      key: "regs",
      icon: BadgeCheck,
      color: "from-pink-500 to-rose-400",
      bg: "bg-pink-50",
    },
    {
      title: "Support Messages",
      key: "messages",
      icon: MessageSquare,
      color: "from-indigo-500 to-blue-400",
      bg: "bg-indigo-50",
    },
    {
      title: "Newsletter Subs",
      key: "subs",
      icon: Mail,
      color: "from-cyan-500 to-sky-400",
      bg: "bg-cyan-50",
    },
    {
      title: "Notifications",
      key: "notifs",
      icon: Megaphone,
      color: "from-yellow-400 to-orange-400",
      bg: "bg-yellow-50",
    },
  ];

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="h-40 bg-gray-100 rounded-3xl animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 m-6">
      {statCards.map(({ key, title, icon: Icon, color, bg }) => (
        <div
          key={key}
          className="relative group p-6 rounded-3xl bg-white border border-gray-100 shadow-xl shadow-gray-200/50 hover:shadow-2xl hover:shadow-blue-500/10 hover:-translate-y-1 transition-all duration-300 overflow-hidden"
        >
          {/* Background Decor */}
          <div
            className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${color} opacity-10 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-110`}
          />

          <div className="relative z-10">
            <div
              className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${color} flex items-center justify-center text-white shadow-lg mb-4 group-hover:rotate-6 transition-transform`}
            >
              <Icon className="w-6 h-6" />
            </div>

            <h3 className="text-gray-500 text-sm font-semibold tracking-wide uppercase">
              {title}
            </h3>
            <div className="flex items-baseline gap-2 mt-1">
              <span className="text-3xl font-black text-gray-800 tracking-tight">
                {stats[key] || 0}
              </span>
              <span
                className={`text-xs font-bold px-2 py-0.5 rounded-full ${bg} ${color.replace("from-", "text-").split(" ")[0]}`}
              >
                +12%
              </span>
            </div>
            <p className="text-gray-400 text-xs mt-2 font-medium">
              Updated just now
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};
