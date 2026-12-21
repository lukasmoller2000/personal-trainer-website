import { NextResponse, type NextRequest } from "next/server";
import { isStripeDevEndpointAllowed } from "@/lib/stripe-config";
import {
  LOCALE_COOKIE,
  LOCALE_HEADER,
  LOCALE_QUERY,
  defaultLocaleForHost,
  isEnglishPath,
  isLocale,
  localizePath,
  normalizeHost,
  stripLocalePrefix,
  type Locale,
} from "@/lib/i18n/config";

const PATHNAME_HEADER = "x-pathname";

function withLocale(response: NextResponse, locale: Locale) {
  response.headers.set(LOCALE_HEADER, locale);
  response.cookies.set(LOCALE_COOKIE, locale, {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });
  return response;
}

function nextWithLocale(request: NextRequest, locale: Locale) {
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(LOCALE_HEADER, locale);
  requestHeaders.set(PATHNAME_HEADER, request.nextUrl.pathname);
  return withLocale(
    NextResponse.next({
      request: { headers: requestHeaders },
    }),
    locale
  );
}

function rewriteEnglish(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = stripLocalePrefix(request.nextUrl.pathname);
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set(LOCALE_HEADER, "en");
  requestHeaders.set(PATHNAME_HEADER, request.nextUrl.pathname);
  return withLocale(
    NextResponse.rewrite(url, {
      request: { headers: requestHeaders },
    }),
    "en"
  );
}

function redirectToLocale(request: NextRequest, locale: Locale) {
  const url = request.nextUrl.clone();
  url.pathname = localizePath(stripLocalePrefix(request.nextUrl.pathname), locale);
  return withLocale(NextResponse.redirect(url), locale);
}

function isPublicPage(pathname: string) {
  if (pathname.startsWith("/api") || pathname.startsWith("/admin") || pathname.startsWith("/dev")) {
    return false;
  }
  if (pathname.startsWith("/_next")) return false;
  if (pathname === "/robots.txt" || pathname === "/sitemap.xml") return false;
  return true;
}

function requestHostname(request: NextRequest) {
  return normalizeHost(
    request.headers.get("x-forwarded-host") ||
      request.headers.get("host") ||
      request.nextUrl.hostname
  );
}

/**
 * Production (and `next start`) must 404 /dev and /api/dev.
 * notFound() in the App Router can still emit HTTP 200 with 404 UI.
 *
 * lukasmoller.dk defaults to Danish on unprefixed URLs.
 * lukasmoller.com defaults to English via /en, unless the visitor
 * explicitly switched to Danish.
 */
export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (pathname.startsWith("/dev") || pathname.startsWith("/api/dev")) {
    if (isStripeDevEndpointAllowed()) {
      return NextResponse.next();
    }

    return new NextResponse("Not Found", {
      status: 404,
      headers: {
        "content-type": "text/plain; charset=utf-8",
        "x-robots-tag": "noindex, nofollow",
      },
    });
  }

  if (!isPublicPage(pathname)) {
    return NextResponse.next();
  }

  const hostDefault = defaultLocaleForHost(requestHostname(request));
  const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
  const langQuery = searchParams.get(LOCALE_QUERY);

  if (isLocale(langQuery)) {
    const url = request.nextUrl.clone();
    url.searchParams.delete(LOCALE_QUERY);
    url.pathname = localizePath(stripLocalePrefix(pathname), langQuery);
    return withLocale(NextResponse.redirect(url), langQuery);
  }

  if (isEnglishPath(pathname)) {
    return rewriteEnglish(request);
  }

  if (cookieLocale === "da") {
    return nextWithLocale(request, "da");
  }

  if (cookieLocale === "en" || hostDefault === "en") {
    return redirectToLocale(request, "en");
  }

  return nextWithLocale(request, "da");
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/|videos/|.*\\..*).*)"],
};
