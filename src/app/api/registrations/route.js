import { google } from 'googleapis';
import { NextResponse } from 'next/server';
import architopiaRegistrations from '../../../data/architopia_registrations.json';
import dbConnect from '@/lib/mongodb';
import FailedRegistration from '@/lib/models/FailedRegistration';
import Registration from '@/lib/models/Registration';
import Competition from '@/lib/models/Competition';

// Add this line to opt out of caching and ensure fresh data on every request
export const dynamic = 'force-dynamic';

export async function GET() {
  console.log("Attempting to fetch registrations...");

  let allSheetRows = [];
  const socialHubSheetId = process.env.GOOGLE_SHEET_ID_SOCIALHUB_2 || "1eTc7sgojrxvRK100uXzXioFeJqlzCwhOnafbPWP44a8";
  console.log("[registrations] GOOGLE_CLIENT_EMAIL present:", !!process.env.GOOGLE_CLIENT_EMAIL);
  console.log("[registrations] GOOGLE_PRIVATE_KEY present:", !!process.env.GOOGLE_PRIVATE_KEY);

  // 1. Fetch from Google Sheets if credentials exist
  if (process.env.GOOGLE_CLIENT_EMAIL && process.env.GOOGLE_PRIVATE_KEY) {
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
        socialHubSheetId,
      ].filter(Boolean);

      for (const sId of sheetIds) {
        try {
          // Dynamically detect tab name to prevent 400 Bad Request if tab is not "Sheet1"
          let tabTitle = 'Sheet1';
          try {
            const meta = await sheets.spreadsheets.get({ spreadsheetId: sId });
            if (meta.data.sheets && meta.data.sheets.length > 0) {
              tabTitle = meta.data.sheets[0].properties.title || 'Sheet1';
            }
          } catch (metaErr) {
            console.warn(`Could not fetch metadata for sheet ${sId}, fallback to Sheet1:`, metaErr.message);
          }

          let response;
          try {
            response = await sheets.spreadsheets.values.get({
              spreadsheetId: sId,
              range: `${tabTitle}!A:Z`,
            });
          } catch (rangeErr) {
            // Fallback to Sheet1 or unconstrained range
            response = await sheets.spreadsheets.values.get({
              spreadsheetId: sId,
              range: 'Sheet1!A:Z',
            });
          }

          const rows = response.data.values;
          if (rows && rows.length > 1) {
            const header = rows[0];
            const isSocialSheet = sId === socialHubSheetId;

            const sheetData = rows.slice(1).map(row => {
              let obj = {};
              header.forEach((key, index) => {
                const cleanKey = String(key || '').trim();
                obj[cleanKey] = row[index] || '';
              });

              // Normalize common keys for downstream consumers
              const keys = Object.keys(obj);

              // 1. Extract valid email address from any cell in the row
              let detectedEmail = '';
              for (const cell of row) {
                if (typeof cell === 'string') {
                  const m = cell.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/);
                  if (m) {
                    detectedEmail = m[0].trim();
                    break;
                  }
                }
              }

              if (detectedEmail) {
                obj.Email = detectedEmail;
              } else {
                const emailKey = keys.find(k => /email/i.test(k));
                if (emailKey && obj[emailKey]) {
                  obj.Email = String(obj[emailKey]).trim();
                } else if (row[1]) {
                  obj.Email = String(row[1]).trim();
                } else if (row[0]) {
                  obj.Email = String(row[0]).trim();
                }
              }

              // 2. Set competition name
              if (isSocialSheet) {
                obj["Competition Name"] = "Social Hub 2.0";
              } else {
                const compKey = keys.find(k => /competition/i.test(k));
                if (compKey && obj[compKey]) {
                  obj["Competition Name"] = String(obj[compKey]).trim();
                } else if (row[18]) {
                  obj["Competition Name"] = String(row[18]).trim();
                }
              }

              // 3. Extract Razorpay payment ID from row
              let detectedPayId = '';
              for (const cell of row) {
                if (typeof cell === 'string') {
                  const pm = cell.match(/(pay_[a-zA-Z0-9]+|free_reg_[a-zA-Z0-9]+)/i);
                  if (pm) {
                    detectedPayId = pm[0].trim();
                    break;
                  }
                }
              }

              if (detectedPayId) {
                obj["Payment ID"] = detectedPayId;
              } else {
                const payKey = keys.find(k => /payment|transaction/i.test(k));
                if (payKey && obj[payKey]) {
                  obj["Payment ID"] = String(obj[payKey]).trim();
                } else if (row[14]) {
                  obj["Payment ID"] = String(row[14]).trim();
                }
              }

              return obj;
            });
            allSheetRows = [...allSheetRows, ...sheetData];
          }
        } catch (err) {
          console.warn(`Could not fetch rows for sheet ${sId}:`, err.message);
        }
      }
    } catch (sheetAuthError) {
      console.warn("Google Sheets Auth/Fetch warning:", sheetAuthError.message);
    }
  }

  // 2. Fetch from MongoDB (FailedRegistration and Registration collections)
  let dbRows = [];
  try {
    await dbConnect();

    // From FailedRegistration (payments succeeded but Google Sheets failed or pending)
    const failedRegs = await FailedRegistration.find({}).lean();
    if (failedRegs && failedRegs.length > 0) {
      failedRegs.forEach(f => {
        const formData = f.formData || {};
        const paymentData = f.paymentData || {};
        const compName = formData.competitionName || (
          formData.competitionId && /social/i.test(formData.competitionId)
            ? "Social Hub 2.0"
            : "Social Hub 2.0"
        );
        const paymentId = paymentData.razorpay_payment_id || f._id?.toString() || "N/A";

        if (formData.registrationType === "team" && Array.isArray(formData.teamMembers)) {
          formData.teamMembers.forEach(m => {
            if (m.email) {
              dbRows.push({
                Email: m.email.trim(),
                Name: m.fullName || '',
                "Competition Name": compName,
                "Payment ID": paymentId,
                teamName: formData.teamName || '',
                source: "mongodb-failedregistration"
              });
            }
          });
        }

        if (formData.email) {
          dbRows.push({
            Email: formData.email.trim(),
            Name: formData.fullName || '',
            "Competition Name": compName,
            "Payment ID": paymentId,
            teamName: formData.teamName || '',
            source: "mongodb-failedregistration"
          });
        }
      });
    }

    // From Registration collection
    const mongoRegs = await Registration.find({}).populate('competitionId').lean();
    if (mongoRegs && mongoRegs.length > 0) {
      mongoRegs.forEach(r => {
        const compName = r.competitionId?.name || "Social Hub 2.0";
        if (r.userEmail) {
          dbRows.push({
            Email: r.userEmail.trim(),
            "Competition Name": compName,
            "Payment ID": r.registrationData?.["Payment ID"] || r._id?.toString(),
            ...(r.registrationData || {}),
            source: "mongodb-registration"
          });
        }
      });
    }
  } catch (dbErr) {
    console.warn("MongoDB registration fetch fallback error:", dbErr.message);
  }

  const finalData = [...allSheetRows, ...dbRows, ...(architopiaRegistrations || [])];
  console.log(`[registrations] Final count: sheetRows=${allSheetRows.length}, dbRows=${dbRows.length}, architopia=${architopiaRegistrations?.length}`);
  return NextResponse.json(finalData);
}
