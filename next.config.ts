import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Concept studies removed from the portfolio: send their old URLs to the project list.
  async redirects() {
    return [
      { source: "/fr/realisations/:slug(dentalclinick|decoazan)", destination: "/fr/realisations", permanent: true },
      { source: "/realisations/:slug(dentalclinick|decoazan)", destination: "/realisations", permanent: true },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    inlineCss: true,
  },
  turbopack: {
    root: process.cwd(),
  },
};

export default nextConfig;
