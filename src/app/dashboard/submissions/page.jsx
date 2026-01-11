"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import MySubmissionsPanel from "@/components/dashboard/MySubmissionsPanel";
import { fetchSheetRegistrations } from "@/hooks/api";
import { Loader2 } from "lucide-react";

// Create a static competition object with the submission link
const hardcodedCompetition = {
  _id: "spa-2025-static",
  name: "Student Project Awards 2025",
  startDate: "2025-03-11T19:00:00",
  endDate: "2026-01-20T23:59:00", // Submission Deadline
  submissionLink:
    "https://docs.google.com/forms/d/e/1FAIpQLSc775eOC_Tpz3T7r5BXfmKIXGcfv_U0xYjYrO3QwEP0gFEplQ/viewform?usp=header",
};

const SubmissionsPage = () => {
  const { user, loading: authLoading } = useAuth();
  const [registeredCompetitions, setRegisteredCompetitions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      setLoading(true);

      try {
        // UPDATED: Only fetch sheet registrations, not all competitions
        const sheetRegistrations = await fetchSheetRegistrations();

        let userRegisteredCompetitions = [];
        const userSheetRegistration = sheetRegistrations.find(
          (reg) =>
            reg.Email &&
            reg.Email.toLowerCase().trim() === user.email.toLowerCase().trim()
        );

        // UPDATED: If the user is registered, add the hardcoded competition
        if (userSheetRegistration) {
          userRegisteredCompetitions.push(hardcodedCompetition);
        }
        setRegisteredCompetitions(userRegisteredCompetitions);
      } catch (error) {
        console.error("Submissions page data fetching failed:", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchData();
    } else if (!authLoading) {
      setLoading(false);
    }
  }, [user, authLoading]);

  if (loading || authLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <Loader2 className="w-8 h-8 animate-spin text-gray-500" />
      </div>
    );
  }

  return <MySubmissionsPanel registeredCompetitions={registeredCompetitions} />;
};

export default SubmissionsPage;
