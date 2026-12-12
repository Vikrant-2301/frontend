// src/app/api/portfolio/[portfolioId]/route.js
// PATCH /api/portfolio/[portfolioId]  — update portfolio settings
// DELETE /api/portfolio/[portfolioId] — delete portfolio

export const dynamic = "force-dynamic";

import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import dbConnect from '@/lib/mongodb';
import Portfolio from '@/lib/models/Portfolio';
import PortfolioProject from '@/lib/models/PortfolioProject';
import PortfolioMessage from '@/lib/models/PortfolioMessage';
import { getAuthUserFromRequest } from '@/lib/portfolioAuth';

export async function PATCH(request, { params }) {
  try {
    const user = await getAuthUserFromRequest(request);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    if (!mongoose.isValidObjectId(params.portfolioId)) {
      return NextResponse.json({ error: 'Invalid portfolio ID' }, { status: 400 });
    }

    await dbConnect();
    const portfolio = await Portfolio.findOne({ _id: params.portfolioId, userId: user.id });
    if (!portfolio) return NextResponse.json({ error: 'Portfolio not found' }, { status: 404 });

    const body = await request.json();

    // Slug uniqueness check (only if slug is being changed)
    if (body.slug && body.slug !== portfolio.slug) {
      const slugTaken = await Portfolio.findOne({ slug: body.slug, _id: { $ne: portfolio._id } });
      if (slugTaken) {
        return NextResponse.json({ error: 'This URL is already taken. Please choose another.' }, { status: 409 });
      }
    }

    // Allowed fields to update
    const allowed = [
      'slug', 'status', 'themeId', 'sectionOrder',
      'showBio', 'showHeadline', 'showServices', 'showSpecializations',
      'showSkills', 'showSoftware', 'showExperience', 'showEducation',
      'showCertifications', 'showResearch', 'showProjects', 'showContact',
      'headline', 'story', 'services', 'specializations',
      'softwareList', 'certifications', 'researchList',
      'contactAvailability', 'contactShowEmail', 'contactShowLinkedin',
      'contactFormEnabled', 'contactFormTitle', 'contactFormSubtitle',
      'seoTitle', 'seoDescription',
    ];

    allowed.forEach((key) => {
      if (body[key] !== undefined) {
        portfolio[key] = body[key];
        portfolio.markModified(key);
      }
    });

    await portfolio.save();
    return NextResponse.json({ portfolio });
  } catch (err) {
    console.error('[PATCH /api/portfolio/:id]', err);
    if (err.code === 11000) {
      return NextResponse.json({ error: 'This URL is already taken.' }, { status: 409 });
    }
    return NextResponse.json({ error: err.message || 'Server error' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const user = await getAuthUserFromRequest(request);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    if (!mongoose.isValidObjectId(params.portfolioId)) {
      return NextResponse.json({ error: 'Invalid portfolio ID' }, { status: 400 });
    }

    await dbConnect();
    const deleted = await Portfolio.findOneAndDelete({ _id: params.portfolioId, userId: user.id });
    if (deleted) {
      await Promise.all([
        PortfolioProject.deleteMany({ portfolioId: String(deleted._id) }),
        PortfolioMessage.deleteMany({ portfolioId: String(deleted._id) }),
      ]);
    }
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[DELETE /api/portfolio/:id]', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
