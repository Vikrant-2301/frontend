// src/app/admin/dashboard/page.js
"use client";

import React, { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import Loader from "@/components/blocks/Global/loader";
import AdminDashboardLayout from "@/components/admin/dashboard/AdminDashboardLayout"; // Updated import

const AdminDashboardPage = () => {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && (!user || user.role !== 'admin')) {
      router.push("/auth/login");
    }
  }, [user, loading, router]);

  if (loading || !user || user.role !== 'admin') {
    return <Loader />;
  }
  
  // The new layout component is rendered here
  return <AdminDashboardLayout />;
};

export default AdminDashboardPage;