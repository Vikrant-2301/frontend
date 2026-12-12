// src/app/api/form/route.js
import { google } from "googleapis";
import { NextResponse } from "next/server";
import crypto from "crypto";
import dbConnect from "@/lib/mongodb";
import Coupon from "@/lib/models/Coupon";
// CORRECTED IMPORT PATH:
import FailedRegistration from "@/lib/models/FailedRegistration"; 
import Registration from "@/lib/models/Registration";
import Competition from "@/lib/models/Competition";
import nodemailer from "nodemailer";
import { escapeHtml, timingSafeEqualStr } from "@/lib/portfolioAuth";

// mapFormDataToStudents function remains the same...
const mapFormDataToStudents = (formData, couponCode) => {
    const commonData = {
        howDidYouKnow: formData.howDidYouKnow || 'N/A',
        couponCode: couponCode || 'N/A',
        mentorName: formData.hasMentor ? formData.mentor.mentorName : 'N/A',
        mentorEmail: formData.hasMentor ? formData.mentor.mentorEmail : 'N/A',
        mentorCollege: formData.hasMentor ? formData.mentor.mentorCollege : 'N/A',
        mentorPosition: formData.hasMentor ? formData.mentor.mentorPosition : 'N/A',
        mentorPhoneNumber: formData.hasMentor ? `${formData.mentor.mentorDialCode} ${formData.mentor.mentorPhoneNumber}` : 'N/A',
    };
    const getCourseValue = (participant) => participant.course === 'Other' && participant.otherCourse ? `Other: ${participant.otherCourse}` : participant.course;

    if (formData.registrationType === "individual") {
        return [{ email: formData.email, name: formData.fullName, phone: `${formData.dialCode} ${formData.phoneNumber}`, academicYear: formData.academicYear, dob: formData.dob, collegeName: formData.collegeName, course: getCourseValue(formData), nationality: formData.nationality, ...commonData }];
    } else if (formData.registrationType === "team" && Array.isArray(formData.teamMembers)) {
        if (formData.teamMembers.some(m => !m.fullName || !m.email)) throw new Error("All team members must have complete details");
        return formData.teamMembers.map(member => ({ email: member.email, name: member.fullName, phone: `${member.dialCode} ${member.phoneNumber}`, academicYear: member.academicYear, dob: member.dob, collegeName: member.collegeName, course: getCourseValue(member), nationality: member.nationality, ...commonData }));
    }
    return [];
};

// Function to send an alert email to the admin
const sendAdminAlert = async (paymentId, errorDetails) => {
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    });

    await transporter.sendMail({
        from: process.env.SMTP_USER,
        to: process.env.NOTIFY_EMAIL,
        subject: "🚨 CRITICAL: Failed to Save Registration to Google Sheets",
        html: `
            <p><strong>A new registration failed to save to Google Sheets after a successful payment.</strong></p>
            <p>The data has been saved to the 'failedregistrations' collection in MongoDB as a fallback.</p>
            <p><strong>Payment ID:</strong> ${escapeHtml(paymentId)}</p>
            <p><strong>Error Details:</strong></p>
            <pre style="background-color: #f3f4f6; padding: 10px; border-radius: 5px;">${escapeHtml(errorDetails)}</pre>
            <p><strong>Action Required:</strong> Please manually add this entry to the Google Sheet from the database to ensure the user is correctly registered.</p>
        `,
    });
};


export async function POST(request) {
    await dbConnect();
    const body = await request.json();
    const { formData, paymentData, couponCode } = body;

    try {
        if (!formData || !paymentData?.razorpay_payment_id) {
            return NextResponse.json({ msg: "Missing form or payment data" }, { status: 400 });
        }

        // Verify Razorpay payment signature when Razorpay secret is configured
        const razorpaySecret = process.env.RAZORPAY_SECRET;
        if (razorpaySecret) {
            const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = paymentData;
            if (!razorpay_order_id || !razorpay_signature) {
                return NextResponse.json({ msg: "Missing payment verification signature" }, { status: 400 });
            }
            const expectedSig = crypto
                .createHmac("sha256", razorpaySecret)
                .update(`${razorpay_order_id}|${razorpay_payment_id}`)
                .digest("hex");
            if (!timingSafeEqualStr(expectedSig, String(razorpay_signature))) {
                return NextResponse.json({ msg: "Invalid payment signature" }, { status: 400 });
            }
        }
        
        if (couponCode) {
            const updatedCoupon = await Coupon.findOneAndUpdate(
                { 
                    code: couponCode.toUpperCase(), 
                    isActive: true,
                    $expr: { $lt: [ "$timesUsed", "$totalUses" ] } 
                },
                { $inc: { timesUsed: 1 } },
                { new: true }
            );
            if (!updatedCoupon) {
                console.warn(`Coupon ${couponCode} could not be incremented.`);
            }
        }
        
        try {
            const students = mapFormDataToStudents(formData, couponCode);
            if (students.length === 0) throw new Error("No valid student data to process.");

            const auth = new google.auth.GoogleAuth({
                credentials: { client_email: process.env.GOOGLE_CLIENT_EMAIL, private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n") },
                scopes: ["https://www.googleapis.com/auth/spreadsheets"],
            });
            const sheets = google.sheets({ auth, version: "v4" });
            let spreadsheetId = process.env.GOOGLE_SHEET_ID;

            const isSocialHub =
                (formData?.competitionName && /social\s*hub/i.test(formData.competitionName)) ||
                (formData?.competitionId && /social-?hub/i.test(formData.competitionId));

            if (isSocialHub) {
                spreadsheetId = process.env.GOOGLE_SHEET_ID_SOCIALHUB_2 || "1eTc7sgojrxvRK100uXzXioFeJqlzCwhOnafbPWP44a8";
            }

            try {
                if (formData?.competitionId) {
                    const isDev = process.env.NODE_ENV === "development";
                    const base =
                        process.env.NEXT_PUBLIC_API_BASE_URL ||
                        (isDev ? "http://localhost:8000/api/v1" : "https://backend-09d7.onrender.com/api/v1");
                    const res = await fetch(`${base}/competitions/${formData.competitionId}`);
                    if (res.ok) {
                        const comp = await res.json();
                        if (comp?.googleSheetLink) {
                            const m = comp.googleSheetLink.match(/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
                            if (m && m[1]) spreadsheetId = m[1];
                        }
                    }
                }
            } catch {}
            
            let tabTitle = 'Sheet1';
            try {
                const meta = await sheets.spreadsheets.get({ spreadsheetId });
                if (meta.data.sheets && meta.data.sheets.length > 0) {
                    tabTitle = meta.data.sheets[0].properties.title || 'Sheet1';
                }
            } catch (metaErr) {
                console.warn("Could not fetch sheet tab title, defaulting to Sheet1:", metaErr.message);
            }

            const getRows = await sheets.spreadsheets.values.get({ spreadsheetId, range: `${tabTitle}!A:A` }).catch(() => ({ data: {} }));
            const rowCount = getRows.data?.values ? getRows.data.values.length : 1;
            
            const studentValues = students.map((student, index) => [
                rowCount + index, student.email, student.name, student.phone, student.academicYear, `'${student.dob}`,
                student.collegeName, student.course, student.nationality, student.mentorName, student.mentorEmail,
                student.mentorCollege, student.mentorPosition, student.mentorPhoneNumber, paymentData.razorpay_payment_id,
                student.howDidYouKnow, student.couponCode, new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }),
                formData.competitionName || (isSocialHub ? 'Social Hub 2.0' : 'N/A')
            ]);

            await sheets.spreadsheets.values.append({
                spreadsheetId, range: `${tabTitle}!A2:S`, valueInputOption: "USER_ENTERED",
                requestBody: { values: studentValues },
            });

            console.log("✅ Google Sheets update successful.");

            // Also store in MongoDB Registration collection for instant reliability
            try {
                let compDoc = null;
                if (formData?.competitionId) {
                    compDoc = await Competition.findById(formData.competitionId).catch(() => null);
                }
                if (!compDoc) {
                    compDoc = await Competition.findOne({
                        $or: [
                            { slug: "socialhub-2" },
                            { name: { $regex: /social\s*hub/i } }
                        ]
                    }).catch(() => null);
                }

                if (compDoc) {
                    for (const s of students) {
                        if (s.email) {
                            await Registration.findOneAndUpdate(
                                { userEmail: s.email.toLowerCase().trim(), competitionId: compDoc._id },
                                {
                                    userEmail: s.email.toLowerCase().trim(),
                                    competitionId: compDoc._id,
                                    registrationData: {
                                        ...formData,
                                        "Payment ID": paymentData.razorpay_payment_id,
                                        "Competition Name": formData.competitionName || compDoc.name,
                                    },
                                    status: 'approved',
                                    paymentStatus: 'paid'
                                },
                                { upsert: true, new: true }
                            ).catch(e => console.warn("Failed saving Registration doc:", e.message));
                        }
                    }
                }
            } catch (dbSaveErr) {
                console.warn("MongoDB Registration sync notice:", dbSaveErr.message);
            }

        } catch (sheetsError) {
            console.error("❌ Google Sheets API Error:", sheetsError.message);
            
            const failedEntry = new FailedRegistration({
                formData,
                paymentData,
                couponCode,
                errorDetails: sheetsError.message || 'Unknown error during Google Sheets operation.',
            });
            await failedEntry.save();
            console.log("✅ Fallback: Saved registration to MongoDB.");

            try {
                await sendAdminAlert(paymentData.razorpay_payment_id, sheetsError.message);
                console.log("✅ Fallback: Admin alert email sent.");
            } catch (alertErr) {
                console.error("Failed to send admin alert email:", alertErr?.message || alertErr);
            }
        }
        
        return NextResponse.json({ msg: "success" }, { status: 200 });

    } catch (error) {
        console.error("❌ Top-Level Error in /api/form:", error);
        return NextResponse.json({ msg: "failed", error: error.message }, { status: 500 });
    }
}