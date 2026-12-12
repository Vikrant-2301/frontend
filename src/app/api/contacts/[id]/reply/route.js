import { NextResponse } from "next/server";
import mongoose from "mongoose";
import nodemailer from "nodemailer";
import dbConnect from "@/lib/mongodb";
import Contact from "@/lib/models/Contact";
import { requireAdmin, escapeHtml } from "@/lib/portfolioAuth";

export async function POST(req, { params }) {
  try {
    const { error } = await requireAdmin(req);
    if (error) return error;

    const { id } = params;
    if (!mongoose.isValidObjectId(id)) {
      return NextResponse.json({ error: "Invalid contact ID" }, { status: 400 });
    }

    await dbConnect();
    const { message, subject, by } = await req.json();

    const contact = await Contact.findById(id);
    if (!contact) {
      return NextResponse.json({ error: "Contact not found" }, { status: 404 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: contact.email,
      subject: subject || `Re: Ticket #${contact.ticketId}`,
      html: `
        <div style="font-family:sans-serif;">
          <p>Dear <strong>${escapeHtml(contact.name)}</strong>,</p>
          <p>${escapeHtml(message).replace(/\n/g, "<br/>")}</p>
          <br/>
          <p>Regards,<br/>DiscoverArch Support</p>
          <hr/>
          <p style="font-size:12px;color:#666;">Ticket ID: ${escapeHtml(contact.ticketId)}</p>
        </div>
      `,
    });

    contact.status = "Replied";
    contact.replies.push({ message, by });
    contact.events.push({ type: "replied", by });
    await contact.save();

    return NextResponse.json({ message: "Reply sent" });
  } catch (error) {
    console.error("Contact reply error:", error);
    return NextResponse.json({ error: "Failed to send reply" }, { status: 500 });
  }
}