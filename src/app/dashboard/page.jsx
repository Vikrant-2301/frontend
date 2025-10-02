// src/app/dashboard/page.jsx
"use client";

import React, { Suspense } from "react";
import { useAuth } from "@/hooks/useAuth";
import Loader from "@/components/blocks/Global/loader";
import UserDashboard from "@/components/dashboard/UserDashboard";

function DashboardPageContent() {
  const { user, loading } = useAuth();

  if (loading || !user) {
    return <Loader />;
  }

  // This page is now only for regular users. Admins are redirected by the layout.
  return <UserDashboard />;
}

const DashboardPage = () => {
  return (
    <Suspense fallback={<Loader />}>
      <DashboardPageContent />
    </Suspense>
  );
};

export default DashboardPage;
