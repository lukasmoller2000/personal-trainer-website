import { LayoutList, MessageSquare, Target, TrendingUp } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getRequestLocale } from "@/lib/i18n/locale";
import { getDictionary } from "@/lib/i18n/dictionaries";

const icons = [LayoutList, MessageSquare, Target, TrendingUp];

export async function Values() {
  const t = getDictionary(await getRequestLocale());

  return (
    <AnimatedSection className="bg-[#eadfce]">
      <div className="container-custom">
        <SectionHeading
          eyebrow={t.values.eyebrow}
          title={t.values.title}
          description={t.values.description}
        />
        <div className="grid gap-px overflow-hidden rounded-[1.75rem] border border-sand bg-sand sm:grid-cols-2">
          {t.values.items.map((value, index) => {
            const Icon = icons[index] ?? LayoutList;
            return (
              <div key={value.title} className="bg-cream p-6 md:p-8">
                <Icon className="mb-4 h-5 w-5 text-ink" strokeWidth={1.75} />
                <h3 className="font-display text-xl font-semibold text-ink">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65 md:text-base">{value.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </AnimatedSection>
  );
}
