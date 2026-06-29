// src/app/u/[username]/page.jsx
// Server Component — SSR + dynamic SEO metadata
// Fetches portfolio + profile at request time for full search engine indexing.

// Always server-render fresh so edits reflect immediately without ISR delay
export const dynamic = "force-dynamic";
export const revalidate = 0;

import { notFound } from "next/navigation";
import dbConnect from "@/lib/mongodb";
import Portfolio from "@/lib/models/Portfolio";
import PortfolioProject from "@/lib/models/PortfolioProject";
import PortfolioRenderer from "@/components/portfolio/PortfolioRenderer";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8000/api/v1";

// ── Core data fetcher ─────────────────────────────────────────────────────────
async function getPortfolioData(username) {
  await dbConnect();

  const portfolio = await Portfolio.findOne({
    slug:   username.toLowerCase(),
    status: "live",
  }).lean();

  if (!portfolio) return null;

  const portfolioId = String(portfolio._id);

  // Fetch projects from MongoDB
  const projects = await PortfolioProject.find({ portfolioId })
    .sort({ order: 1 })
    .lean();

  // Fetch the user's full profile from the Express backend using the stored email.
  // Gracefully degrade to an empty object if the backend is unavailable.
  let userProfile = {};
  if (portfolio.userEmail) {
    try {
      const res = await fetch(`${API_BASE}/auth/users/${portfolio.userEmail}`, {
        cache: "no-store", // always fetch fresh — portfolio edits reflect immediately
      });
      if (res.ok) userProfile = await res.json();
    } catch { /* backend unavailable — render with whatever we have */ }
  }

  return {
    portfolio: JSON.parse(JSON.stringify(portfolio)),  // serialise MongoDB BSON
    projects:  JSON.parse(JSON.stringify(projects)),
    userProfile,
  };
}

// ── Dynamic SEO metadata ──────────────────────────────────────────────────────
export async function generateMetadata({ params }) {
  const data = await getPortfolioData(params.username);
  if (!data) return { title: "Portfolio Not Found | DiscoverArch" };

  const { portfolio, userProfile } = data;
  const fullName    = [userProfile?.firstName, userProfile?.lastName].filter(Boolean).join(" ") || params.username;
  const title       = portfolio.seoTitle       || `${fullName} — Portfolio`;
  const description = portfolio.seoDescription
    || (userProfile?.professionalTitle
        ? `${userProfile.professionalTitle} · View the portfolio of ${fullName} on DiscoverArch.`
        : `View the portfolio of ${fullName} on DiscoverArch.`);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org";
  const pageUrl = `${siteUrl}/u/${params.username}`;
  const ogImage = userProfile?.profilePic || `${siteUrl}/icon.png`;

  return {
    title,
    description,
    openGraph: {
      type:   "profile",
      url:    pageUrl,
      title,
      description,
      images: [{ url: ogImage, width: 1200, height: 630, alt: fullName }],
    },
    twitter: {
      card:        "summary_large_image",
      title,
      description,
      images:      [ogImage],
    },
    alternates: { canonical: pageUrl },
  };
}

// ── Page Component ────────────────────────────────────────────────────────────
export default async function PublicPortfolioPage({ params }) {
  const data = await getPortfolioData(params.username);
  if (!data) notFound();

  const { portfolio, projects, userProfile } = data;

  return (
    <PortfolioRenderer
      portfolio={portfolio}
      projects={projects}
      userProfile={userProfile}
      username={params.username}
    />
  );
}
