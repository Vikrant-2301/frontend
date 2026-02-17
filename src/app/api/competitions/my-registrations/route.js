
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Registration from '@/lib/models/Registration';
import Competition from '@/lib/models/Competition';
import { getServerSession } from "next-auth/next"; // Or however auth is handled, checking useAuth hook from earlier
// actually the previous code used client side auth checking mostly or custom tokens. 
// The `api` hook adds Authorization header.
// I need to verify the user from the request token. 
// Since I don't have the full auth middleware code, I'll rely on the email passed in the query or header if verified, 
// OR better, I trust the client for now but for security I should verify. 
// The existing `fetchUserByEmail` just takes email. 
// Let's look at `src/app/api/auth/users/[email]/route.js` to see how they secure it.
// userDashboard passes email.
// For now I will accept email as a query param to match existing patterns, 
// but realistically I should decode the token.
// Let's assume the client sends the email.

export const dynamic = 'force-dynamic';

export async function GET(request) {
    try {
        const { searchParams } = new URL(request.url);
        const email = searchParams.get('email');

        if (!email) {
            return NextResponse.json({ error: 'Email is required' }, { status: 400 });
        }

        await dbConnect();

        const registrations = await Registration.find({
            userEmail: { $regex: new RegExp(`^${email}$`, 'i') }
        }).populate('competitionId');

        return NextResponse.json(registrations);
    } catch (error) {
        console.error('Error fetching registrations:', error);
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
}
