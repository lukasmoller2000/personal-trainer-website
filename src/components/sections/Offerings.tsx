import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProductCard } from "@/components/sections/ProductCard";
import { programProducts, sessionProducts } from "@/lib/products";
import { getRequestLocale } from "@/lib/i18n/locale";
import { getDictionary, localizeProduct } from "@/lib/i18n/dictionaries";

export async function Offerings() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);

  return (
    <AnimatedSection id="ydelser">
      <div className="container-custom">
        <SectionHeading
          className="max-w-3xl"
          eyebrow={t.offerings.eyebrow}
          title={t.offerings.title}
          description={t.offerings.description}
        />

        <div className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2">
          {sessionProducts().map((product) => (
            <ProductCard key={product.id} product={localizeProduct(product, locale)} />
          ))}
        </div>
        <div className="mt-5 grid grid-cols-1 items-stretch gap-5">
          {programProducts().map((product) => (
            <ProductCard key={product.id} product={localizeProduct(product, locale)} />
          ))}
        </div>
      </div>
    </AnimatedSection>
  );
}
