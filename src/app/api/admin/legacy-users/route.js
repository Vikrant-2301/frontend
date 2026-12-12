import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import LegacyUser from '@/lib/models/LegacyUser';
import { requireAdmin } from '@/lib/portfolioAuth';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { error } = await requireAdmin(request);
    if (error) return error;

    await dbConnect();
    const users = await LegacyUser.find({}).sort({ createdAt: -1 }).limit(2000).lean();
    return NextResponse.json(users);
  } catch (err) {
    console.error('Admin legacy-users GET error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
