import { cookies, headers } from "next/headers";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  LOCALE_HEADER,
  isLocale,
  parseLocale,
  type Locale,
} from "@/lib/i18n/config";

/** Server locale: middleware header first, then cookie, then Danish. */
export async function getRequestLocale(): Promise<Locale> {
  const headerStore = await headers();
  const fromHeader = headerStore.get(LOCALE_HEADER);
  if (isLocale(fromHeader)) return fromHeader;

  const jar = await cookies();
  const fromCookie = jar.get(LOCALE_COOKIE)?.value;
  if (isLocale(fromCookie)) return fromCookie;

  return DEFAULT_LOCALE;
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

  return DEFAULT_LOCALE;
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
