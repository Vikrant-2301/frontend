"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";
import MySubmissionsPanel from "@/components/dashboard/MySubmissionsPanel";
import { fetchSheetRegistrations, fetchMyRegistrations } from "@/hooks/api";
import { Loader2 } from "lucide-react";

const extractEmail = (str) => {
  if (!str || typeof str !== 'string') return '';
  const match = str.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
  return match ? match[0].toLowerCase().trim() : '';
};

// Normalize an email for fuzzy comparison (strips dots/hyphens/underscores in local part)
const normalizeEmail = (email) => {
  if (!email) return '';
  const lower = email.toLowerCase().trim();
  const atIdx = lower.lastIndexOf('@');
  if (atIdx === -1) return lower;
  const local = lower.slice(0, atIdx).replace(/[.\-_]/g, '');
  const domain = lower.slice(atIdx + 1);
  return `${local}@${domain}`;
};

const emailsMatch = (a, b) => {
  if (!a || !b) return false;
  const cleanA = typeof a === 'string' ? a.toLowerCase().trim() : '';
  const cleanB = typeof b === 'string' ? b.toLowerCase().trim() : '';
  if (cleanA === cleanB) return true;

  const extA = extractEmail(cleanA);
  const extB = extractEmail(cleanB);
  if (extA && extB) {
    if (extA === extB) return true;
    if (normalizeEmail(extA) === normalizeEmail(extB)) return true;
  }
  if (extA && (extA === cleanB || normalizeEmail(extA) === normalizeEmail(cleanB))) return true;
  if (extB && (extB === cleanA || normalizeEmail(extB) === normalizeEmail(cleanA))) return true;

  if (cleanB && cleanA.includes(cleanB)) return true;
  if (cleanA && cleanB.includes(cleanA)) return true;

  return normalizeEmail(cleanA) === normalizeEmail(cleanB);
};

// Fallback & static competition definitions with submission links
const hardcodedCompetitions = [
  {
    _id: "spa-2025-static",
    name: "Student Project Awards 2025",
    startDate: "2025-03-11T19:00:00",
    endDate: "2026-01-20T23:59:00",
    submissionLink: "https://docs.google.com/forms/d/e/1FAIpQLSc775eOC_Tpz3T7r5BXfmKIXGcfv_U0xYjYrO3QwEP0gFEplQ/viewform?usp=header",
  },
  {
    _id: "architopia-2",
    name: "ARCHITOPIA 2.0",
    startDate: "2026-02-28T00:00:00",
    endDate: "2026-06-15T23:59:00",
    submissionLink: "https://forms.gle/iY8gERkDnCmeuNW46",
  },
  {
    _id: "socialhub-2",
    name: "Social Hub 2.0",
    slug: "socialhub-2",
    startDate: "2026-09-07T00:00:00",
    endDate: "2026-11-12T23:59:59+05:30",
    resultDate: "2027-01-31T23:59:59+05:30",
    submissionLink: "https://forms.gle/HU6abofnGRpLmepC9",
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
        const userEmail = (user.email || '').toLowerCase().trim();

        const [sheetRegistrations, dbRegistrations] = await Promise.all([
          fetchSheetRegistrations().catch(() => []),
          fetchMyRegistrations(user.email).catch(() => [])
        ]);

        let userRegisteredCompetitions = [];

        // 1. Process database registrations first
        if (Array.isArray(dbRegistrations) && dbRegistrations.length > 0) {
          dbRegistrations.forEach((reg) => {
            const comp = reg.competitionId;
            if (comp) {
              const matchedHardcoded = hardcodedCompetitions.find(
                (c) =>
                  c._id === comp._id ||
                  c.slug === comp.slug ||
                  c.name.toLowerCase() === (comp.name || '').toLowerCase()
              );

              const mergedComp = {
                ...comp,
                submissionLink: comp.submissionLink || matchedHardcoded?.submissionLink || "https://forms.gle/HU6abofnGRpLmepC9",
                endDate: comp.endDate || matchedHardcoded?.endDate || "2026-11-12T23:59:59+05:30",
              };

              if (!userRegisteredCompetitions.some(c => c._id === mergedComp._id || c.name === mergedComp.name)) {
                userRegisteredCompetitions.push(mergedComp);
              }
            }
          });
        }

        // 2. Process sheet & failed registrations
        if (Array.isArray(sheetRegistrations) && sheetRegistrations.length > 0) {
          const mySheetRegs = sheetRegistrations.filter((reg) => {
            const regEmail = (
              reg.Email ||
              reg.email ||
              reg["Email Address"] ||
              reg["Email ID"] ||
              reg["Student Email"] ||
              ""
            );

            if (emailsMatch(regEmail, userEmail)) return true;

            // Also check all string values in case user registered as team member
            return Object.values(reg).some(
              (v) => typeof v === "string" && emailsMatch(v, userEmail)
            );
          });

          if (mySheetRegs.length > 0) {
            mySheetRegs.forEach(reg => {
              const compNameStr = (
                reg['Competition Name'] ||
                reg['Competition'] ||
                reg['competitionName'] ||
                reg['competition'] ||
                ''
              ).toLowerCase().trim();

              let targetId = null;
              if (compNameStr.includes('architopia')) {
                targetId = "architopia-2";
              } else if (
                compNameStr.includes('social hub') ||
                compNameStr.includes('socialhub') ||
                compNameStr.includes('sovcial') ||
                compNameStr.includes('social')
              ) {
                targetId = "socialhub-2";
              } else if (compNameStr.includes('spa') || compNameStr.includes('student project')) {
                targetId = "spa-2025-static";
              } else {
                // Default to active competition Social Hub 2.0 if not specified
                targetId = "socialhub-2";
              }

              const comp = hardcodedCompetitions.find(c => c._id === targetId);
              if (comp && !userRegisteredCompetitions.some(c => c._id === comp._id || c.name.toLowerCase() === comp.name.toLowerCase())) {
                userRegisteredCompetitions.push(comp);
              }
            });
          }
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
