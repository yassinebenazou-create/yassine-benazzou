import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const hostname = request.nextUrl.hostname.toLowerCase();
  const isLegacyDomain = hostname === "yassine-benazzou.vercel.app";
  const isWwwDomain = hostname === "www.yassinebenazzou.com";
  const isCanonicalDomain = hostname === "yassinebenazzou.com";
  const isInsecure = request.nextUrl.protocol !== "https:";
  const isLegacyBlogPath =
    request.nextUrl.pathname === "/blog/site-vitrine-ou-ecommerce-lequel-choisir";

  if (isLegacyDomain || isWwwDomain || (isCanonicalDomain && isInsecure)) {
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

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
