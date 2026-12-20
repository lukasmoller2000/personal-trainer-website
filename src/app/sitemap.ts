import type { MetadataRoute } from "next";
import { COM_SITE_ORIGIN, DK_SITE_ORIGIN } from "@/lib/i18n/config";

const SITEMAP_PATHS = [
  "/",
  "/ydelser",
  "/booking",
  "/om",
  "/faq",
  "/kontakt",
  "/vilkaar",
  "/privatliv",
  "/blueprint",
  "/links",
] as const;

function sitemapUrl(origin: string, path: string) {
  return path === "/" ? origin : `${origin}${path}`;
}

function entriesFor(origin: string, prefixEn: boolean) {
  return SITEMAP_PATHS.map((path) => {
    const localized = prefixEn ? (path === "/" ? "/en" : `/en${path}`) : path;
    return {
      url: sitemapUrl(origin, localized),
      lastModified: "2026-09-01",
      changeFrequency: (path === "/" || path === "/booking" ? "weekly" : "monthly") as
        | "weekly"
        | "monthly",
      priority: path === "/" ? (prefixEn ? 0.9 : 1) : path === "/booking" ? 0.9 : 0.7,
    };
  });
}

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...entriesFor(DK_SITE_ORIGIN, false),
    ...entriesFor(DK_SITE_ORIGIN, true),
    ...entriesFor(COM_SITE_ORIGIN, true),
  ];
}
