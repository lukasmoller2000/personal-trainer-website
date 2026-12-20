"use client";

import { useState } from "react";
import { BlueprintCheckoutButton } from "@/components/blueprint/BlueprintCheckoutButton";
import { BLUEPRINT_PRICE_LABEL } from "@/lib/blueprint";

export function BlueprintStickyCta() {
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-ink/95 px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur-md md:hidden">
      {error ? (
        <p className="mb-2 rounded-2xl border border-white/15 bg-white/10 px-3 py-2 text-sm text-cream">
          {error}
        </p>
      ) : null}
      <div className="flex items-center gap-3 pr-14">
        <div className="min-w-0 shrink">
          <p className="font-display text-lg font-extrabold italic whitespace-nowrap text-white">
            {BLUEPRINT_PRICE_LABEL}
          </p>
          <p className="text-xs text-white/55">PDF + tracker</p>
        </div>
        <BlueprintCheckoutButton
          className="ml-auto min-w-0 flex-1 [&_button]:w-full [&_button]:px-4 [&_button]:tracking-[0.08em] [&_button]:whitespace-nowrap"
          size="md"
          label="Download"
          showError={false}
          onError={setError}
        />
      </div>
    </div>
  );
}
