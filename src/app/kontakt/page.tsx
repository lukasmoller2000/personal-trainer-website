import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { ContactActions } from "@/components/sections/ContactActions";
import { ContactForm } from "@/components/sections/ContactForm";
import { PageHero } from "@/components/ui/PageHero";
import { GymInstagramLink, SocialLinks } from "@/components/layout/SocialLinks";
import { GymLogo } from "@/components/layout/GymLogo";
import { getCompanyConfig } from "@/lib/commerce";
import { phoneTelHref } from "@/lib/contact-ui";
import { siteConfig } from "@/lib/utils";
import { pageSeo } from "@/lib/seo";
import { getRequestLocale } from "@/lib/i18n/locale";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  return pageSeo(
    "/kontakt",
    {
      title: t.contactPage.metaTitle,
      description: t.contactPage.metaDescription,
    },
    locale
  );
}

export default async function ContactPage() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  const company = getCompanyConfig();
  const onlineOnly = locale === "en";

  const info = [
    {
      icon: Mail,
      label: t.common.email,
      value: company.email,
      href: `mailto:${company.email}`,
    },
    {
      icon: Phone,
      label: t.common.phone,
      value: siteConfig.links.phone,
      href: phoneTelHref(siteConfig.links.phone),
    },
    ...(onlineOnly
      ? []
      : [
          {
            icon: MapPin,
            label: t.common.trainingVenue,
            value: `${siteConfig.venue}, ${siteConfig.address}`,
            href: siteConfig.gymUrl,
          },
        ]),
    {
      icon: Clock,
      label: t.contactPage.hoursLabel,
      value: t.hours,
      href: undefined,
    },
  ];

  return (
    <>
      <PageHero
        eyebrow={t.contactPage.eyebrow}
        title={t.contactPage.title}
        description={t.contactPage.description}
      >
        <ContactActions />
      </PageHero>

      <section className="pt-12">
        <div className="container-custom flex flex-col items-start justify-between gap-6 border-b border-sand pb-10 md:flex-row md:items-center">
          {onlineOnly ? (
            <p className="max-w-xl text-ink/65">{t.hours}</p>
          ) : (
            <div className="flex items-center gap-4">
              <GymLogo size={72} />
              <p className="max-w-xl text-ink/65">
                <a
                  href={siteConfig.gymUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-medium text-ink underline decoration-sage/50 underline-offset-4 hover:text-sage"
                >
                  {siteConfig.venue}
                </a>
                , {t.common.trainingVenue.toLowerCase()} {siteConfig.address}. {t.hours}.{" "}
                <GymInstagramLink className="underline decoration-sage/50 underline-offset-4 hover:text-sage" />
              </p>
            </div>
          )}
          <SocialLinks compact />
        </div>
      </section>

      <section className="pt-10">
        <div className="container-custom grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {info.map((item) => (
            <div key={item.label} className="border-t border-sand pt-5">
              <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-sage text-ink">
                <item.icon className="h-4 w-4" strokeWidth={2} aria-hidden />
              </span>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ink/60">
                {item.label}
              </p>
              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                  className="mt-2 block font-medium text-ink hover:text-sage"
                >
                  {item.value}
                </a>
              ) : (
                <p className="mt-2 font-medium text-ink">{item.value}</p>
              )}
            </div>
          ))}
        </div>
      </section>

      <ContactForm showHeading={false} />
    </>
  );
}
