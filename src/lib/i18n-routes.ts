import type { Language } from "@/components/language-provider";

export type RouteLocale = Language | "ar";

const frenchOnlyPaths = [
  "/blog",
  "/creation-site-web-maroc",
  "/creation-site-web-france",
  "/creation-site-web-el-jadida",
  "/creation-site-web-casablanca",
  "/creation-site-web-agadir",
];

const englishStaticPaths = new Set([
  "/",
  "/services",
  "/realisations",
  "/a-propos",
  "/contact",
  "/tarifs",
  "/devis",
  "/process",
]);

const frenchStaticPaths = new Set([
  "/",
  "/services",
  "/realisations",
  "/contact",
  "/devis",
  "/process",
]);

function splitSuffix(value: string) {
  const match = value.match(/^([^?#]*)([?#].*)?$/);
  return { pathname: match?.[1] || "/", suffix: match?.[2] || "" };
}

function normalizePath(pathname: string) {
  if (!pathname.startsWith("/")) return `/${pathname}`;
  return pathname.length > 1 ? pathname.replace(/\/+$/, "") : "/";
}

function getBasePath(pathname: string) {
  if (pathname === "/fr" || pathname === "/ar") return "/";
  if (pathname.startsWith("/fr/") || pathname.startsWith("/ar/")) {
    return normalizePath(pathname.slice(3));
  }
  return pathname;
}

function isFrenchOnlyPath(pathname: string) {
  return frenchOnlyPaths.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}

function isServiceOrProjectPath(pathname: string) {
  return /^\/services\/[^/]+$/.test(pathname) || /^\/realisations\/[^/]+$/.test(pathname);
}

function hasEnglishEquivalent(pathname: string) {
  return englishStaticPaths.has(pathname) || isServiceOrProjectPath(pathname);
}

function hasFrenchEquivalent(pathname: string) {
  return (
    frenchStaticPaths.has(pathname) ||
    isServiceOrProjectPath(pathname) ||
    isFrenchOnlyPath(pathname)
  );
}

function localizedPath(pathname: string, locale: RouteLocale) {
  if (locale === "en") return pathname;
  const prefix = locale === "fr" ? "/fr" : "/ar";
  return pathname === "/" ? `${prefix}/` : `${prefix}${pathname}`;
}

function hasLocaleEquivalent(pathname: string, locale: RouteLocale) {
  if (locale === "en") return hasEnglishEquivalent(pathname);
  if (locale === "fr") return hasFrenchEquivalent(pathname);
  return hasEnglishEquivalent(pathname) || hasFrenchEquivalent(pathname);
}

export function getLocalizedPath(href: string, locale: RouteLocale) {
  if (!href.startsWith("/")) return href;

  const { pathname: rawPathname, suffix } = splitSuffix(href);
  const pathname = normalizePath(rawPathname);
  const basePath = getBasePath(pathname);

  if (locale === "en" && basePath === "/blog") {
    return `${localizedPath(basePath, "fr")}${suffix}`;
  }

  if (hasLocaleEquivalent(basePath, locale)) {
    return `${localizedPath(basePath, locale)}${suffix}`;
  }

  if (locale === "en") return `/${suffix}`;
  return `${locale === "fr" ? "/fr" : "/ar"}/${suffix}`;
}

export function getLanguageAlternates(path: string) {
  const pathname = normalizePath(splitSuffix(path).pathname);
  const basePath = getBasePath(pathname);
  const languages: Partial<Record<RouteLocale, string>> = {};

  if (hasEnglishEquivalent(basePath)) languages.en = localizedPath(basePath, "en");
  if (hasFrenchEquivalent(basePath)) languages.fr = localizedPath(basePath, "fr");
  if (hasEnglishEquivalent(basePath) || hasFrenchEquivalent(basePath)) {
    languages.ar = localizedPath(basePath, "ar");
  }

  if (Object.keys(languages).length < 2) return undefined;

  return {
    ...languages,
    "x-default": languages.en ?? "/",
  };
}
