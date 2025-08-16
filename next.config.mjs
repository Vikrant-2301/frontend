/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "raw.githubusercontent.com",
      "ui-avatars.com", // ✅ Add this line
      'images.unsplash.com',
    ],
  },
};

export default nextConfig;
