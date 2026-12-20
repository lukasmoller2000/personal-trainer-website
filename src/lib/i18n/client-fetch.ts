import { LOCALE_HEADER, type Locale } from "@/lib/i18n/config";
import { translateApiError } from "@/lib/i18n/api-errors";

export function localeHeaders(locale: Locale, headers?: HeadersInit): HeadersInit {
  return {
    ...headers,
    [LOCALE_HEADER]: locale,
  };
}

export function localizeClientError(message: string, locale: Locale) {
  return translateApiError(message, locale);
}
