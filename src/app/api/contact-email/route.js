import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { v4 as uuidv4 } from "uuid";

export async function POST(req) {
  try {
    const { name, email, message } = await req.json();
    const ticketId = uuidv4().split("-")[0].toUpperCase(); // Short unique ticket

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    // Send email to the user
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: email,
      subject: `Support Ticket Received - #${ticketId}`,
      html: `
        <p>Dear <strong>${name}</strong>,</p>

<p>Thank you for contacting <strong>DiscoverArch</strong>. We have successfully received your query and assigned it a unique ticket ID.</p>

<p><strong>Ticket ID:</strong> <span style="color: #2563eb;">#${ticketId}</span></p>

<p>Our support team will review your message and get back to you at the earliest convenience.</p>

<p><strong>Your Message:</strong></p>
<blockquote style="border-left: 4px solid #ccc; margin: 1em 0; padding: 0.5em 1em; background-color: #f9f9f9;">${message}</blockquote>

<p>If you have any further questions or wish to follow up, please reference the ticket ID above in your communication.</p>

<p>Best regards,<br/>
<strong>DiscoverArch Support Team</strong><br/>
<a href="https://discoverarch.org" target="_blank" style="color:#2563eb;">www.discoverarch.org</a></p>

      `,
    });

    // Send email to the admin
    await transporter.sendMail({
      from: process.env.SMTP_USER,
      to: process.env.NOTIFY_EMAIL,
      subject: `New Support Query - Ticket #${ticketId}`,
      html: `
        <p><strong>New Support Query Received</strong></p>

<p><strong>Ticket ID:</strong> <span style="color: #dc2626;">#${ticketId}</span></p>

<p><strong>From:</strong> ${name} &lt;${email}&gt;</p>

<p><strong>Message:</strong></p>
<blockquote style="border-left: 4px solid #ccc; margin: 1em 0; padding: 0.5em 1em; background-color: #f9f9f9;">${message}</blockquote>

<p>This ticket has been automatically logged by the website and sent to the user with an acknowledgment.</p>

<p><em>Please reply directly to the email above if follow-up is needed.</em></p>

      `,
    });

    // ✅ Return ticketId in response
    return NextResponse.json({
      message: "Support ticket sent successfully!",
      ticketId,
    });
  } catch (err) {
    console.error("Error in contact-email:", err);
    return NextResponse.json(
      { error: "Error sending support ticket" },
      { status: 500 }
    );
  }
}
