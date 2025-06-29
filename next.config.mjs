/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "raw.githubusercontent.com",
      "ui-avatars.com", // ✅ Add this line
    ],
  },
};

export default nextConfig;
