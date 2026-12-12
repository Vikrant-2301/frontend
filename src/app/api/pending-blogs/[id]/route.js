import { NextResponse } from "next/server";
import mongoose from "mongoose";
import dbConnect from "@/lib/mongodb";
import PendingBlog from "@/lib/models/PendingBlog";
import { requireAdmin } from "@/lib/portfolioAuth";

export async function DELETE(req, { params }) {
  try {
    const { error } = await requireAdmin(req);
    if (error) return error;

    const { id } = params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid pending blog ID" }, { status: 400 });
    }

    await dbConnect();
    await PendingBlog.findByIdAndDelete(id);
    return NextResponse.json({ message: "Deleted" });
  } catch (err) {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}

