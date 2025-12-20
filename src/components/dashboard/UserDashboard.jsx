"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "react-hot-toast";
import { Loader2 } from "lucide-react";
import MyCompetitionsCard from "./profile-widgets/MyCompetitionsCard";
import CalendarCard from "./profile-widgets/CalendarCard";
import NotificationsCard from "./profile-widgets/NotificationsCard";
import { fetchUserByEmail, fetchSheetRegistrations } from "@/hooks/api";
import { createPendingBlog } from "@/hooks/adminLocalApi";
import { fetchUserNotificationsLocal } from "@/hooks/adminLocalApi";
import AddBlogModal from "@/components/admin/modals/AddBlogModal";
import { Button } from "@/components/ui/button";

const hardcodedCompetition = {
  _id: "spa-2025-static",
  name: "Student Project Awards 2025",
  startDate: "2025-10-12T03:00:00",
  endDate: "2026-04-10T23:59:00",
};

const UserDashboard = () => {
  const { user: authUser, loading: authLoading } = useAuth();
  const [userData, setUserData] = useState(null);
  const [competitions, setCompetitions] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [userRegistration, setUserRegistration] = useState(null);
  const [dataLoading, setDataLoading] = useState(true);
  const [isAddBlogModalOpen, setIsAddBlogModalOpen] = useState(false);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (authLoading || !authUser?.email) {
        if (!authLoading) setDataLoading(false);
        return;
      }

      setDataLoading(true);
      try {
        const [fetchedUserData, dbNotifications] = await Promise.all([
          fetchUserByEmail(authUser.email),
          fetchUserNotificationsLocal(authUser.email).catch(() => []),
        ]);
        setUserData(fetchedUserData);
        const sorted = [...(dbNotifications || [])].sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );
        setNotifications(sorted);
      } catch (error) {
        toast.error("Could not load your dashboard data.");
      } finally {
        setDataLoading(false);
      }

      try {
        const sheetRegistrations = await Promise.race([
          fetchSheetRegistrations(),
          new Promise((_, rej) =>
            setTimeout(() => rej(new Error("timeout")), 3000)
          ),
        ]).catch(() => []);
        const userReg = sheetRegistrations.find(
          (reg) =>
            reg.Email &&
            reg.Email.toLowerCase().trim() ===
              authUser.email.toLowerCase().trim()
        );
        let registeredCompetitions = [];
        if (userReg) {
          setUserRegistration(userReg);
          registeredCompetitions.push(hardcodedCompetition);
        }
        setCompetitions(registeredCompetitions);
      } catch {}
    };

    fetchDashboardData();
  }, [authUser, authLoading]);

  useEffect(() => {
    if (!authLoading && authUser?.email) {
      const id = setInterval(async () => {
        try {
          const latest = await fetchUserNotificationsLocal(authUser.email);
          latest.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
          const newOnes = latest.filter(
            (ln) => !notifications.find((n) => n._id === ln._id)
          );
          if (newOnes.length > 0) {
            if (typeof window !== "undefined" && "Notification" in window) {
              if (Notification.permission === "granted") {
                newOnes.forEach((n) => {
                  try {
                    new Notification(n.title || "Notification", {
                      body: n.message,
                    });
                  } catch {}
                });
              } else if (Notification.permission !== "denied") {
                Notification.requestPermission();
              }
            }
          }
          setNotifications(latest);
        } catch {}
      }, 10000);
      return () => clearInterval(id);
    }
  }, [authLoading, authUser, notifications]);

  if (authLoading || dataLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin text-gray-500" />
      </div>
    );
  }

  if (!userData) {
    return (
      <div className="text-center text-gray-600 p-8 bg-gray-50 rounded-lg">
        Could not load user profile. Please try logging in again.
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold text-gray-800">
        Welcome, {userData.firstName || userData.name}!
      </h1>
      {authUser?.role === "member" && (
        <div className="bg-white p-4 rounded-xl border shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Write a Blog</h3>
              <p className="text-sm text-gray-500">
                Submit your article for admin approval.
              </p>
            </div>
            <Button onClick={() => setIsAddBlogModalOpen(true)}>
              Add Blog
            </Button>
          </div>
        </div>
      )}
      <MyCompetitionsCard
        competitions={competitions}
        userRegistration={userRegistration}
      />
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <CalendarCard competitions={competitions} />
        <NotificationsCard notifications={notifications} />
      </div>
      <AddBlogModal
        isOpen={isAddBlogModalOpen}
        onClose={() => setIsAddBlogModalOpen(false)}
        onSubmit={async (formData) => {
          const payload = {
            ...formData,
            status: "pending",
            submittedBy: authUser?.email,
          };
          await toast.promise(createPendingBlog(payload), {
            loading: "Submitting...",
            success: "Submitted for approval",
            error: "Failed to submit",
          });
          setIsAddBlogModalOpen(false);
        }}
        initialData={null}
        mode="add"
      />
    </div>
  );
};

export default UserDashboard;
