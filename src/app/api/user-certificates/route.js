import { NextResponse } from "next/server";
import { certificateData } from "@/data/certificateData";
import { requireAuth } from "@/lib/portfolioAuth";

export const dynamic = 'force-dynamic';

export async function GET(req) {
  try {
    const { user, error } = await requireAuth(req);
    if (error) return error;

    const { searchParams } = new URL(req.url);
    const requestedEmail = searchParams.get("email");
    const email =
      String(user.role || "").toLowerCase() === "admin" && requestedEmail
        ? requestedEmail
        : user.email;

    if (!email) {
      return NextResponse.json({ success: false, certificates: [] }, { status: 400 });
    }

    const cleanEmail = email.toLowerCase().trim();

    // 1. Fetch from Backend Mongo DB
    let dbCertificates = [];
    try {
      const isDev = process.env.NODE_ENV === "development";
      const backendBaseUrl =
        process.env.NEXT_PUBLIC_API_BASE_URL ||
        (isDev ? "http://localhost:8000/api/v1" : "https://backend-09d7.onrender.com/api/v1");
      const res = await fetch(`${backendBaseUrl}/certifications/email/${encodeURIComponent(cleanEmail)}`, {
        cache: 'no-store'
      });
      if (res.ok) {
        const json = await res.json();
        if (Array.isArray(json)) {
          dbCertificates = json;
        }
      }
    } catch (err) {
      console.warn("Backend user certificates fetch failed:", err);
    }

    // 2. Fetch from static certificateData
    const staticCertificates = certificateData.filter((c) => {
      const cEmail = (c.email || "").toLowerCase().trim();
      return cEmail === cleanEmail;
    });

    // 3. Merge & Deduplicate
    const combinedMap = new Map();

    // Add backend DB certificates first
    dbCertificates.forEach((cert) => {
      const serial = cert.certificateSerialNumber || cert.certificateId;
      if (serial) {
        combinedMap.set(serial.toLowerCase().trim(), {
          _id: cert._id || serial,
          certificateSerialNumber: serial,
          name: cert.name,
          email: cert.email,
          teamId: cert.teamId,
          type: cert.type || "participation",
          position: cert.position || "",
          event: cert.event || "Architopia 2.0",
          fileUrl: cert.fileUrl || `/competitions/get-certificate/${serial}`,
          source: "database"
        });
      }
    });

    // Add / merge static certificates
    staticCertificates.forEach((cert) => {
      const serial = cert.certificateId || cert.certificateSerialNumber;
      if (serial) {
        const key = serial.toLowerCase().trim();
        if (!combinedMap.has(key)) {
          combinedMap.set(key, {
            _id: serial,
            certificateSerialNumber: serial,
            name: cert.name,
            email: cert.email,
            teamId: cert.teamId,
            type: cert.type || "participation",
            position: cert.position || "",
            event: cert.event || "Architopia 2.0",
            fileUrl: `/competitions/get-certificate/${serial}`,
            source: "static"
          });
        }
      }
    });

    const results = Array.from(combinedMap.values());

    return NextResponse.json({
      success: true,
      count: results.length,
      certificates: results,
    });
  } catch (error) {
    console.error("User Certificates API Error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch user certificates", certificates: [] },
      { status: 500 }
    );
  }
}
