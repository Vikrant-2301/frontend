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

    const trimmedName = name.toLowerCase().trim();
    const trimmedEmail = email.toLowerCase().trim();
    const trimmedTeamId = teamId.toLowerCase().trim();

    // Try for an exact match first
    let participant = certificateData.find(
      (p) =>
        p.name.toLowerCase() === trimmedName &&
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

    // If no exact match, try to find the best match and provide specific feedback
    let bestMatch = null;
    let minDistance = Infinity;
    let errorField = "";

    for (const p of certificateData) {
      const pName = p.name.toLowerCase();
      const pEmail = p.email.toLowerCase();
      const pTeamId = p.teamId.toLowerCase();

      const nameDistance = levenshtein(trimmedName, pName);
      const emailDistance = levenshtein(trimmedEmail, pEmail);
      const teamIdDistance = levenshtein(trimmedTeamId, pTeamId);
      const totalDistance = nameDistance + emailDistance + teamIdDistance;

      // Partial name match: if the entered name contains the stored name, or vice versa
      const isNameMatch = pName.startsWith(trimmedName) || 
                          trimmedName.startsWith(pName) ||
                          trimmedName.includes(pName) ||
                          pName.includes(trimmedName) ||
                          nameDistance <= 3;

      if (isNameMatch && pEmail === trimmedEmail && pTeamId === trimmedTeamId) {
        return NextResponse.json(
          {
            success: true,
            certificateId: p.certificateId,
            type: p.type,
          },
          { status: 200 }
        );
      }
      
      if (totalDistance < minDistance) {
        minDistance = totalDistance;
        bestMatch = p;
        if (nameDistance > 0 && nameDistance < 3) {
            errorField = "name";
        } else if (emailDistance > 0 && emailDistance < 3) {
            errorField = "email";
        } else if (teamIdDistance > 0 && teamIdDistance < 3) {
            errorField = "teamId";
        }
      }
    }
    
    if (minDistance < 3 && errorField) {
        return NextResponse.json(
            {
                success: false,
                error: `It seems there is a small typo in the ${errorField}. Please check and try again.`,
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