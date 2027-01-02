import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { verifiedTechnologies } from "@/data/content";
import { projectTypeConfigs } from "@/data/devis";
import {
  defaultLocale,
  localizedPath,
  locales,
  openGraphLocales,
  pageLocales,
  type Locale,
} from "@/i18n/config";

type SeoInput = {
  title: string;
  description: string;
  /** Language of the page being rendered. */
  lang: Locale;
  /** Locale-free route, e.g. `/services` (the English URL `/en/services` is derived from it). */
  path?: string;
  image?: string;
  keywords?: string[];
  locale?: string;
  absoluteTitle?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
};

export function absoluteUrl(path = "") {
  const base = siteConfig.url.replace(/\/$/, "");
  return path.startsWith("http") ? path : `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * Canonical URL and hreflang alternates for a page. Bilingual pages point to each other
 * (French is x-default); French-only pages are self-canonical with no alternates.
 */
export function localeAlternates(path: string, lang: Locale) {
  const available = pageLocales(path);
  const canonical = absoluteUrl(localizedPath(path, lang));
  if (available.length < 2) {
    return { canonical };
  }
  const languages: Record<string, string> = {};
  for (const locale of available) {
    languages[locale] = absoluteUrl(localizedPath(path, locale));
  }
  languages["x-default"] = absoluteUrl(localizedPath(path, defaultLocale));
  return { canonical, languages };
}

export function createMetadata({
  title,
  description,
  lang,
  path = "/",
  image,
  keywords,
  locale,
  absoluteTitle,
  type = "website",
  publishedTime,
  modifiedTime,
}: SeoInput): Metadata {
  const alternates = localeAlternates(path, lang);
  const url = alternates.canonical;
  const ogLocale = locale ?? openGraphLocales[lang];
  // Social scrapers do not reliably render SVG OpenGraph images; fall back to /opengraph-image PNG.
  const ogImagePath = !image || image.endsWith(".svg") ? "/opengraph-image" : image;
  const resolvedImages = [
    {
      url: absoluteUrl(ogImagePath),
      width: 1200,
      height: 630,
      alt: absoluteTitle ?? title,
    },
  ];
  const socialTitle = absoluteTitle ?? title;

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    keywords,
    alternates,
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: `${siteConfig.fullBrand} — ${siteConfig.tagline}`,
      locale: ogLocale,
      ...(pageLocales(path).length > 1
        ? {
            alternateLocale: locales
              .filter((item) => item !== lang)
              .map((item) => openGraphLocales[item]),
          }
        : {}),
      type,
      ...(type === "article" && publishedTime ? { publishedTime } : {}),
      ...(type === "article" && modifiedTime ? { modifiedTime } : {}),
      images: resolvedImages,
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [absoluteUrl(ogImagePath)],
    },
  };
}

const allMadPrices = projectTypeConfigs.flatMap((item) => item.pricing.ma);

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: siteConfig.author.name,
        jobTitle: siteConfig.author.jobTitle,
        knowsAbout: verifiedTechnologies,
        url: siteConfig.url,
        image: absoluteUrl("/profile/yassine-benazzou-portrait.webp"),
        mainEntityOfPage: siteConfig.url,
        email: siteConfig.isEmailPlaceholder ? undefined : siteConfig.email,
        telephone: siteConfig.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.city,
          addressCountry: "MA",
        },
        sameAs: [
          siteConfig.socials.linkedin,
          siteConfig.socials.instagram,
          siteConfig.socials.facebook,
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${siteConfig.url}/#service`,
        name: siteConfig.fullBrand,
        description: siteConfig.description,
        url: siteConfig.url,
        image: absoluteUrl("/profile/yassine-benazzou-developpeur-web-freelance.webp"),
        logo: absoluteUrl("/brand/logo-yassine-benazzou.png"),
        email: siteConfig.isEmailPlaceholder ? undefined : siteConfig.email,
        telephone: siteConfig.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.city,
          addressCountry: "MA",
        },
        priceRange: `${Math.min(...allMadPrices)}–${Math.max(...allMadPrices)} MAD`,
        areaServed: ["Morocco", "France", "Belgium", "Canada", "United Arab Emirates", "Worldwide"],
        founder: { "@id": `${siteConfig.url}/#person` },
        availableLanguage: ["English", "French"],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        name: siteConfig.fullBrand,
        url: siteConfig.url,
        image: absoluteUrl("/opengraph-image"),
        logo: absoluteUrl("/brand/logo-yassine-benazzou.png"),
        publisher: { "@id": `${siteConfig.url}/#person` },
        inLanguage: ["fr", "en"],
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; href: string }[], lang: Locale) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(localizedPath(item.href, lang)),
    })),
  };
}

/** Page-level type (ContactPage, ProfilePage, CollectionPage, Blog) linked to the site and its author. */
export function pageJsonLd({
  type,
  name,
  path,
  lang,
  items,
}: {
  type: "ContactPage" | "ProfilePage" | "CollectionPage" | "Blog";
  name: string;
  path: string;
  lang: Locale;
  items?: { name: string; path: string }[];
}) {
  const url = absoluteUrl(localizedPath(path, lang));
  const person = { "@id": `${siteConfig.url}/#person` };
  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    url,
    inLanguage: lang,
    isPartOf: { "@id": `${siteConfig.url}/#website` },
    ...(type === "ContactPage" || type === "ProfilePage" ? { mainEntity: person } : {}),
    ...(type === "Blog"
      ? {
          author: person,
          blogPost: items?.map((item) => ({
            "@type": "BlogPosting",
            headline: item.name,
            url: absoluteUrl(localizedPath(item.path, lang)),
          })),
        }
      : {}),
    ...(type === "CollectionPage" && items
      ? {
          mainEntity: {
            "@type": "ItemList",
            itemListElement: items.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.name,
              url: absoluteUrl(localizedPath(item.path, lang)),
            })),
          },
        }
      : {}),
  };
}

type PriceBounds = { min: number; max: number };

/** Indicative price ranges of /tarifs, as shown on the page. */
export function pricingJsonLd(
  plans: { name: string; description: string; ma: PriceBounds; fr: PriceBounds }[],
  lang: Locale,
) {
  const offer = (range: PriceBounds, priceCurrency: "MAD" | "EUR") => ({
    "@type": "AggregateOffer",
    lowPrice: range.min,
    highPrice: range.max,
    priceCurrency,
  });
  return {
    "@context": "https://schema.org",
    "@graph": plans.map((plan) => ({
      "@type": "Service",
      name: plan.name,
      description: plan.description,
      url: absoluteUrl(localizedPath("/tarifs", lang)),
      provider: { "@id": `${siteConfig.url}/#person` },
      offers: [offer(plan.ma, "MAD"), offer(plan.fr, "EUR")],
    })),
  };
}

export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function serviceJsonLd({
  name,
  description,
  path,
  areaServed = ["Morocco", "France", "Worldwide"],
  lang = "en",
}: {
  name: string;
  description: string;
  path: string;
  areaServed?: string | string[];
  lang?: Locale;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(localizedPath(path, lang)),
    inLanguage: lang,
    serviceType: "Web Design & Web Development",
    areaServed: Array.isArray(areaServed)
      ? areaServed.map((area) => ({ "@type": "Place", name: area }))
      : { "@type": "Place", name: areaServed },
    provider: {
      "@id": `${siteConfig.url}/#person`,
    },
    availableLanguage: ["French", "English"],
  };
}

export function localServiceJsonLd({
  name,
  description,
  path,
  areaServed,
}: {
  name: string;
  description: string;
  path: string;
  areaServed: string;
}) {
  return serviceJsonLd({ name, description, path, areaServed, lang: "fr" });
}

export function articleJsonLd({
  headline,
  description,
  path,
  datePublished,
  dateModified,
  inLanguage = "fr",
  image = "/opengraph-image",
}: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  inLanguage?: string;
  image?: string;
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline,
    description,
    url,
    mainEntityOfPage: url,
    image: absoluteUrl(image),
    datePublished,
    dateModified,
    inLanguage,
    author: {
      "@id": `${siteConfig.url}/#person`,
    },
    publisher: {
      "@id": `${siteConfig.url}/#person`,
    },
  };
}

export function caseStudyJsonLd({
  name,
  description,
  path,
  image,
  genre,
  keywords,
  liveUrl,
  lang = "en",
}: {
  name: string;
  description: string;
  path: string;
  image: string;
  genre: string;
  keywords: string[];
  liveUrl?: string;
  lang?: Locale;
}) {
  const url = absoluteUrl(localizedPath(path, lang));
  const resolvedImage = image.endsWith(".svg") ? "/opengraph-image" : image;
  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name,
    description,
    url,
    mainEntityOfPage: url,
    image: absoluteUrl(resolvedImage),
    genre,
    keywords: keywords.join(", "),
    inLanguage: lang,
    creator: {
      "@id": `${siteConfig.url}/#person`,
    },
    ...(liveUrl ? { sameAs: liveUrl } : {}),
  };
}
