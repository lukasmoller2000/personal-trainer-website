export const LOCALES = ["da", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "da";
export const LOCALE_COOKIE = "lm_lang";
export const LOCALE_STORAGE_KEY = "lm_lang";
export const LOCALE_HEADER = "x-locale";
export const LOCALE_QUERY = "lang";

export function isLocale(value: string | null | undefined): value is Locale {
  return value === "da" || value === "en";
}

export function parseLocale(value: string | null | undefined): Locale {
  return isLocale(value) ? value : DEFAULT_LOCALE;
}

/** Strip a leading `/en` prefix. Danish paths stay unprefixed. */
export function stripLocalePrefix(pathname: string): string {
  if (pathname === "/en") return "/";
  if (pathname.startsWith("/en/")) {
    const stripped = pathname.slice(3);
    return stripped.startsWith("/") ? stripped : `/${stripped}`;
  }
  return pathname || "/";
}

export function isEnglishPath(pathname: string): boolean {
  return pathname === "/en" || pathname.startsWith("/en/");
}

export function localizePath(pathname: string, locale: Locale): string {
  const bare = stripLocalePrefix(pathname.split("?")[0] || "/");
  if (locale !== "en") return bare;
  return bare === "/" ? "/en" : `/en${bare}`;
}

/** Prefix internal hrefs for English. Leave API, admin, and external URLs alone. */
export function localizeHref(href: string, locale: Locale): string {
  if (!href.startsWith("/") || href.startsWith("//")) return href;
  if (
    href.startsWith("/api") ||
    href.startsWith("/admin") ||
    href.startsWith("/dev") ||
    href.startsWith("/_next")
  ) {
    return href;
  }

  const hashIndex = href.indexOf("#");
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : "";
  const withoutHash = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const queryIndex = withoutHash.indexOf("?");
  const path = queryIndex >= 0 ? withoutHash.slice(0, queryIndex) : withoutHash;
  const query = queryIndex >= 0 ? withoutHash.slice(queryIndex) : "";
  return `${localizePath(path, locale)}${query}${hash}`;
}

export function localeFromPathname(pathname: string): Locale {
  return isEnglishPath(pathname) ? "en" : DEFAULT_LOCALE;
}

export function htmlLang(locale: Locale): string {
  return locale === "en" ? "en" : "da";
}

export function ogLocale(locale: Locale): string {
  return locale === "en" ? "en_GB" : "da_DK";
}

export function dateLocale(locale: Locale): string {
  return locale === "en" ? "en-GB" : "da-DK";
}
