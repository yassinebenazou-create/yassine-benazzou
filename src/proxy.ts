import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const hostname = request.nextUrl.hostname.toLowerCase();
  const isLegacyDomain = hostname === "yassine-benazzou.vercel.app";
  const isWwwDomain = hostname === "www.yassinebenazzou.com";
  const isCanonicalDomain = hostname === "yassinebenazzou.com";
  const isInsecure = request.nextUrl.protocol !== "https:";
  const path = request.nextUrl.pathname.replace(/\/+$/, "") || "/";
  const legacyBlogPath =
    path === "/blog/site-vitrine-ou-ecommerce-lequel-choisir"
      ? "/fr/blog/site-vitrine-ou-site-ecommerce-maroc"
      : undefined;
  const frenchOnlyRoute =
    path === "/blog" ||
    path.startsWith("/blog/") ||
    [
      "/creation-site-web-maroc",
      "/creation-site-web-france",
      "/creation-site-web-el-jadida",
      "/creation-site-web-casablanca",
      "/creation-site-web-agadir",
    ].includes(path);
  const localizedPath = legacyBlogPath ?? (frenchOnlyRoute ? `/fr${path}` : undefined);

  if (isLegacyDomain || isWwwDomain || (isCanonicalDomain && isInsecure)) {
    const destination = request.nextUrl.clone();
    destination.protocol = "https:";
    destination.hostname = "yassinebenazzou.com";
    destination.port = "";
    if (localizedPath) destination.pathname = localizedPath;
    return NextResponse.redirect(destination, isLegacyDomain ? 301 : 308);
  }

  if (localizedPath) {
    return NextResponse.redirect(new URL(localizedPath, request.url), { status: 301 });
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
