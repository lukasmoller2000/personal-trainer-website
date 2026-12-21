import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { LocaleLink } from "@/components/i18n/LocaleLink";
import { getRequestLocale } from "@/lib/i18n/locale";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function CtaBanner() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  const onlineOnly = locale === "en";

  return (
    <AnimatedSection className="relative overflow-hidden bg-ink py-24 md:py-32">
      <div className="absolute inset-0">
        <Image
          src="/images/lukas-front.jpg"
          alt=""
          fill
          className="object-cover object-top opacity-35 grayscale"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-ink/75" />
      </div>
      <div className="container-custom relative z-10 max-w-3xl text-center">
        <p className="mb-4 text-[0.65rem] font-semibold uppercase leading-relaxed tracking-[0.14em] text-sage sm:text-xs sm:tracking-[0.22em]">
          {t.cta.eyebrow}
        </p>
        <h2 className="font-display text-4xl font-extrabold italic uppercase leading-[0.92] tracking-tight text-cream text-balance md:text-6xl">
          {t.cta.title}
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-cream/80 md:text-lg">
          {t.cta.body}
        </p>
        <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
          <Button
            href={onlineOnly ? "/booking?produkt=online" : "/booking?produkt=session"}
            size="lg"
            trackEvent={onlineOnly ? "coaching_cta_clicked" : "pt_cta_clicked"}
            className="uppercase tracking-[0.14em]"
          >
            {t.cta.bookPt}
          </Button>
          <Button
            href={onlineOnly ? "/kontakt" : "/booking?produkt=online"}
            variant="light"
            size="lg"
            trackEvent={onlineOnly ? undefined : "coaching_cta_clicked"}
            className="uppercase tracking-[0.14em]"
          >
            {t.cta.startOnline}
          </Button>
        </div>
        <p className="mt-5">
          <LocaleLink
            href="/kontakt"
            className="text-sm font-medium text-cream/70 underline decoration-sage/40 underline-offset-4 hover:text-sage"
          >
            {t.cta.talk}
          </LocaleLink>
        </p>
      </div>
    </AnimatedSection>
  );
}
