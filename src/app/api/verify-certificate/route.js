// src/app/api/verify-certificate/route.js

import { NextResponse } from "next/server";
import { certificateData } from "@/data/certificateData";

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
    const trimmedTeamId = teamId.toLowerCase().trim();

    // Verify using only email and team ID
    let participant = certificateData.find(
      (p) =>
        p.email.toLowerCase() === trimmedEmail &&
        p.teamId.toLowerCase() === trimmedTeamId
    );

    if (participant) {
      return NextResponse.json(
        {
          success: true,
          certificateId: participant.certificateId,
          type: participant.type,
        },
        { status: 200 }
      );
    }

    // Provide specific feedback for typos in email or team ID
    let bestMatch = null;
    let minDistance = Infinity;
    let errorField = "";

    for (const p of certificateData) {
      const pEmail = p.email.toLowerCase();
      const pTeamId = p.teamId.toLowerCase();

      const emailDistance = levenshtein(trimmedEmail, pEmail);
      const teamIdDistance = levenshtein(trimmedTeamId, pTeamId);
      const totalDistance = emailDistance + teamIdDistance;

      if (totalDistance < minDistance) {
        minDistance = totalDistance;
        bestMatch = p;
        if (emailDistance > 0 && emailDistance < 3) {
            errorField = "email address";
        } else if (teamIdDistance > 0 && teamIdDistance < 3) {
            errorField = "Team ID";
        }
      }
    }
    
    if (minDistance < 3 && errorField) {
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