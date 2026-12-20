import type { MetadataRoute } from "next";

/** Public origin only. Do not read env here — missing/invalid SITE_URL 500s /sitemap.xml. */
const SITEMAP_ORIGIN = "https://www.lukasmoller.dk";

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
] as const;

function sitemapUrl(path: string) {
  return path === "/" ? SITEMAP_ORIGIN : `${SITEMAP_ORIGIN}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const danish = SITEMAP_PATHS.map((path) => ({
    url: sitemapUrl(path),
    lastModified: "2026-09-01",
    changeFrequency: (path === "/" || path === "/booking" ? "weekly" : "monthly") as
      | "weekly"
      | "monthly",
    priority: path === "/" ? 1 : path === "/booking" ? 0.9 : 0.7,
  }));

  const english = SITEMAP_PATHS.map((path) => {
    const enPath = path === "/" ? "/en" : `/en${path}`;
    return {
      url: sitemapUrl(enPath),
      lastModified: "2026-09-01",
      changeFrequency: (path === "/" || path === "/booking" ? "weekly" : "monthly") as
        | "weekly"
        | "monthly",
      priority: path === "/" ? 0.9 : path === "/booking" ? 0.8 : 0.6,
    };
  });

  return [...danish, ...english];
}
