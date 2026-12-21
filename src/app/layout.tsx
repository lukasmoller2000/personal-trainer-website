import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { Archivo, Outfit } from "next/font/google";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { SiteChrome } from "@/components/layout/SiteChrome";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { siteConfig } from "@/lib/utils";
import { siteJsonLd } from "@/lib/seo";
import { headers } from "next/headers";
import { getRequestLocale, getRequestOrigin } from "@/lib/i18n/locale";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { hreflangLanguages, htmlLang, ogLocale, stripLocalePrefix } from "@/lib/i18n/config";
import "./globals.css";

async function getPublicLocale() {
  const locale = await getRequestLocale();
  const pathname = (await headers()).get("x-pathname") || "";
  if (stripLocalePrefix(pathname) === "/links") return "en" as const;
  return locale;
}

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-archivo",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#f3f1ec",
  width: "device-width",
  initialScale: 1,
};

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getPublicLocale();
  const t = getDictionary(locale);
  const siteUrl = await getRequestOrigin();
  const path = locale === "en" ? "/en" : "/";

  return {
    metadataBase: new URL(siteUrl),
    title: {
      default: t.meta.title,
      template: `%s | ${siteConfig.name}`,
    },
    description: t.meta.description,
    keywords: t.meta.keywords,
    alternates: {
      canonical: path,
      languages: hreflangLanguages("/"),
    },
    openGraph: {
      type: "website",
      locale: ogLocale(locale),
      title: t.meta.title,
      description: t.meta.description,
      siteName: siteConfig.name,
      url: path,
      images: [
        {
          url: "/images/lukas-portrait.png",
          width: 473,
          height: 922,
          alt: t.meta.portraitAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
      images: ["/images/lukas-portrait.png"],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getRequestLocale();
  const publicLocale = await getPublicLocale();
  const t = getDictionary(locale);
  const siteUrl = await getRequestOrigin();
  const jsonLd = siteJsonLd(siteUrl, publicLocale);

  return (
    <html lang={htmlLang(locale)} className={`${outfit.variable} ${archivo.variable}`}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Suspense fallback={null}>
          <LocaleProvider locale={locale}>
            <SiteChrome>
              <a
                href="#indhold"
                className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-sage focus:px-4 focus:py-2 focus:text-ink"
              >
                {t.skipToContent}
              </a>
              <Navbar />
            </SiteChrome>
            <main id="indhold">{children}</main>
            <SiteChrome>
              <Footer />
              <ScrollToTop />
            </SiteChrome>
          </LocaleProvider>
        </Suspense>
      </body>
    </html>
  );
}
