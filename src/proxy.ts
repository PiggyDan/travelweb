import { NextResponse, type NextRequest } from "next/server";
import { LOCALE_COOKIE, isEnabledLocale, isLocale, negotiateLocale } from "@/lib/i18n";

/** Session cookie set by the backend on admin sign-in. */
const ADMIN_COOKIE = "esk_admin";

/**
 * Locale routing.
 *
 * - `/ja/...`            → served as-is
 * - `/tours` (no locale)  → redirected to the visitor's language: their saved
 *   choice (`NEXT_LOCALE` cookie, set by the language selector), else the best
 *   match from `Accept-Language`, else English.
 *
 * `/admin` is not localized. Visitors without a session cookie are sent to the
 * sign-in page (the API checks the session itself on every request).
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // art.steppeum.com and shop.steppeum.com are short addresses for the two stores: send every path
  // there, in the visitor's language (a locale in the path wins, then their saved choice, then
  // Accept-Language). A product path is kept, e.g. shop.steppeum.com/felt-slippers → /en/shop/felt-slippers.
  const host = (request.headers.get("host") ?? "").split(":")[0];
  const storeHost = host === "art.steppeum.com" ? "art" : host === "shop.steppeum.com" ? "shop" : null;
  if (storeHost) {
    const segment = pathname.split("/")[1] ?? "";
    const saved = request.cookies.get(LOCALE_COOKIE)?.value;
    const lang = isEnabledLocale(segment)
      ? segment
      : saved && isEnabledLocale(saved)
        ? saved
        : negotiateLocale(request.headers.get("accept-language"));
    const rest = pathname.split("/").filter(Boolean).filter((part, i) => !(i === 0 && isEnabledLocale(part)));
    const product = rest.length === 1 && /^[a-z0-9-]+$/.test(rest[0]!) ? `/${rest[0]}` : "";
    return NextResponse.redirect(`https://steppeum.com/${lang}/${storeHost}${product}${request.nextUrl.search}`, 307);
  }

  if (pathname === "/admin" || pathname.startsWith("/admin/")) {
    // Sign-in and the single-use invitation / password-reset links are opened without a session.
    const open = pathname === "/admin/login" || pathname.startsWith("/admin/invite/") || pathname.startsWith("/admin/reset/");
    if (open || request.cookies.has(ADMIN_COOKIE)) return NextResponse.next();
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  const firstSegment = pathname.split("/")[1] ?? "";
  if (isEnabledLocale(firstSegment)) return NextResponse.next();

  const saved = request.cookies.get(LOCALE_COOKIE)?.value;
  const target = saved && isEnabledLocale(saved) ? saved : negotiateLocale(request.headers.get("accept-language"));

  const url = request.nextUrl.clone();
  const rest = isLocale(firstSegment) ? pathname.slice(firstSegment.length + 1) : pathname;
  url.pathname = `/${target}${rest === "/" ? "" : rest}`;
  const response = NextResponse.redirect(url);
  response.headers.set("Vary", "Accept-Language, Cookie");
  return response;
}

export const config = {
  // Skip Next internals, API routes and any path with a file extension
  // (images, robots.txt, sitemap.xml, icons).
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
