"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function BlueprintCheckoutButton({
  className,
  size = "lg",
  label = "Instant Download",
  showError = true,
  onError,
}: {
  className?: string;
  size?: "sm" | "md" | "lg";
  label?: string;
  showError?: boolean;
  onError?: (message: string | null) => void;
}) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const startCheckout = async () => {
    setPending(true);
    setError(null);
    onError?.(null);
    try {
      const response = await fetch("/api/blueprint/checkout", { method: "POST" });
      const json = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !json.url) {
        const message = json.error || "Could not start checkout. Please try again.";
        setError(message);
        onError?.(message);
        setPending(false);
        return;
      }
      window.location.href = json.url;
    } catch {
      const message = "Could not start checkout. Please try again.";
      setError(message);
      onError?.(message);
      setPending(false);
    }
  };

  return (
    <div className={cn("flex flex-col items-stretch gap-2", className)}>
      <Button
        type="button"
        size={size}
        disabled={pending}
        onClick={() => {
          void startCheckout();
        }}
        className="group min-h-12 px-7 text-[13px] font-semibold tracking-[0.14em] uppercase"
      >
        {pending ? "Redirecting…" : label}
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </Button>
      {showError && error ? (
        <p className="rounded-2xl border border-white/15 bg-white/10 px-3 py-2 text-sm text-cream">
          {error}
        </p>
      ) : null}
    </div>
  );
}
