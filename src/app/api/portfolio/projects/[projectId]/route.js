// src/app/api/portfolio/projects/[projectId]/route.js
// PATCH  — update a project
// DELETE — delete a project

export const dynamic = 'force-dynamic';

import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Portfolio from '@/lib/models/Portfolio';
import PortfolioProject from '@/lib/models/PortfolioProject';
import { getAuthUserFromRequest } from '@/lib/portfolioAuth';

async function verifyOwnership(userId, projectId) {
  const portfolio = await Portfolio.findOne({ userId });
  if (!portfolio) return false;
  const project = await PortfolioProject.findOne({ _id: projectId, portfolioId: String(portfolio._id) });
  return project ? { portfolio, project } : false;
}

export async function PATCH(request, { params }) {
  try {
    const user = await getAuthUserFromRequest(request);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    const ownership = await verifyOwnership(user.id, params.projectId);
    if (!ownership) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    const { project } = ownership;
    const body = await request.json();

    const allowed = [
      'title', 'description', 'category', 'year', 'location', 'client',
      'area', 'images', 'coverImage', 'link', 'order', 'tags', 'researchPapers',
    ];
    allowed.forEach((key) => { if (body[key] !== undefined) project[key] = body[key]; });

    await project.save();
    return NextResponse.json({ project });
  } catch (err) {
    console.error('[PATCH /api/portfolio/projects/:id]', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const user = await getAuthUserFromRequest(request);
    if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    await dbConnect();
    const ownership = await verifyOwnership(user.id, params.projectId);
    if (!ownership) return NextResponse.json({ error: 'Not found' }, { status: 404 });

    await PortfolioProject.findByIdAndDelete(params.projectId);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('[DELETE /api/portfolio/projects/:id]', err);
    return NextResponse.json({ error: 'Server error' }, { status: 500 });
  }
}
