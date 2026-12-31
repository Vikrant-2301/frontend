// DiscoverArch Jobs & Verified Hiring Hub — live openings coming soon.
// Add real verified studio listings here (or connect to backend API) when launching.

export const JOB_OPENINGS = [];

export const getJobBySlug = (slug) =>
  JOB_OPENINGS.find((job) => job.slug === slug) || null;
