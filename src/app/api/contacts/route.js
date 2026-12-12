import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Contact from "@/lib/models/Contact";
import { requireAdmin } from "@/lib/portfolioAuth";

export const dynamic = 'force-dynamic';

export async function GET(req) {
  try {
    const { error } = await requireAdmin(req);
    if (error) return error;

    await dbConnect();
    const contacts = await Contact.find({}).sort({ createdAt: -1 }).limit(500).lean();
    return NextResponse.json(contacts);
  } catch (error) {
    console.error("Contacts GET error:", error);
    return NextResponse.json({ error: "Failed to fetch contacts" }, { status: 500 });
  }
}