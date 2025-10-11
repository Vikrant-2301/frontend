import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

function formatTeamId(paymentId) {
    if(!paymentId) return "";
    // Remove "pay_" prefix if it exists, otherwise use the whole string
    const cleanedId = paymentId.startsWith('pay_') ? paymentId.substring(4) : paymentId;
    return `archi_${cleanedId}`;
}


export async function POST(req) {
  try {
    console.log("🔹 API /api/email was called!");

    // ✅ Parse request body
    const { individual, teamMembers, paymentId } = await req.json();
    console.log("📩 Received Data:", { individual, teamMembers, paymentId });

    // ✅ Validate input
    if (!paymentId || (!individual && (!teamMembers || !Array.isArray(teamMembers) || teamMembers.length === 0))) {
      console.error("Missing required fields");
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    const fromEmail = "register.discoverarch@gmail.com";

    // ✅ Securely use environment variables
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: fromEmail,
        pass: process.env.GMAIL_PASS, // ✅ Use environment variable
      },
    });

    let emailResults = [];

    // ✅ Function to send an email
    const sendEmail = async (name, email) => {
      if (!name || !email) return;

      const htmlContent = `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 25px; border-radius: 12px; background-color: #f4f7fc; border: 1px solid #dce1eb;">
  <div style="background-color: #1e3a8a; padding: 20px; border-radius: 10px 10px 0 0; text-align: center;">
    <h2 style="color: #ffffff; margin: 0; font-size: 24px; word-wrap: break-word;">Registration Confirmed!</h2>
  </div>

  <div style="padding: 20px; background-color: #ffffff; border-radius: 0 0 10px 10px;">
    <p style="font-size: 16px; color: #333;">Dear <strong>${name}</strong>,</p>
    
    <p style="font-size: 16px; color: #333;">
      Congratulations! Your registration for <strong>Student Project Awards 2025</strong> has been successfully processed. 
      We are thrilled to have you onboard for this exciting journey of architectural innovation and community transformation.
    </p>

    <div style="background-color: #eaf0ff; padding: 15px; margin: 20px 0; border-radius: 8px; text-align: center; border-left: 5px solid #1e3a8a;">
      <h4 style="margin: 0 0 10px; color: #1e3a8a;">Your Team Identification Number:</h4>
      <p style="margin: 0; padding: 5px 0; font-size: 18px; font-weight: bold; color: #1e3a8a;">${formatTeamId(paymentId)}</p>
    </div>
    
    <p style="font-size: 16px; color: #333;">
      Stay tuned for important updates, exclusive webinars, and valuable resources designed to help you excel in <strong>Student Project Awards 2025</strong>.
    </p>

    <div style="text-align: center; margin-top: 20px;">
      <a href="https://www.instagram.com/discoverarch" 
        style="display: inline-block; background-color: #1e3a8a; color: #ffffff; padding: 12px 20px; font-size: 16px; border-radius: 6px; text-decoration: none;">
        Follow DiscoverArch on Instagram
      </a>
    </div>

    <p style="font-size: 16px; color: #333; margin-top: 20px;">
      If you have any questions, feel free to reach out to our team. We look forward to seeing your creative ideas shape the future of community spaces!
    </p>

    <p style="font-size: 16px; font-weight: bold; color: #1e3a8a;">Best Regards,<br>Team DiscoverArch</p>
  </div>

  <footer style="text-align: center; margin-top: 20px; font-size: 12px; color: #888;">
    <p>&copy; 2025 DiscoverArch. All rights reserved.</p>
  </footer>
</div>

<style>
  @media only screen and (max-width: 600px) {
    .email-container {
      padding: 10px;
      width: 100% !important;
    }
    
    .header h2 {
      font-size: 20px !important;
    }
    
    .content p {
      font-size: 14px !important;
    }
    
    .content a {
      padding: 10px 15px !important;
      font-size: 14px !important;
    }

    footer {
      font-size: 10px !important;
      margin-top: 15px;
    }

    .team-id p {
      font-size: 16px !important;
    }
  }
</style>
      `;

      const mailOptions = {
        from: fromEmail,
        to: email,
        subject: "Registration Confirmation",
        html: htmlContent,
      };

      console.log(`📧 Sending email to: ${email}`);
      const result = await transporter.sendMail(mailOptions);
      emailResults.push({ email, result });

      console.log(`✅ Email sent successfully to ${email}`);
    };

    if (individual) {
      await sendEmail(individual.name, individual.email);
    }

    if (teamMembers && teamMembers.length > 0) {
      for (const member of teamMembers) {
        await sendEmail(member.name, member.email);
      }
    }

    return NextResponse.json(
      { message: "Emails sent successfully", results: emailResults },
      { status: 200 }
    );
  } catch (error) {
    console.error("❌ Error sending emails:", error);
    return NextResponse.json(
      { error: "Failed to send emails" },
      { status: 500 }
    );
  }
}