import { google } from 'googleapis';
import { NextResponse } from 'next/server';

// Add this line to opt out of caching and ensure fresh data on every request
export const dynamic = 'force-dynamic';

export async function GET() {
  console.log("Attempting to fetch from Google Sheet...");

  if (!process.env.GOOGLE_SHEET_ID || !process.env.GOOGLE_CLIENT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY) {
    console.error("Missing Google Sheets API credentials in .env.local");
    return NextResponse.json({ error: 'Server configuration error: Missing API credentials.' }, { status: 500 });
  }

  try {
    const auth = new google.auth.GoogleAuth({
      credentials: {
        client_email: process.env.GOOGLE_CLIENT_EMAIL,
        private_key: process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n'),
      },
      scopes: ['https://www.googleapis.com/auth/spreadsheets.readonly'],
    });

    const sheets = google.sheets({ version: 'v4', auth });

    const response = await sheets.spreadsheets.values.get({
      spreadsheetId: process.env.GOOGLE_SHEET_ID,
      range: 'Sheet1!A:N', // This range is correct and includes the 'Notifications' column
    });

    const rows = response.data.values;
    if (rows && rows.length > 1) {
      const header = rows[0];
      const data = rows.slice(1).map(row => {
        let obj = {};
        header.forEach((key, index) => {
          obj[String(key)] = row[index] || ''; 
        });
        return obj;
      });
      return NextResponse.json(data);
    }
    
    return NextResponse.json([]);

  } catch (error) {
    console.error('Error fetching from Google Sheet:', error.message);
    return NextResponse.json({ error: `Failed to fetch registration data: ${error.message}` }, { status: 500 });
  }
}