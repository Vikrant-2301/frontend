import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import FailedRegistration from '@/lib/models/FailedRegistration';
import { requireAdmin } from '@/lib/portfolioAuth';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  const { error } = await requireAdmin(request);
  if (error) return error;

  try {
    await dbConnect();
    const failedRegs = await FailedRegistration.find({}).sort({ createdAt: -1 }).lean();
    const rows = [];

    for (const f of failedRegs) {
      const formData = f.formData || {};
      const paymentData = f.paymentData || {};
      const compName = formData.competitionName || 'Competition';
      const paymentId = paymentData.razorpay_payment_id || f._id?.toString() || 'N/A';

      if (formData.registrationType === 'team' && Array.isArray(formData.teamMembers) && formData.teamMembers.length > 0) {
        rows.push({
          _id: f._id,
          Email: formData.teamMembers[0]?.email || formData.email || '',
          Name: formData.teamMembers[0]?.fullName || formData.fullName || '',
          'Competition Name': compName,
          'Payment ID': paymentId,
          registrationType: 'team',
          teamMembers: formData.teamMembers.map((m) => ({
            name: m.fullName || m.name || '',
            email: m.email || '',
            phone: m.phoneNumber || m.phone || '',
            college: m.collegeName || '',
          })),
          errorDetails: f.errorDetails || '',
          createdAt: f.createdAt,
          source: 'mongodb-failedregistration',
        });
      } else {
        rows.push({
          _id: f._id,
          Email: formData.email || '',
          Name: formData.fullName || '',
          Phone: formData.phoneNumber || '',
          'College Name': formData.collegeName || '',
          'Competition Name': compName,
          'Payment ID': paymentId,
          registrationType: 'individual',
          errorDetails: f.errorDetails || '',
          createdAt: f.createdAt,
          source: 'mongodb-failedregistration',
        });
      }
    }

    return NextResponse.json(rows);
  } catch (err) {
    console.error('Failed registrations GET error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
