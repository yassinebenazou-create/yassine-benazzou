import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { siteConfig } from "@/config/site";
import { fontClassName } from "@/lib/fonts";
import "../globals.css";

const socialImage = new URL("/opengraph-image", siteConfig.url).toString();

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Freelance Web Developer Morocco | Yassine Benazzou",
    template: "%s | Yassine Benazzou",
  },
  description:
    "Custom, fast websites built for small businesses, startups, and international clients in Morocco, France, Belgium, Canada, UAE, and worldwide.",
  keywords: [
    "Freelance Web Developer Morocco",
    "Website Designer Morocco",
    "Website Development for Small Businesses",
    "Freelance Web Designer",
  ],
  applicationName: siteConfig.fullBrand,
  authors: [{ name: siteConfig.author.name }],
  creator: siteConfig.author.name,
  openGraph: {
    type: "website",
    title: "Freelance Web Developer Morocco | Yassine Benazzou",
    description: siteConfig.description,
    locale: "en_US",
    alternateLocale: ["fr_FR"],
    siteName: siteConfig.fullBrand,
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        alt: siteConfig.fullBrand,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yassine Benazzou | Custom Websites for Businesses",
    description: siteConfig.description,
    images: [socialImage],
  },
  robots: { index: true, follow: true },
};

export default function EnglishRootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fontClassName} bg-background`}>
      <SiteShell language="en">{children}</SiteShell>
    </html>
  );
}
