import { da, type Dictionary } from "@/lib/i18n/da";

export type { Dictionary };
import { en } from "@/lib/i18n/en";
import type { Locale } from "@/lib/i18n/config";
import { ENGLISH_ONLINE_COACHING_PRICE_USD } from "@/lib/i18n/catalog";
import type { Product } from "@/lib/products";

const dictionaries: Record<Locale, Dictionary> = { da, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? da;
}

export function interpolate(template: string, values: Record<string, string | number>) {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    values[key] == null ? `{${key}}` : String(values[key])
  );
}

export function localizeProduct(product: Product, locale: Locale): Product {
  if (locale === "da") return product;
  const copy = getDictionary(locale).products[product.id as keyof Dictionary["products"]];
  if (!copy) return product;

  const localized: Product = {
    ...product,
    label: copy.label,
    name: copy.name,
    tagline: copy.tagline,
    description: copy.description,
    fits: copy.fits,
    how: copy.how,
    priceNote: copy.priceNote ?? product.priceNote,
    priceSuffix: "priceSuffix" in copy ? copy.priceSuffix : product.priceSuffix,
    memberPriceLabel: "memberPriceLabel" in copy ? copy.memberPriceLabel : product.memberPriceLabel,
    memberPriceNote: "memberPriceNote" in copy ? copy.memberPriceNote : product.memberPriceNote,
    memberNote: "memberNote" in copy ? copy.memberNote : product.memberNote,
    badge: "badge" in copy ? copy.badge : product.badge,
    cta: copy.cta,
    perks: copy.perks,
  };

  if (product.id === "online") {
    return {
      ...localized,
      price: ENGLISH_ONLINE_COACHING_PRICE_USD,
      memberPrice: undefined,
      memberPriceLabel: undefined,
      memberPriceNote: undefined,
      memberNote: undefined,
    };
  }

  return {
    ...localized,
    memberPrice: undefined,
    memberPriceLabel: undefined,
    memberPriceNote: undefined,
    memberNote: undefined,
    badge: undefined,
  };
}

export function localizedProducts(products: Product[], locale: Locale) {
  return products.map((product) => localizeProduct(product, locale));
}
