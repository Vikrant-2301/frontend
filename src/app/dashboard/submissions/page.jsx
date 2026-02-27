"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import MySubmissionsPanel from "@/components/dashboard/MySubmissionsPanel";
import { fetchSheetRegistrations } from "@/hooks/api";
import { Loader2 } from "lucide-react";

// Create a static competition object with the submission link
const hardcodedCompetitions = [
  {
    _id: "spa-2025-static",
    name: "Student Project Awards 2025",
    startDate: "2025-03-11T19:00:00",
    endDate: "2026-01-20T23:59:00", // Submission Deadline
    submissionLink: "https://docs.google.com/forms/d/e/1FAIpQLSc775eOC_Tpz3T7r5BXfmKIXGcfv_U0xYjYrO3QwEP0gFEplQ/viewform?usp=header",
  },
  {
    _id: "architopia-2",
    name: "ARCHITOPIA 2.0",
    startDate: "2026-02-28T00:00:00",
    endDate: "2026-06-05T23:59:00",
    submissionLink: "https://forms.gle/iY8gERkDnCmeuNW46",
  }
];

const SubmissionsPage = () => {
  const { user, loading: authLoading } = useAuth();
  const [registeredCompetitions, setRegisteredCompetitions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      setLoading(true);

      try {
        const sheetRegistrations = await fetchSheetRegistrations();

        let userRegisteredCompetitions = [];
        const mySheetRegs = sheetRegistrations.filter(
          (reg) =>
            reg.Email &&
            reg.Email.toLowerCase().trim() === user.email.toLowerCase().trim()
        );

        if (mySheetRegs.length > 0) {
           mySheetRegs.forEach(reg => {
               const compNameStr = (reg['Competition Name'] || reg['Competition'] || '').toLowerCase();
               let targetName = "Student Project Awards 2025";
               let targetId = "spa-2025-static";
               if (compNameStr.includes('architopia')) {
                   targetName = "ARCHITOPIA 2.0";
                   targetId = "architopia-2";
               }
               
               const comp = hardcodedCompetitions.find(c => c._id === targetId);
               if (comp && !userRegisteredCompetitions.some(c => c._id === comp._id)) {
                   userRegisteredCompetitions.push(comp);
               }
           });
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
