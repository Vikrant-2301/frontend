import { NextResponse } from 'next/server';
import { google } from 'googleapis';
import dbConnect from '@/lib/mongodb';
import Registration from '@/lib/models/Registration';
import Competition from '@/lib/models/Competition';
import FailedRegistration from '@/lib/models/FailedRegistration';
import architopiaRegistrations from '@/data/architopia_registrations.json';
import { requireAuth } from '@/lib/portfolioAuth';

export const dynamic = 'force-dynamic';

export async function GET(request) {
    try {
        const { user, error } = await requireAuth(request);
        if (error) return error;

        const { searchParams } = new URL(request.url);
        const requestedEmail = searchParams.get('email');
        const email =
            String(user.role || '').toLowerCase() === 'admin' && requestedEmail
                ? requestedEmail
                : user.email;

        if (!email) {
            return NextResponse.json({ error: 'Email is required' }, { status: 400 });
        }

        await dbConnect();

        const cleanEmail = email.trim().toLowerCase();
        // Also create a "normalized" version stripping dots/hyphens for fuzzy matching
        const normalizeLocal = (e) => {
            const atIdx = e.lastIndexOf('@');
            if (atIdx === -1) return e;
            return e.slice(0, atIdx).replace(/[.\-_]/g, '') + e.slice(atIdx);
        };
        const normalizedEmail = normalizeLocal(cleanEmail);

        // Build a regex that matches both the exact email and common Gmail dot/hyphen variants
        const emailVariants = [...new Set([cleanEmail, normalizedEmail])];
        const emailRegex = new RegExp(emailVariants.map(e => `^${e.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`).join('|'), 'i');

        let registrations = await Registration.find({
            userEmail: { $regex: emailRegex }
        }).populate('competitionId').lean();

        // If no official Registration found, check FailedRegistration fallback
        if (!registrations || registrations.length === 0) {
            const failedDocs = await FailedRegistration.find({
                $or: [
                    { "formData.email": { $regex: emailRegex } },
                    { "formData.teamMembers.email": { $regex: emailRegex } }
                ]
            }).lean();

            if (failedDocs && failedDocs.length > 0) {
                // Find or construct Competition object
                let compDoc = await Competition.findOne({
                    $or: [
                        { slug: "socialhub-2" },
                        { name: { $regex: /social\s*hub/i } }
                    ]
                }).lean();

                if (!compDoc) {
                    compDoc = {
                        _id: "socialhub-2",
                        name: "Social Hub 2.0",
                        slug: "socialhub-2",
                        startDate: "2026-09-07T00:00:00",
                        endDate: "2026-11-20T23:59:59+05:30",
                        resultDate: "2027-01-31T23:59:59+05:30",
                        submissionLink: "https://forms.gle/HU6abofnGRpLmepC9",
                    };
                } else if (!compDoc.submissionLink) {
                    compDoc.submissionLink = "https://forms.gle/HU6abofnGRpLmepC9";
                }

                registrations = failedDocs.map(f => ({
                    _id: f._id,
                    userEmail: cleanEmail,
                    competitionId: compDoc,
                    registrationData: {
                        "Payment ID": f.paymentData?.razorpay_payment_id || f._id?.toString(),
                        ...(f.formData || {})
                    },
                    status: 'approved',
                    paymentStatus: 'paid'
                }));
            }
        }

        const matchesTargetEmail = (val) => {
            if (!val || typeof val !== 'string') return false;
            const e = val.trim().toLowerCase();
            return e === cleanEmail || normalizeLocal(e) === normalizedEmail;
        };

        const hasComp = (slug, name) =>
            registrations.some(
                (r) =>
                    r.competitionId?.slug === slug ||
                    (r.competitionId?.name || '').toLowerCase() === name.toLowerCase()
            );

        // Check Google Sheets server-side for any competitions not already in MongoDB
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
                const socialHubSheetId = process.env.GOOGLE_SHEET_ID_SOCIALHUB_2 || "1eTc7sgojrxvRK100uXzXioFeJqlzCwhOnafbPWP44a8";
                const sheetIds = [process.env.GOOGLE_SHEET_ID, socialHubSheetId].filter(Boolean);

                for (const sId of sheetIds) {
                    const res = await sheets.spreadsheets.values.get({
                        spreadsheetId: sId,
                        range: 'Sheet1!A:Z',
                    }).catch(() => null);
                    const rows = res?.data?.values;
                    if (!rows || rows.length <= 1) continue;
                    const header = rows[0].map((h) => String(h || '').trim());
                    for (const row of rows.slice(1)) {
                        if (!row.some((cell) => matchesTargetEmail(cell))) continue;
                        const rowObj = {};
                        header.forEach((k, idx) => { rowObj[k] = row[idx] || ''; });
                        if (!rowObj['Payment ID']) {
                            const payCell = row.find((c) => typeof c === 'string' && /^pay_/i.test(c.trim()));
                            if (payCell) rowObj['Payment ID'] = payCell.trim();
                        }
                        const isSocial = sId === socialHubSheetId || /social/i.test(rowObj['Competition Name'] || '');
                        const slug = isSocial ? 'socialhub-2' : 'architopia-2';
                        const compName = isSocial ? 'Social Hub 2.0' : (rowObj['Competition Name'] || 'ARCHITOPIA 2.0');
                        if (hasComp(slug, compName)) continue;

                        registrations.push({
                            _id: `sheet-${sId}-${row[0] || cleanEmail}`,
                            userEmail: cleanEmail,
                            competitionId: isSocial
                                ? {
                                    _id: "socialhub-2",
                                    name: "Social Hub 2.0",
                                    slug: "socialhub-2",
                                    startDate: "2026-09-07T00:00:00",
                                    endDate: "2026-11-20T23:59:59+05:30",
                                    resultDate: "2027-01-31T23:59:59+05:30",
                                    submissionLink: "https://forms.gle/HU6abofnGRpLmepC9",
                                }
                                : {
                                    _id: "architopia-2",
                                    name: compName,
                                    slug: "architopia-2",
                                    endDate: "2026-08-16T23:59:00",
                                    resultDate: "2026-08-30T12:00:00",
                                    submissionLink: "https://forms.gle/dBVsxH1hB9T6qT9H8",
                                },
                            registrationData: rowObj,
                            status: 'approved',
                            paymentStatus: 'paid',
                        });
                    }
                }
            } catch (sheetErr) {
                console.warn('my-registrations sheet fallback notice:', sheetErr?.message || sheetErr);
            }
        }

        // Check static Architopia 2.0 archive for past competitions
        if (!hasComp('architopia-2', 'ARCHITOPIA 2.0') && Array.isArray(architopiaRegistrations)) {
            const match = architopiaRegistrations.find((reg) =>
                Object.values(reg).some((v) => matchesTargetEmail(v))
            );
            if (match) {
                registrations.push({
                    _id: `archive-architopia-2-${cleanEmail}`,
                    userEmail: cleanEmail,
                    competitionId: {
                        _id: "architopia-2",
                        name: "ARCHITOPIA 2.0",
                        slug: "architopia-2",
                        endDate: "2026-08-16T23:59:00",
                        resultDate: "2026-08-30T12:00:00",
                        submissionLink: "https://forms.gle/dBVsxH1hB9T6qT9H8",
                    },
                    registrationData: match,
                    status: 'approved',
                    paymentStatus: 'paid',
                });
            }
        }

        return NextResponse.json(registrations);
    } catch (error) {
        console.error('Error fetching registrations:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
