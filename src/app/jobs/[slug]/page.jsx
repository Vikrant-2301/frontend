import { notFound } from "next/navigation";
import JobDetailClient from "@/components/jobs/JobDetailClient";
import { JOB_OPENINGS, getJobBySlug } from "@/data/jobsData";

export function generateStaticParams() {
  return JOB_OPENINGS.map((job) => ({ slug: job.slug }));
}

export function generateMetadata({ params }) {
  const job = getJobBySlug(params.slug);
  if (!job) {
    return { title: "Job Not Found | DiscoverArch" };
  }

  return {
    title: `${job.role} at ${job.firm} | DiscoverArch Jobs`,
    description: `${job.type} (${job.workMode}) in ${job.city}. ${job.compensation}. ${job.summary}`,
    alternates: {
      canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/jobs/${job.slug}`,
    },
    openGraph: {
      title: `${job.role} at ${job.firm}`,
      description: `${job.city} · ${job.type} · ${job.compensation} — ${job.sourceLabel}`,
      url: `/jobs/${job.slug}`,
      type: "article",
    },
  };
}

export default function JobDetailPage({ params }) {
  const job = getJobBySlug(params.slug);
  if (!job) notFound();

  return <JobDetailClient job={job} />;
}
