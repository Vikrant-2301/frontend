import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Mentor from '@/lib/models/Mentor';
import { requireAdmin } from '@/lib/portfolioAuth';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { error } = await requireAdmin(request);
    if (error) return error;

    await dbConnect();
    const mentors = await Mentor.find({}).sort({ updatedAt: -1 }).limit(2000).lean();
    return NextResponse.json(mentors);
  } catch (err) {
    console.error('Admin mentors GET error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
