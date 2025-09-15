"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import Loader from "@/components/blocks/Global/loader";
import UserDashboardContent from "@/components/dashboard/Index"; // Import the correct dashboard content

const DashboardPage = () => {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    // If loading is finished and there's no user, redirect to login.
    if (!loading && !user) {
      router.push("/auth/login");
    }
    // If the user is an admin, redirect them to the admin dashboard.
    else if (!loading && user?.role === "admin") {
      router.push("/admin/dashboard");
    }
  }, [user, loading, router]);

  // Show a full-page loader while checking authentication or if redirection is occurring.
  if (loading || !user || user.role === "admin") {
    return <Loader />;
  }

  // Once authenticated as a regular user, render the self-contained dashboard layout.
  return <UserDashboardContent />;
};

export default DashboardPage;
