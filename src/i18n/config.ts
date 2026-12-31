/**
 * Locale routing rules, shared by the proxy, server components and client components.
 *
 * URL scheme
 * - English keeps the existing, unprefixed URLs: `/`, `/services`, `/realisations/customcar`…
 * - French versions of bilingual pages live under `/fr`: `/fr`, `/fr/services`…
 * - Pages whose content only exists in French (blog, regional landing pages, questions) keep their
 *   current unprefixed URL and are rendered in French. They have no `/fr` twin.
 *
 * Internally every page lives under `app/[lang]`; the proxy rewrites unprefixed requests
 * to `/en/...` (or `/fr/...` for French-only pages) so URLs that are already indexed keep working.
 */

export const locales = ["en", "fr"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "en" || value === "fr";
}

export const openGraphLocales: Record<Locale, string> = {
  en: "en_US",
  fr: "fr_FR",
};

const FRENCH_ONLY_PREFIXES = ["/blog", "/creation-site-web-", "/referencement-seo-", "/questions-frequentes"];

/** Pages written only in French: served at their unprefixed URL, in French. */
export function isFrenchOnlyPath(path: string): boolean {
  const clean = normalizePath(path);
  return FRENCH_ONLY_PREFIXES.some((prefix) =>
    prefix.endsWith("-")
      ? clean.startsWith(prefix)
      : clean === prefix || clean.startsWith(`${prefix}/`),
  );
}

function normalizePath(path: string): string {
  if (!path || path === "/") return "/";
  const withSlash = path.startsWith("/") ? path : `/${path}`;
  return withSlash.length > 1 && withSlash.endsWith("/") ? withSlash.slice(0, -1) : withSlash;
}

/** Splits `/fr/services` into `{ locale: "fr", path: "/services" }`. Unprefixed paths have no locale. */
export function splitLocale(pathname: string): { locale: Locale | null; path: string } {
  const match = /^\/(en|fr)(?=\/|$)/.exec(pathname);
  if (!match) return { locale: null, path: normalizePath(pathname) };
  const rest = pathname.slice(match[0].length);
  return { locale: match[1] as Locale, path: normalizePath(rest || "/") };
}

/** Public URL path of a page in a locale. `path` is the locale-free route, e.g. `/services`. */
export function localizedPath(path: string, locale: Locale): string {
  const clean = normalizePath(path);
  if (locale === "en" || isFrenchOnlyPath(clean)) return clean;
  return clean === "/" ? "/fr" : `/fr${clean}`;
}

/** Locales a page is published in. */
export function pageLocales(path: string): readonly Locale[] {
  return isFrenchOnlyPath(path) ? (["fr"] as const) : locales;
}

/**
 * Localizes an internal href such as `/contact`, `/#contact` or `/devis?x=1`.
 * External links, mailto:, tel: and in-page anchors are returned unchanged.
 */
export function localizeHref(href: string, locale: Locale): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  const index = href.search(/[?#]/);
  const path = index === -1 ? href : href.slice(0, index);
  const suffix = index === -1 ? "" : href.slice(index);
  if (splitLocale(path).locale) return href;
  return `${localizedPath(path, locale)}${suffix}`;
}

/** Where the language switcher should send a visitor reading `path` who picks `target`. */
export function switchLocaleHref(path: string, target: Locale): string {
  const clean = normalizePath(path);
  if (isFrenchOnlyPath(clean)) {
    // French-only pages have no English twin: send English readers to the English homepage.
    return target === "fr" ? clean : "/";
  }
  return localizedPath(clean, target);
}
