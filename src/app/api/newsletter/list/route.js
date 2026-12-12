import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Newsletter from "@/lib/models/Newsletter";
import { requireAdmin } from "@/lib/portfolioAuth";

export const dynamic = 'force-dynamic';

export async function GET(req) {
  try {
    const { error } = await requireAdmin(req);
    if (error) return error;

    await dbConnect();
    const subs = await Newsletter.find({ isActive: true }).sort({ createdAt: -1 }).limit(2000).lean();
    return NextResponse.json(subs);
  } catch (error) {
    console.error("Newsletter GET error:", error);
    return NextResponse.json({ error: "Failed to fetch subscribers" }, { status: 500 });
  }
}