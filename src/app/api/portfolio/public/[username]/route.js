// src/app/api/portfolio/public/[username]/route.js
// GET /api/portfolio/public/[username]
// Public (no auth) — returns portfolio data + user profile for rendering

import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Portfolio from '@/lib/models/Portfolio';
import PortfolioProject from '@/lib/models/PortfolioProject';
import axios from 'axios';

const isDev = process.env.NODE_ENV === 'development';
const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  (isDev ? 'http://localhost:8000/api/v1' : 'https://backend-09d7.onrender.com/api/v1');

export async function GET(request, { params }) {
  try {
    const { username } = params;
    if (!username) return NextResponse.json({ error: 'Username required' }, { status: 400 });

    await dbConnect();

    const portfolio = await Portfolio.findOne({ slug: username.toLowerCase(), status: 'live' });
    if (!portfolio) {
      return NextResponse.json({ error: 'Portfolio not found' }, { status: 404 });
    }

    const portfolioId = String(portfolio._id);
    const projects = await PortfolioProject.find({ portfolioId }).sort({ order: 1 });

    // Fetch the user's profile from the backend to get name, bio, experience, etc.
    let userProfile = null;
    try {
      // The portfolio's userId is the Prisma UUID; we fetch by ID via the existing backend
      const { data } = await axios.get(`${API_BASE}/auth/users/id/${encodeURIComponent(portfolio.userId)}`);
      if (data && typeof data === 'object') {
        const { password, resetToken, resetTokenExpiry, __v, ...safeProfile } = data;
        if (!portfolio.contactShowEmail) {
          delete safeProfile.email;
        }
        userProfile = safeProfile;
      }
    } catch {
      // If the profile fetch fails, we still return what we have
    }

    return NextResponse.json({
      portfolio: portfolio.toObject(),
      projects,
      userProfile,
    });
  } catch (err) {
    console.error('[GET /api/portfolio/public/:username]', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
