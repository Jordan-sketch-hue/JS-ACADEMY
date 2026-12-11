import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Cloudflare Pages with @cloudflare/next-on-pages
  // Run: npx @cloudflare/next-on-pages to build
  reactStrictMode: true,
  images: {
    // Use unoptimized for Cloudflare Pages (no image optimization server)
    unoptimized: true,
  },
};

export default nextConfig;
