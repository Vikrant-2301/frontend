import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Notification from "@/lib/models/Notification";

export async function POST(req) {
  try {
    await dbConnect();
    const { email } = await req.json();
    const items = await Notification.find({
      $or: [
        { audience: "all" },
        { audience: "selected", recipients: { $elemMatch: { email } } },
      ],
    })
      .sort({ createdAt: -1 })
      .lean();
    return NextResponse.json(items);
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch notifications" }, { status: 500 });
  }
}