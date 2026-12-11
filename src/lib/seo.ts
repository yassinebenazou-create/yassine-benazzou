import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getLanguageAlternates } from "@/lib/i18n-routes";
import type { SiteLocale } from "@/components/language-provider";

type SeoInput = {
  title: string;
  description: string;
  path?: string;
  image?: string;
  keywords?: string[];
  locale?: string;
  absoluteTitle?: string;
  type?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  language?: SiteLocale;
};

export function absoluteUrl(path = "") {
  const base = siteConfig.url.replace(/\/$/, "");
  return path.startsWith("http") ? path : `${base}${path.startsWith("/") ? path : `/${path}`}`;
}

export function createMetadata({
  title,
  description,
  path = "/",
  image,
  keywords,
  locale,
  absoluteTitle,
  type = "website",
  publishedTime,
  modifiedTime,
  language,
}: SeoInput): Metadata {
  const url = absoluteUrl(path);
  const resolvedLanguage =
    language ?? (locale?.startsWith("ar") ? "ar" : locale?.startsWith("fr") ? "fr" : "en");
  const languageAlternates = getLanguageAlternates(path);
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
    alternates: {
      canonical: url,
      ...(languageAlternates
        ? {
            languages: Object.fromEntries(
              Object.entries(languageAlternates).map(([code, alternatePath]) => [
                code,
                absoluteUrl(alternatePath),
              ]),
            ),
          }
        : {}),
    },
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: `${siteConfig.fullBrand} — ${siteConfig.tagline}`,
      locale:
        locale ??
        (resolvedLanguage === "ar"
          ? "ar_MA"
          : resolvedLanguage === "fr"
            ? "fr_FR"
            : siteConfig.locale),
      alternateLocale:
        resolvedLanguage === "ar"
          ? ["en_US", "fr_FR"]
          : resolvedLanguage === "fr"
            ? ["en_US", "ar_MA"]
            : ["fr_FR", "ar_MA"],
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

export function organizationJsonLd(language: SiteLocale = "en") {
  const areasServed = {
    en: ["Morocco", "France", "Belgium", "Canada", "United Arab Emirates", "Worldwide"],
    fr: ["Maroc", "France", "Belgique", "Canada", "Émirats arabes unis", "À distance"],
    ar: ["المغرب", "فرنسا", "بلجيكا", "كندا", "الإمارات العربية المتحدة", "عن بُعد"],
  }[language];
  const localizedJobTitle = {
    en: siteConfig.author.jobTitle,
    fr: "Développeur web freelance et web designer",
    ar: "مطور ويب ومصمم مواقع مستقل",
  }[language];
  const localizedDescription = {
    en: siteConfig.description,
    fr: "Développeur web freelance basé à El Jadida, au Maroc, spécialisé dans les sites performants pour les entreprises au Maroc, en France et à l’international.",
    ar: "مطور ويب مستقل مقيم في الجديدة بالمغرب، أُنشئ مواقع سريعة وعملية للشركات في المغرب وفرنسا وعن بُعد.",
  }[language];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: siteConfig.author.name,
        jobTitle: localizedJobTitle,
        url: siteConfig.url,
        image: absoluteUrl("/profile/yassine-benazzou.webp"),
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
        description: localizedDescription,
        url: siteConfig.url,
        image: absoluteUrl("/profile/coveragence.webp"),
        logo: absoluteUrl("/brand/logo-yassine-benazzou.png"),
        email: siteConfig.isEmailPlaceholder ? undefined : siteConfig.email,
        telephone: siteConfig.phone,
        address: {
          "@type": "PostalAddress",
          addressLocality: siteConfig.city,
          addressCountry: "MA",
        },
        areaServed: areasServed,
        founder: { "@id": `${siteConfig.url}/#person` },
        availableLanguage: ["English", "French", "Arabic"],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        name: siteConfig.fullBrand,
        url: siteConfig.url,
        image: absoluteUrl("/opengraph-image"),
        logo: absoluteUrl("/brand/logo-yassine-benazzou.png"),
        publisher: { "@id": `${siteConfig.url}/#person` },
        inLanguage: ["en", "fr", "ar"],
      },
    ],
  };
}

export function breadcrumbJsonLd(items: { name: string; href: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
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
  areaServed,
  language = "en",
}: {
  name: string;
  description: string;
  path: string;
  areaServed?: string | string[];
  language?: SiteLocale;
}) {
  const localizedAreaServed = {
    en: ["Morocco", "France", "Worldwide"],
    fr: ["Maroc", "France", "À distance"],
    ar: ["المغرب", "فرنسا", "عن بُعد"],
  }[language];
  const resolvedAreas = areaServed
    ? Array.isArray(areaServed)
      ? areaServed
      : [areaServed]
    : localizedAreaServed;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: language,
    serviceType: {
      en: "Web Design & Web Development",
      fr: "Conception et développement de sites web",
      ar: "تصميم وتطوير المواقع الإلكترونية",
    }[language],
    areaServed: resolvedAreas.map((area) => ({
      "@type": "Place",
      name: area,
    })),
    provider: {
      "@id": `${siteConfig.url}/#person`,
    },
    availableLanguage: ["English", "French", "Arabic"],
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
  return serviceJsonLd({
    name,
    description,
    path,
    areaServed: areaServed === "Morocco" ? "Maroc" : areaServed,
    language: "fr",
  });
}

export function articleJsonLd({
  headline,
  description,
  path,
  datePublished,
  dateModified,
  inLanguage = "fr",
}: {
  headline: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified: string;
  inLanguage?: string;
}) {
  const url = absoluteUrl(path);
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline,
    description,
    url,
    mainEntityOfPage: url,
    image: absoluteUrl("/opengraph-image"),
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
}: {
  name: string;
  description: string;
  path: string;
  image: string;
  genre: string;
  keywords: string[];
  liveUrl?: string;
}) {
  const url = absoluteUrl(path);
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
    inLanguage: ["en", "fr", "ar"],
    creator: {
      "@id": `${siteConfig.url}/#person`,
    },
    ...(liveUrl ? { sameAs: liveUrl } : {}),
  };
}
