import type { Metadata } from "next";
import { BookingPaymentCard } from "@/components/booking/BookingPaymentCard";
import { Button } from "@/components/ui/Button";
import {
  EXPIRED_PAYMENT_LINK_COPY,
  evaluateSessionPayment,
  publicPaymentPageView,
  verifyBookingPaymentLinkToken,
} from "@/lib/booking-payment";
import { resolveCheckoutPrice } from "@/lib/checkout-price";
import { isPaymentsReady } from "@/lib/commerce";
import { getPrisma } from "@/lib/db";
import { PAYMENT_CANCEL_QUERY } from "@/lib/payment-result";
import {
  isActiveVfgMember,
  lookupVfgMembership,
  membershipPreviewStatus,
} from "@/lib/vfg-membership";
import { getRequestLocale } from "@/lib/i18n/locale";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { translateApiError } from "@/lib/i18n/api-errors";

export async function generateMetadata(): Promise<Metadata> {
  const t = getDictionary(await getRequestLocale());
  return {
    title: t.payment.payTitle,
    robots: { index: false, follow: false },
  };
}

export default async function BookingPaymentPage({
  params,
  searchParams,
}: {
  params: Promise<{ token: string }>;
  searchParams: Promise<{ betaling?: string }>;
}) {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  const { token: rawToken } = await params;
  const { betaling } = await searchParams;
  const token = decodeURIComponent(rawToken);
  const verified = verifyBookingPaymentLinkToken(token);
  const canceled = betaling === PAYMENT_CANCEL_QUERY;

  if (!verified.ok && verified.reason === "invalid_token") {
    return (
      <PaymentLinkMessage
        title={t.payment.invalidLink}
        body={translateApiError("Linket er ugyldigt.", locale)}
      />
    );
  }

  const bookingId = verified.bookingId;
  if (!bookingId) {
    return (
      <PaymentLinkMessage
        title={locale === "en" ? t.payment.expiredTitle : EXPIRED_PAYMENT_LINK_COPY.title}
        body={translateApiError(EXPIRED_PAYMENT_LINK_COPY.body, locale)}
      />
    );
  }

  const prisma = getPrisma();
  const booking = prisma
    ? await prisma.booking.findUnique({
        where: { id: bookingId },
        include: { order: true },
      })
    : null;

  if (!booking) {
    if (!verified.ok && verified.reason === "expired_token") {
      return (
        <PaymentLinkMessage
          title={locale === "en" ? t.payment.expiredTitle : EXPIRED_PAYMENT_LINK_COPY.title}
          body={translateApiError(EXPIRED_PAYMENT_LINK_COPY.body, locale)}
        />
      );
    }
    return (
      <PaymentLinkMessage
        title={t.payment.invalidLink}
        body={translateApiError("Linket er ugyldigt.", locale)}
      />
    );
  }

  const payable = evaluateSessionPayment({
    id: booking.id,
    productId: booking.productId,
    status: booking.status,
    date: booking.date,
    time: booking.time,
    name: booking.name,
    holdUntil: booking.holdUntil,
    orderStatus: booking.order?.status ?? null,
  });

  if (!payable.ok && payable.reason === "already_paid") {
    return (
      <PaymentLinkMessage title={t.payment.alreadyPaidTitle} body={t.payment.alreadyPaidBody} />
    );
  }
  if (!payable.ok && payable.reason === "cancelled") {
    return (
      <PaymentLinkMessage
        title={t.payment.unavailable}
        body={translateApiError(payable.error, locale)}
      />
    );
  }
  if (!verified.ok && verified.reason === "expired_token") {
    return (
      <PaymentLinkMessage
        title={locale === "en" ? t.payment.expiredTitle : EXPIRED_PAYMENT_LINK_COPY.title}
        body={translateApiError(EXPIRED_PAYMENT_LINK_COPY.body, locale)}
        contact
      />
    );
  }
  if (!payable.ok && payable.reason === "expired_token") {
    return (
      <PaymentLinkMessage
        title={locale === "en" ? t.payment.expiredTitle : EXPIRED_PAYMENT_LINK_COPY.title}
        body={translateApiError(EXPIRED_PAYMENT_LINK_COPY.body, locale)}
        contact
      />
    );
  }
  if (!payable.ok && payable.reason === "unconfirmed") {
    return (
      <PaymentLinkMessage title={t.payment.unconfirmedTitle} body={t.payment.unconfirmedBody} />
    );
  }
  if (!payable.ok && payable.reason !== "in_progress") {
    return (
      <PaymentLinkMessage
        title={t.payment.unavailable}
        body={translateApiError(payable.error, locale)}
      />
    );
  }

  if (!booking.date || !booking.time) {
    return (
      <PaymentLinkMessage
        title={t.payment.unavailable}
        body={translateApiError("Bookingen mangler dato og tid.", locale)}
      />
    );
  }

  const membership = await lookupVfgMembership({
    email: booking.email,
    phone: booking.phone,
  });
  const priced = resolveCheckoutPrice({
    productId: "session",
    isVfgMember: isActiveVfgMember(membership),
  });
  const preview = membershipPreviewStatus(membership);
  const priceNote =
    preview === "member"
      ? t.booking.vfgMember
      : preview === "standard"
        ? t.booking.vfgStandard
        : t.booking.vfgUnverified;
  const view = publicPaymentPageView(
    booking,
    {
      amountOre: priced?.amountOre,
      priceNote,
    },
    locale
  );

  return (
    <section className="section-padding">
      <div className="container-custom">
        <BookingPaymentCard
          paymentToken={token}
          productName={view.productName}
          date={booking.date}
          time={booking.time}
          amountLabel={view.amountLabel}
          priceNote={view.priceNote}
          canceled={canceled}
          paymentsReady={isPaymentsReady()}
        />
      </div>
    </section>
  );
}

async function PaymentLinkMessage({
  title,
  body,
  contact = false,
}: {
  title: string;
  body: string;
  contact?: boolean;
}) {
  const t = getDictionary(await getRequestLocale());
  return (
    <section className="section-padding">
      <div className="container-custom">
        <div className="mx-auto max-w-xl rounded-2xl border border-sand bg-white p-8 text-center md:p-12">
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">{title}</h1>
          <p className="mt-4 text-ink/60">{body}</p>
          <Button href={contact ? "/kontakt" : "/booking"} className="mt-8">
            {contact ? t.payment.writeToMe : t.payment.toBooking}
          </Button>
        </div>
      </div>
    </section>
  );
}
