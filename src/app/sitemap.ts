import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { blogArticles } from "@/data/articles";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { getArabicRoutePaths } from "@/data/arabic-content";
import { getLanguageAlternates } from "@/lib/i18n-routes";

const englishStaticRoutes = [
  "/",
  "/services",
  "/realisations",
  "/a-propos",
  "/contact",
  "/tarifs",
  "/devis",
  "/process",
];

const frenchStaticRoutes = [
  "/fr/",
  "/fr/services",
  "/fr/realisations",
  "/fr/contact",
  "/fr/devis",
  "/fr/process",
  "/fr/blog",
  "/fr/creation-site-web-maroc",
  "/fr/creation-site-web-france",
  "/fr/creation-site-web-el-jadida",
  "/fr/creation-site-web-casablanca",
  "/fr/creation-site-web-agadir",
];

function sitemapEntry(
  path: string,
  options: { lastModified?: Date; priority?: number } = {},
): MetadataRoute.Sitemap[number] {
  const base = siteConfig.url.replace(/\/$/, "");
  const languagePaths = getLanguageAlternates(path);
  const alternates = languagePaths
    ? Object.fromEntries(
        Object.entries(languagePaths).map(([language, alternatePath]) => [
          language,
          alternatePath === "/" ? base : new URL(alternatePath, base).toString(),
        ]),
      )
    : undefined;

  return {
    url: path === "/" ? base : new URL(path, base).toString(),
    ...options,
    ...(alternates ? { alternates: { languages: alternates } } : {}),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const englishDynamicRoutes = [
    ...services.map((service) => `/services/${service.slug}`),
    ...projects.map((project) => `/realisations/${project.slug}`),
  ];
  const articleRoutes = blogArticles.map((article) => `/blog/${article.slug}`);
  const frenchArticleRoutes = articleRoutes.map((path) => `/fr${path}`);
  const paths = [
    ...englishStaticRoutes,
    ...frenchStaticRoutes,
    ...englishDynamicRoutes,
    ...englishDynamicRoutes.map((path) => `/fr${path}`),
    ...frenchArticleRoutes,
    ...getArabicRoutePaths(),
  ];

  const uniquePaths = [...new Set(paths)];
  const articleUpdatedAt = new Map(
    blogArticles.map((article) => [`/fr/blog/${article.slug}`, new Date(article.updatedAt)]),
  );

  return uniquePaths.map((path) =>
    sitemapEntry(path, {
      ...(articleUpdatedAt.has(path) ? { lastModified: articleUpdatedAt.get(path) } : {}),
      priority: path === "/" || path === "/fr/" ? 1 : 0.7,
    }),
  );
}
