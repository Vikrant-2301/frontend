import { NextResponse } from "next/server";
import mongoose from "mongoose";
import dbConnect from "@/lib/mongodb";
import Newsletter from "@/lib/models/Newsletter";
import { requireAdmin } from "@/lib/portfolioAuth";

export async function DELETE(req, { params }) {
  try {
    const { error } = await requireAdmin(req);
    if (error) return error;

    const { id } = params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid subscriber ID" }, { status: 400 });
    }

    await dbConnect();
    await Newsletter.findByIdAndDelete(id);
    return NextResponse.json({ message: "Subscriber deleted" });
  } catch (error) {
    console.error("Newsletter DELETE error:", error);
    return NextResponse.json({ error: "Failed to delete subscriber" }, { status: 500 });
  }
}