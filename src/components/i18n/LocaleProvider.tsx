"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  DEFAULT_LOCALE,
  LOCALE_COOKIE,
  LOCALE_STORAGE_KEY,
  defaultLocaleForHost,
  isEnglishPath,
  isLocale,
  localizeHref,
  localizePath,
  stripLocalePrefix,
  type Locale,
} from "@/lib/i18n/config";
import { getDictionary, type Dictionary } from "@/lib/i18n/dictionaries";

type LocaleContextValue = {
  locale: Locale;
  t: Dictionary;
  href: (path: string) => string;
  setLocale: (locale: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function persistLocale(locale: Locale) {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Private mode can block localStorage.
  }
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

function readStoredLocale(): Locale | null {
  try {
    const stored = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    return isLocale(stored) ? stored : null;
  } catch {
    return null;
  }
}

export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const pathname = usePathname() || "/";
  const router = useRouter();
  const [activeLocale, setActiveLocale] = useState<Locale>(locale);

  const href = useCallback((path: string) => localizeHref(path, activeLocale), [activeLocale]);

  const setLocale = useCallback((next: Locale) => {
    persistLocale(next);
    const search = window.location.search;
    const bare = stripLocalePrefix(window.location.pathname);
    const target = `${localizePath(bare, next)}${search}`;
    window.location.assign(target);
  }, []);

  useEffect(() => {
    setActiveLocale(locale);
  }, [locale]);

  useEffect(() => {
    const fromUrl = isEnglishPath(window.location.pathname) ? "en" : locale;
    setActiveLocale(fromUrl);
    persistLocale(fromUrl);
    document.documentElement.lang = fromUrl === "en" ? "en" : "da";
  }, [locale, pathname]);

  useEffect(() => {
    if (isEnglishPath(window.location.pathname)) return;
    if (pathname.startsWith("/admin")) return;
    const stored = readStoredLocale();
    if (stored === "da") return;
    const hostDefault = defaultLocaleForHost(window.location.hostname);
    if (stored !== "en" && hostDefault !== "en") return;
    const search = window.location.search;
    router.replace(`${localizePath(window.location.pathname, "en")}${search}`);
  }, [pathname, router]);

  const value = useMemo<LocaleContextValue>(
    () => ({
      locale: activeLocale,
      t: getDictionary(activeLocale),
      href,
      setLocale,
    }),
    [activeLocale, href, setLocale]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useI18n() {
  const context = useContext(LocaleContext);
  if (!context) {
    return {
      locale: DEFAULT_LOCALE,
      t: getDictionary(DEFAULT_LOCALE),
      href: (path: string) => path,
      setLocale: () => undefined,
    };
  }
  return context;
}
