import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import dbConnect from "@/lib/mongodb";
import Newsletter from "@/lib/models/Newsletter";

export async function POST(req) {
  try {
    await dbConnect();
    // [UPDATE]: Added 'source' to destructuring
    const { email, name, token, source } = await req.json();

    if (!email) return NextResponse.json({ error: "Email is required" }, { status: 400 });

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

    const captcha = await verifyCaptchaEnterprise(token, "newsletter_subscribe");
    if (!captcha.ok) {
      return NextResponse.json({ error: "Captcha verification failed" }, { status: 403 });
    }

    // 1. Save/Update in Database
    // [UPDATE]: Update the source if provided
    const updateData = { $set: { name: name || '', isActive: true } };
    if (source) updateData.$set.source = source;

    await Newsletter.findOneAndUpdate(
      { email },
      updateData,
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    // 2. Send Welcome Email
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: email,
      subject: "Interest Confirmed: Architopia 2.0 🏛️",
      html: `
        <div style="font-family: sans-serif; color: #333;">
          <h2>You're on the list! 🏛️</h2>
          <p>Hi there,</p>
          <p>Thanks for showing interest in <strong>Architopia 2.0</strong>.</p>
          <p>You've secured your spot. Keep an eye on your inbox for updates!</p>
          <br/>
          <p>Best,<br/>Team DiscoverArch</p>
        </div>
      `,
    });

    return NextResponse.json({ message: "Subscribed successfully" });
  } catch (error) {
    console.error("Newsletter Error:", error);
    return NextResponse.json({ error: "Subscription failed" }, { status: 500 });
  }
}