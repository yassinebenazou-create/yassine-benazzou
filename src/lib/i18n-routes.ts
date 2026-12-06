import type { Language } from "@/components/language-provider";

const frenchOnlyPaths = [
  "/blog",
  "/creation-site-web-maroc",
  "/creation-site-web-france",
  "/creation-site-web-el-jadida",
  "/creation-site-web-casablanca",
  "/creation-site-web-agadir",
];

const bilingualStaticPaths = new Set([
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

function stripFrenchPrefix(pathname: string) {
  if (pathname === "/fr" || pathname === "/fr/") return "/";
  return pathname.startsWith("/fr/") ? pathname.slice(3) : pathname;
}

function isFrenchOnlyPath(pathname: string) {
  return frenchOnlyPaths.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );
}

function hasEnglishEquivalent(pathname: string) {
  return (
    bilingualStaticPaths.has(pathname) ||
    /^\/services\/[^/]+$/.test(pathname) ||
    /^\/realisations\/[^/]+$/.test(pathname)
  );
}

export function getLocalizedPath(href: string, language: Language) {
  if (!href.startsWith("/")) return href;

  const { pathname: rawPathname, suffix } = splitSuffix(href);
  const pathname = normalizePath(rawPathname);
  const unprefixed = normalizePath(stripFrenchPrefix(pathname));

  if (language === "fr") {
    if (pathname.startsWith("/fr/")) return `${pathname}${suffix}`;
    if (hasEnglishEquivalent(pathname) || isFrenchOnlyPath(pathname)) {
      return `${pathname === "/" ? "/fr" : `/fr${pathname}`}${suffix}`;
    }
    return `/fr/${suffix}`;
  }

  if (pathname === "/fr" || pathname.startsWith("/fr/")) {
    if (hasEnglishEquivalent(unprefixed)) return `${unprefixed}${suffix}`;
    return isFrenchOnlyPath(unprefixed) ? `/${suffix}` : `${pathname}${suffix}`;
  }

  if (isFrenchOnlyPath(pathname)) return `/fr${pathname}${suffix}`;
  return `${pathname}${suffix}`;
}

export function getLanguageAlternates(path: string) {
  const pathname = normalizePath(splitSuffix(path).pathname);
  const unprefixed = normalizePath(stripFrenchPrefix(pathname));

  if (!hasEnglishEquivalent(unprefixed) || isFrenchOnlyPath(unprefixed)) {
    return undefined;
  }

  const english = unprefixed === "/" ? "/" : unprefixed;
  const french = unprefixed === "/" ? "/fr/" : `/fr${unprefixed}`;

  return {
    en: english,
    fr: french,
    "x-default": english,
  };
}
