"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { HealthConsentCheckbox } from "@/components/ui/HealthConsentCheckbox";
import { Honeypot } from "@/components/ui/Honeypot";
import { ProductPrice } from "@/components/sections/ProductPrice";
import {
  getCalendarDays,
  getSlotsForDate,
  isBookableDate,
  monthTitle,
  toIsoDate,
} from "@/lib/availability";
import { EARLY_PERFORMANCE_CONSENT } from "@/lib/early-performance";
import { evaluateHealthConsent, HEALTH_CONSENT } from "@/lib/health-consent";
import { hasVfgMemberPrice } from "@/lib/checkout-price";
import {
  getProduct,
  requiresTimeslot,
  startsCheckoutFromPublicForm,
  type Product,
} from "@/lib/products";
import { track } from "@/lib/track";
import { cn, formatDate, formatPrice, priceLabel } from "@/lib/utils";
import { isValidEmail, readErrorMessage } from "@/lib/validation";
import { type VfgPricePreview } from "@/lib/vfg-membership";
import { useI18n } from "@/components/i18n/LocaleProvider";
import { LocaleLink } from "@/components/i18n/LocaleLink";
import { interpolate, localizeProduct } from "@/lib/i18n/dictionaries";
import { localeHeaders, localizeClientError } from "@/lib/i18n/client-fetch";
import { catalogForLocale, isEnglishOnlineOnly } from "@/lib/i18n/catalog";

type FormState = {
  name: string;
  email: string;
  phone: string;
  goal: string;
  notes: string;
  website: string;
  birthYear: string;
};

type StepId = "product" | "date" | "time" | "details";

const emptyForm: FormState = {
  name: "",
  email: "",
  phone: "",
  goal: "",
  notes: "",
  website: "",
  birthYear: "",
};

function stepsForProduct(product?: Product, clipMode = false): StepId[] {
  if (clipMode) return ["date", "time", "details"];
  if (product && !requiresTimeslot(product)) {
    return ["product", "details"];
  }
  return ["product", "date", "time", "details"];
}

type ClipInfo = {
  remaining: number;
  totalSessions: number;
  status: string;
  name: string;
};

function bookingPriceLabel(
  product: Product,
  preview: VfgPricePreview | null,
  locale: "da" | "en"
) {
  if (preview === "member" && product.memberPrice != null) {
    return formatPrice(product.memberPrice, locale) ?? priceLabel(product, locale);
  }
  return priceLabel(product, locale);
}

export function BookingWizard({
  initialProductId,
  clipToken,
  paymentsEnabled = false,
  collectBirthYear = false,
}: {
  initialProductId?: string;
  clipToken?: string;
  paymentsEnabled?: boolean;
  collectBirthYear?: boolean;
}) {
  const { locale, t } = useI18n();
  const onlineOnly = isEnglishOnlineOnly(locale);
  const visibleCatalog = catalogForLocale(locale);
  const requestedProduct = initialProductId ? getProduct(initialProductId) : undefined;
  const rawInitial =
    onlineOnly && requestedProduct?.id !== "online"
      ? getProduct("online")
      : requestedProduct ?? (onlineOnly ? getProduct("online") : undefined);
  const initialProduct = rawInitial ? localizeProduct(rawInitial, locale) : undefined;
  const localizedProducts = visibleCatalog.map((item) => localizeProduct(item, locale));
  const stepCopy: Record<StepId, string> = t.booking.steps;
  const healthHint = locale === "en" ? t.health.fieldHint : HEALTH_CONSENT.fieldHint;
  const [product, setProduct] = useState<Product | undefined>(initialProduct);
  const [clipMode] = useState(Boolean(clipToken));
  const [clipInfo, setClipInfo] = useState<ClipInfo | null>(null);
  const [clipLookupEmail, setClipLookupEmail] = useState("");
  const [clipLookupDone, setClipLookupDone] = useState(false);
  const [step, setStep] = useState(clipToken ? 0 : initialProduct ? 1 : 0);
  const [cursor, setCursor] = useState(() => {
    const now = new Date();
    return { year: now.getFullYear(), month: now.getMonth() };
  });
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [takenTimes, setTakenTimes] = useState<string[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [doneRemaining, setDoneRemaining] = useState<number | null>(null);
  const [earlyPerformanceRequested, setEarlyPerformanceRequested] = useState<boolean>(
    EARLY_PERFORMANCE_CONSENT.defaultChecked
  );
  const [healthConsent, setHealthConsent] = useState<boolean>(HEALTH_CONSENT.defaultChecked);
  const [vfgPreview, setVfgPreview] = useState<VfgPricePreview | null>(null);
  const submitLock = useRef(false);

  const steps = stepsForProduct(product, clipMode);
  const currentStep = steps[step] ?? (clipMode ? "date" : "product");
  const needsTimeslot = clipMode || (product ? requiresTimeslot(product) : true);
  const payNow = Boolean(
    paymentsEnabled && product && startsCheckoutFromPublicForm(product) && !clipMode
  );
  const isInquiry = Boolean(product?.bookingType === "inquiry" && !payNow);
  const isPackInquiry = Boolean(product?.bookingType === "pack" && !payNow && !clipMode);
  const isSessionInquiry = Boolean(product?.bookingType === "session" && !payNow && !clipMode);
  const isOpenInquiry = isInquiry || isPackInquiry || isSessionInquiry;

  const days = useMemo(
    () => getCalendarDays(cursor.year, cursor.month),
    [cursor.year, cursor.month]
  );
  const slots = selectedDate ? getSlotsForDate(selectedDate) : [];

  useEffect(() => {
    track("booking_started");
  }, []);

  useEffect(() => {
    if (!clipToken) return;
    fetch(`/api/clip-cards/book?token=${encodeURIComponent(clipToken)}`)
      .then((response) => response.json())
      .then((data: ClipInfo & { error?: string }) => {
        if (data.error) {
          setError(localizeClientError(data.error, locale));
          return;
        }
        setClipInfo(data);
        setForm((prev) => ({ ...prev, name: data.name, goal: t.booking.clipGoal }));
      })
      .catch(() => setError(t.booking.clipLoadFailed));
  }, [clipToken, locale, t.booking.clipGoal, t.booking.clipLoadFailed]);

  useEffect(() => {
    if (clipMode || !product || !hasVfgMemberPrice(product.id)) {
      setVfgPreview(null);
      return;
    }
    const email = form.email.trim();
    if (!isValidEmail(email)) {
      setVfgPreview(null);
      return;
    }

    const handle = window.setTimeout(() => {
      void fetch("/api/vfg-membership/lookup", {
        method: "POST",
        headers: localeHeaders(locale, { "Content-Type": "application/json" }),
        body: JSON.stringify({
          email,
          phone: form.phone,
          productId: product.id,
          website: form.website,
        }),
      })
        .then((response) => (response.ok ? response.json() : null))
        .then((data: { preview?: VfgPricePreview } | null) => {
          if (data?.preview === "member" || data?.preview === "standard" || data?.preview === "unverified") {
            setVfgPreview(data.preview);
          } else {
            setVfgPreview("unverified");
          }
        })
        .catch(() => setVfgPreview("unverified"));
    }, 400);

    return () => window.clearTimeout(handle);
  }, [clipMode, form.email, form.phone, form.website, locale, product]);

  useEffect(() => {
    if (!selectedDate) return;
    const iso = toIsoDate(selectedDate);
    fetch(`/api/bookings?date=${iso}`)
      .then((response) => response.json())
      .then((data: { times?: string[] }) => setTakenTimes(data.times ?? []))
      .catch(() => setTakenTimes([]));
  }, [selectedDate]);

  const submit = async () => {
    if (submitLock.current) return;
    if (needsTimeslot && (!selectedDate || !selectedTime)) return;
    if (!clipMode && !product) return;
    if (payNow && !earlyPerformanceRequested) {
      setError(t.booking.earlyPerformanceRequired);
      return;
    }
    const healthGate = evaluateHealthConsent({
      texts: clipMode ? [form.notes] : [form.goal, form.notes],
      consent: healthConsent,
      locale,
    });
    if (!healthGate.ok) {
      setError(healthGate.error);
      return;
    }
    submitLock.current = true;
    setSubmitting(true);
    setError(null);

    try {
      if (clipMode && clipToken) {
        const response = await fetch("/api/clip-cards/book", {
          method: "POST",
          headers: localeHeaders(locale, { "Content-Type": "application/json" }),
          body: JSON.stringify({
            token: clipToken,
            website: form.website,
            notes: form.notes,
            healthConsent,
            ...(selectedDate && selectedTime
              ? { date: toIsoDate(selectedDate), time: selectedTime }
              : {}),
          }),
        });
        if (!response.ok) {
          submitLock.current = false;
          throw new Error(
            localizeClientError(await readErrorMessage(response, t.booking.createFailed), locale)
          );
        }
        const data = (await response.json()) as { remaining?: number };
        setDoneRemaining(data.remaining ?? null);
        track("booking_completed", { productId: "clip" });
        setDone(true);
        return;
      }

      const endpoint = payNow ? "/api/checkout" : "/api/bookings";
      const response = await fetch(endpoint, {
        method: "POST",
          headers: localeHeaders(locale, { "Content-Type": "application/json" }),
          body: JSON.stringify({
          productId: product?.id,
          locale,
          earlyPerformanceRequested: payNow ? earlyPerformanceRequested : undefined,
          healthConsent,
          ...form,
          birthYear: collectBirthYear && form.birthYear ? Number(form.birthYear) : undefined,
          ...(needsTimeslot && selectedDate && selectedTime
            ? { date: toIsoDate(selectedDate), time: selectedTime }
            : {}),
        }),
      });
      if (!response.ok) {
        submitLock.current = false;
        throw new Error(
          localizeClientError(await readErrorMessage(response, t.booking.createFailed), locale)
        );
      }
      const data = (await response.json()) as { url?: string };
      if (payNow && data.url) {
        window.location.href = data.url;
        return;
      }
      track("booking_completed", { productId: product?.id });
      setDone(true);
    } catch (err) {
      submitLock.current = false;
      setError(
        err instanceof Error ? localizeClientError(err.message, locale) : t.common.somethingWrong
      );
    } finally {
      setSubmitting(false);
    }
  };

  const lookupClip = async () => {
    setError(null);
    setClipLookupDone(false);
    try {
      const response = await fetch("/api/clip-cards/lookup", {
        method: "POST",
        headers: localeHeaders(locale, { "Content-Type": "application/json" }),
        body: JSON.stringify({ email: clipLookupEmail, website: form.website }),
      });
      if (!response.ok) {
        throw new Error(
          localizeClientError(await readErrorMessage(response, t.booking.lookupFailed), locale)
        );
      }
      setClipLookupDone(true);
    } catch (err) {
      setError(
        err instanceof Error ? localizeClientError(err.message, locale) : t.common.somethingWrong
      );
    }
  };

  if (done && (product || clipMode)) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-sand bg-white p-8 text-center md:p-12">
        <CheckCircle className="mx-auto mb-5 h-12 w-12 text-sage" />
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
          {clipMode
            ? t.booking.doneClip
            : isOpenInquiry
              ? t.booking.doneInquiry
              : t.booking.doneBooking}
        </h2>
        <dl className="mt-8 space-y-3 text-left text-sm">
          <SummaryRow
            label={t.booking.service}
            value={clipMode ? t.booking.clipService : product?.name ?? ""}
          />
          {!clipMode && product ? (
            <SummaryRow label={t.booking.price} value={bookingPriceLabel(product, vfgPreview, locale)} />
          ) : null}
          {clipMode && doneRemaining != null ? (
            <SummaryRow
              label={t.booking.balance}
              value={interpolate(t.booking.remaining, { count: doneRemaining })}
            />
          ) : null}
          {isInquiry && !clipMode ? (
            <SummaryRow label={t.booking.start} value={t.booking.toBeAgreed} />
          ) : selectedDate && selectedTime ? (
            <>
              <SummaryRow label={t.booking.date} value={formatDate(toIsoDate(selectedDate), locale)} />
              <SummaryRow label={t.booking.time} value={selectedTime} />
            </>
          ) : null}
        </dl>
        <p className="mt-6 text-ink/60">
          {clipMode
            ? t.booking.clipBookedBody
            : isInquiry
              ? t.booking.inquiryDoneBody
              : isPackInquiry
                ? t.booking.packInquiryDoneBody
                : t.booking.sessionInquiryDoneBody}
        </p>
        <Button href="/" className="mt-8">
          {t.booking.backHome}
        </Button>
      </div>
    );
  }

  const canShowDetails =
    clipMode || (Boolean(product) && (!needsTimeslot || (selectedDate && selectedTime)));

  return (
    <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[1fr_280px]">
      <div>
        <p className="mb-3 text-sm text-ink/55">
          {interpolate(t.booking.stepOf, {
            current: step + 1,
            total: steps.length,
            label: stepCopy[currentStep],
          })}
        </p>
        <ol
          className={cn(
            "mb-8 grid gap-2",
            steps.length === 2 ? "grid-cols-2" : steps.length === 3 ? "grid-cols-3" : "grid-cols-4"
          )}
          aria-label={t.booking.stepsAria}
        >
          {steps.map((id, index) => (
            <li
              key={id}
              aria-current={step === index ? "step" : undefined}
              className={cn(
                "truncate rounded-full px-2 py-2 text-center text-[11px] font-medium sm:text-sm",
                step === index
                  ? "bg-ink text-cream"
                  : step > index
                    ? "bg-sand text-ink"
                    : "bg-sand/50 text-ink/40"
              )}
            >
              {index + 1}. {stepCopy[id]}
            </li>
          ))}
        </ol>

        {clipMode && clipInfo && (
          <p className="mb-6 rounded-xl bg-sand px-4 py-3 text-sm text-ink/70">
            {interpolate(t.booking.remaining, { count: clipInfo.remaining })}
          </p>
        )}

        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {currentStep === "product" && (
              <div className="grid gap-3">
                {localizedProducts.map((item) => {
                  const label = priceLabel(item, locale);
                  const showTagline = label !== item.tagline;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setProduct(item);
                        setSelectedDate(null);
                        setSelectedTime(null);
                        setEarlyPerformanceRequested(EARLY_PERFORMANCE_CONSENT.defaultChecked);
                        setError(null);
                        setStep(1);
                      }}
                      className={cn(
                        "flex min-h-16 w-full flex-col gap-3 rounded-2xl border bg-white p-5 text-left transition-colors hover:border-ink sm:flex-row sm:items-start sm:justify-between sm:gap-4",
                        product?.id === item.id ? "border-ink" : "border-sand"
                      )}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/40">
                          {item.label}
                        </p>
                        <p className="mt-1 font-display text-xl font-semibold tracking-tight text-ink">
                          {item.name}
                        </p>
                        <p className="mt-1 text-sm text-ink/70">{item.fits}</p>
                        {showTagline && (
                          <p className="mt-1 text-sm text-ink/50">{item.tagline}</p>
                        )}
                      </div>
                      <ProductPrice
                        product={item}
                        size="compact"
                        className="sm:shrink-0 sm:text-right"
                      />
                    </button>
                  );
                })}
                {onlineOnly ? null : (
                  <ClipLookup
                    email={clipLookupEmail}
                    onEmail={setClipLookupEmail}
                    onSubmit={() => void lookupClip()}
                    done={clipLookupDone}
                    error={error}
                    honeypot={form.website}
                    onHoneypot={(value) => setForm((prev) => ({ ...prev, website: value }))}
                  />
                )}
              </div>
            )}

            {currentStep === "date" && (
              <div className="rounded-2xl border border-sand bg-white p-5 md:p-8">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                  {t.booking.chooseDate}
                </h3>
                <div className="mt-6 flex items-center justify-between">
                  <button
                    type="button"
                    className="min-h-11 min-w-11 rounded-xl px-3 hover:bg-sand"
                    onClick={() =>
                      setCursor((prev) =>
                        prev.month === 0
                          ? { year: prev.year - 1, month: 11 }
                          : { year: prev.year, month: prev.month - 1 }
                      )
                    }
                    aria-label={t.booking.prevMonth}
                  >
                    ←
                  </button>
                  <p className="font-medium capitalize">{monthTitle(cursor.year, cursor.month, locale)}</p>
                  <button
                    type="button"
                    className="min-h-11 min-w-11 rounded-xl px-3 hover:bg-sand"
                    onClick={() =>
                      setCursor((prev) =>
                        prev.month === 11
                          ? { year: prev.year + 1, month: 0 }
                          : { year: prev.year, month: prev.month + 1 }
                      )
                    }
                    aria-label={t.booking.nextMonth}
                  >
                    →
                  </button>
                </div>
                <div className="mt-4 grid grid-cols-7 gap-1 text-center text-xs font-medium text-ink/40">
                  {t.booking.weekdays.map((label) => (
                    <div key={label} className="py-2">
                      {label}
                    </div>
                  ))}
                  {days.map((day, index) => {
                    if (!day) return <div key={`empty-${index}`} />;
                    const bookable = isBookableDate(day);
                    const selected = selectedDate && toIsoDate(day) === toIsoDate(selectedDate);
                    const iso = toIsoDate(day);
                    return (
                      <button
                        key={iso}
                        type="button"
                        disabled={!bookable}
                        aria-label={`${day.getDate()}. ${monthTitle(cursor.year, cursor.month, locale)}${bookable ? "" : `, ${t.booking.notAvailable}`}`}
                        aria-pressed={Boolean(selected)}
                        onClick={() => {
                          setSelectedDate(day);
                          setSelectedTime(null);
                        }}
                        className={cn(
                          "flex min-h-11 items-center justify-center rounded-xl text-sm",
                          !bookable && "cursor-not-allowed text-ink/20",
                          bookable && !selected && "hover:bg-sand",
                          selected && "bg-ink text-cream"
                        )}
                      >
                        {day.getDate()}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-8 flex flex-wrap gap-3">
                  {!clipMode && (
                    <Button variant="ghost" onClick={() => setStep(0)}>
                      <ArrowLeft className="h-4 w-4" /> {t.booking.back}
                    </Button>
                  )}
                  <Button disabled={!selectedDate} onClick={() => setStep(clipMode ? 1 : 2)}>
                    {t.booking.continue} <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {currentStep === "time" && selectedDate && (
              <div className="rounded-2xl border border-sand bg-white p-5 md:p-8">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                  {t.booking.chooseTime}
                </h3>
                <p className="mt-1 text-ink/55">{formatDate(toIsoDate(selectedDate), locale)}</p>
                <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {slots.map((slot) => {
                    const taken = takenTimes.includes(slot);
                    return (
                      <button
                        key={slot}
                        type="button"
                        disabled={taken}
                        aria-pressed={selectedTime === slot}
                        aria-label={taken ? `${slot}, ${t.booking.taken}` : slot}
                        onClick={() => setSelectedTime(slot)}
                        className={cn(
                          "min-h-12 rounded-xl border text-sm font-medium",
                          taken && "cursor-not-allowed border-sand text-ink/25 line-through",
                          !taken && selectedTime === slot && "border-ink bg-ink text-cream",
                          !taken && selectedTime !== slot && "border-sand hover:border-ink"
                        )}
                      >
                        {slot}
                      </button>
                    );
                  })}
                </div>
                {slots.length > 0 && slots.every((slot) => takenTimes.includes(slot)) && (
                  <p className="mt-4 text-sm text-ink/55">
                    {t.booking.allTaken}
                  </p>
                )}
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button variant="ghost" onClick={() => setStep(clipMode ? 0 : 1)}>
                    <ArrowLeft className="h-4 w-4" /> {t.booking.back}
                  </Button>
                  <Button disabled={!selectedTime} onClick={() => setStep(clipMode ? 2 : 3)}>
                    {t.booking.continue} <ArrowRight className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            )}

            {currentStep === "details" && canShowDetails && (product || clipMode) && (
              <div className="rounded-2xl border border-sand bg-white p-5 md:p-8">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">
                  {clipMode ? t.booking.confirmBooking : t.booking.yourDetails}
                </h3>
                {isInquiry && (
                  <p className="mt-2 text-sm leading-relaxed text-ink/55">
                    {t.booking.inquiryOnline}
                  </p>
                )}
                {isPackInquiry && (
                  <p className="mt-2 text-sm leading-relaxed text-ink/55">
                    {t.booking.inquiryPack}
                  </p>
                )}
                {isSessionInquiry && (
                  <p className="mt-2 text-sm leading-relaxed text-ink/55">
                    {t.booking.inquirySession}
                  </p>
                )}
                {clipMode && (
                  <p className="mt-2 text-sm leading-relaxed text-ink/55">
                    {t.booking.clipConfirm}{" "}
                    {clipInfo ? interpolate(t.booking.clipRemainingNow, { count: clipInfo.remaining }) : null}
                  </p>
                )}
                <form
                  className="relative mt-6 space-y-4"
                  aria-busy={submitting}
                  onSubmit={(event) => {
                    event.preventDefault();
                    void submit();
                  }}
                >
                  <Honeypot
                    value={form.website}
                    onChange={(value) => setForm((prev) => ({ ...prev, website: value }))}
                  />
                  {!clipMode && (
                    <>
                      <div className="grid gap-4 md:grid-cols-2">
                        <Field
                          id="name"
                          label={t.common.name}
                          value={form.name}
                          onChange={(value) => setForm((prev) => ({ ...prev, name: value }))}
                        />
                        <Field
                          id="phone"
                          label={t.common.phone}
                          type="tel"
                          value={form.phone}
                          onChange={(value) => setForm((prev) => ({ ...prev, phone: value }))}
                        />
                      </div>
                      <Field
                        id="email"
                        label={t.common.email}
                        type="email"
                        value={form.email}
                        onChange={(value) => setForm((prev) => ({ ...prev, email: value }))}
                      />
                      {vfgPreview ? (
                        <p className="text-sm text-ink/55" data-testid="vfg-price-preview">
                          {vfgPreview === "member"
                            ? t.booking.vfgMember
                            : vfgPreview === "standard"
                              ? t.booking.vfgStandard
                              : t.booking.vfgUnverified}
                        </p>
                      ) : null}
                      <Field
                        id="goal"
                        label={t.booking.goal}
                        value={form.goal}
                        onChange={(value) => setForm((prev) => ({ ...prev, goal: value }))}
                        placeholder={t.booking.goalPlaceholder}
                        maxLength={200}
                        hint={healthHint}
                      />
                      {collectBirthYear && payNow && (
                        <Field
                          id="birthYear"
                          label={t.booking.birthYear}
                          value={form.birthYear}
                          onChange={(value) => setForm((prev) => ({ ...prev, birthYear: value }))}
                          placeholder={t.booking.birthYearPlaceholder}
                        />
                      )}
                    </>
                  )}
                  <div>
                    <label htmlFor="booking-notes" className="mb-2 block text-sm font-medium text-ink">
                      {t.booking.notes}
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={4}
                      maxLength={2000}
                      value={form.notes}
                      onChange={(event) =>
                        setForm((prev) => ({ ...prev, notes: event.target.value }))
                      }
                      className="w-full resize-none rounded-xl border border-sand px-4 py-3 outline-none ring-sage/40 focus:ring-2"
                      placeholder={t.booking.notesPlaceholder}
                      aria-describedby="booking-notes-hint"
                    />
                    <p id="booking-notes-hint" className="mt-1.5 text-sm text-ink/55" data-testid="health-field-hint">
                      {healthHint}
                    </p>
                  </div>
                  <HealthConsentCheckbox checked={healthConsent} onChange={setHealthConsent} />
                  {error && (
                    <p className="text-sm text-red-700" role="alert">
                      {error}
                    </p>
                  )}
                  {payNow ? (
                    <EarlyPerformanceConsent
                      checked={earlyPerformanceRequested}
                      onChange={setEarlyPerformanceRequested}
                    />
                  ) : null}
                  {payNow || clipMode ? (
                    <PolicyNote />
                  ) : (
                    <p className="text-sm text-ink/50">
                      {t.booking.inquiryLegal}
                    </p>
                  )}
                  <LegalLinks />
                  <div className="flex flex-wrap gap-3">
                    {onlineOnly && !clipMode ? null : (
                      <Button variant="ghost" type="button" onClick={() => setStep(step - 1)}>
                        <ArrowLeft className="h-4 w-4" /> {t.booking.back}
                      </Button>
                    )}
                    <Button type="submit" disabled={submitting}>
                      <Check className="h-4 w-4" />
                      {submitting
                        ? payNow
                          ? t.booking.goingToPayment
                          : clipMode
                            ? t.booking.bookingNow
                            : isOpenInquiry
                              ? t.booking.sending
                              : t.booking.bookingNow
                        : payNow
                          ? t.booking.goToPayment
                          : clipMode
                            ? t.booking.confirmClip
                            : isOpenInquiry
                              ? t.booking.sendInquiry
                              : t.booking.confirm}
                    </Button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <aside className="h-fit rounded-2xl border border-sand bg-white p-5 lg:sticky lg:top-24">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-ink/40">
          {clipMode || isPackInquiry
            ? t.booking.asideClip
            : isInquiry
              ? t.booking.asideStart
              : isSessionInquiry
                ? t.booking.asideInquiry
                : t.booking.asideBooking}
        </p>
        <dl className="mt-4 space-y-3 text-sm">
          <SummaryRow
            label={t.booking.service}
            value={clipMode ? t.booking.clipServiceShort : product?.name ?? t.booking.notSelected}
          />
          {!clipMode && (
            <SummaryRow
              label={t.booking.price}
              value={product ? bookingPriceLabel(product, vfgPreview, locale) : "—"}
            />
          )}
          {clipInfo && (
            <SummaryRow
              label={t.booking.balance}
              value={interpolate(t.booking.remaining, { count: clipInfo.remaining })}
            />
          )}
          {isInquiry && !clipMode ? (
            <SummaryRow label={t.booking.start} value={t.booking.toBeAgreed} />
          ) : needsTimeslot ? (
            <>
              <SummaryRow
                label={t.booking.date}
                value={selectedDate ? formatDate(toIsoDate(selectedDate), locale) : t.booking.notSelected}
              />
              <SummaryRow label={t.booking.time} value={selectedTime ?? t.booking.notSelected} />
            </>
          ) : (
            <SummaryRow
              label={t.booking.times}
              value={payNow ? t.booking.timesAfterPurchase : t.booking.timesWhenActive}
            />
          )}
        </dl>
      </aside>
    </div>
  );
}

function LegalLinks() {
  const { t } = useI18n();
  return (
    <p className="text-sm text-ink/50">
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
  );
}

function EarlyPerformanceConsent({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  const { locale, t } = useI18n();
  const copy = locale === "en" ? t.earlyPerformance : EARLY_PERFORMANCE_CONSENT;
  return (
    <div className="rounded-xl border border-sand bg-sand/40 p-4">
      <label className="flex items-start gap-3 text-sm text-ink/80">
        <input
          type="checkbox"
          checked={checked}
          onChange={(event) => onChange(event.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 rounded border-sand"
          data-testid="early-performance-consent"
        />
        <span>
          <span className="font-medium text-ink">{copy.checkboxLabel}</span>
          <span className="mt-1 block text-ink/55">{copy.help}</span>
        </span>
      </label>
    </div>
  );
}

function PolicyNote() {
  const { t } = useI18n();
  return (
    <div className="space-y-2 text-sm text-ink/55">
      <p>{t.session.copy}</p>
      <p>{t.session.notAPromise}</p>
      <p>{t.booking.cancelRule}</p>
    </div>
  );
}

function ClipLookup({
  email,
  onEmail,
  onSubmit,
  done,
  error,
  honeypot,
  onHoneypot,
}: {
  email: string;
  onEmail: (value: string) => void;
  onSubmit: () => void;
  done: boolean;
  error: string | null;
  honeypot: string;
  onHoneypot: (value: string) => void;
}) {
  const { t } = useI18n();
  const inputId = "clip-lookup-email";
  const errorId = "clip-lookup-error";
  const statusId = "clip-lookup-status";
  const describedBy = [
    error ? errorId : null,
    done && !error ? statusId : null,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <form
      className="relative mt-4 rounded-2xl border border-sand bg-white p-5"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
    >
      <Honeypot value={honeypot} onChange={onHoneypot} />
      <p className="font-medium text-ink">{t.booking.clipLookupTitle}</p>
      <p className="mt-1 text-sm text-ink/55">
        {t.booking.clipLookupBody}
      </p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-end">
        <div className="min-w-0 flex-1">
          <label htmlFor={inputId} className="mb-2 block text-sm font-medium text-ink">
            {t.common.email}
          </label>
          <input
            id={inputId}
            name={inputId}
            type="email"
            required
            value={email}
            autoComplete="email"
            inputMode="email"
            autoCapitalize="none"
            autoCorrect="off"
            aria-required
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy || undefined}
            onChange={(event) => onEmail(event.target.value)}
            placeholder={t.booking.clipLookupPlaceholder}
            className="min-h-12 w-full rounded-xl border border-sand px-4 outline-none ring-sage/40 focus:ring-2"
          />
        </div>
        <Button type="submit">{t.booking.clipLookupSend}</Button>
      </div>
      {error ? (
        <p id={errorId} className="mt-3 text-sm text-red-700" role="alert">
          {error}
        </p>
      ) : null}
      {done && !error ? (
        <p id={statusId} className="mt-3 text-sm text-ink/60" role="status">
          {t.booking.clipLookupDone}
        </p>
      ) : null}
    </form>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-sand pb-3 last:border-0 last:pb-0">
      <dt className="text-ink/45">{label}</dt>
      <dd className="text-right font-medium text-ink">{value}</dd>
    </div>
  );
}
