import { NextResponse } from "next/server";
import mongoose from "mongoose";
import dbConnect from "@/lib/mongodb";
import Contact from "@/lib/models/Contact";
import { requireAdmin } from "@/lib/portfolioAuth";

export async function POST(req, { params }) {
  try {
    const { error } = await requireAdmin(req);
    if (error) return error;

    const { id } = params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid contact ID" }, { status: 400 });
    }

    await dbConnect();
    const contact = await Contact.findById(id);
    if (!contact) return NextResponse.json({ error: "Not found" }, { status: 404 });
    contact.status = "Closed";
    contact.closedAt = new Date();
    contact.events.push({ type: "closed", by: "Admin" });
    await contact.save();
    return NextResponse.json({ message: "Request closed" });
  } catch (error) {
    console.error("Contact close error:", error);
    return NextResponse.json({ error: "Failed to close" }, { status: 500 });
  }
}