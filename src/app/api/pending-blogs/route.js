import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import PendingBlog from "@/lib/models/PendingBlog";

export async function GET() {
  try {
    await dbConnect();
    const items = await PendingBlog.find({}).sort({ createdAt: -1 }).lean();
    return NextResponse.json(items);
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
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
      submittedBy,
    });
    return NextResponse.json(doc);
  } catch (err) {
    return NextResponse.json({ error: "Failed to submit" }, { status: 500 });
  }
}

