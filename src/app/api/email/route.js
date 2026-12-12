import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import crypto from "crypto";
import { getAuthUserFromRequest, escapeHtml, timingSafeEqualStr } from "@/lib/portfolioAuth";

function formatTeamId(paymentId) {
    if (!paymentId) return "";
    const cleanedId = paymentId.startsWith('pay_') ? paymentId.substring(4) : paymentId;
    return `ARCHI_${cleanedId.toUpperCase()}`;
}

export async function POST(req) {
    try {
        const body = await req.json();
        const { individual, teamMembers, paymentId, razorpay_order_id, razorpay_signature, amount, currency, competitionName, date } = body;

        if (!paymentId || (!individual && (!teamMembers || !Array.isArray(teamMembers) || teamMembers.length === 0))) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        // Authorize either an authenticated admin OR a valid Razorpay payment signature
        let authorized = false;
        const user = await getAuthUserFromRequest(req);
        if (user && String(user.role || "").toLowerCase() === "admin") {
            authorized = true;
        } else if (process.env.RAZORPAY_SECRET && razorpay_order_id && razorpay_signature) {
            const expectedSig = crypto
                .createHmac("sha256", process.env.RAZORPAY_SECRET)
                .update(`${razorpay_order_id}|${paymentId}`)
                .digest("hex");
            authorized = timingSafeEqualStr(expectedSig, String(razorpay_signature));
        }

        if (!authorized) {
            return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
        }

        const fromEmail = "register.discoverarch@gmail.com";
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: fromEmail,
                pass: process.env.GMAIL_PASS,
            },
        });

        const formatCurrency = (val, curr = 'INR') => {
            // Assuming amount is in paisa/cents, divide by 100
            return new Intl.NumberFormat(curr === 'USD' ? 'en-US' : 'en-IN', {
                style: 'currency',
                currency: curr
            }).format(val / 100);
        };

        const totalAmount = amount ? formatCurrency(amount, currency || 'INR') : "PAID";
        const invoiceDate = date || new Date().toLocaleDateString("en-IN", { day: 'numeric', month: 'long', year: 'numeric' });
        const teamId = formatTeamId(paymentId);

        // --- ENHANCED EMAIL TEMPLATE ---
        const sendEmail = async (name, email) => {
            if (!name || !email) return;

            const htmlContent = `
        <!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
        <html xmlns="http://www.w3.org/1999/xhtml">
        <head>
            <meta http-equiv="Content-Type" content="text/html; charset=UTF-8" />
            <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
            <title>Registration Confirmation</title>
            <style type="text/css">
                /* Base Reset */
                body, table, td, a { -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }
                table, td { mso-table-lspace: 0pt; mso-table-rspace: 0pt; }
                img { -ms-interpolation-mode: bicubic; border: 0; height: auto; line-height: 100%; outline: none; text-decoration: none; }
                table { border-collapse: collapse !important; }
                body { height: 100% !important; margin: 0 !important; padding: 0 !important; width: 100% !important; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; background-color: #f4f4f5; color: #333333; }
                
                /* Components */
                .container { max-width: 600px; margin: 0 auto; background-color: #ffffff; }
                .header-bar { background-color: #000000; padding: 30px 40px; text-align: center; }
                .logo-text { color: #ffffff; font-size: 24px; font-weight: 800; letter-spacing: 1px; text-transform: uppercase; }
                
                .content-body { padding: 40px; }
                .success-icon { color: #16a34a; font-size: 24px; font-weight: bold; display: block; margin-bottom: 10px; }
                .headline { font-size: 22px; font-weight: 700; color: #111827; margin: 0 0 15px 0; }
                .subtext { font-size: 16px; color: #4b5563; line-height: 1.6; margin: 0 0 30px 0; }
                
                /* Invoice Box */
                .invoice-box { background-color: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px; padding: 25px; margin-bottom: 30px; }
                .invoice-header { border-bottom: 1px solid #e5e7eb; padding-bottom: 15px; margin-bottom: 15px; }
                .invoice-title { font-size: 12px; font-weight: 700; text-transform: uppercase; color: #9ca3af; letter-spacing: 0.5px; }
                .invoice-row { display: flex; justify-content: space-between; margin-bottom: 8px; font-size: 14px; color: #374151; }
                .invoice-total { display: flex; justify-content: space-between; margin-top: 15px; padding-top: 15px; border-top: 1px solid #e5e7eb; font-weight: 700; font-size: 16px; color: #000000; }
                
                /* Team ID Card */
                .team-card { background-color: #000000; color: #ffffff; border-radius: 8px; padding: 30px; text-align: center; margin-bottom: 30px; }
                .team-label { font-size: 11px; text-transform: uppercase; letter-spacing: 2px; color: #9ca3af; margin-bottom: 10px; display: block; }
                .team-code { font-family: 'Courier New', monospace; font-size: 28px; font-weight: 700; letter-spacing: 1px; color: #ffffff; display: block; border: 1px dashed #4b5563; padding: 10px; border-radius: 4px; background-color: #111827; }
                
                /* Info Grid */
                .info-grid { width: 100%; margin-bottom: 30px; }
                .info-cell { width: 50%; vertical-align: top; padding-bottom: 15px; }
                .info-label { font-size: 11px; font-weight: 700; color: #9ca3af; text-transform: uppercase; display: block; margin-bottom: 4px; }
                .info-val { font-size: 14px; font-weight: 600; color: #111827; display: block; }
                
                /* Button */
                .btn-container { text-align: center; margin-top: 20px; }
                .btn { background-color: #000000; color: #ffffff; padding: 14px 28px; text-decoration: none; font-weight: 600; border-radius: 6px; font-size: 14px; display: inline-block; }
                
                /* Footer */
                .footer { background-color: #f3f4f6; padding: 30px; text-align: center; font-size: 12px; color: #6b7280; line-height: 1.5; }
                .footer a { color: #4b5563; text-decoration: underline; }
            </style>
        </head>
        <body>
            <table role="presentation" width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #f4f4f5;">
                <tr>
                    <td align="center" style="padding: 40px 0;">
                        <div class="container">
                            <div class="header-bar">
                                <div class="logo-text">DiscoverArch</div>
                            </div>

                            <div class="content-body">
                                <div style="text-align: center; margin-bottom: 30px;">
                                    <span style="background-color: #dcfce7; color: #15803d; font-size: 11px; font-weight: 700; padding: 4px 12px; border-radius: 50px; text-transform: uppercase; letter-spacing: 0.5px;">Payment Verified</span>
                                </div>
                                
                                <h1 class="headline">Registration Confirmed</h1>
                                <p class="subtext">
                                    Hello <strong>${escapeHtml(name)}</strong>,<br/>
                                    We have successfully received your payment for <strong>${escapeHtml(competitionName || 'Architecture Competition')}</strong>. You are now officially registered.
                                </p>

                                <div class="team-card">
                                    <span class="team-label">Your Official Team ID</span>
                                    <span class="team-code">${escapeHtml(teamId)}</span>
                                    <p style="font-size: 12px; color: #9ca3af; margin: 15px 0 0 0;">Use this ID on all your submission sheets.</p>
                                </div>

                                <div class="invoice-box">
                                    <div class="invoice-header">
                                        <div class="invoice-title">Order Summary</div>
                                    </div>
                                    
                                    <table width="100%" border="0" cellspacing="0" cellpadding="0">
                                        <tr>
                                            <td style="padding-bottom: 8px; font-size: 14px; color: #374151;">Registration Fee</td>
                                            <td style="padding-bottom: 8px; font-size: 14px; color: #111827; text-align: right; font-weight: 600;">${totalAmount}</td>
                                        </tr>
                                        <tr>
                                            <td style="padding-bottom: 8px; font-size: 14px; color: #374151;">Transaction ID</td>
                                            <td style="padding-bottom: 8px; font-size: 14px; color: #111827; text-align: right; font-family: monospace;">${escapeHtml(paymentId)}</td>
                                        </tr>
                                        <tr>
                                            <td style="padding-top: 15px; border-top: 1px solid #e5e7eb; font-size: 16px; font-weight: 700; color: #000000;">Total Paid</td>
                                            <td style="padding-top: 15px; border-top: 1px solid #e5e7eb; font-size: 16px; font-weight: 700; color: #000000; text-align: right;">${totalAmount}</td>
                                        </tr>
                                    </table>
                                </div>

                                <table class="info-grid" border="0" cellspacing="0" cellpadding="0">
                                    <tr>
                                        <td class="info-cell">
                                            <span class="info-label">Date Paid</span>
                                            <span class="info-val">${escapeHtml(invoiceDate)}</span>
                                        </td>
                                        <td class="info-cell">
                                            <span class="info-label">Participant</span>
                                            <span class="info-val">${escapeHtml(name)}</span>
                                        </td>
                                    </tr>
                                    <tr>
                                        <td class="info-cell">
                                            <span class="info-label">Competition</span>
                                            <span class="info-val">${escapeHtml(competitionName || 'Standard Entry')}</span>
                                        </td>
                                        <td class="info-cell">
                                            <span class="info-label">Payment Method</span>
                                            <span class="info-val">Razorpay (Secure)</span>
                                        </td>
                                    </tr>
                                </table>

                                <div class="btn-container">
                                    <a href="https://www.discoverarch.org/dashboard" class="btn">Go to Dashboard</a>

                                    <p style="margin-top: 20px; font-size: 13px; color: #6b7280; text-align: center;">
                                        <a href="https://www.discoverarch.org/assets/competitions/socialhub-2/the%20social%20hub%20brief%202.0.pdf" style="color: #059669; text-decoration: none; font-weight: 500;">Download Brief</a> 
                                        &nbsp;&nbsp;|&nbsp;&nbsp; 
                                        <a href="https://whatsapp.com/channel/0029VaJw3riHLHQTa0e0tl1Q" style="color: #059669; text-decoration: none; font-weight: 500;">Join WhatsApp Channel</a> 
                                        &nbsp;&nbsp;|&nbsp;&nbsp; 
                                        <a href="https://www.discoverarch.org/dashboard" style="color: #059669; text-decoration: none; font-weight: 500;">Submit Entry</a>
                                    </p>
                                </div>
                            </div>

                            <div class="footer">
                                <p>&copy; 2026 DiscoverArch. All rights reserved.<br/>
                                This is an automated transaction receipt.</p>
                                <p>Need help? <a href="mailto:contact.discoverarch@gmail.com">Contact Support</a></p>
                            </div>
                        </div>
                    </td>
                </tr>
            </table>
        </body>
        </html>
      `;

            const mailOptions = {
                from: `"DiscoverArch" <${fromEmail}>`,
                to: email,
                subject: `Confirmed: Registration for ${competitionName || 'DiscoverArch Event'}`,
                html: htmlContent,
            };

            await transporter.sendMail(mailOptions);
        };

        let emailResults = [];

        if (individual) {
            await sendEmail(individual.name, individual.email);
            emailResults.push(individual.email);
        }

        if (teamMembers && teamMembers.length > 0) {
            for (const member of teamMembers) {
                await sendEmail(member.name, member.email);
                emailResults.push(member.email);
            }
        }

        return NextResponse.json({ message: "Emails sent", recipients: emailResults });
    } catch (error) {
        console.error("Email Error:", error);
        return NextResponse.json({ error: "Failed to send emails" }, { status: 500 });
    }
}