/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/material/alloys", destination: "/material", permanent: true },
    ];
  },
};

module.exports = nextConfig;
