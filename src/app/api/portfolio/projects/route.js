// src/app/api/portfolio/projects/route.js
// GET  /api/portfolio/projects  — list all projects for user's portfolio
// POST /api/portfolio/projects  — create a new project

export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Portfolio from '@/lib/models/Portfolio';
import PortfolioProject from '@/lib/models/PortfolioProject';
import { getAuthUserFromRequest } from '@/lib/portfolioAuth';

async function getPortfolioId(userId) {
  const p = await Portfolio.findOne({ userId });
  return p ? String(p._id) : null;
}

export async function GET(request) {
  try {
    const user = await getAuthUserFromRequest(request);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    const portfolioId = await getPortfolioId(user.id);
    if (!portfolioId) return NextResponse.json({ projects: [] });

    const projects = await PortfolioProject.find({ portfolioId }).sort({ order: 1, createdAt: 1 });
    return NextResponse.json({ projects });
  } catch (err) {
    console.error('[GET /api/portfolio/projects]', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const user = await getAuthUserFromRequest(request);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    let portfolioId = await getPortfolioId(user.id);

    // Auto-create portfolio if it doesn't exist yet
    if (!portfolioId) {
      const p = await Portfolio.create({ userId: user.id });
      portfolioId = String(p._id);
    }

    const body = await request.json();
    const { title, description, category, year, location, client, area, images, coverImage, link, tags, researchPapers } = body;

    if (!title) return NextResponse.json({ error: 'Title is required' }, { status: 400 });

    // Compute order (append to end)
    const count = await PortfolioProject.countDocuments({ portfolioId });

    const project = await PortfolioProject.create({
      portfolioId,
      title,
      description:    description    || '',
      category:       category       || '',
      year:           year           || '',
      location:       location       || '',
      client:         client         || '',
      area:           area           || '',
      images:         images         || [],
      coverImage:     coverImage     || (images?.[0] || ''),
      link:           link           || '',
      tags:           tags           || [],
      researchPapers: researchPapers || [],
      order:          count,
    });

    return NextResponse.json({ project }, { status: 201 });
  } catch (err) {
    console.error('[POST /api/portfolio/projects]', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
