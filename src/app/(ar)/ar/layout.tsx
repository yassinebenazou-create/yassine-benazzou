import type { Metadata } from "next";
import { ArabicSiteShell } from "@/components/arabic-site-shell";
import { siteConfig } from "@/config/site";
import { fontClassName } from "@/lib/fonts";
import "../../globals.css";

const description =
  "ياسين بنعزو، مطور ويب ومصمم مستقل مقيم في الجديدة بالمغرب. إنشاء مواقع سريعة ومخصصة للشركات في المغرب وفرنسا وعن بُعد.";
const socialImage = new URL("/opengraph-image", siteConfig.url).toString();

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "مطور ويب مستقل في المغرب | ياسين بنعزو",
    template: "%s | ياسين بنعزو",
  },
  description,
  applicationName: siteConfig.fullBrand,
  authors: [{ name: siteConfig.author.name }],
  creator: siteConfig.author.name,
  openGraph: {
    type: "website",
    title: "مطور ويب مستقل في المغرب | ياسين بنعزو",
    description,
    locale: "ar_MA",
    alternateLocale: ["en_US", "fr_FR"],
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
    title: "ياسين بنعزو | مطور ويب مستقل",
    description,
    images: [socialImage],
  },
  robots: { index: true, follow: true },
};

export default function ArabicRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${fontClassName} bg-background`}>
      <ArabicSiteShell>{children}</ArabicSiteShell>
    </html>
  );
}
