import { NextResponse, type NextRequest } from "next/server";
import { allLocales, defaultLocale, locales } from "@/lib/i18n";

/** Picks the served locale the browser prefers most, falling back to the default. */
function pickLocale(request: NextRequest) {
  const header = request.headers.get("accept-language") ?? "";
  const preferred = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().slice(0, 2), q: q === undefined ? 1 : Number(q) };
    })
    // q=0 means "not acceptable"; a malformed q is ignored.
    .filter((entry) => Number.isFinite(entry.q) && entry.q > 0)
    .sort((a, b) => b.q - a.q)
    .find((entry) => (locales as readonly string[]).includes(entry.lang));
  return preferred?.lang ?? defaultLocale;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const prefix = allLocales.find(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  );

  if (prefix && locales.includes(prefix)) return;

  // A disabled locale (e.g. /id/work/bakti) goes to the same page in the default locale.
  const rest = prefix ? pathname.slice(prefix.length + 1) : pathname === "/" ? "" : pathname;
  request.nextUrl.pathname = `/${prefix ? defaultLocale : pickLocale(request)}${rest}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  // Skip Next internals, metadata routes and any file with an extension.
  matcher: ["/((?!_next|sitemap.xml|robots.txt|.*\\..*).*)"],
};
