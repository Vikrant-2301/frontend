import { google } from "googleapis";
import { NextResponse } from "next/server";

const mapFormDataToStudents = (formData, couponCode) => {
    const commonData = {
        howDidYouKnow: formData.howDidYouKnow || 'N/A',
        couponCode: couponCode || 'N/A',
    };

    if (formData.registrationType === "individual") {
        return [{
            email: formData.email,
            name: formData.fullName,
            phone: `${formData.dialCode} ${formData.phoneNumber}`,
            academicYear: formData.academicYear,
            dob: formData.dob,
            collegeName: formData.collegeName,
            course: formData.course,
            nationality: formData.nationality,
            ...commonData
        }];
    } else if (formData.registrationType === "team" && Array.isArray(formData.teamMembers)) {
        const incompleteMembers = formData.teamMembers.some((member) =>
            !member.fullName || !member.email || !member.phoneNumber || !member.academicYear ||
            !member.dob || !member.collegeName || !member.course || !member.nationality
        );

        if (incompleteMembers) {
            throw new Error("All team members must have complete details");
        }

        return formData.teamMembers.map((member) => ({
            email: member.email,
            name: member.fullName,
            phone: `${member.dialCode} ${member.phoneNumber}`,
            academicYear: member.academicYear,
            dob: member.dob,
            collegeName: member.collegeName,
            course: member.course,
            nationality: member.nationality,
            ...commonData
        }));
    }
    return [];
};

export async function POST(request) {
    try {
        const body = await request.json();
        const { formData, paymentData, couponCode } = body;

        if (!formData) {
            return NextResponse.json({ msg: "Missing form data" }, { status: 400 });
        }

        const students = mapFormDataToStudents(formData, couponCode);

        if (students.length === 0) {
            return NextResponse.json({ msg: "No valid student data provided" }, { status: 400 });
        }

        if (!paymentData?.razorpay_payment_id) {
            return NextResponse.json({ msg: "Missing payment ID" }, { status: 400 });
        }

        if (!process.env.GOOGLE_CLIENT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY) {
            console.error("Missing Google API credentials");
            return NextResponse.json({ msg: "Server misconfiguration" }, { status: 500 });
        }

        const auth = new google.auth.GoogleAuth({
            credentials: {
                client_email: process.env.GOOGLE_CLIENT_EMAIL,
                private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
            },
            scopes: [
                "https://www.googleapis.com/auth/drive",
                "https://www.googleapis.com/auth/drive.file",
                "https://www.googleapis.com/auth/spreadsheets",
            ],
        });

        const sheets = google.sheets({ auth, version: "v4" });

        const spreadsheetId = process.env.GOOGLE_SHEET_ID;
        const range = "Sheet1!A2:M"; // Extended range to include column M

        const getRows = await sheets.spreadsheets.values.get({
            spreadsheetId,
            range: "A:A",
        });

        const rowCount = getRows.data.values ? getRows.data.values.length : 1;

        const studentValues = students.map((student, index) => [
            rowCount + index,
            student.email,
            student.name,
            student.phone,
            student.academicYear,
            student.dob,
            student.collegeName,
            student.course,
            student.nationality,
            paymentData.razorpay_payment_id,
            new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }),
            student.howDidYouKnow,
            student.couponCode, // Add coupon code to the array
        ]);

        if (studentValues.length === 0) {
            return NextResponse.json({ msg: "No valid data to save" }, { status: 400 });
        }

        const response = await sheets.spreadsheets.values.append({
            spreadsheetId,
            range,
            valueInputOption: "USER_ENTERED",
            insertDataOption: "INSERT_ROWS",
            requestBody: { values: studentValues },
        });

        console.log("✅ Google Sheets update successful:", response.data);
        return NextResponse.json({ msg: "success" }, { status: 200 });
    } catch (error) {
        console.error("❌ Error:", error);
        return NextResponse.json({ msg: "failed", error: error.message }, { status: 500 });
    }
}