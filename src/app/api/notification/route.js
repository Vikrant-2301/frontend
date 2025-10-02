import { google } from 'googleapis';
import { NextResponse } from 'next/server';

// This ensures we always get the latest data from the sheet
export const dynamic = 'force-dynamic';

export async function GET() {
  // Use the new environment variable for the notifications sheet
  if (!process.env.GOOGLE_NOTIFICATIONS_SHEET_ID || !process.env.GOOGLE_CLIENT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY) {
    console.error("Missing Google Notifications Sheet API credentials");
    return NextResponse.json({ error: 'Server configuration error.' }, { status: 500 });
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
      spreadsheetId: process.env.GOOGLE_NOTIFICATIONS_SHEET_ID,
      // UPDATED: Fetches all four columns now
      range: 'Sheet1!A:D', 
    });

    const rows = response.data.values;
    if (rows && rows.length > 1) {
      const header = rows[0];
      const data = rows.slice(1).map(row => {
        let obj = {};
        header.forEach((key, index) => {
          obj[String(key).trim()] = row[index] || ''; 
        });
        return obj;
      });
      return NextResponse.json(data);
    }
    
    return NextResponse.json([]);

  } catch (error) {
    console.error('Error fetching from Notifications Google Sheet:', error.message);
    return NextResponse.json({ error: `Failed to fetch notification data.` }, { status: 500 });
  }
}