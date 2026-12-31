import {
  NextResponse,
  type NextFetchEvent,
  type NextRequest,
} from "next/server";
import { adminProxy } from "@/lib/admin/proxy";
import { readFilters, toFiltersSegment } from "@/lib/product-filters";
import { DEFAULT_STORE_ID, STORE_COOKIE } from "@/lib/site";

// Page live inside a /<storeId> prefix, but the user
// doesn't see any of that. Done for caching, SSO, ...
export function proxy(request: NextRequest, event: NextFetchEvent) {
  if (/^\/admin(\/|$)/.test(request.nextUrl.pathname)) {
    return adminProxy(request, event);
  }
  const chosen = request.cookies.get(STORE_COOKIE)?.value ?? "";
  const storeId = /^\d{1,5}$/.test(chosen) ? chosen : DEFAULT_STORE_ID;
  const url = request.nextUrl.clone();
  if (url.pathname === "/promos" || url.pathname === "/zoeken") {
    const filters = readFilters(url.searchParams);
    url.pathname += `/${toFiltersSegment(filters)}`;
  }
  url.pathname = `/${storeId}${url.pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    "/((?!api/|cutout|.*opengraph-image|_next/|_vercel/|.*\\.).*)",
    "/admin/:path*",
  ],
};
