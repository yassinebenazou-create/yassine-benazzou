import type { NextConfig } from "next";
import { pagePhotos } from "./src/data/photos";
import { photoWidths } from "./src/lib/photo-url";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Concept studies removed from the portfolio: send their old URLs to the project list.
  async redirects() {
    return [
      { source: "/fr/realisations/:slug(dentalclinick|decoazan)", destination: "/realisations", permanent: true },
      { source: "/en/realisations/:slug(dentalclinick|decoazan)", destination: "/en/realisations", permanent: true },
      { source: "/realisations/:slug(dentalclinick|decoazan)", destination: "/realisations", permanent: true },
    ];
  },
  // Photos keep a readable address on this domain and are resized by Unsplash.
  async rewrites() {
    return Object.values(pagePhotos).map((photo) => ({
      source: `/photos/${photo.name}-:width(${photoWidths.join("|")}).jpg`,
      destination: `https://images.unsplash.com/${photo.id}?w=:width&ar=16:9&fit=crop&crop=entropy&q=70&auto=format`,
    }));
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
