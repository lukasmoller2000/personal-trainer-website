import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { getProduct } from "@/lib/products";
import { formatPrice, siteConfig } from "@/lib/utils";
import { getRequestLocale } from "@/lib/i18n/locale";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { ENGLISH_ONLINE_COACHING_PRICE_USD, isEnglishOnlineOnly } from "@/lib/i18n/catalog";

function StatFigure({
  value,
  label,
  accent = false,
  compact = false,
}: {
  value: string;
  label: string;
  accent?: boolean;
  compact?: boolean;
}) {
  return (
    <div className="min-w-0 text-center lg:text-left">
      <p
        className={
          compact
            ? "font-display text-3xl font-extrabold italic tracking-tight text-sage md:text-4xl"
            : "font-display text-4xl font-extrabold italic tracking-tight text-sage md:text-5xl"
        }
      >
        {value}
      </p>
      <p className={accent ? "mt-1.5" : "mt-2 text-sm text-white/55"}>
        {accent ? (
          <span className="inline-flex items-center rounded-full bg-sage px-2.5 py-0.5 text-[11px] font-semibold text-ink">
            {label}
          </span>
        ) : (
          label
        )}
      </p>
    </div>
  );
}

export async function Stats() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);

  if (isEnglishOnlineOnly(locale)) {
    const onlinePrice = formatPrice(ENGLISH_ONLINE_COACHING_PRICE_USD, locale) ?? "";
    return (
      <AnimatedSection className="bg-ink pt-0">
        <div className="container-custom">
          <div className="grid items-start gap-8 rounded-[2rem] border border-white/10 bg-forest px-6 py-10 sm:grid-cols-2 lg:grid-cols-4 md:px-10">
            <StatFigure value="1:1" label={t.stats.pt} />
            <StatFigure value={onlinePrice} label={t.stats.standardPrice} />
            <StatFigure value="Weekly" label={t.stats.member} />
            <StatFigure value={t.stats.onlineMonthly} label="Online coaching" />
          </div>
        </div>
      </AnimatedSection>
    );
  }

  const session = getProduct("session");
  const ptPrice = formatPrice(session?.price ?? 450, locale) ?? "";
  const ptMemberPrice =
    session?.memberPrice != null ? formatPrice(session.memberPrice, locale) : null;
  const onlinePrice = formatPrice(799, locale) ?? "";

  return (
    <AnimatedSection className="bg-ink pt-0">
      <div className="container-custom">
        <div className="grid items-start gap-8 rounded-[2rem] border border-white/10 bg-forest px-6 py-10 sm:grid-cols-2 lg:grid-cols-4 md:px-10">
          <StatFigure value="1:1" label={t.stats.pt} />
          <div className="grid min-w-0 gap-4">
            <StatFigure value={ptPrice} label={t.stats.standardPrice} compact />
            {ptMemberPrice ? (
              <StatFigure value={ptMemberPrice} label={t.stats.member} accent compact />
            ) : null}
          </div>
          <StatFigure value={onlinePrice} label={t.stats.onlineMonthly} />
          <StatFigure value={siteConfig.location} label={siteConfig.venue} />
        </div>
      </div>
    </AnimatedSection>
  );
}
