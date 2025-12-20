/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      {
        source: '/login',
        destination: '/auth/login',
        permanent: true,
      },
      {
        source: '/signup',
        destination: '/auth/signup',
        permanent: true,
      },
    ];
  },
  images: {
    domains: [
      "raw.githubusercontent.com",
      "ui-avatars.com", // ✅ Add this line
      'images.unsplash.com',
      'ik.imagekit.io',
      "img.youtube.com"
    ],
  },
};

export default nextConfig;
