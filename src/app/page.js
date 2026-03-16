import HomePage from "@/pages/HomePage";

export const metadata = {
  alternates: {
    canonical: process.env.NEXT_PUBLIC_SITE_URL || "https://www.discoverarch.org",
  },
};

export default function Home() {
  return (
    <main className="">
      <HomePage />
    </main>
  );
}
