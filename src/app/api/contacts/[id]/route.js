import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Contact from "@/lib/models/Contact";

export async function DELETE(_req, { params }) {
  try {
    await dbConnect();
    const { id } = params;
    await Contact.findByIdAndDelete(id);
    return NextResponse.json({ message: "Contact deleted" });
  } catch (error) {
    console.error("Contact DELETE error:", error);
    return NextResponse.json({ error: "Failed to delete contact" }, { status: 500 });
  }
}