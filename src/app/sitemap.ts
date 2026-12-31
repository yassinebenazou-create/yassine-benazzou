import type { MetadataRoute } from "next";
import { blogArticles } from "@/data/articles";
import { projects } from "@/data/projects";
import { services } from "@/data/services";
import { localizedPath, pageLocales } from "@/i18n/config";
import { absoluteUrl } from "@/lib/seo";

type Route = { path: string; priority: number; lastModified?: Date };

// Same form as the canonical tags: the homepage has no trailing slash.
function url(path: string) {
  return path === "/" ? absoluteUrl("/").replace(/\/$/, "") : absoluteUrl(path);
}

/**
 * One entry per published URL. Bilingual pages list both the English and the French URL,
 * each with hreflang alternates (en, fr, x-default); French-only pages have one entry.
 */
function entriesFor({ path, priority, lastModified }: Route): MetadataRoute.Sitemap {
  const available = pageLocales(path);
  const languages =
    available.length > 1
      ? {
          ...Object.fromEntries(
            available.map((locale) => [locale, url(localizedPath(path, locale))]),
          ),
          "x-default": url(localizedPath(path, "en")),
        }
      : undefined;

  return available.map((locale) => ({
    url: url(localizedPath(path, locale)),
    ...(lastModified ? { lastModified } : {}),
    priority,
    ...(languages ? { alternates: { languages } } : {}),
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "/",
    "/services",
    "/realisations",
    "/a-propos",
    "/contact",
    "/tarifs",
    "/devis",
    "/process",
    "/blog",
    "/questions-frequentes",
    "/creation-site-web-maroc",
    "/creation-site-web-france",
    "/creation-site-web-el-jadida",
    "/creation-site-web-casablanca",
    "/creation-site-web-agadir",
    "/creation-site-web-marrakech",
    "/creation-site-web-cabinet-medical",
    "/creation-site-web-rabat",
    "/creation-site-web-tanger",
    "/referencement-seo-maroc",
    "/referencement-seo-casablanca",
    "/referencement-seo-marrakech",
  ];

  const routes: Route[] = [
    ...staticRoutes.map((path) => ({ path, priority: path === "/" ? 1.0 : 0.8 })),
    ...services.map((service) => ({ path: `/services/${service.slug}`, priority: 0.7 })),
    ...projects.map((project) => ({ path: `/realisations/${project.slug}`, priority: 0.7 })),
    ...blogArticles.map((article) => ({
      path: `/blog/${article.slug}`,
      priority: 0.7,
      lastModified: new Date(article.updatedAt),
    })),
  ];

  return routes.flatMap(entriesFor);
}
