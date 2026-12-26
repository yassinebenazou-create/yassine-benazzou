import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { isFrenchOnlyPath, splitLocale } from "@/i18n/config";

// Paths served by route handlers or metadata files at the app root (not under app/[lang]).
function isRootRoute(pathname: string) {
  return (
    pathname.startsWith("/api/") ||
    pathname === "/opengraph-image" ||
    pathname.startsWith("/opengraph-image/") ||
    pathname === "/sitemap.xml" ||
    pathname === "/robots.txt" ||
    pathname === "/manifest.webmanifest" ||
    // Static files from /public and app icons (images, verification files…)
    /\.[a-z0-9]+$/i.test(pathname)
  );
}

// Preview and deployment URLs (*.vercel.app) must never compete with yassinebenazzou.com in search.
function withHostRobots(response: NextResponse, hostname: string) {
  if (hostname.endsWith(".vercel.app")) {
    response.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return response;
}

export function proxy(request: NextRequest) {
  const hostname = request.nextUrl.hostname.toLowerCase();
  const isLegacyDomain = hostname === "yassine-benazzou.vercel.app";
  const isCanonicalDomain = hostname === "yassinebenazzou.com";
  const isInsecure = request.nextUrl.protocol !== "https:";
  const isLegacyBlogPath =
    request.nextUrl.pathname === "/blog/site-vitrine-ou-ecommerce-lequel-choisir";

  if (isLegacyDomain || (isCanonicalDomain && isInsecure)) {
    const destination = request.nextUrl.clone();
    destination.protocol = "https:";
    destination.hostname = "yassinebenazzou.com";
    destination.port = "";
    if (isLegacyBlogPath) {
      destination.pathname = "/blog/site-vitrine-ou-site-ecommerce-maroc";
    }
    return NextResponse.redirect(destination, isLegacyDomain ? 301 : 308);
  }

  if (isLegacyBlogPath) {
    return NextResponse.redirect(
      new URL("/blog/site-vitrine-ou-site-ecommerce-maroc", request.url),
      { status: 301 },
    );
  }

  const { pathname } = request.nextUrl;
  if (isRootRoute(pathname)) {
    return withHostRobots(NextResponse.next(), hostname);
  }

  const { locale, path } = splitLocale(pathname);

  // English is served without a prefix: /en/... permanently redirects to the unprefixed URL.
  if (locale === "en") {
    const destination = request.nextUrl.clone();
    destination.pathname = path;
    return NextResponse.redirect(destination, 301);
  }

  if (locale === "fr") {
    // French-only pages keep their original unprefixed URL.
    if (isFrenchOnlyPath(path)) {
      const destination = request.nextUrl.clone();
      destination.pathname = path;
      return NextResponse.redirect(destination, 301);
    }
    return withHostRobots(NextResponse.next(), hostname);
  }

  // Unprefixed URL: render the English page, or the French page for French-only content.
  const destination = request.nextUrl.clone();
  const internalLocale = isFrenchOnlyPath(path) ? "fr" : "en";
  destination.pathname = path === "/" ? `/${internalLocale}` : `/${internalLocale}${path}`;
  return withHostRobots(NextResponse.rewrite(destination), hostname);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
