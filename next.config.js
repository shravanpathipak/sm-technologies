/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  poweredByHeader: false,
  output: "standalone",
  images: {
    formats: ["image/webp"],
  },
};

module.exports = nextConfig;
