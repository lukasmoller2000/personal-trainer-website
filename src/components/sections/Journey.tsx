import Image from "next/image";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { journeyStages } from "@/lib/journey";
import { getRequestLocale } from "@/lib/i18n/locale";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function Journey() {
  const t = getDictionary(await getRequestLocale());

  return (
    <AnimatedSection className="bg-cream">
      <div className="container-custom">
        <SectionHeading
          eyebrow={t.aboutPage.journeyEyebrow}
          title={t.aboutPage.journeyTitle}
          description={t.aboutPage.journeyDescription}
        />
        <ul className="grid gap-5 sm:grid-cols-3">
          {journeyStages.map((stage, index) => {
            const copy = t.aboutPage.journeyStages[index] ?? {
              label: stage.label,
              alt: stage.alt,
            };
            return (
              <li key={stage.src}>
                <figure>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-ink">
                    <Image
                      src={stage.src}
                      alt={copy.alt}
                      fill
                      className="object-cover object-center"
                      sizes="(min-width: 1024px) 20rem, (min-width: 640px) 30vw, 100vw"
                    />
                  </div>
                  <figcaption className="mt-3 text-xs font-semibold uppercase tracking-[0.18em] text-ink/45">
                    {copy.label}
                  </figcaption>
                </figure>
              </li>
            );
          })}
        </ul>
      </div>
    </AnimatedSection>
  );
}
