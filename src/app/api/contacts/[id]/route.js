import { NextResponse } from "next/server";
import mongoose from "mongoose";
import dbConnect from "@/lib/mongodb";
import Contact from "@/lib/models/Contact";
import { requireAdmin } from "@/lib/portfolioAuth";

export async function DELETE(req, { params }) {
  try {
    const { error } = await requireAdmin(req);
    if (error) return error;

    const { id } = params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid contact ID" }, { status: 400 });
    }

    await dbConnect();
    await Contact.findByIdAndDelete(id);
    return NextResponse.json({ message: "Contact deleted" });
  } catch (error) {
    console.error("Contact DELETE error:", error);
    return NextResponse.json({ error: "Failed to delete contact" }, { status: 500 });
  }
}