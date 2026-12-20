"use client";

import { useRef, useState } from "react";
import { CheckCircle, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { HealthConsentCheckbox } from "@/components/ui/HealthConsentCheckbox";
import { Honeypot } from "@/components/ui/Honeypot";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { LocaleLink } from "@/components/i18n/LocaleLink";
import { useI18n } from "@/components/i18n/LocaleProvider";
import { contactFormShowsSuccess } from "@/lib/contact-ui";
import { evaluateHealthConsent, HEALTH_CONSENT } from "@/lib/health-consent";
import { track } from "@/lib/track";
import { readErrorMessage } from "@/lib/validation";
import { localeHeaders, localizeClientError } from "@/lib/i18n/client-fetch";

export function ContactForm({ showHeading = true }: { showHeading?: boolean }) {
  const { locale, t } = useI18n();
  const healthHint = locale === "en" ? t.health.fieldHint : HEALTH_CONSENT.fieldHint;
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const submitLock = useRef(false);
  const [healthConsent, setHealthConsent] = useState<boolean>(HEALTH_CONSENT.defaultChecked);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    website: "",
  });

  if (submitted) {
    return (
      <AnimatedSection>
        <div className="container-custom max-w-xl py-8 text-center">
          <CheckCircle className="mx-auto mb-4 h-12 w-12 text-sage" />
          <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
            {t.contactForm.thanksTitle}
          </h2>
          <p className="mt-3 text-ink/65">
            {t.contactForm.thanksBody}
          </p>
        </div>
      </AnimatedSection>
    );
  }

  return (
    <AnimatedSection id="kontakt">
      <div className="container-custom max-w-2xl">
        {showHeading && (
          <SectionHeading
            eyebrow={t.contactForm.eyebrow}
            title={t.contactForm.title}
            description={t.contactForm.description}
          />
        )}
        <form
          className="relative space-y-5"
          aria-busy={submitting}
          onSubmit={async (event) => {
            event.preventDefault();
            if (submitLock.current) return;
            const healthGate = evaluateHealthConsent({
              texts: [formData.message],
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
              const response = await fetch("/api/contact", {
                method: "POST",
                headers: localeHeaders(locale, { "Content-Type": "application/json" }),
                body: JSON.stringify({ ...formData, healthConsent }),
              });
              if (!contactFormShowsSuccess(response.ok)) {
                submitLock.current = false;
                throw new Error(
                  localizeClientError(
                    await readErrorMessage(response, t.contactForm.sendFailed),
                    locale
                  )
                );
              }
              track("contact_submitted");
              setSubmitted(true);
            } catch (err) {
              submitLock.current = false;
              setError(
                err instanceof Error
                  ? localizeClientError(err.message, locale)
                  : t.common.somethingWrong
              );
            } finally {
              setSubmitting(false);
            }
          }}
        >
          <Honeypot
            value={formData.website}
            onChange={(value) => setFormData((prev) => ({ ...prev, website: value }))}
          />
          <div className="grid gap-5 md:grid-cols-2">
            <Field
              id="name"
              label={t.common.name}
              value={formData.name}
              onChange={(value) => setFormData((prev) => ({ ...prev, name: value }))}
            />
            <Field
              id="phone"
              label={t.common.phone}
              type="tel"
              value={formData.phone}
              onChange={(value) => setFormData((prev) => ({ ...prev, phone: value }))}
            />
          </div>
          <Field
            id="email"
            label={t.common.email}
            type="email"
            value={formData.email}
            onChange={(value) => setFormData((prev) => ({ ...prev, email: value }))}
          />
          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium text-ink">
              {t.contactForm.message}
            </label>
            <textarea
              id="message"
              required
              minLength={2}
              maxLength={2000}
              rows={5}
              value={formData.message}
              onChange={(event) =>
                setFormData((prev) => ({ ...prev, message: event.target.value }))
              }
              className="w-full resize-none rounded-xl border border-sand bg-white px-4 py-3 text-base outline-none ring-sage/40 placeholder:text-ink/35 focus:ring-2"
              placeholder={t.contactForm.placeholder}
              aria-describedby="message-hint"
            />
            <p id="message-hint" className="mt-1.5 text-sm text-ink/55" data-testid="health-field-hint">
              {healthHint}
            </p>
          </div>
          <HealthConsentCheckbox checked={healthConsent} onChange={setHealthConsent} />
          {error && (
            <p className="text-sm text-red-700" role="alert">
              {error}
            </p>
          )}
          <p className="text-sm text-ink/50">
            {t.contactForm.privacyBefore}{" "}
            <LocaleLink href="/privatliv" className="underline underline-offset-2 hover:text-ink">
              {t.contactForm.privacyLink}
            </LocaleLink>
            .
          </p>
          <Button type="submit" size="lg" disabled={submitting}>
            <Send className="h-4 w-4" />
            {submitting ? t.contactForm.sending : t.contactForm.send}
          </Button>
        </form>
      </div>
    </AnimatedSection>
  );
}
