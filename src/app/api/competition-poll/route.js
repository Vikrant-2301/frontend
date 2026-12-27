import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import CompetitionPoll from "@/lib/models/CompetitionPoll";
import { requireAdmin } from "@/lib/portfolioAuth";

export const dynamic = "force-dynamic";

async function getAggregatedSummary() {
  const agg = await CompetitionPoll.aggregate([
    { $group: { _id: "$selectedTheme", count: { $sum: 1 } } },
    { $sort: { count: -1 } },
  ]);
  const total = agg.reduce((sum, item) => sum + item.count, 0);
  return {
    total,
    breakdown: agg.map((item) => ({
      theme: item._id,
      count: item.count,
      percent: total > 0 ? Math.round((item.count / total) * 100) : 0,
    })),
  };
}

export async function GET(req) {
  try {
    await dbConnect();
    const { searchParams } = new URL(req.url);
    const summaryOnly = searchParams.get("summary") === "true";

    if (summaryOnly) {
      const summary = await getAggregatedSummary();
      return NextResponse.json(summary);
    }

    const { error } = await requireAdmin(req);
    if (error) return error;

    const [responses, summary] = await Promise.all([
      CompetitionPoll.find({}).sort({ createdAt: -1 }).limit(1000).lean(),
      getAggregatedSummary(),
    ]);

    return NextResponse.json({ responses, summary });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to load poll data", detail: error.message },
      { status: 500 }
    );
  }
}

export async function POST(req) {
  try {
    await dbConnect();
    const body = await req.json();
    const selectedTheme = String(body?.selectedTheme || "").trim();

    if (!selectedTheme) {
      return NextResponse.json(
        { error: "Please select a competition theme." },
        { status: 400 }
      );
    }

    const created = await CompetitionPoll.create({
      selectedTheme: selectedTheme.slice(0, 120),
      customIdea: String(body?.customIdea || "").trim().slice(0, 400),
      roleType: String(body?.roleType || "Student").trim().slice(0, 60),
      email: String(body?.email || "").trim().toLowerCase().slice(0, 150),
      source: "socialhub-2-winner-popup",
    });

    const summary = await getAggregatedSummary();
    return NextResponse.json({ success: true, entry: created, summary }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to submit poll response", detail: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(req) {
  try {
    const { error } = await requireAdmin(req);
    if (error) return error;

    await dbConnect();
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Missing poll id" }, { status: 400 });
    }
    await CompetitionPoll.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to delete poll response", detail: error.message },
      { status: 500 }
    );
  }
}
