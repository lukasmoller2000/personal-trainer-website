import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";
import { LocaleLink } from "@/components/i18n/LocaleLink";
import { getRequestLocale } from "@/lib/i18n/locale";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function BlueprintCallout() {
  const t = getDictionary(await getRequestLocale());

  return (
    <AnimatedSection className="border-y border-white/10 bg-ink py-16 text-white md:py-20">
      <div className="container-custom grid items-center gap-8 lg:grid-cols-[minmax(0,1.2fr)_auto]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
            {t.blueprintCallout.eyebrow}
          </p>
          <h2 className="font-display mt-4 text-3xl font-extrabold italic tracking-tight sm:text-4xl">
            {t.blueprintCallout.title}
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">
            {t.blueprintCallout.body}
          </p>
        </div>
        <div className="flex flex-col items-start gap-3">
          <Button href="/blueprint" size="lg" className="uppercase tracking-[0.14em]">
            {t.blueprintCallout.cta}
            <ArrowRight className="h-4 w-4" />
          </Button>
          <LocaleLink href="/blueprint" className="text-sm text-white/55 hover:text-sage">
            lukasmoller.dk/blueprint
          </LocaleLink>
        </div>
      </div>
    </AnimatedSection>
  );
}
