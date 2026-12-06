import type { Metadata } from "next";
import { Bricolage_Grotesque, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { LanguageProvider } from "@/components/language-provider";
import { Navbar } from "@/components/navbar";
import { siteConfig } from "@/config/site";
import { organizationJsonLd } from "@/lib/seo";
import Script from "next/script";
import "./globals.css";

const bricolageDisplay = Bricolage_Grotesque({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  alternates: {
    canonical: siteConfig.url,
  },
  title: {
    default: "Freelance Web Developer Morocco | Yassine Benazzou",
    template: "%s | Yassine Benazzou",
  },
  description:
    "Custom, fast websites built for small businesses, startups, and international clients in Morocco, France, Belgium, Canada, UAE, and worldwide.",
  keywords: [
    "Freelance Web Developer Morocco",
    "Website Designer Morocco",
    "Création Site Web Maroc",
    "Développeur Web Freelance",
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
    locale: siteConfig.locale,
    alternateLocale: siteConfig.alternateLocales,
    siteName: siteConfig.fullBrand,
    url: siteConfig.url,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: siteConfig.fullBrand,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Yassine Benazzou | Custom Websites for Growing Businesses",
    description: siteConfig.description,
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${bricolageDisplay.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#ffffff] text-slate-900">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P4M5HVH3"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <LanguageProvider>
          <JsonLd data={organizationJsonLd()} />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
        <Script
          id="google-tag-manager"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!=='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-P4M5HVH3');`,
          }}
        />
        <Script
          id="plerdy-tracking"
          data-plerdy_code="1"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d){
  if(w.__plerdyCode)return;
  w.__plerdyCode=1;
  w._protocol=w.location.protocol==="https:"?"https://":"http://";
  w._site_hash_code="1205a6d60944d35422c5a1906a6276ec";
  w._suid=84228;
  var s=d.createElement("script");
  s.async=true;
  s.referrerPolicy="strict-origin-when-cross-origin";
  s.src="https://a.plerdy.com/public/js/click/main.js?v="+Math.random();
  d.head.appendChild(s);
})(window,document);`,
          }}
        />
      </body>
    </html>
  );
}
