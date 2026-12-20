"use client";

import { useEffect, useState } from "react";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import {
  customerOrderStatusLabel,
  paymentSuccessNextStep,
} from "@/lib/payment-result";
import { formatDate } from "@/lib/utils";
import { useI18n } from "@/components/i18n/LocaleProvider";
import { interpolate, localizeProduct } from "@/lib/i18n/dictionaries";
import { getProduct } from "@/lib/products";
import { localeHeaders, localizeClientError } from "@/lib/i18n/client-fetch";

type OrderView = {
  status: string;
  productName: string;
  productId?: string;
  amountLabel: string | null;
  date?: string | null;
  time?: string | null;
  remaining?: number | null;
  totalSessions?: number | null;
  accessToken?: string | null;
  paid?: boolean;
};

export function PaymentConfirmation({ sessionId }: { sessionId: string }) {
  const { locale, t } = useI18n();
  const [data, setData] = useState<OrderView | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setError(t.payment.notFound);
      return;
    }

    let cancelled = false;
    let attempts = 0;

    const load = async () => {
      try {
        const response = await fetch(
          `/api/orders/status?session_id=${encodeURIComponent(sessionId)}`,
          { headers: localeHeaders(locale) }
        );
        const json = (await response.json()) as OrderView & { error?: string };
        if (cancelled) return;
        if (!response.ok) {
          setError(
            json.error && !/session|stripe|order|id/i.test(json.error)
              ? localizeClientError(json.error, locale)
              : t.payment.statusFailed
          );
          return;
        }
        setData(json);
        attempts += 1;
        if (json.status !== "paid" && json.status !== "failed" && attempts < 15) {
          window.setTimeout(() => {
            void load();
          }, 2000);
        } else if (json.status !== "paid" && json.status !== "failed" && attempts >= 15) {
          setError(t.payment.pendingTooLong);
        }
      } catch {
        if (!cancelled) setError(t.payment.statusFailed);
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [locale, sessionId, t.payment.notFound, t.payment.pendingTooLong, t.payment.statusFailed]);

  if (error) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-sand bg-white p-8 text-center md:p-12">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
          {t.payment.couldNotConfirm}
        </h1>
        <p className="mt-4 text-ink/60">{error}</p>
        <p className="mt-3 text-sm text-ink/50">
          {t.payment.nothingPaidUntilConfirmed}
        </p>
        <Button href="/booking" className="mt-8">
          {t.payment.backToBooking}
        </Button>
      </div>
    );
  }

  if (!data || (data.status !== "paid" && data.status !== "failed")) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-sand bg-white p-8 text-center md:p-12">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
          {t.payment.confirming}
        </h1>
        <p className="mt-4 text-ink/60">
          {t.payment.waiting}
        </p>
      </div>
    );
  }

  if (data.status === "failed") {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-sand bg-white p-8 text-center md:p-12">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
          {t.payment.failedTitle}
        </h1>
        <p className="mt-4 text-ink/60">
          {t.payment.failedBody}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/booking">{t.payment.tryAgain}</Button>
          <Button href="/" variant="ghost">
            {t.booking.backHome}
          </Button>
        </div>
      </div>
    );
  }

  const hasClipCard = Boolean(data.totalSessions != null && data.totalSessions > 1);
  const nextStep = paymentSuccessNextStep(
    {
      productId: data.productId,
      hasClipCard,
      hasTimeslot: Boolean(data.date && data.time),
    },
    locale
  );
  const product = data.productId ? getProduct(data.productId) : undefined;
  const productName = product ? localizeProduct(product, locale).name : data.productName;

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-sand bg-white p-8 text-center md:p-12">
      <CheckCircle className="mx-auto mb-5 h-12 w-12 text-sage" />
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
        {t.payment.receivedTitle}
      </h1>
      <p className="mt-3 text-ink/60">{t.payment.receivedBody}</p>
      <dl className="mt-8 space-y-3 text-left text-sm">
        <Row label={t.booking.service} value={productName} />
        {data.amountLabel ? <Row label={t.booking.price} value={data.amountLabel} /> : null}
        <Row label={t.payment.status} value={customerOrderStatusLabel(data.status, locale)} />
        {data.date && data.time ? (
          <>
            <Row label={t.booking.date} value={formatDate(data.date, locale)} />
            <Row label={t.booking.time} value={data.time} />
          </>
        ) : null}
        {hasClipCard ? (
          <>
            <Row
              label={t.payment.pack}
              value={interpolate(t.payment.sessionsCount, { count: data.totalSessions ?? 0 })}
            />
            <Row
              label={t.payment.clipsLeft}
              value={interpolate(t.payment.sessionsCount, {
                count: data.remaining ?? data.totalSessions ?? 0,
              })}
            />
          </>
        ) : null}
      </dl>
      <p className="mt-6 text-left text-sm text-ink/65">{nextStep}</p>
      {data.accessToken ? (
        <Button href={`/booking?klip=${data.accessToken}`} className="mt-8">
          {t.payment.bookSession}
        </Button>
      ) : (
        <Button href="/" className="mt-8">
          {t.booking.backHome}
        </Button>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-sand pb-3 last:border-0 last:pb-0">
      <dt className="text-ink/45">{label}</dt>
      <dd className="text-right font-medium text-ink">{value}</dd>
    </div>
  );
}
