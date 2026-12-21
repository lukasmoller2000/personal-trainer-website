import type { Metadata } from "next";
import { getCompanyConfig } from "@/lib/commerce";
import { siteConfig } from "@/lib/utils";
import { hreflangLanguages, localizePath, type Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { ENGLISH_ONLINE_COACHING_PRICE_USD, isEnglishOnlineOnly } from "@/lib/i18n/catalog";

export function pageSeo(path: string, meta: Metadata = {}, locale: Locale = "da"): Metadata {
  const title = typeof meta.title === "string" ? meta.title : undefined;
  const description = typeof meta.description === "string" ? meta.description : undefined;
  const localized = localizePath(path, locale);

  return {
    ...meta,
    alternates: {
      canonical: localized,
      languages: hreflangLanguages(path),
      ...meta.alternates,
    },
    openGraph: {
      url: localized,
      locale: locale === "en" ? "en_GB" : "da_DK",
      ...(title ? { title } : {}),
      ...(description ? { description } : {}),
      ...meta.openGraph,
    },
  };
}

/** Gym / training location. Not the legal business address. */
function trainingPostalAddress() {
  return {
    "@type": "PostalAddress" as const,
    streetAddress: siteConfig.address.split(",")[0].trim(),
    postalCode: siteConfig.postalCode,
    addressLocality: siteConfig.location,
    addressCountry: "DK",
  };
}

export function siteJsonLd(siteUrl: string, locale: Locale = "da") {
  const company = getCompanyConfig();
  const t = getDictionary(locale);
  const personId = `${siteUrl}/#person`;
  const businessId = `${siteUrl}/#business`;
  const gymId = `${siteUrl}/#gym`;
  const ptId = `${siteUrl}/#pt`;
  const coachingId = `${siteUrl}/#coaching`;
  const sameAs = [
    siteConfig.links.instagramPersonal,
    siteConfig.links.instagram,
    siteConfig.links.facebook,
    siteConfig.links.tiktok,
  ];
  const image = `${siteUrl}/images/lukas-portrait.png`;
  const logo = `${siteUrl}/images/lukas-moller-logo.jpg`;
  const legalAddress = company.address
    ? {
        "@type": "PostalAddress" as const,
        streetAddress: company.address,
        addressCountry: "DK",
      }
    : undefined;

  if (isEnglishOnlineOnly(locale)) {
    return {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Person",
          "@id": personId,
          name: siteConfig.trainer,
          jobTitle: t.role,
          url: siteUrl,
          image,
          email: siteConfig.links.email,
          telephone: siteConfig.links.phone,
          sameAs,
        },
        {
          "@type": "ProfessionalService",
          "@id": businessId,
          name: siteConfig.name,
          description: t.meta.description,
          url: siteUrl,
          image,
          logo,
          email: siteConfig.links.email,
          telephone: siteConfig.links.phone,
          ...(legalAddress ? { address: legalAddress } : {}),
          areaServed: "Worldwide",
          founder: { "@id": personId },
          sameAs,
          makesOffer: [{ "@type": "Offer", itemOffered: { "@id": coachingId } }],
        },
        {
          "@type": "Service",
          "@id": coachingId,
          name: t.products.online.name,
          serviceType: "Online coaching",
          description: t.products.online.description,
          provider: { "@id": personId },
          areaServed: "Worldwide",
          offers: {
            "@type": "Offer",
            price: String(ENGLISH_ONLINE_COACHING_PRICE_USD),
            priceCurrency: "USD",
          },
        },
      ],
    };
  }

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.trainer,
        jobTitle: t.role,
        url: siteUrl,
        image,
        email: siteConfig.links.email,
        telephone: siteConfig.links.phone,
        workLocation: { "@id": gymId },
        sameAs,
      },
      {
        "@type": "LocalBusiness",
        "@id": businessId,
        name: siteConfig.name,
        description: t.meta.description,
        url: siteUrl,
        image,
        logo,
        email: siteConfig.links.email,
        telephone: siteConfig.links.phone,
        ...(legalAddress ? { address: legalAddress } : {}),
        location: { "@id": gymId },
        areaServed: siteConfig.location,
        founder: { "@id": personId },
        sameAs,
        makesOffer: [
          { "@type": "Offer", itemOffered: { "@id": ptId } },
          { "@type": "Offer", itemOffered: { "@id": coachingId } },
        ],
      },
      {
        "@type": "HealthClub",
        "@id": gymId,
        name: siteConfig.venue,
        url: siteConfig.gymUrl,
        address: trainingPostalAddress(),
      },
      {
        "@type": "Service",
        "@id": ptId,
        name: t.products.session.name,
        serviceType: t.products.session.name,
        description: t.products.session.description,
        provider: { "@id": personId },
        areaServed: siteConfig.location,
        offers: [
          {
            "@type": "Offer",
            name: "1 session",
            price: "450",
            priceCurrency: "DKK",
          },
          {
            "@type": "Offer",
            name: t.products["pack-5"].name,
            price: "1900",
            priceCurrency: "DKK",
          },
        ],
      },
      {
        "@type": "Service",
        "@id": coachingId,
        name: "Online Coaching",
        serviceType: "Online coaching",
        description: t.products.online.description,
        provider: { "@id": personId },
        areaServed: "DK",
        offers: {
          "@type": "Offer",
          price: "799",
          priceCurrency: "DKK",
        },
      },
    ],
  };
}
