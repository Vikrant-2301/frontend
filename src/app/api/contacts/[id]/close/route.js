import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Contact from "@/lib/models/Contact";

export async function POST(_req, { params }) {
  try {
    await dbConnect();
    const { id } = params;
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