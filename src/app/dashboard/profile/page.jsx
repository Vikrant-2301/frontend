"use client";

import React, { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Loader2 } from "lucide-react";
import ProfileHeader from "@/components/dashboard/profile-widgets/ProfileHeader";
import DetailedInfoCard from "@/components/dashboard/profile-widgets/DetailedInfoCard";
import EditProfileModal from "@/components/dashboard/profile-widgets/EditProfileModal";

const ProfilePageContent = () => {
  // Use 'user' directly from useAuth, and introduce 'setUser' to update the context
  const { user, loading: authLoading, setUser } = useAuth();
  const searchParams = useSearchParams();
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  useEffect(() => {
    if (searchParams.get("edit") === "true") {
      setIsEditModalOpen(true);
    }
  }, [searchParams]);

  // This function will be passed to the modal to update the global user state
  const handleProfileUpdate = (updatedData) => {
    setUser((prev) => ({ ...prev, ...updatedData }));
  };

  if (authLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin text-gray-500" />
      </div>
    );
  }

  if (!user) {
    // This case is handled by the layout, but as a fallback:
    return (
      <div className="text-center text-gray-600 p-8 bg-gray-50 rounded-lg">
        Please log in to view your profile.
      </div>
    );
  }

  return (
    <>
      <div className="space-y-6">
        <ProfileHeader user={user} />
        <DetailedInfoCard user={user} onEdit={() => setIsEditModalOpen(true)} />
      </div>
      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        user={user}
        onProfileUpdate={handleProfileUpdate}
      />
    </>
  );
};

const ProfilePage = () => {
  return (
    <React.Suspense fallback={<div className="flex items-center justify-center h-full"><Loader2 className="w-8 h-8 animate-spin text-gray-500" /></div>}>
      <ProfilePageContent />
    </React.Suspense>
  );
};

export default ProfilePage;
