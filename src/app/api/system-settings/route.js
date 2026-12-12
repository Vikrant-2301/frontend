import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import SystemSettings from "@/lib/models/SystemSettings";
import { requireAdmin } from "@/lib/portfolioAuth";

export const dynamic = "force-dynamic";

const BOOLEAN_KEYS = [
  "registrationOpen",
  "votingOpen",
  "maintenanceMode",
  "blogSubmissionsOpen",
  "wallpapersEnabled",
  "portfolioBuilderEnabled",
  "aiAssistantEnabled",
  "certificatesEnabled",
  "newsletterEnabled",
  "gamesEnabled",
];

export async function GET() {
  try {
    await dbConnect();
    const settings = await SystemSettings.getSettings();
    return NextResponse.json(settings);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to load system settings", detail: error.message },
      { status: 500 }
    );
  }
}

export async function PUT(req) {
  try {
    const { error, user } = await requireAdmin(req);
    if (error) return error;

    await dbConnect();
    const body = await req.json();

    let settings = await SystemSettings.findOne();
    if (!settings) {
      settings = new SystemSettings();
    }

    for (const key of BOOLEAN_KEYS) {
      if (typeof body[key] === "boolean") {
        settings[key] = body[key];
      }
    }

    if (body.announcementBanner && typeof body.announcementBanner === "object") {
      settings.announcementBanner = {
        enabled: Boolean(body.announcementBanner.enabled),
        text: String(body.announcementBanner.text || "").slice(0, 300),
        link: String(body.announcementBanner.link || "").slice(0, 500),
        type: ["info", "warning", "success"].includes(body.announcementBanner.type)
          ? body.announcementBanner.type
          : "info",
      };
    }

    settings.updatedBy = body.updatedBy || user?.email || "admin";
    const saved = await settings.save();

    return NextResponse.json(saved);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to update system settings", detail: error.message },
      { status: 500 }
    );
  }
}
