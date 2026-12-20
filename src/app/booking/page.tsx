import type { Metadata } from "next";
import { BookingWizard } from "@/components/booking/BookingWizard";
import { PaymentCanceledBanner } from "@/components/booking/PaymentCanceledBanner";
import { PageHero } from "@/components/ui/PageHero";
import { getVatSettings, isPaymentsReady } from "@/lib/commerce";
import { PAYMENT_CANCEL_QUERY } from "@/lib/payment-result";
import { pageSeo } from "@/lib/seo";
import { getRequestLocale } from "@/lib/i18n/locale";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  return pageSeo(
    "/booking",
    {
      title: t.bookingPage.metaTitle,
      description: t.bookingPage.metaDescription,
    },
    locale
  );
}

export default async function BookingPage({
  searchParams,
}: {
  searchParams: Promise<{ produkt?: string; klip?: string; betaling?: string }>;
}) {
  const { produkt, klip, betaling } = await searchParams;
  const paymentsEnabled = isPaymentsReady();
  const collectBirthYear = getVatSettings().collectBirthYear;
  const paymentCanceled = betaling === PAYMENT_CANCEL_QUERY;
  const t = getDictionary(await getRequestLocale());

  return (
    <>
      <PageHero
        eyebrow={t.bookingPage.eyebrow}
        title={t.bookingPage.title}
        description={
          paymentsEnabled ? t.bookingPage.descriptionPayments : t.bookingPage.descriptionInquiry
        }
      />
      <section className="pb-20 pt-10 md:pb-28">
        <div className="container-custom">
          {paymentCanceled ? <PaymentCanceledBanner productId={produkt} /> : null}
          <BookingWizard
            initialProductId={produkt}
            clipToken={klip}
            paymentsEnabled={paymentsEnabled}
            collectBirthYear={collectBirthYear}
          />
        </div>
      </section>
    </>
  );
}
