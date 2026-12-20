import type { Metadata } from "next";
import { PaymentConfirmation } from "@/components/booking/PaymentConfirmation";
import { PageHero } from "@/components/ui/PageHero";
import { pageSeo } from "@/lib/seo";
import { getRequestLocale } from "@/lib/i18n/locale";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  return pageSeo(
    "/booking/bekraeftelse",
    {
      title: t.payment.confirmationTitle,
      description: t.payment.confirmationMeta,
      robots: { index: false, follow: false },
    },
    locale
  );
}

export default async function ConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id: sessionId } = await searchParams;
  const t = getDictionary(await getRequestLocale());

  return (
    <>
      <PageHero
        eyebrow={t.bookingPage.eyebrow}
        title={t.payment.confirmationTitle}
        description={t.payment.confirmationDescription}
      />
      <section className="pb-20 pt-10 md:pb-28">
        <div className="container-custom">
          <PaymentConfirmation sessionId={sessionId?.trim() ?? ""} />
        </div>
      </section>
    </>
  );
}
