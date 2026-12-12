import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Notification from "@/lib/models/Notification";
import { requireAuth } from "@/lib/portfolioAuth";

export async function POST(req) {
  try {
    const { user, error } = await requireAuth(req);
    if (error) return error;

    await dbConnect();
    const body = await req.json().catch(() => ({}));
    const email =
      String(user.role || "").toLowerCase() === "admin" && body?.email
        ? body.email
        : user.email;

    const items = await Notification.find({
      $or: [
        { audience: "all" },
        { audience: "selected", recipients: { $elemMatch: { email } } },
      ],
    })
      .sort({ createdAt: -1 })
      .limit(100)
      .lean();
    return NextResponse.json(items);
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch notifications" }, { status: 500 });
  }
}