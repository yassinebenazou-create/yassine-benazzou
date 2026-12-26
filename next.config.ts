import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    inlineCss: true,
    // The Turbopack build cache restored by Vercel broke next/font/google
    // ("next/font/google queries have exactly one entry"), so builds start cold.
    turbopackFileSystemCacheForBuild: false,
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
