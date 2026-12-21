import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PageHero } from "@/components/ui/PageHero";
import { Button } from "@/components/ui/Button";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { ProductPrice } from "@/components/sections/ProductPrice";
import { LocaleLink } from "@/components/i18n/LocaleLink";
import { trackEventForProduct } from "@/lib/products";
import { catalogForLocale } from "@/lib/i18n/catalog";
import { cn } from "@/lib/utils";
import { pageSeo } from "@/lib/seo";
import { getRequestLocale } from "@/lib/i18n/locale";
import { getDictionary, localizeProduct } from "@/lib/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  return pageSeo(
    "/ydelser",
    {
      title: t.servicesPage.metaTitle,
      description: t.servicesPage.metaDescription,
    },
    locale
  );
}

export default async function ServicesPage() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);

  return (
    <>
      <PageHero
        eyebrow={t.servicesPage.eyebrow}
        title={t.servicesPage.title}
        description={t.servicesPage.description}
      />

      <section className="section-padding">
        <div className="container-custom space-y-5">
          {catalogForLocale(locale).map((raw) => {
            const product = localizeProduct(raw, locale);
            return (
            <article
              key={product.id}
              className={cn(
                "grid gap-8 rounded-[1.75rem] border border-sand bg-white p-6 md:grid-cols-[1fr_220px] md:p-8",
                product.emphasis === "featured" && "border-sage ring-1 ring-sage",
                product.emphasis === "premium" && "border-sage/40 bg-ink text-cream"
              )}
            >
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <p
                    className={cn(
                      "text-xs font-semibold uppercase tracking-[0.18em]",
                      product.emphasis === "premium" ? "text-sage" : "text-ink/40"
                    )}
                  >
                    {product.label}
                  </p>
                  {product.badge && (
                    <span className="rounded-full bg-sage px-3 py-1 text-[10px] font-semibold tracking-[0.16em] text-ink uppercase">
                      {product.badge}
                    </span>
                  )}
                </div>
                <h2
                  className={cn(
                    "mt-2 font-display text-3xl font-extrabold italic tracking-tight",
                    product.emphasis === "premium" ? "text-white" : "text-ink"
                  )}
                >
                  {product.name}
                </h2>
                <p
                  className={cn(
                    "mt-1",
                    product.emphasis === "premium" ? "text-white/50" : "text-ink/50"
                  )}
                >
                  {product.tagline}
                </p>
                <p
                  className={cn(
                    "mt-4 font-medium",
                    product.emphasis === "premium" ? "text-white/80" : "text-ink/80"
                  )}
                >
                  {product.fits}
                </p>
                <p
                  className={cn(
                    "mt-3 leading-relaxed",
                    product.emphasis === "premium" ? "text-white/70" : "text-ink/70"
                  )}
                >
                  {product.description}
                </p>
                {product.memberNote ? (
                  <p
                    className={cn(
                      "mt-3 text-sm leading-relaxed",
                      product.emphasis === "premium" ? "text-white/70" : "text-ink/70"
                    )}
                  >
                    {product.memberNote}
                  </p>
                ) : null}
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {product.perks.map((perk) => (
                    <li
                      key={perk}
                      className={cn(
                        "flex items-start gap-2 text-sm",
                        product.emphasis === "premium" ? "text-white/80" : "text-ink/80"
                      )}
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-sage" />
                      {perk}
                    </li>
                  ))}
                </ul>
                <div className="mt-6">
                  <h3
                    className={cn(
                      "text-xs font-semibold uppercase tracking-[0.16em]",
                      product.emphasis === "premium" ? "text-sage" : "text-ink/40"
                    )}
                  >
                    {t.servicesPage.how}
                  </h3>
                  <ol className="mt-3 space-y-2">
                    {product.how.map((step, index) => (
                      <li
                        key={step}
                        className={cn(
                          "flex gap-3 text-sm leading-relaxed",
                          product.emphasis === "premium" ? "text-white/75" : "text-ink/70"
                        )}
                      >
                        <span className="font-display w-6 shrink-0 font-semibold text-sage">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
              <div
                className={cn(
                  "flex flex-col justify-between gap-6 border-t pt-6 md:border-t-0 md:border-l md:pt-0 md:pl-8",
                  product.emphasis === "premium" ? "border-white/10" : "border-sand"
                )}
              >
                <ProductPrice
                  product={product}
                  size="aside"
                  premium={product.emphasis === "premium"}
                />
                <Button
                  href={`/booking?produkt=${product.id}`}
                  variant={product.emphasis === "simple" ? "secondary" : "primary"}
                  trackEvent={trackEventForProduct(product.id)}
                  className="w-full"
                >
                  {product.cta}
                </Button>
              </div>
            </article>
            );
          })}
          <p className="pt-4 text-center text-sm text-ink/55">
            {t.servicesPage.unsure}{" "}
            <LocaleLink
              href="/kontakt"
              className="font-medium text-ink underline decoration-sage/50 underline-offset-4 hover:text-sage"
            >
              {t.servicesPage.talk}
            </LocaleLink>
            .
          </p>
        </div>
      </section>

      <HowItWorks />
      <CtaBanner />
    </>
  );
}
