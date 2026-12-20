"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { PaymentCanceledBanner } from "@/components/booking/PaymentCanceledBanner";
import { EARLY_PERFORMANCE_CONSENT } from "@/lib/early-performance";
import { formatDate } from "@/lib/utils";
import { readErrorMessage } from "@/lib/validation";
import { LocaleLink } from "@/components/i18n/LocaleLink";
import { useI18n } from "@/components/i18n/LocaleProvider";
import { interpolate } from "@/lib/i18n/dictionaries";
import { localeHeaders, localizeClientError } from "@/lib/i18n/client-fetch";

export function BookingPaymentCard({
  paymentToken,
  productName,
  date,
  time,
  amountLabel,
  priceNote,
  canceled = false,
  paymentsReady = false,
}: {
  paymentToken: string;
  productName: string;
  date: string;
  time: string;
  amountLabel: string;
  priceNote?: string | null;
  canceled?: boolean;
  paymentsReady?: boolean;
}) {
  const { locale, t } = useI18n();
  const earlyCopy = locale === "en" ? t.earlyPerformance : EARLY_PERFORMANCE_CONSENT;
  const [earlyPerformanceRequested, setEarlyPerformanceRequested] = useState<boolean>(
    EARLY_PERFORMANCE_CONSENT.defaultChecked
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pay = async () => {
    if (!earlyPerformanceRequested) {
      setError(t.booking.earlyPerformanceRequired);
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: localeHeaders(locale, { "Content-Type": "application/json" }),
        body: JSON.stringify({
          productId: "session",
          paymentToken,
          earlyPerformanceRequested,
          locale,
        }),
      });
      if (!response.ok) {
        throw new Error(
          localizeClientError(await readErrorMessage(response, t.payment.startFailed), locale)
        );
      }
      const data = (await response.json()) as { url?: string };
      if (!data.url) {
        throw new Error(t.payment.startFailed);
      }
      window.location.href = data.url;
    } catch (err) {
      setError(
        err instanceof Error ? localizeClientError(err.message, locale) : t.common.somethingWrong
      );
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-sand bg-white p-8 md:p-12">
      {canceled ? <PaymentCanceledBanner productId="session" /> : null}
      <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
        {t.payment.paySessionTitle}
      </h1>
      <p className="mt-3 text-ink/60">
        {t.payment.paySessionBody}
      </p>
      <dl className="mt-8 space-y-3 text-sm">
        <Row label={t.booking.service} value={productName} />
        <Row label={t.booking.date} value={formatDate(date, locale)} />
        <Row label={t.booking.time} value={time} />
        <Row label={t.booking.price} value={amountLabel} />
      </dl>
      {priceNote ? <p className="mt-3 text-sm text-ink/55">{priceNote}</p> : null}
      <div className="mt-6 space-y-2 text-sm text-ink/55">
        <p>{t.session.copy}</p>
        <p>{t.payment.cancelRulePaid}</p>
      </div>
      <div className="mt-6 rounded-xl border border-sand bg-sand/40 p-4">
        <label className="flex items-start gap-3 text-sm text-ink/80">
          <input
            type="checkbox"
            checked={earlyPerformanceRequested}
            onChange={(event) => setEarlyPerformanceRequested(event.target.checked)}
            className="mt-1 h-4 w-4 shrink-0 rounded border-sand"
            data-testid="early-performance-consent"
          />
          <span>
            <span className="font-medium text-ink">{earlyCopy.checkboxLabel}</span>
            <span className="mt-1 block text-ink/55">{earlyCopy.help}</span>
          </span>
        </label>
      </div>
      {error ? (
        <p className="mt-4 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}
      {!paymentsReady ? (
        <p className="mt-4 text-sm text-ink/55">
          {t.payment.paymentsOff}
        </p>
      ) : null}
      <p className="mt-4 text-sm text-ink/50">
        {t.booking.read}{" "}
        <LocaleLink href="/privatliv" className="underline underline-offset-2 hover:text-ink">
          {t.booking.privacy}
        </LocaleLink>{" "}
        {t.booking.and}{" "}
        <LocaleLink href="/vilkaar" className="underline underline-offset-2 hover:text-ink">
          {t.booking.terms}
        </LocaleLink>
        .
      </p>
      <Button className="mt-8 w-full" onClick={() => void pay()} disabled={submitting}>
        {submitting ? t.booking.goingToPayment : interpolate(t.payment.payAmount, { amount: amountLabel })}
      </Button>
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
