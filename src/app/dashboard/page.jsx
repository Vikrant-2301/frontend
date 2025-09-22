"use client";

import React, { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import Loader from "@/components/blocks/Global/loader";
import UserDashboardContent from "@/components/dashboard/Index";
import CompleteProfileModal from "@/components/dashboard/CompleteProfileModal";

function DashboardPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user, loading } = useAuth();
  const [isProfileModalOpen, setProfileModalOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login");
    } else if (!loading && user?.role === "admin") {
      router.push("/admin/dashboard");
    } else if (!loading && user && searchParams.get("new") === "true") {
      setProfileModalOpen(true);
      // Clean the URL
      router.replace("/dashboard", undefined, { shallow: true });
    }
  }, [user, loading, router, searchParams]);

  if (loading || !user || user.role === "admin") {
    return <Loader />;
  }

  const handleProfileComplete = (updatedUser) => {
    // Optionally, you can update the user state here if needed
  };

  return (
    <>
      <UserDashboardContent />
      <CompleteProfileModal
        isOpen={isProfileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        onProfileComplete={handleProfileComplete}
      />
    </>
  );
}

const DashboardPage = () => {
  return (
    <Suspense fallback={<Loader />}>
      <DashboardPageContent />
    </Suspense>
  );
};

export default DashboardPage;
