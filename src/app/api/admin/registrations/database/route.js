
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Registration from '@/lib/models/Registration';
import Competition from '@/lib/models/Competition';

export const dynamic = 'force-dynamic';

export async function GET(request) {
    try {
        await dbConnect();

        const registrations = await Registration.find({})
            .populate('competitionId')
            .sort({ createdAt: -1 });

        return NextResponse.json(registrations);
    } catch (error) {
        console.error('Error fetching admin registrations:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
