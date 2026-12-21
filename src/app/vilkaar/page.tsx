import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { pageSeo } from "@/lib/seo";
import { companyAddressLines } from "@/lib/commerce";
import { getTermsCopy } from "@/lib/legal";
import { getRequestLocale } from "@/lib/i18n/locale";
import { getDictionary, interpolate } from "@/lib/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  return pageSeo(
    "/vilkaar",
    {
      title: t.legalPages.termsTitle,
      description: t.legalPages.termsDescription,
    },
    locale
  );
}

export default async function TermsPage() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  const terms = getTermsCopy(locale);

  return (
    <>
      <PageHero
        eyebrow={t.legalPages.eyebrow}
        title={t.legalPages.termsTitle}
        description={t.legalPages.updated}
      />
      <AnimatedSection>
        <div className="container-custom max-w-3xl space-y-8 leading-relaxed text-ink/75">
          {t.legalPages.translationNote ? (
            <p className="rounded-2xl border border-sand bg-white px-5 py-4 text-sm text-ink/70">
              {t.legalPages.translationNote}
            </p>
          ) : null}
          <section>
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
              {t.legalPages.company}
            </h2>
            <p>
              {interpolate(t.legalPages.companyIntro, {
                name: terms.companyName,
                tradeName: terms.tradeName,
              })}
            </p>
            <p className="mt-3">
              {terms.companyName}
              <br />
              {terms.tradeName}
            </p>
            {terms.cvr ? <p className="mt-3">CVR: {terms.cvr}</p> : null}
            {terms.address ? (
              <p className="mt-3">
                {companyAddressLines(terms.address).map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            ) : null}
            <p className="mt-3">
              {t.common.email}: {terms.email}
              <br />
              {t.common.phone}: {terms.phone}
            </p>
            {locale === "en" ? null : (
              <p className="mt-3">
                {interpolate(t.legalPages.venueNote, {
                  venue: terms.trainingVenue,
                  address: terms.trainingAddress,
                })}
              </p>
            )}
          </section>
          <section>
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
              {t.legalPages.agreement}
            </h2>
            <p>{terms.inquiryNotAgreement}</p>
          </section>
          <section>
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
              {t.legalPages.prices}
            </h2>
            <p>{terms.prices}</p>
            {locale === "en" ? null : <p className="mt-3">{terms.memberPrice}</p>}
            <p className="mt-3">{terms.payment}</p>
          </section>
          <section>
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
              {t.legalPages.booking}
            </h2>
            <p>{terms.booking}</p>
          </section>
          <section>
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
              {t.legalPages.cancellation}
            </h2>
            <p>{terms.cancellation}</p>
            <p className="mt-3">{terms.lateCancel}</p>
          </section>
          {locale === "en" ? null : (
            <>
              <section>
                <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
                  {t.legalPages.noShow}
                </h2>
                <p>{terms.noShow}</p>
              </section>
              <section>
                <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
                  {t.legalPages.clip}
                </h2>
                <p>{terms.clipCard}</p>
                <p className="mt-3">{terms.clipExpiry}</p>
              </section>
            </>
          )}
          <section>
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
              {t.legalPages.refund}
            </h2>
            <p>{terms.refund}</p>
          </section>
          <section>
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
              {t.legalPages.withdrawal}
            </h2>
            <p>{terms.withdrawal}</p>
          </section>
          <section>
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
              {t.legalPages.online}
            </h2>
            <p>{terms.online}</p>
          </section>
          <section>
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
              {t.legalPages.duration}
            </h2>
            <p>{terms.sessionDuration}</p>
            <p className="mt-3">{terms.sessionNotAPromise}</p>
          </section>
          <section>
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
              {t.legalPages.health}
            </h2>
            <p>{terms.healthDisclaimer}</p>
            <p className="mt-3">{terms.liability}</p>
          </section>
          <section>
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
              {t.legalPages.contact}
            </h2>
            <p>
              {t.legalPages.contactBody}
              <br />
              {terms.email}
              <br />
              {terms.phone}
            </p>
          </section>
        </div>
      </AnimatedSection>
    </>
  );
}
