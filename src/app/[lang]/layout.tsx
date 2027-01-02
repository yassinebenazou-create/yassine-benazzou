import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { LanguageProvider } from "@/components/language-provider";
import { Navbar } from "@/components/navbar";
import { siteConfig } from "@/config/site";
import { organizationJsonLd } from "@/lib/seo";
import Script from "next/script";
import { frTranslations } from "@/components/translations-fr";
import { locales, openGraphLocales, type Locale } from "@/i18n/config";
import { getLocale } from "@/i18n/server";
import "../globals.css";

// Fonts are self-hosted (latin, variable weights) so builds never depend on Google Fonts.
const bricolageDisplay = localFont({
  variable: "--font-display",
  src: "../fonts/bricolage-grotesque-latin.woff2",
  weight: "600 800",
  display: "swap",
});

const plusJakartaSans = localFont({
  variable: "--font-sans",
  src: "../fonts/plus-jakarta-sans-latin.woff2",
  weight: "400 700",
  display: "swap",
});

const jetbrainsMono = localFont({
  variable: "--font-mono",
  src: "../fonts/jetbrains-mono-latin.woff2",
  weight: "400 600",
  display: "swap",
  preload: false,
});

const caveatScript = localFont({
  variable: "--font-script",
  src: "../fonts/caveat-latin.woff2",
  weight: "600",
  display: "swap",
  preload: false,
});

// Applies the saved light/dark theme (light by default) before first paint.
const themeInitScript = `(function(){try{var t=localStorage.getItem("theme");if(t!=="dark"){t="light"}document.documentElement.dataset.theme=t}catch(e){}})();`;

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const defaultCopy: Record<Locale, { title: string; description: string; twitterTitle: string }> = {
  en: {
    title: "Freelance Web Developer Morocco | Yassine Benazzou",
    description:
      "Custom, fast websites built for small businesses, startups, and international clients in Morocco, France, Belgium, Canada, UAE, and worldwide.",
    twitterTitle: "Yassine Benazzou | Custom Websites for Growing Businesses",
  },
  fr: {
    title: "Développeur Web Freelance Maroc | Yassine Benazzou",
    description:
      "Sites web sur mesure et rapides pour PME, startups et clients internationaux au Maroc, en France, en Belgique, au Canada, aux EAU et partout dans le monde.",
    twitterTitle: "Yassine Benazzou | Sites Web sur Mesure pour Entreprises",
  },
};

export async function generateMetadata(): Promise<Metadata> {
  const lang = await getLocale();
  const copy = defaultCopy[lang];

  // Canonical and hreflang alternates are set per page (see createMetadata in lib/seo).
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: copy.title,
      template: "%s | Yassine Benazzou",
    },
    description: copy.description,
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
      title: copy.title,
      description: copy.description,
      locale: openGraphLocales[lang],
      alternateLocale: locales.filter((item) => item !== lang).map((item) => openGraphLocales[item]),
      siteName: siteConfig.fullBrand,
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
      title: copy.twitterTitle,
      description: copy.description,
      images: ["/opengraph-image"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const lang = await getLocale();

  return (
    <html
      lang={lang}
      className={`${bricolageDisplay.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable} ${caveatScript.variable} h-full antialiased`}
      data-theme="light"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full text-slate-900">
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P4M5HVH3"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <LanguageProvider language={lang} frContent={lang === "fr" ? frTranslations : null}>
          <JsonLd data={organizationJsonLd()} />
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
        {process.env.VERCEL ? (
          <Script id="vercel-analytics" src="/_vercel/insights/script.js" strategy="afterInteractive" />
        ) : null}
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
