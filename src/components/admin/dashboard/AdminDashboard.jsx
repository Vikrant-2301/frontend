"use client";

import React, { useState, useEffect, useCallback } from "react";
import { toast } from "react-hot-toast";
import {
  fetchUsers,
  deleteUser,
  fetchRegistrations,
  fetchUserByEmail,
  updateUser,
} from "@/hooks/api";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import UsersTable from "@/components/admin/tables/UsersTable";
import RegistrationsTable from "@/components/admin/tables/RegistrationsTable";
import TeamMembersModal from "@/components/admin/modals/TeamMembersModal";
import { Loader2, Users, BadgeCheck } from "lucide-react";
import ProfileHeader from "@/components/dashboard/profile-widgets/ProfileHeader";
import DetailedInfoCard from "@/components/dashboard/profile-widgets/DetailedInfoCard";
import EditProfileModal from "@/components/dashboard/profile-widgets/EditProfileModal";

// Stats component for the dashboard home
const AdminHomeStats = ({ stats, loading }) => {
  const statCards = [
    { title: "Total Users", key: "users", icon: Users, color: "text-blue-500" },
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
              <div className="text-2xl font-bold">{stats[key] || 0}</div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default function AdminDashboard() {
  const [data, setData] = useState({
    users: [],
    registrations: [],
    stats: {},
    adminProfile: null,
  });
  const [loading, setLoading] = useState(true);
  const [isTeamModalOpen, setIsTeamModalOpen] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const { user } = useAuth();

  const fetchData = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const [users, regs, adminProfile] = await Promise.all([
        fetchUsers(),
        fetchRegistrations(),
        fetchUserByEmail(user.email),
      ]);
      setData({
        users,
        registrations: regs,
        stats: {
          users: users.length,
          regs: regs.length,
        },
        adminProfile,
      });
    } catch (error) {
      toast.error("Failed to load admin dashboard data.");
    } finally {
      setLoading(false);
    }
  }, [user]);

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

  const handleProfileUpdate = async (updatedData) => {
    const updatedAdmin = await updateUser(updatedData);
    setData((prev) => ({ ...prev, adminProfile: updatedAdmin }));
  };

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center p-16">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold text-gray-800">Welcome, Admin!</h1>
      <AdminHomeStats stats={data.stats} loading={loading} />

      <div className="space-y-8">
        <RegistrationsTable
          registrationsData={data.registrations}
          onViewTeam={handleViewTeam}
          loading={loading}
        />
        <UsersTable
          usersData={data.users}
          handleDeleteUser={handleDeleteUser}
          loading={loading}
        />
      </div>

      {data.adminProfile && (
        <div className="space-y-6">
          <ProfileHeader user={data.adminProfile} />
          <DetailedInfoCard
            user={data.adminProfile}
            onEdit={() => setIsEditModalOpen(true)}
          />
        </div>
      )}

      <TeamMembersModal
        isOpen={isTeamModalOpen}
        onClose={() => setIsTeamModalOpen(false)}
        teamMembers={selectedTeam}
      />

      {data.adminProfile && (
        <EditProfileModal
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          user={data.adminProfile}
          onProfileUpdate={handleProfileUpdate}
        />
      )}
    </div>
  );
}
