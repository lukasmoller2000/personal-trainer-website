"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BLUEPRINT_FILES, blueprintDownloadPath } from "@/lib/blueprint";
import { cn } from "@/lib/utils";

const downloadClass =
  "inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-base font-medium transition-colors";

type StatusView = {
  paid?: boolean;
  pending?: boolean;
  firstName?: string;
  email?: string | null;
  error?: string;
};

export function BlueprintSuccess({ sessionId }: { sessionId: string }) {
  const [data, setData] = useState<StatusView | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) {
      setError("Payment could not be verified.");
      return;
    }

    let cancelled = false;
    let attempts = 0;

    const load = async () => {
      try {
        const response = await fetch(
          `/api/blueprint/status?session_id=${encodeURIComponent(sessionId)}`
        );
        const json = (await response.json()) as StatusView;
        if (cancelled) return;
        if (!response.ok && !json.pending) {
          setError(json.error || "Payment could not be verified.");
          return;
        }
        setData(json);
        attempts += 1;
        if (!json.paid && json.pending && attempts < 12) {
          window.setTimeout(() => {
            void load();
          }, 2000);
        } else if (!json.paid && attempts >= 12) {
          setError(
            "Payment is not confirmed yet. If you were charged, wait a moment and refresh this page."
          );
        }
      } catch {
        if (!cancelled) setError("Payment could not be verified.");
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, [sessionId]);

  if (error) {
    return (
      <div className="mx-auto max-w-xl rounded-[1.75rem] border border-sand bg-white p-8 text-center md:p-12">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink">
          We could not unlock the download
        </h1>
        <p className="mt-4 text-ink/65">{error}</p>
        <div className="mt-8">
          <Button href="/blueprint" variant="outline">
            Back to the blueprint
          </Button>
        </div>
      </div>
    );
  }

  if (!data?.paid) {
    return (
      <div className="mx-auto max-w-xl rounded-[1.75rem] border border-sand bg-white p-8 text-center md:p-12">
        <p className="text-ink/65">Confirming your payment…</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl rounded-[1.75rem] border border-sand bg-white p-8 md:p-12">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-ink/45">
        Payment confirmed
      </p>
      <h1 className="font-display mt-3 text-3xl font-extrabold italic tracking-tight text-ink sm:text-4xl">
        Your blueprint is ready{data.firstName && data.firstName !== "there" ? `, ${data.firstName}` : ""}.
      </h1>
      <p className="mt-4 text-base leading-relaxed text-ink/65">
        Download the 11-page Push / Pull / Legs guide and the 5-tab tracker now. Keep this page —
        the links stay available after a verified payment.
        {data.email ? ` A copy of the links is also sent to ${data.email} when email delivery is available.` : ""}
      </p>
      <div className="mt-8 grid gap-3">
        <a
          href={blueprintDownloadPath(sessionId, "pdf")}
          className={cn(downloadClass, "bg-sage text-ink hover:bg-moss")}
        >
          <Download className="h-4 w-4" />
          Download PDF guide
        </a>
        <a
          href={blueprintDownloadPath(sessionId, "tracker")}
          className={cn(downloadClass, "bg-ink text-cream hover:bg-forest")}
        >
          <Download className="h-4 w-4" />
          Download Excel / Sheets tracker
        </a>
      </div>
      <ol className="mt-8 space-y-3 text-sm leading-relaxed text-ink/70">
        <li>1. Read pages 2–3 of the PDF before your first workout.</li>
        <li>2. Open {BLUEPRINT_FILES.tracker.filename} and fill in Start & Overview.</li>
        <li>3. Use page 8 if you need exercise swaps, then start Push A, Pull A, or Legs A.</li>
      </ol>
    </div>
  );
}
