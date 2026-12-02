import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  return NextResponse.redirect(
    new URL("/blog/site-vitrine-ou-site-ecommerce-maroc", request.url),
    { status: 301 },
  );
}

export const config = {
  matcher: "/blog/site-vitrine-ou-ecommerce-lequel-choisir",
};
