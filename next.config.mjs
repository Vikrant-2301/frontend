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
      "img.youtube.com",
      "pub-6fdc19fa343d4306bb4458e4579273dc.r2.dev",
      "lh3.googleusercontent.com"
    ],
  },
  transpilePackages: ['gsap'],
  async headers() {
    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: 'beta.discoverarch.org',
          },
        ],
        headers: [
          {
            key: 'X-Robots-Tag',
            value: 'noindex, nofollow, noarchive',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
