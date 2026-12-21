import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { da } from "./da";
import { en } from "./en";
import { getDictionary, localizeProduct } from "./dictionaries";
import {
  defaultLocaleForHost,
  hreflangLanguages,
  isEnglishPath,
  localizeHref,
  localizePath,
  originForHost,
  stripLocalePrefix,
} from "./config";
import { translateApiError } from "./api-errors";
import { getProduct } from "../products";

function keysOf(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => keysOf(item, `${prefix}[${index}]`));
  }
  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).flatMap(([key, nested]) =>
      keysOf(nested, prefix ? `${prefix}.${key}` : key)
    );
  }
  return [prefix];
}

describe("i18n", () => {
  it("keeps Danish and English dictionaries aligned", () => {
    assert.deepEqual(keysOf(en).sort(), keysOf(da).sort());
    assert.equal(getDictionary("da").nav.home, "Forside");
    assert.equal(getDictionary("en").nav.home, "Home");
    assert.equal(en.faqs.length, da.faqs.length);
  });

  it("builds shareable English paths without changing Danish URLs", () => {
    assert.equal(localizePath("/", "da"), "/");
    assert.equal(localizePath("/ydelser", "da"), "/ydelser");
    assert.equal(localizePath("/", "en"), "/en");
    assert.equal(localizePath("/ydelser", "en"), "/en/ydelser");
    assert.equal(localizeHref("/booking?produkt=session", "en"), "/en/booking?produkt=session");
    assert.equal(stripLocalePrefix("/en/faq"), "/faq");
    assert.equal(isEnglishPath("/en"), true);
    assert.equal(isEnglishPath("/ydelser"), false);
  });

  it("overlays English product copy without changing Danish catalog prices or ids", () => {
    const session = getProduct("session");
    const online = getProduct("online");
    assert.ok(session);
    assert.ok(online);
    const localized = localizeProduct(session, "en");
    assert.equal(localized.id, "session");
    assert.equal(localized.price, 450);
    assert.equal(localized.memberPrice, undefined);
    assert.equal(localizeProduct(session, "da").name, "Personlig træning");
    assert.equal(localizeProduct(session, "da").memberPrice, 350);
    const englishOnline = localizeProduct(online, "en");
    assert.equal(englishOnline.price, 149);
    assert.equal(englishOnline.priceSuffix, " / month");
    assert.equal(englishOnline.name, "1:1 Online Coaching");
    assert.equal(localizeProduct(online, "da").price, 799);
  });

  it("defaults lukasmoller.com to English and lukasmoller.dk to Danish", () => {
    assert.equal(defaultLocaleForHost("lukasmoller.com"), "en");
    assert.equal(defaultLocaleForHost("www.lukasmoller.com"), "en");
    assert.equal(defaultLocaleForHost("lukasmoller.dk"), "da");
    assert.equal(defaultLocaleForHost("www.lukasmoller.dk"), "da");
    assert.equal(defaultLocaleForHost("localhost"), "da");
    assert.equal(originForHost("www.lukasmoller.com"), "https://lukasmoller.com");
    assert.deepEqual(hreflangLanguages("/booking"), {
      da: "https://www.lukasmoller.dk/booking",
      en: "https://lukasmoller.com/en/booking",
      "x-default": "https://lukasmoller.com/en/booking",
    });
  });

  it("translates public API errors for English visitors", () => {
    assert.equal(translateApiError("Ugyldig email", "en"), "Invalid email");
    assert.equal(translateApiError("Ugyldig email", "da"), "Ugyldig email");
  });
});
