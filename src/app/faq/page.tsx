import type { Metadata } from "next";
import { FAQ } from "@/components/sections/FAQ";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { pageSeo } from "@/lib/seo";
import { getRequestLocale } from "@/lib/i18n/locale";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  return pageSeo(
    "/faq",
    {
      title: t.faqPage.metaTitle,
      description: t.faqPage.metaDescription,
    },
    locale
  );
}

export default async function FAQPage() {
  const t = getDictionary(await getRequestLocale());

  return (
    <>
      <PageHero
        eyebrow={t.faqPage.eyebrow}
        title={t.faqPage.title}
        description={t.faqPage.description}
      />
      <FAQ showHeading={false} />
      <CtaBanner />
    </>
  );
}
