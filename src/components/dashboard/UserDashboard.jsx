"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import { toast } from "react-hot-toast";
import { Loader2 } from "lucide-react";
import MyCompetitionsCard from "./profile-widgets/MyCompetitionsCard";
import CalendarCard from "./profile-widgets/CalendarCard";
import NotificationsCard from "./profile-widgets/NotificationsCard";
import {
  fetchUserByEmail,
  fetchUserNotifications,
  fetchSheetRegistrations,
  fetchSheetNotifications,
} from "@/hooks/api";

const hardcodedCompetition = {
  _id: "spa-2025-static",
  name: "Student Project Awards 2025",
  startDate: "2025-03-11T19:00:00",
  endDate: "2025-06-25T23:59:00",
};

const UserDashboard = () => {
  const { user: authUser, loading: authLoading } = useAuth();
  const [userData, setUserData] = useState(null);
  const [competitions, setCompetitions] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [userRegistration, setUserRegistration] = useState(null);
  const [dataLoading, setDataLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      if (authLoading || !authUser?.email) {
        if (!authLoading) setDataLoading(false);
        return;
      }

      setDataLoading(true);
      try {
        const [
          fetchedUserData,
          sheetRegistrations,
          dbNotifications,
          sheetNotificationsData,
        ] = await Promise.all([
          fetchUserByEmail(authUser.email),
          fetchSheetRegistrations().catch(() => []),
          fetchUserNotifications().catch(() => []),
          fetchSheetNotifications().catch(() => []),
        ]);

        setUserData(fetchedUserData);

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

        let combinedNotifications = [...(dbNotifications || [])];

        // Find the user's notification record from the sheet, ensuring it's not archived
        const userSheetNotificationsRecord = sheetNotificationsData.find(
          (n) =>
            n.Email &&
            n.Email.toLowerCase().trim() ===
              authUser.email.toLowerCase().trim() &&
            n.Status !== "Archived" // --- Filter out archived notifications ---
        );

        if (
          userSheetNotificationsRecord &&
          userSheetNotificationsRecord.All_Notifications
        ) {
          const notificationEntries =
            userSheetNotificationsRecord.All_Notifications.split("|||");

          const formattedSheetNotifications = notificationEntries.map(
            (entry, index) => {
              const parts = entry.split(":::");
              const timestamp =
                parts.length > 1 ? parts[0] : new Date().toISOString();
              const message = parts.length > 1 ? parts[1] : entry;

              return {
                _id: `sheet-notif-${index}-${timestamp}`,
                title: "Admin Update",
                message: message,
                createdAt: new Date(timestamp),
              };
            }
          );

          combinedNotifications.push(...formattedSheetNotifications);
        }

        combinedNotifications.sort(
          (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
        );

        setNotifications(combinedNotifications);
      } catch (error) {
        toast.error("Could not load your dashboard data.");
      } finally {
        setDataLoading(false);
      }
    };

    fetchDashboardData();
  }, [authUser, authLoading]);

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
      <MyCompetitionsCard
        competitions={competitions}
        userRegistration={userRegistration}
      />
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <CalendarCard competitions={competitions} />
        <NotificationsCard notifications={notifications} />
      </div>
    </div>
  );
};

export default UserDashboard;
