import { getRequestLocale } from "@/lib/i18n/locale";
import { getDictionary } from "@/lib/i18n/dictionaries";

export default async function Loading() {
  const t = getDictionary(await getRequestLocale());

  return (
    <div className="flex min-h-screen items-center justify-center">
      <div
        className="h-10 w-10 animate-spin rounded-full border-2 border-sand border-t-sage"
        role="status"
        aria-label={t.common.loading}
      />
    </div>
  );
}
