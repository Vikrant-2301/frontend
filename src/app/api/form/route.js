import { google } from "googleapis";
import { NextResponse } from "next/server";

const mapFormDataToStudents = (formData) => {
  if (formData.registrationType === "individual") {
    return [
      {
        email: formData.email,
        name: formData.fullName,
        phone: formData.phoneNumber,
        academicYear: formData.academicYear,
        dob: formData.dob,
        collegeName: formData.collegeName,
        course: formData.course,
      },
    ];
  } else if (formData.registrationType === "team" && Array.isArray(formData.teamMembers)) {
    // Check if any member has missing details
    const incompleteMembers = formData.teamMembers.some((member) =>
      !member.fullName || !member.email || !member.phoneNumber || !member.academicYear ||
      !member.dob || !member.collegeName || !member.course
    );

    if (incompleteMembers) {
      throw new Error("All team members must have complete details");
    }

    return formData.teamMembers.map((member) => ({
      email: member.email,
      name: member.fullName,
      phone: member.phoneNumber,
      academicYear: member.academicYear,
      dob: member.dob,
      collegeName: member.collegeName,
      course: member.course,
    }));
  }
  return [];
};

export async function POST(request) {
  try {
    const body = await request.json();
    const { formData, paymentData } = body;

    if (!formData) {
      return NextResponse.json({ msg: "Missing form data" }, { status: 400 });
    }

    const students = mapFormDataToStudents(formData);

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
    const range = "Sheet1!A2:J"; // Adjust if needed

    // Fetch current rows count to determine serial number
    const getRows = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: "A:A",
    });

    const rowCount = getRows.data.values ? getRows.data.values.length : 1; // Count rows in column A

    // Map student data with correct sequence
    const studentValues = students.map((student, index) => [
      rowCount + index, // A - Serial Number
      student.email, // B - Email
      student.name, // C - Name
      student.phone, // D - Phone
      student.academicYear, // E - Academic Year
      student.dob, // F - DOB
      student.collegeName, // G - College Name
      student.course, // H - Course
      paymentData.razorpay_payment_id, // I - Payment ID
      new Date().toLocaleString("en-US", { timeZone: "Asia/Kolkata" }), // J - Timestamp (IST)
    ]);

    if (studentValues.length === 0) {
      return NextResponse.json({ msg: "No valid data to save" }, { status: 400 });
    }

    // Append data to Google Sheet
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
