import { Button } from "@/components/ui/Button";
import { getRequestLocale } from "@/lib/i18n/locale";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata() {
  const t = getDictionary(await getRequestLocale());
  return {
    title: t.errors.notFoundTitle,
    robots: { index: false, follow: false },
  };
}

export default async function NotFound() {
  const t = getDictionary(await getRequestLocale());

  return (
    <section className="flex min-h-[80vh] flex-col items-center justify-center px-5 pt-28 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink">
        {t.errors.notFoundTitle}
      </h1>
      <p className="mt-3 max-w-md text-ink/60">
        {t.errors.notFoundBody}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button href="/">{t.errors.home}</Button>
        <Button href="/booking" variant="outline">
          {t.errors.bookNow}
        </Button>
      </div>
    </section>
  );
}
