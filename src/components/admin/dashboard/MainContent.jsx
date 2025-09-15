// src/components/admin/dashboard/MainContent.jsx
import React from "react";
import UsersTable from "@/components/admin/tables/UsersTable";
import CoursesTable from "@/components/admin/tables/CoursesTable";
import PostsTable from "@/components/admin/tables/PostsTable";
import CertificationsTable from "@/components/admin/tables/CertificationsTable";
import RegistrationsTable from "@/components/admin/tables/RegistrationsTable";

function MainContent({
  currentView,
  fetchDataFunctions,
  dataStates,
  loading,
  error,
  handleDeleteUser,
  handleDeleteCourse,
  handleOpenEditCourseModal,
  handleDeletePost,
  handleDeleteCertification,
  handleOpenTeamMembersModal,
  handleOpenAddCourseModal,
  handleOpenAddCertificationModal,
}) {
  const {
    fetchUsers,
    fetchCourses,
    fetchPosts,
    fetchCertifications,
    fetchRegistrations,
  } = fetchDataFunctions;
  const {
    usersData,
    coursesData,
    postsData,
    certificationsData,
    registrationsData,
  } = dataStates;

  const LoadingSpinner = () => (
    <div className="flex flex-col justify-center items-center h-64">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
      <p className="mt-4 text-gray-600">Loading data, please wait...</p>
    </div>
  );

  const ErrorMessage = ({ message }) => (
    <div className="flex justify-center items-center h-64">
      <div
        className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative max-w-lg w-full"
        role="alert"
      >
        <strong className="font-bold">Error: </strong>
        <span className="block sm:inline">{message}</span>
      </div>
    </div>
  );

  const renderContent = () => {
    if (loading) return <LoadingSpinner />;
    if (error) return <ErrorMessage message={error} />;

    switch (currentView) {
      case "home": {
        const cardClassMap = {
          blue: "bg-blue-50 border-blue-200 text-blue-600",
          green: "bg-green-50 border-green-200 text-green-600",
          yellow: "bg-yellow-50 border-yellow-200 text-yellow-600",
          purple: "bg-purple-50 border-purple-200 text-purple-600",
          pink: "bg-pink-50 border-pink-200 text-pink-600",
        };

        const stats = [
          { title: "Users", count: usersData.length, color: "blue" },
          { title: "Courses", count: coursesData.length, color: "green" },
          { title: "Posts", count: postsData.length, color: "yellow" },
          {
            title: "Certifications",
            count: certificationsData.length,
            color: "purple",
          },
          {
            title: "Registrations",
            count: registrationsData.length,
            color: "pink",
          },
        ];

        return (
          <div className="p-6 bg-white rounded-lg shadow-md">
            <h1 className="text-3xl font-bold mb-4 text-gray-800">
              Welcome to the Admin Dashboard
            </h1>
            <p className="text-lg text-gray-700 mb-6">
              Select an option from the sidebar to manage your content.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {stats.map(({ title, count, color }) => (
                <div
                  key={title}
                  className={`p-6 rounded-lg shadow-sm border ${cardClassMap[color]}`}
                >
                  <h2 className="text-xl font-semibold text-gray-800 mb-2">
                    {title}
                  </h2>
                  <p className="text-3xl font-bold">{count}</p>
                </div>
              ))}
            </div>
          </div>
        );
      }
      case "users":
        return (
          <UsersTable
            usersData={usersData}
            fetchUsers={fetchUsers}
            handleDeleteUser={handleDeleteUser}
            loading={loading}
          />
        );
      case "courses":
        return (
          <CoursesTable
            coursesData={coursesData}
            fetchCourses={fetchCourses}
            handleDeleteCourse={handleDeleteCourse}
            handleOpenEditCourseModal={handleOpenEditCourseModal}
            handleOpenAddCourseModal={handleOpenAddCourseModal}
            loading={loading}
          />
        );
      case "posts":
        return (
          <PostsTable
            postsData={postsData}
            fetchPosts={fetchPosts}
            handleDeletePost={handleDeletePost}
            loading={loading}
          />
        );
      case "certifications":
        return (
          <CertificationsTable
            certificationsData={certificationsData}
            fetchCertifications={fetchCertifications}
            handleDeleteCertification={handleDeleteCertification}
            handleOpenAddCertificationModal={handleOpenAddCertificationModal}
            loading={loading}
          />
        );
      case "registrations":
        return (
          <RegistrationsTable
            registrationsData={registrationsData}
            fetchRegistrations={fetchRegistrations}
            handleOpenTeamMembersModal={handleOpenTeamMembersModal}
            loading={loading}
          />
        );
      default:
        return null;
    }
  };

  return <div className="container mx-auto px-4 py-6">{renderContent()}</div>;
}

export default MainContent;
