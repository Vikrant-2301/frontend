// src/app/api/portfolio/messages/route.js
// GET /api/portfolio/messages — list all inbox messages for user's portfolio

export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Portfolio from '@/lib/models/Portfolio';
import PortfolioMessage from '@/lib/models/PortfolioMessage';
import { getAuthUserFromRequest } from '@/lib/portfolioAuth';

export async function GET(request) {
  try {
    const user = await getAuthUserFromRequest(request);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    const portfolio = await Portfolio.findOne({ userId: user.id });
    if (!portfolio) return NextResponse.json({ messages: [], unreadCount: 0 });

    const portfolioId = String(portfolio._id);
    const messages = await PortfolioMessage.find({ portfolioId }).sort({ createdAt: -1 });
    const unreadCount = messages.filter((m) => !m.isRead).length;

    return NextResponse.json({ messages, unreadCount });
  } catch (err) {
    console.error('[GET /api/portfolio/messages]', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
