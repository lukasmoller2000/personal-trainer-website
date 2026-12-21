import type { Locale } from "@/lib/i18n/config";
import { products, type Product } from "@/lib/products";

/** English public offer: 1:1 Online Coaching, billed in USD. */
export const ENGLISH_ONLINE_COACHING_PRICE_USD = 149;

export function isEnglishOnlineOnly(locale: Locale) {
  return locale === "en";
}

export function catalogForLocale(locale: Locale): Product[] {
  if (isEnglishOnlineOnly(locale)) {
    return products.filter((product) => product.id === "online");
  }
  return products;
}

export function isPublicProductForLocale(productId: string, locale: Locale) {
  return catalogForLocale(locale).some((product) => product.id === productId);
}
