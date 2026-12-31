import JobsClient from "@/components/jobs/JobsClient";

export const metadata = {
  title: "Jobs & Verified Hiring (Coming Soon) | DiscoverArch",
  description:
    "Explore curated architecture firm vacancies, apply directly through DiscoverArch, and track verified hiring status and studio ratings.",
  alternates: {
    canonical: `${process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org"}/jobs`,
  },
  openGraph: {
    title: "Jobs & Verified Hiring | DiscoverArch",
    description:
      "Architecture job board with direct firm forwarding and two-way verified hiring ratings.",
    url: "/jobs",
    type: "website",
  },
};

export default function JobsPage() {
  return <JobsClient />;
}
