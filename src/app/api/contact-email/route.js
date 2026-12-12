import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { v4 as uuidv4 } from "uuid";
import dbConnect from "@/lib/mongodb"; 
import Contact from "@/lib/models/Contact";
import { escapeHtml } from "@/lib/portfolioAuth";

export async function POST(req) {
  try {
    await dbConnect();
    const { name, email, message, subject, token } = await req.json();

    // --- reCAPTCHA Enterprise Verification ---
    async function verifyCaptchaEnterprise(tkn, expectedAction) {
      const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;
      const projectId = process.env.RECAPTCHA_PROJECT_ID;
      const apiKey = process.env.RECAPTCHA_API_KEY;
      if (!siteKey || !projectId || !apiKey) {
        return process.env.NODE_ENV === "production" ? { ok: false } : { ok: true };
      }
      if (!tkn) return { ok: false };
      const url = `https://recaptchaenterprise.googleapis.com/v1/projects/${projectId}/assessments?key=${apiKey}`;
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ event: { token: tkn, siteKey, expectedAction } }),
      });
      const data = await res.json();
      const valid = data?.tokenProperties?.valid === true;
      const actionOk = expectedAction ? data?.tokenProperties?.action === expectedAction : true;
      const score = data?.riskAnalysis?.score ?? 0;
      return { ok: valid && actionOk && score >= 0.3, score, data };
    }

    const captcha = await verifyCaptchaEnterprise(token, "contact_submit");
    if (!captcha.ok) {
      return NextResponse.json({ error: "Captcha verification failed" }, { status: 403 });
    }
    const ticketId = uuidv4().split("-")[0].toUpperCase();

    // 1. Save to Database (So Admin can see it)
    await Contact.create({
      ticketId,
      name,
      email,
      message,
      subject: subject || "Support Query"
    });

    // 2. Configure Transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // 3. Direct Email to Admin (Instant Notification)
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.NOTIFY_EMAIL, // Your admin email
      subject: `New Inquiry: ${subject || 'Support'} [#${ticketId}]`,
      html: `
        <h3>New Contact Request</h3>
        <p><strong>From:</strong> ${escapeHtml(name)} (${escapeHtml(email)})</p>
        <p><strong>Ticket ID:</strong> ${escapeHtml(ticketId)}</p>
        <p><strong>Subject:</strong> ${escapeHtml(subject || 'Support Query')}</p>
        <p><strong>Message:</strong></p>
        <blockquote style="background:#f3f4f6; padding:10px; border-left:4px solid #3b82f6;">
          ${escapeHtml(message).replace(/\n/g, "<br/>")}
        </blockquote>
      `,
    });

    // 4. Acknowledgement Email to User
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: email,
      subject: `We received your message - Ticket #${ticketId}`,
      html: `
        <p>Dear <strong>${escapeHtml(name)}</strong>,</p>
        <p>Thank you for contacting <strong>DiscoverArch</strong>. We have received your query.</p>
        <p>Your Ticket ID is <strong>#${escapeHtml(ticketId)}</strong>.</p>
        <p>Our team will review your message and get back to you shortly.</p>
        <br/>
        <p>Best Regards,<br/>DiscoverArch Team</p>
      `,
    });

    return NextResponse.json({ message: "Ticket created and emails sent!", ticketId });
  } catch (err) {
    console.error("Contact API Error:", err);
    return NextResponse.json({ error: "Failed to process request" }, { status: 500 });
  }
}
