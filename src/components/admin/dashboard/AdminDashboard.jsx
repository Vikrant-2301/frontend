"use client";

import React, { useState, useEffect, useCallback } from "react";
import { toast } from "sonner";
import {
  fetchUsers,
  deleteUser,
  fetchRegistrations,
  fetchUserByEmail,
  updateUser,
  fetchAdminRegistrationsDB,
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

  const [selectedView, setSelectedView] = useState("spa-2025-db"); // Default to new DB

  const fetchData = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const [users, regs, dbRegsVal, adminProfile] = await Promise.all([
        fetchUsers(),
        fetchRegistrations(),
        fetchAdminRegistrationsDB().catch(e => { console.error("DB Fetch Error", e); return []; }),
        fetchUserByEmail(user.email),
      ]);
      
      const dbRegs = Array.isArray(dbRegsVal) ? dbRegsVal : [];

      setData({
        users,
        registrations: regs,
        dbRegistrations: dbRegs.map(reg => {
            const d = reg.registrationData || {};
            // Helper to get value from object with various possible keys
            const get = (keys) => {
                for (const k of keys) {
                    // Try exact match first
                    if (d[k]) return d[k];
                    // Try case-insensitive
                    const foundKey = Object.keys(d).find(dk => dk.toLowerCase() === k.toLowerCase());
                    if (foundKey) return d[foundKey];
                }
                return 'N/A';
            };

            return {
                _id: reg._id,
                fullName: get(['Name', 'Participant Name', 'Full Name']) !== 'N/A' ? get(['Name', 'Participant Name', 'Full Name']) : (reg.userEmail?.split('@')[0] || 'Unknown'),
                email: reg.userEmail || get(['Email', 'Email Address']),
                phoneNumber: get(['Phone', 'Phone Number', 'Mobile', 'Contact']),
                collegeName: get(['College', 'Institute', 'University', 'College Name']),
                course: get(['Course', 'Degree', 'Program']),
                academicYear: get(['Year', 'Academic Year', 'Batch']),
                nationality: get(['Nationality', 'Country']),
                registrationType: 'individual', // Default to individual for now unless team data is structured
                teamMembers: [], 
                // Add raw data for debugging if needed
                raw: d
            };
        }),
        stats: {
          users: users.length,
          regs: regs.length, // Just legacy count for now or sum?
          dbRegsCount: dbRegs.length
        },
        adminProfile,
      });
    } catch (error) {
        console.error("Dashboard Load Error", error);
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
      <AdminHomeStats stats={{...data.stats, regs: data.stats.regs + data.stats.dbRegsCount}} loading={loading} />

      <div className="space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <h2 className="text-xl font-bold">Registrations</h2>
            <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-600">Select Competition:</span>
                <select 
                    value={selectedView} 
                    onChange={(e) => setSelectedView(e.target.value)}
                    className="p-2 border rounded-md bg-white shadow-sm focus:ring-2 focus:ring-violet-500 outline-none"
                >
                    <option value="spa-2025-db">Student Project Award 2025 (Database) - {data.dbRegistrations?.length || 0}</option>
                    <option value="sheet">Legacy Registrations (Sheet) - {data.registrations?.length || 0}</option>
                </select>
            </div>
        </div>

        {selectedView === 'sheet' && (
             <RegistrationsTable
                registrationsData={data.registrations}
                onViewTeam={handleViewTeam}
                loading={loading}
            />
        )}

        {selectedView === 'spa-2025-db' && (
             <RegistrationsTable
                registrationsData={data.dbRegistrations || []}
                onViewTeam={handleViewTeam}
                loading={loading}
            />
        )}

        <div>
            <h2 className="text-xl font-bold mb-4 mt-8">Users</h2>
            <UsersTable
            usersData={data.users}
            handleDeleteUser={handleDeleteUser}
            loading={loading}
            />
        </div>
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
