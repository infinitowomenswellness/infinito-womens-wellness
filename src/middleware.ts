import { NextRequest, NextResponse } from "next/server";

const PUBLIC_LOCALES = ["es", "en"] as const;
type Locale = (typeof PUBLIC_LOCALES)[number];

const DEFAULT_LOCALE: Locale = "es";

function getLocale(request: NextRequest): Locale {
  const acceptLanguage = request.headers.get("accept-language") ?? "";
  const preferred = acceptLanguage
    .split(",")
    .map((l) => l.split(";")[0].trim().toLowerCase().slice(0, 2));
  for (const lang of preferred) {
    if (PUBLIC_LOCALES.includes(lang as Locale)) return lang as Locale;
  }
  return DEFAULT_LOCALE;
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip static files, API routes, _next
  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api") ||
    pathname.startsWith("/static") ||
    /\.\w+$/.test(pathname)
  ) {
    return NextResponse.next();
  }

  // Already has /en/ prefix — serve as-is
  if (pathname.startsWith("/en")) {
    return NextResponse.next();
  }

  // Root path — check if user prefers English
  if (pathname === "/") {
    const locale = getLocale(request);
    if (locale === "en") {
      return NextResponse.redirect(new URL("/en", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
