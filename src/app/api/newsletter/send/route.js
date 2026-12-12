import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import dbConnect from "@/lib/mongodb";
import Newsletter from "@/lib/models/Newsletter";
import { requireAdmin, escapeHtml } from "@/lib/portfolioAuth";

export async function POST(req) {
  try {
    const { error } = await requireAdmin(req);
    if (error) return error;

    await dbConnect();
    const { ids = [], emails = [], subject, message } = await req.json();

    if (!subject || !message) {
      return NextResponse.json({ error: "Subject and message are required" }, { status: 400 });
    }

    let recipients = emails;
    if (ids.length > 0) {
      const subs = await Newsletter.find({ _id: { $in: ids } }).select("email").lean();
      recipients = subs.map((s) => s.email);
    }

    recipients = Array.from(new Set(recipients)).filter(Boolean);
    if (recipients.length === 0) {
      return NextResponse.json({ error: "No recipients" }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const safeMessage = escapeHtml(message).replace(/\n/g, "<br/>");
    const sendAll = await Promise.all(
      recipients.map((to) =>
        transporter.sendMail({
          from: process.env.SMTP_USER,
          to,
          subject,
          html: `
            <div style="font-family:sans-serif;color:#111;">
              <p>${safeMessage}</p>
              <hr/>
              <p style="font-size:12px;color:#666;">DiscoverArch Newsletter</p>
            </div>
          `,
        })
      )
    );

    return NextResponse.json({ message: "Newsletter sent", count: sendAll.length });
  } catch (error) {
    console.error("Newsletter send error:", error);
    return NextResponse.json({ error: "Failed to send newsletter" }, { status: 500 });
  }
}