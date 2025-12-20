import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import PendingBlog from "@/lib/models/PendingBlog";

export async function DELETE(_req, { params }) {
  try {
    await dbConnect();
    const { id } = params;
    await PendingBlog.findByIdAndDelete(id);
    return NextResponse.json({ message: "Deleted" });
  } catch (err) {
    return NextResponse.json({ error: "Failed to delete" }, { status: 500 });
  }
}

