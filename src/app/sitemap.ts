import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { blogArticles } from "@/data/articles";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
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

const frenchOnlyStaticRoutes = [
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
          `${base}${alternatePath === "/" ? "" : alternatePath}`,
        ]),
      )
    : undefined;

  return {
    url: `${base}${path === "/" ? "" : path}`,
    ...options,
    ...(alternates ? { alternates: { languages: alternates } } : {}),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const pairedStaticRoutes = ["/", "/services", "/realisations", "/contact", "/devis", "/process"];
  const englishDynamicRoutes = [
    ...services.map((service) => `/services/${service.slug}`),
    ...projects.map((project) => `/realisations/${project.slug}`),
  ];
  const frenchOnlyArticleRoutes = blogArticles.map((article) => `/fr/blog/${article.slug}`);
  const paths = [
    ...englishStaticRoutes,
    ...pairedStaticRoutes.map((path) => (path === "/" ? "/fr/" : `/fr${path}`)),
    ...englishDynamicRoutes,
    ...englishDynamicRoutes.map((path) => `/fr${path}`),
    ...frenchOnlyStaticRoutes,
    ...frenchOnlyArticleRoutes,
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
