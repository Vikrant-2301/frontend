// src/app/api/verify-certificate/route.js

import { NextResponse } from "next/server";
import { certificateData } from "@/data/certificateData";

export const dynamic = 'force-dynamic';

// Levenshtein distance function to calculate string similarity
const levenshtein = (a, b) => {
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const matrix = Array(a.length + 1)
    .fill(null)
    .map(() => Array(b.length + 1).fill(null));

  for (let i = 0; i <= a.length; i++) {
    matrix[i][0] = i;
  }

  for (let j = 0; j <= b.length; j++) {
    matrix[0][j] = j;
  }

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1, // deletion
        matrix[i][j - 1] + 1, // insertion
        matrix[i - 1][j - 1] + cost // substitution
      );
    }
  }

  return matrix[a.length][b.length];
};

const normalizeTeamId = (str) => (str || "").toLowerCase().replace(/[^a-z0-9]/g, "");
const normalizeText = (str) => (str || "").toLowerCase().replace(/\s+/g, " ").trim();

export async function POST(req) {
  try {
    const { name, email, teamId } = await req.json();

    if (!name || !email || !teamId) {
      return NextResponse.json(
        { error: "All fields are required." },
        { status: 400 }
      );
    }

    const trimmedEmail = email.toLowerCase().trim();
    const rawTeamId = teamId.trim();
    const normTeamId = normalizeTeamId(rawTeamId);
    const normEnteredName = normalizeText(name);

    // 1. Try querying backend API / database first
    let dbCertificates = [];
    try {
      const backendBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";
      const response = await fetch(`${backendBaseUrl}/certifications/email/${encodeURIComponent(trimmedEmail)}`, {
        cache: 'no-store'
      });
      if (response.ok) {
        const json = await response.json();
        if (Array.isArray(json)) {
          dbCertificates = json;
        }
      }
    } catch (err) {
      console.warn("Backend verification fetch error:", err);
    }

    // 2. Check DB records
    if (dbCertificates.length > 0) {
      // Find matching certificate by teamId or name
      let dbMatch = dbCertificates.find(c => {
        const cTeam = normalizeTeamId(c.teamId);
        return cTeam && (cTeam === normTeamId || normTeamId.includes(cTeam) || cTeam.includes(normTeamId));
      });

      if (!dbMatch && dbCertificates.length === 1) {
        // Only one certificate for this email
        dbMatch = dbCertificates[0];
      }

      if (!dbMatch) {
        // Match by name
        dbMatch = dbCertificates.find(c => {
          const cName = normalizeText(c.name);
          return cName === normEnteredName || cName.includes(normEnteredName) || normEnteredName.includes(cName);
        });
      }

      if (dbMatch) {
        return NextResponse.json(
          {
            success: true,
            certificateId: dbMatch.certificateSerialNumber,
            type: dbMatch.type,
          },
          { status: 200 }
        );
      }
    }

    // 3. Check static certificateData
    let staticMatch = certificateData.find((p) => {
      const pEmail = (p.email || "").toLowerCase().trim();
      const pTeam = normalizeTeamId(p.teamId);
      return pEmail === trimmedEmail && (pTeam === normTeamId || normTeamId.includes(pTeam) || pTeam.includes(normTeamId));
    });

    if (!staticMatch) {
      // Try matching by email and name
      staticMatch = certificateData.find((p) => {
        const pEmail = (p.email || "").toLowerCase().trim();
        const pName = normalizeText(p.name);
        return pEmail === trimmedEmail && (pName === normEnteredName || pName.includes(normEnteredName) || normEnteredName.includes(pName));
      });
    }

    if (staticMatch) {
      return NextResponse.json(
        {
          success: true,
          certificateId: staticMatch.certificateId || staticMatch.certificateSerialNumber,
          type: staticMatch.type,
        },
        { status: 200 }
      );
    }

    // 4. Check for close typos in email
    let bestMatch = null;
    let minDistance = Infinity;
    let errorField = "";

    const combinedList = [...dbCertificates, ...certificateData];

    for (const p of combinedList) {
      const pEmail = (p.email || "").toLowerCase().trim();
      const pTeam = normalizeTeamId(p.teamId);

      const emailDistance = levenshtein(trimmedEmail, pEmail);
      const teamIdDistance = levenshtein(normTeamId, pTeam);
      const totalDistance = emailDistance + teamIdDistance;

      if (totalDistance < minDistance) {
        minDistance = totalDistance;
        bestMatch = p;
        if (emailDistance > 0 && emailDistance <= 3) {
          errorField = "email address";
        } else if (teamIdDistance > 0 && teamIdDistance <= 3) {
          errorField = "Team ID";
        }
      }
    }

    if (minDistance <= 3 && errorField) {
      return NextResponse.json(
        {
          success: false,
          error: `It seems there is a small typo in your ${errorField}. Please check and try again.`,
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        error: "No matching record found. Please check your details and try again.",
      },
      { status: 404 }
    );
  } catch (error) {
    console.error("Verification API Error:", error);
    return NextResponse.json(
      { error: "An internal server error occurred." },
      { status: 500 }
    );
  }
}