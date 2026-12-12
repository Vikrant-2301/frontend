
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Registration from '@/lib/models/Registration';
import '@/lib/models/Competition';
import { requireAdmin } from '@/lib/portfolioAuth';

export const dynamic = 'force-dynamic';

export async function GET(request) {
    try {
        const { error } = await requireAdmin(request);
        if (error) return error;

        await dbConnect();

        const registrations = await Registration.find({})
            .populate('competitionId')
            .sort({ createdAt: -1 })
            .limit(1000)
            .lean();

        return NextResponse.json(registrations);
    } catch (error) {
        console.error('Error fetching admin registrations:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
