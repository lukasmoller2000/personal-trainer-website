export const LOCALES = ["da", "en"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "da";
export const LOCALE_COOKIE = "lm_lang";
export const LOCALE_STORAGE_KEY = "lm_lang";
export const LOCALE_HEADER = "x-locale";
export const LOCALE_QUERY = "lang";

export const DK_SITE_ORIGIN = "https://www.lukasmoller.dk";
export const COM_SITE_ORIGIN = "https://lukasmoller.com";

const ENGLISH_DEFAULT_HOSTS = new Set(["lukasmoller.com", "www.lukasmoller.com"]);
const DANISH_DEFAULT_HOSTS = new Set(["lukasmoller.dk", "www.lukasmoller.dk"]);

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

export function normalizeHost(host: string | null | undefined): string {
  return (host ?? "").split(",")[0]?.trim().split(":")[0]?.toLowerCase() ?? "";
}

export function isEnglishDefaultHost(host: string | null | undefined): boolean {
  return ENGLISH_DEFAULT_HOSTS.has(normalizeHost(host));
}

export function isDanishDefaultHost(host: string | null | undefined): boolean {
  return DANISH_DEFAULT_HOSTS.has(normalizeHost(host));
}

export function isKnownPublicHost(host: string | null | undefined): boolean {
  return isEnglishDefaultHost(host) || isDanishDefaultHost(host);
}

/** `.com` defaults to English. `.dk`, localhost, and previews stay Danish. */
export function defaultLocaleForHost(host: string | null | undefined): Locale {
  return isEnglishDefaultHost(host) ? "en" : DEFAULT_LOCALE;
}

export function originForHost(host: string | null | undefined): string | null {
  const normalized = normalizeHost(host);
  if (!isKnownPublicHost(normalized)) return null;
  if (normalized === "www.lukasmoller.com") return COM_SITE_ORIGIN;
  return `https://${normalized}`;
}

export function hreflangLanguages(path: string) {
  const danishPath = path === "/" ? "/" : path;
  const englishPath = localizePath(path, "en");
  return {
    da: `${DK_SITE_ORIGIN}${danishPath === "/" ? "" : danishPath}`,
    en: `${COM_SITE_ORIGIN}${englishPath}`,
    "x-default": `${COM_SITE_ORIGIN}${englishPath}`,
  };
}
