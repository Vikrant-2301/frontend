import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Contact from "@/lib/models/Contact";

export async function POST(req, { params }) {
  try {
    await dbConnect();
    const { id } = params;
    const { by } = await req.json().catch(() => ({ by: "Admin" }));
    const contact = await Contact.findById(id);
    if (!contact) return NextResponse.json({ error: "Not found" }, { status: 404 });
    contact.status = "Open";
    contact.closedAt = undefined;
    contact.escalated = false;
    contact.events.push({ type: "reopened", by });
    await contact.save();
    return NextResponse.json({ message: "Request reopened" });
  } catch (error) {
    console.error("Contact reopen error:", error);
    return NextResponse.json({ error: "Failed to reopen" }, { status: 500 });
  }
}