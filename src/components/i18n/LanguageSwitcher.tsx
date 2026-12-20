"use client";

import { cn } from "@/lib/utils";
import { useI18n } from "@/components/i18n/LocaleProvider";

export function LanguageSwitcher({ inverted = true }: { inverted?: boolean }) {
  const { locale, setLocale, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.language.label}
      className={cn(
        "inline-flex items-center rounded-full p-0.5 text-[11px] font-semibold tracking-[0.14em]",
        inverted ? "bg-white/10" : "bg-sand"
      )}
    >
      <button
        type="button"
        onClick={() => setLocale("da")}
        aria-pressed={locale === "da"}
        aria-label={t.language.switchToDa}
        className={cn(
          "min-h-9 min-w-9 rounded-full px-2.5 transition-colors",
          locale === "da"
            ? "bg-sage text-ink"
            : inverted
              ? "text-white/70 hover:text-white"
              : "text-ink/55 hover:text-ink"
        )}
      >
        {t.language.da}
      </button>
      <button
        type="button"
        onClick={() => setLocale("en")}
        aria-pressed={locale === "en"}
        aria-label={t.language.switchToEn}
        className={cn(
          "min-h-9 min-w-9 rounded-full px-2.5 transition-colors",
          locale === "en"
            ? "bg-sage text-ink"
            : inverted
              ? "text-white/70 hover:text-white"
              : "text-ink/55 hover:text-ink"
        )}
      >
        {t.language.en}
      </button>
    </div>
  );
}
