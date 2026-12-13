import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import { siteConfig } from "@/config/site";
import { fontClassName } from "@/lib/fonts";
import "../../globals.css";

const description =
  "Développeur web freelance basé à El Jadida, au Maroc. Création de sites professionnels avec Next.js, React, TypeScript et WordPress pour le Maroc et les projets à distance.";
const socialImage = new URL("/opengraph-image", siteConfig.url).toString();

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "Développeur Web Freelance au Maroc | Yassine Benazzou",
    template: "%s | Yassine Benazzou",
  },
  description,
  applicationName: siteConfig.fullBrand,
  authors: [{ name: siteConfig.author.name }],
  creator: siteConfig.author.name,
  openGraph: {
    type: "website",
    title: "Développeur Web Freelance au Maroc | Yassine Benazzou",
    description,
    locale: "fr_FR",
    alternateLocale: ["en_US"],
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
    title: "Yassine Benazzou | Développeur Web Freelance",
    description,
    images: [socialImage],
  },
  robots: { index: true, follow: true },
};

export default function FrenchRootLayout({ children }: LayoutProps<"/fr">) {
  return (
    <html lang="fr" className={`${fontClassName} bg-background`}>
      <SiteShell language="fr">{children}</SiteShell>
    </html>
  );
}
