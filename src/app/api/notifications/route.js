import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Notification from "@/lib/models/Notification";
import nodemailer from "nodemailer";
import { requireAdmin, escapeHtml } from "@/lib/portfolioAuth";

export const dynamic = 'force-dynamic';

export async function GET(req) {
  try {
    const { error } = await requireAdmin(req);
    if (error) return error;

    await dbConnect();
    const items = await Notification.find({}).sort({ createdAt: -1 }).limit(200).lean();
    return NextResponse.json(items);
  } catch (err) {
    return NextResponse.json({ error: "Failed to fetch notifications" }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const { error } = await requireAdmin(req);
    if (error) return error;

    await dbConnect();
    const body = await req.json();
    const { title, message, audience = "all", recipients = [], createdBy } = body;
    const notif = await Notification.create({ title, message, audience, recipients, createdBy });

    if (process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      });
      const targetEmails = audience === "selected" ? recipients.map((r) => r.email).filter(Boolean) : [];
      const safeHtml = `<p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>`;
      for (const email of targetEmails) {
        try {
          await transporter.sendMail({
            from: process.env.SMTP_USER,
            to: email,
            subject: title,
            html: safeHtml,
          });
        } catch (e) {
          console.error("Notification email delivery failed for", email, e?.message || e);
        }
      }
    }

    return NextResponse.json(notif);
  } catch (err) {
    return NextResponse.json({ error: "Failed to create notification" }, { status: 500 });
  }
}