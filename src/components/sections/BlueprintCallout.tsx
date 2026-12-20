import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { Button } from "@/components/ui/Button";

export function BlueprintCallout() {
  return (
    <AnimatedSection className="border-y border-white/10 bg-ink py-16 text-white md:py-20">
      <div className="container-custom grid items-center gap-8 lg:grid-cols-[minmax(0,1.2fr)_auto]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-sage">
            Digitalt program · $19 USD
          </p>
          <h2 className="font-display mt-4 text-3xl font-extrabold italic tracking-tight sm:text-4xl">
            12-Week Hypertrophy Blueprint
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">
            Engelsk 12-ugers hypertrophy-system med PDF-guide og Excel/Google Sheets-tracker.
            Til dig, der træner selv og vil have en klar plan.
          </p>
        </div>
        <div className="flex flex-col items-start gap-3">
          <Button href="/blueprint" size="lg" className="uppercase tracking-[0.14em]">
            Se blueprint
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Link href="/blueprint" className="text-sm text-white/55 hover:text-sage">
            lukasmoller.dk/blueprint
          </Link>
        </div>
      </div>
    </AnimatedSection>
  );
}
