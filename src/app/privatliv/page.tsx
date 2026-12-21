import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { pageSeo } from "@/lib/seo";
import { companyAddressLines } from "@/lib/commerce";
import { getPrivacyCopy } from "@/lib/legal";
import { getRequestLocale } from "@/lib/i18n/locale";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  return pageSeo(
    "/privatliv",
    {
      title: t.legalPages.privacyTitle,
      description: t.legalPages.privacyDescription,
    },
    locale
  );
}

export default async function PrivacyPage() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  const privacy = getPrivacyCopy(locale);

  return (
    <>
      <PageHero
        eyebrow={t.legalPages.eyebrow}
        title={t.legalPages.privacyTitle}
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
              {t.legalPages.controller}
            </h2>
            <p>{privacy.controller}</p>
            <p className="mt-3">
              {privacy.companyName}
              <br />
              {privacy.cvr ? (
                <>
                  CVR: {privacy.cvr}
                  <br />
                </>
              ) : null}
              {privacy.address ? (
                <>
                  {companyAddressLines(privacy.address).map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                  <br />
                </>
              ) : null}
              {t.common.email}: {privacy.email}
              <br />
              {t.common.phone}: {privacy.phone}
            </p>
            <p className="mt-3">{privacy.venueNote}</p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
              {t.legalPages.data}
            </h2>
            <p>{privacy.processingIntro}</p>
            <p className="mt-3">{privacy.contactAndBooking}</p>
            <p className="mt-3">{privacy.healthData}</p>
            <p className="mt-3">{privacy.healthGate}</p>
            <p className="mt-3">{privacy.healthUse}</p>
            <p className="mt-3">{privacy.hosting}</p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
              {t.legalPages.payment}
            </h2>
            <p>{privacy.payment}</p>
          </section>

          {locale === "en" ? null : (
            <section>
              <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
                {t.legalPages.membership}
              </h2>
              <p>{privacy.membership}</p>
            </section>
          )}

          <section>
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
              {t.legalPages.purpose}
            </h2>
            <p>{privacy.purpose}</p>
            <p className="mt-3">{privacy.purposePayment}</p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
              {t.legalPages.legalBasis}
            </h2>
            <p>{privacy.legalBasis}</p>
            <p className="mt-3">{privacy.healthWithdrawal}</p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
              {t.legalPages.processors}
            </h2>
            {privacy.processorItems.map((item) => (
              <p key={item} className="mt-3 first:mt-0">
                {item}
              </p>
            ))}
            <p className="mt-3">{privacy.noSale}</p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
              {t.legalPages.retention}
            </h2>
            <p>{privacy.retention}</p>
            {privacy.retentionItems.map((item) => (
              <p key={item} className="mt-3">
                {item}
              </p>
            ))}
          </section>

          <section>
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
              {t.legalPages.cookies}
            </h2>
            <p>{privacy.cookies}</p>
          </section>

          <section>
            <h2 className="mb-2 font-display text-2xl font-semibold tracking-tight text-ink">
              {t.legalPages.rights}
            </h2>
            <p>
              {privacy.rights} (
              <a
                href="https://www.datatilsynet.dk"
                className="text-ink underline underline-offset-2"
                target="_blank"
                rel="noreferrer"
              >
                datatilsynet.dk
              </a>
              ).
            </p>
          </section>
        </div>
      </AnimatedSection>
    </>
  );
}
