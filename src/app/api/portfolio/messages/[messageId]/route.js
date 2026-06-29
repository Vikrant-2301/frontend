// src/app/api/portfolio/messages/[messageId]/route.js
// PATCH  — mark message as read/unread
// DELETE — delete a message

export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Portfolio from '@/lib/models/Portfolio';
import PortfolioMessage from '@/lib/models/PortfolioMessage';
import { getAuthUserFromRequest } from '@/lib/portfolioAuth';

async function verifyMsgOwnership(userId, messageId) {
  const portfolio = await Portfolio.findOne({ userId });
  if (!portfolio) return null;
  const msg = await PortfolioMessage.findOne({ _id: messageId, portfolioId: String(portfolio._id) });
  return msg || null;
}

export async function PATCH(request, { params }) {
  try {
    const user = await getAuthUserFromRequest(request);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    const msg = await verifyMsgOwnership(user.id, params.messageId);
    if (!msg) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    const { isRead } = await request.json();
    if (isRead !== undefined) msg.isRead = isRead;
    await msg.save();

    return NextResponse.json({ message: msg });
  } catch (err) {
    console.error('[PATCH /api/portfolio/messages/:id]', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const user = await getAuthUserFromRequest(request);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    const msg = await verifyMsgOwnership(user.id, params.messageId);
    if (!msg) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    await PortfolioMessage.findByIdAndDelete(params.messageId);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[DELETE /api/portfolio/messages/:id]', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
