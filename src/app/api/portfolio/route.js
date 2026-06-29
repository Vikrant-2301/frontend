// src/app/api/portfolio/route.js
// GET  /api/portfolio  — fetch the authenticated user's portfolio (or null)
// POST /api/portfolio  — create a new portfolio for the user

export const dynamic = "force-dynamic";

import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Portfolio from '@/lib/models/Portfolio';
import { getAuthUserFromRequest } from '@/lib/portfolioAuth';

export async function GET(request) {
  try {
    const user = await getAuthUserFromRequest(request);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    let portfolio = await Portfolio.findOne({ userId: user.id });

    // Keep email in sync in case it changed
    if (portfolio && portfolio.userEmail !== user.email) {
      portfolio.userEmail = user.email;
      await portfolio.save();
    }

    return NextResponse.json({ portfolio: portfolio || null });
  } catch (err) {
    console.error('[GET /api/portfolio]', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const user = await getAuthUserFromRequest(request);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await dbConnect();

    // Prevent duplicates
    const existing = await Portfolio.findOne({ userId: user.id });
    if (existing) {
      return NextResponse.json({ portfolio: existing }, { status: 200 });
    }

    const portfolio = await Portfolio.create({
      userId:    user.id,
      userEmail: user.email,
    });
    return NextResponse.json({ portfolio }, { status: 201 });
  } catch (err) {
    console.error('[POST /api/portfolio]', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
