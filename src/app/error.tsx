"use client";

import { Button } from "@/components/ui/Button";
import { useI18n } from "@/components/i18n/LocaleProvider";

export default function Error({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useI18n();

  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-5 pt-28 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">{t.errors.errorEyebrow}</p>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink">
        {t.errors.errorTitle}
      </h1>
      <p className="mt-3 max-w-md text-ink/60">
        {t.errors.errorBody}
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Button type="button" onClick={() => reset()}>
          {t.errors.tryAgain}
        </Button>
        <Button href="/" variant="outline">
          {t.errors.home}
        </Button>
      </div>
    </section>
  );
}
