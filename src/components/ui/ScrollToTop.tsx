"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import { useI18n } from "@/components/i18n/LocaleProvider";

const SHOW_AFTER_PX = 400;

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function ScrollToTop() {
  const { t } = useI18n();
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const raiseForBlueprint =
    pathname === "/blueprint" || pathname === "/en/blueprint";

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY >= SHOW_AFTER_PX);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      aria-label={t.common.scrollTop}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={handleClick}
      className={cn(
        "fixed z-40 flex h-11 w-11 items-center justify-center rounded-full md:h-12 md:w-12",
        "right-[max(1.25rem,env(safe-area-inset-right))]",
        raiseForBlueprint
          ? "bottom-[max(8.75rem,calc(env(safe-area-inset-bottom)+8.25rem))] md:bottom-[max(1.25rem,env(safe-area-inset-bottom))]"
          : "bottom-[max(1.25rem,env(safe-area-inset-bottom))]",
        "border border-sage/30 bg-forest text-sage shadow-soft",
        "transition-[opacity,box-shadow,background-color] duration-200",
        "hover:bg-[color-mix(in_srgb,var(--color-forest)_82%,white)]",
        "hover:shadow-[0_0_22px_-2px_color-mix(in_srgb,var(--color-sage)_42%,transparent)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 focus-visible:ring-offset-cream",
        visible ? "opacity-100" : "pointer-events-none invisible opacity-0"
      )}
    >
      <ArrowUp className="h-5 w-5" strokeWidth={2.25} aria-hidden />
    </button>
  );
}
