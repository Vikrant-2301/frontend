// src/app/api/verify-certificate/route.js

import { NextResponse } from "next/server";
import { certificateData } from "@/data/certificateData";

export async function POST(req) {
    try {
        const { name, email, teamId } = await req.json();

        if (!name || !email || !teamId) {
            return NextResponse.json(
                { error: "All fields are required." },
                { status: 400 }
            );
        }

        const participant = certificateData.find(
            (p) =>
                p.name.toLowerCase() === name.toLowerCase().trim() &&
                p.email.toLowerCase() === email.toLowerCase().trim() &&
                p.teamId.toLowerCase() === teamId.toLowerCase().trim()
        );

        if (participant) {
            return NextResponse.json(
                {
                    success: true,
                    certificateId: participant.certificateId,
                    type: participant.type, // Return the certificate type
                },
                { status: 200 }
            );
        } else {
            return NextResponse.json(
                {
                    success: false,
                    error: "No matching record found. Please check your details and try again.",
                },
                { status: 404 }
            );
        }
    } catch (error) {
        console.error("Verification API Error:", error);
        return NextResponse.json(
            { error: "An internal server error occurred." },
            { status: 500 }
        );
    }
}