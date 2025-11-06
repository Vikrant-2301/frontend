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
        <div class="email-container" style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 0; border-radius: 12px; background-color: #ffffff; border: 1px solid #e0e0e0; box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08); box-sizing: border-box;">
    
    <div class="header" style="background-color: #1a2c6d; padding: 35px 20px; border-radius: 12px 12px 0 0; text-align: center; color: #ffffff;">
        <h2 style="color: #ffffff; margin: 0; font-size: 30px; font-weight: 700;">Registration Confirmed!</h2>
    </div>

    <div class="content" style="padding: 35px 30px; background-color: #ffffff; border-radius: 0 0 12px 12px;">
        <p style="font-size: 16px; color: #333333; line-height: 1.7;">Dear <strong>${name}</strong>,</p>
        
        <p style="font-size: 16px; color: #333333; line-height: 1.7;">
            Congratulations! Your registration for <strong>Student Project Awards 2025</strong> has been successfully processed. 
            We are thrilled to have you onboard for this exciting journey of architectural innovation and community transformation.
        </p>

        <!-- Team ID Block -->
        <div class="team-id" style="background-color: #f0f4ff; padding: 20px; margin: 30px 0; border-radius: 10px; text-align: center; border: 1px solid #c8d7ff;">
            <h4 style="margin: 0 0 8px; color: #1a2c6d; font-size: 17px; font-weight: 600;">Your Team Identification Number:</h4>
            <p style="margin: 0; padding: 5px 0; font-size: 24px; font-weight: bold; color: #1a2c6d; letter-spacing: 2px;">${formatTeamId(paymentId)}</p>
        </div>
        
        <!-- SUBMISSION BUTTON -->
        <div style="text-align: center; margin-top: 30px; margin-bottom: 35px;">
            <a href="https://docs.google.com/forms/d/e/1FAIpQLSc775eOC_Tpz3T7r5BXfmKIXGcfv_U0xYjYrO3QwEP0gFEplQ/viewform?usp=header" 
               class="cta-button" 
               target="_blank"
               style="display: inline-block; background-color: #ff9900; color: #1a2c6d; padding: 15px 30px; font-size: 18px; font-weight: bold; border-radius: 8px; text-decoration: none; border: 2px solid #ff9900; transition: background-color 0.3s; box-shadow: 0 4px 8px rgba(255, 153, 0, 0.4);">
                SUBMIT YOUR ENTRY NOW!
            </a>
        </div>
        
        <p style="font-size: 16px; color: #333333; line-height: 1.7;">
            Please use your Team Identification Number when submitting your project. We look forward to seeing your creative ideas!
        </p>
        
        <!-- Social Media Link -->
        <div style="text-align: center; margin-top: 35px; padding-top: 20px; border-top: 1px solid #eeeeee;">
            <a href="https://www.instagram.com/discoverarch" 
                target="_blank"
                style="display: inline-block; background-color: #1e3a8a; color: #ffffff; padding: 12px 25px; font-size: 15px; border-radius: 6px; text-decoration: none; font-weight: 600;">
                Follow DiscoverArch on Instagram
            </a>
        </div>

        <p style="font-size: 16px; color: #333333; margin-top: 35px; line-height: 1.7;">
            If you have any questions or require further assistance, please feel free to reach out to our team at any time.
        </p>

        <p style="font-size: 16px; font-weight: bold; color: #1a2c6d; margin-top: 25px;">Best Regards,<br>Team DiscoverArch</p>
    </div>

    <footer style="text-align: center; padding: 20px 0; font-size: 12px; color: #999999; background-color: #f4f7fc; border-radius: 0 0 12px 12px; border-top: 1px solid #e0e0e0;">
        <p style="margin: 0;">&copy; 2025 DiscoverArch. All rights reserved.</p>
    </footer>
</div>

<style>
/* Responsive Styles for Mobile */
@media only screen and (max-width: 600px) {
    /* Ensure the main container expands to fill the screen */
    .email-container {
        width: 100% !important;
        padding: 0 !important;
        border-left: none !important;
        border-right: none !important;
        box-shadow: none !important; /* Remove shadow on small screens for cleaner look */
    }
    
    /* Adjust header padding and font size */
    .header {
        padding: 25px 15px !important;
    }
    .header h2 {
        font-size: 26px !important;
    }
    
    /* Make content padding slightly smaller */
    .content {
        padding: 25px 20px !important;
    }
    
    /* Adjust text size for readability */
    .content p {
        font-size: 15px !important;
        line-height: 1.6 !important;
    }

    /* Adjust team ID block appearance */
    .team-id {
        padding: 15px !important;
        margin: 20px 0 !important;
    }
    .team-id p {
        font-size: 20px !important;
    }
    
    /* Adjust button sizes for better touch targets */
    .cta-button {
        padding: 12px 20px !important;
        font-size: 16px !important;
        width: 100%; /* Full width button for better mobile usability */
        display: block !important;
        box-sizing: border-box;
    }
    
    /* Adjust footer font size */
    footer p {
        font-size: 11px !important;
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