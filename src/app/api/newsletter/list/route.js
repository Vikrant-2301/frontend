import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Newsletter from "@/lib/models/Newsletter";

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    await dbConnect();
    const subs = await Newsletter.find({ isActive: true }).sort({ createdAt: -1 }).lean();
    return NextResponse.json(subs);
  } catch (error) {
    console.error("Newsletter GET error:", error);
    return NextResponse.json({ error: "Failed to fetch subscribers" }, { status: 500 });
  }
}