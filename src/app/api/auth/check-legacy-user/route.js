import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import dbConnect from '@/lib/mongodb';
import LegacyUser from '@/lib/models/LegacyUser';

export const dynamic = 'force-dynamic';

export async function POST(request) {
  try {
    const { email } = await request.json();
    const cleanEmail = String(email || '').toLowerCase().trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return NextResponse.json({ isLegacyUser: false });
    }

    await dbConnect();

    // If they already created a new account in auths, no need to prompt
    const activeAccount = await mongoose.connection.db
      .collection('auths')
      .findOne({ email: cleanEmail }, { projection: { _id: 1 } });

    if (activeAccount) {
      await LegacyUser.updateOne({ email: cleanEmail }, { $set: { requiresNewAccount: false } });
      return NextResponse.json({ isLegacyUser: false });
    }

    const legacy = await LegacyUser.findOne({ email: cleanEmail, requiresNewAccount: true }).lean();
    if (!legacy) {
      return NextResponse.json({ isLegacyUser: false });
    }

    return NextResponse.json({
      isLegacyUser: true,
      fullName: legacy.fullName || '',
    });
  } catch (err) {
    console.error('check-legacy-user error:', err);
    return NextResponse.json({ isLegacyUser: false });
  }
}
