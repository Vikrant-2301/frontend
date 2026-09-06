import { google } from 'googleapis';
import { NextResponse } from 'next/server';
import architopiaRegistrations from '../../../data/architopia_registrations.json';

// Add this line to opt out of caching and ensure fresh data on every request
export const dynamic = 'force-dynamic';

export async function GET() {
  console.log("Attempting to fetch from Google Sheet...");

  if (!process.env.GOOGLE_SHEET_ID || !process.env.GOOGLE_CLIENT_EMAIL || !process.env.GOOGLE_PRIVATE_KEY) {
    console.error("Missing Google Sheets API credentials in .env.local");
    // Fallback to local registrations if env is missing
    return NextResponse.json(architopiaRegistrations || []);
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

    const sheetIds = [
      process.env.GOOGLE_SHEET_ID,
      process.env.GOOGLE_SHEET_ID_SOCIALHUB_2 || "1eTc7sgojrxvRK100uXzXioFeJqlzCwhOnafbPWP44a8"
    ].filter(Boolean);

    let allSheetRows = [];

    for (const sId of sheetIds) {
      try {
        const response = await sheets.spreadsheets.values.get({
          spreadsheetId: sId,
          range: 'Sheet1!A:S',
        });

        const rows = response.data.values;
        if (rows && rows.length > 1) {
          const header = rows[0];
          const sheetData = rows.slice(1).map(row => {
            let obj = {};
            header.forEach((key, index) => {
              obj[String(key)] = row[index] || '';
            });
            return obj;
          });
          allSheetRows = [...allSheetRows, ...sheetData];
        }
      } catch (err) {
        console.warn(`Could not fetch rows for sheet ${sId}:`, err.message);
      }
    }

    const finalData = [...allSheetRows, ...architopiaRegistrations];
    return NextResponse.json(finalData);

  } catch (error) {
    console.error('Error fetching from Google Sheet:', error.message);
    // Return local data even if the Google Sheet request fails
    if (architopiaRegistrations && architopiaRegistrations.length > 0) {
        return NextResponse.json(architopiaRegistrations);
    }
    return NextResponse.json({ error: `Failed to fetch registration data: ${error.message}` }, { status: 500 });
  }
}
