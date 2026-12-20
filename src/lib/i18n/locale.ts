import { cookies, headers } from "next/headers";
import {
  LOCALE_COOKIE,
  LOCALE_HEADER,
  defaultLocaleForHost,
  isLocale,
  originForHost,
  parseLocale,
  type Locale,
} from "@/lib/i18n/config";
import { getSiteUrl } from "@/lib/utils";

export function requestHost(headerStore: { get(name: string): string | null }) {
  return headerStore.get("x-forwarded-host") || headerStore.get("host");
}

/** Server locale: middleware header first, then cookie, then host default. */
export async function getRequestLocale(): Promise<Locale> {
  const headerStore = await headers();
  const fromHeader = headerStore.get(LOCALE_HEADER);
  if (isLocale(fromHeader)) return fromHeader;

  const jar = await cookies();
  const fromCookie = jar.get(LOCALE_COOKIE)?.value;
  if (isLocale(fromCookie)) return fromCookie;

  return defaultLocaleForHost(requestHost(headerStore));
}

export async function getRequestOrigin(): Promise<string> {
  const headerStore = await headers();
  return originForHost(requestHost(headerStore)) ?? getSiteUrl();
}

export function localeFromRequest(request: Request): Locale {
  const header = request.headers.get(LOCALE_HEADER);
  if (isLocale(header)) return header;

  const cookieHeader = request.headers.get("cookie") ?? "";
  const match = cookieHeader.match(new RegExp(`(?:^|;\\s*)${LOCALE_COOKIE}=([^;]+)`));
  if (match && isLocale(match[1])) return match[1];

  const referer = request.headers.get("referer") ?? "";
  try {
    const path = new URL(referer).pathname;
    if (path === "/en" || path.startsWith("/en/")) return "en";
  } catch {
    // Ignore invalid referer values.
  }

  return defaultLocaleForHost(request.headers.get("x-forwarded-host") || request.headers.get("host"));
}

export function siteUrlFromRequest(request: Request) {
  return (
    originForHost(request.headers.get("x-forwarded-host") || request.headers.get("host")) ??
    getSiteUrl()
  );
}

export function persistLocaleCookie(locale: Locale) {
  return {
    name: LOCALE_COOKIE,
    value: parseLocale(locale),
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax" as const,
  };
}
