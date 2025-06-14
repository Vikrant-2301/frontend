import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req) {
  try {
    const { name, email } = await req.json();

    if (!email) {
      return NextResponse.json({ error: "Email is required" }, { status: 400 });
    }

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Email to user
    await transporter.sendMail({
  from: process.env.SMTP_USER,
  to: email,
  subject: "🎉 Welcome to the DiscoverArch Newsletter!",
  html: `
    <p>Hi <strong>${name || "there"}</strong>,</p>

    <p>Thank you for subscribing to the <strong>DiscoverArch Newsletter</strong>!</p>

    <p>We’re excited to have you on board. You’ll now be the first to know about:</p>
    <ul>
      <li>🏛️ Upcoming architecture competitions</li>
      <li>🧠 Exclusive webinars and talks</li>
      <li>🛠️ Portfolio-building opportunities</li>
      <li>📢 Community updates & featured projects</li>
    </ul>

    <p>Stay inspired and keep building your future with us!</p>

    <p>Warm regards,<br/>
    <strong>Team DiscoverArch</strong><br/>
    <a href="https://discoverarch.org" target="_blank" style="color:#2563eb;">www.discoverarch.org</a></p>
  `,
});


    // Email to admin
    await transporter.sendMail({
  from: process.env.SMTP_USER,
  to: process.env.NOTIFY_EMAIL,
  subject: "📬 New Newsletter Subscriber",
  html: `
    <p><strong>New subscriber joined the DiscoverArch newsletter list.</strong></p>

    <p><strong>Name:</strong> ${name || "N/A"}</p>
    <p><strong>Email:</strong> ${email}</p>

    <p>This user has successfully subscribed to receive regular updates.</p>
  `,
});


    return NextResponse.json({ message: "Newsletter subscription successful" });
  } catch (error) {
    console.error("Newsletter error:", error);
    return NextResponse.json({ error: "Newsletter subscription failed" }, { status: 500 });
  }
}
