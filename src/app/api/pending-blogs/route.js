import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import PendingBlog from "@/lib/models/PendingBlog";
import { requireAuth, requireAdmin } from "@/lib/portfolioAuth";

export const dynamic = 'force-dynamic';

export async function GET(req) {
  try {
    const { error } = await requireAdmin(req);
    if (error) return error;

    await dbConnect();
    const items = await PendingBlog.find({}).sort({ createdAt: -1 }).limit(200).lean();
    return NextResponse.json(items);
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { user, error } = await requireAuth(req);
    if (error) return error;

    await dbConnect();
    const body = await req.json();
    const { title, content, featuredImage, tags, metaDescription, slug, submittedBy } = body;
    const doc = await PendingBlog.create({
      title,
      content,
      featuredImage,
      tags: Array.isArray(tags) ? tags : (typeof tags === "string" ? tags.split(",").map(t=>t.trim()).filter(Boolean) : []),
      metaDescription,
      slug,
      status: "pending",
      submittedBy: submittedBy || user.email,
    });
    return NextResponse.json(doc);
  } catch (err) {
    return NextResponse.json({ error: "Failed to submit" }, { status: 500 });
  }
}

