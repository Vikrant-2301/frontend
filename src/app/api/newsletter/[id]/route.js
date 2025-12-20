import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Newsletter from "@/lib/models/Newsletter";

export async function DELETE(_req, { params }) {
  try {
    await dbConnect();
    const { id } = params;
    await Newsletter.findByIdAndDelete(id);
    return NextResponse.json({ message: "Subscriber deleted" });
  } catch (error) {
    console.error("Newsletter DELETE error:", error);
    return NextResponse.json({ error: "Failed to delete subscriber" }, { status: 500 });
  }
}