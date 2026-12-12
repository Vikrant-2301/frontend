import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Registration from '@/lib/models/Registration';
import Competition from '@/lib/models/Competition';
import FailedRegistration from '@/lib/models/FailedRegistration';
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

        return NextResponse.json(registrations);
    } catch (error) {
        console.error('Error fetching registrations:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
