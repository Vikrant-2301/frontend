// src/app/api/portfolio/contact/[username]/route.js
// POST /api/portfolio/contact/[username]
// Public (no auth) — saves a contact form submission to the user's inbox

import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Portfolio from '@/lib/models/Portfolio';
import PortfolioMessage from '@/lib/models/PortfolioMessage';

export async function POST(request, { params }) {
  try {
    const { username } = params;
    if (!username) return NextResponse.json({ error: 'Username required' }, { status: 400 });

    await dbConnect();

    const portfolio = await Portfolio.findOne({ slug: username.toLowerCase(), status: 'live' });
    if (!portfolio) {
      return NextResponse.json({ error: 'Portfolio not found' }, { status: 404 });
    }

    if (!portfolio.contactFormEnabled) {
      return NextResponse.json({ error: 'Contact form is disabled' }, { status: 403 });
    }

    const body = await request.json();
    const { senderName, senderEmail, subject, message } = body;

    if (!senderName || !senderEmail || !message) {
      return NextResponse.json({ error: 'Name, email, and message are required' }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(senderEmail)) {
      return NextResponse.json({ error: 'Invalid email address' }, { status: 400 });
    }

    const msg = await PortfolioMessage.create({
      portfolioId: String(portfolio._id),
      senderName:  senderName.trim(),
      senderEmail: senderEmail.trim().toLowerCase(),
      subject:     subject?.trim() || '',
      message:     message.trim(),
    });

    return NextResponse.json({ success: true, messageId: msg._id });
  } catch (err) {
    console.error('[POST /api/portfolio/contact/:username]', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
