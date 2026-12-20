"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/layout/Logo";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { LanguageSwitcher } from "@/components/i18n/LanguageSwitcher";
import { LocaleLink } from "@/components/i18n/LocaleLink";
import { useI18n } from "@/components/i18n/LocaleProvider";
import { stripLocalePrefix } from "@/lib/i18n/config";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const { t } = useI18n();
  const [isOpen, setIsOpen] = useState(false);
  const currentPath = stripLocalePrefix(pathname || "/");

  const nav = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.services, href: "/ydelser" },
    { label: t.nav.booking, href: "/booking" },
    { label: t.nav.about, href: "/om" },
    { label: t.nav.faq, href: "/faq" },
    { label: t.nav.contact, href: "/kontakt" },
  ];

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-5 md:pt-4">
      {isOpen && (
        <button
          type="button"
          className="fixed inset-0 z-0 bg-ink/50 lg:hidden"
          aria-label={t.nav.closeMenu}
          onClick={() => setIsOpen(false)}
        />
      )}
      <nav className="relative z-10 mx-auto flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-ink/80 px-3 py-2 shadow-premium backdrop-blur-md md:px-4">
        <Logo inverted />

        <div className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <LocaleLink
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-3 py-2 text-sm font-medium transition-colors xl:px-4",
                currentPath === item.href
                  ? "bg-sage text-ink"
                  : "text-white/70 hover:text-white"
              )}
            >
              {item.label}
            </LocaleLink>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex xl:gap-3">
          <LanguageSwitcher />
          <SocialLinks inverted compact personalInstagram />
          <Button href="/booking" size="sm">
            {t.nav.bookNow}
          </Button>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            className="flex min-h-11 min-w-11 items-center justify-center rounded-full text-white"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="mobilmenu"
            aria-label={isOpen ? t.nav.closeMenu : t.nav.openMenu}
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            id="mobilmenu"
            className="relative z-10 mx-auto mt-2 max-w-6xl overflow-hidden rounded-3xl border border-white/10 bg-ink/95 backdrop-blur-md lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-5">
              {nav.map((item) => (
                <LocaleLink
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-4 py-3 text-lg font-medium",
                    currentPath === item.href ? "bg-sage text-ink" : "text-white"
                  )}
                >
                  {item.label}
                </LocaleLink>
              ))}
              <Button href="/booking" className="mt-3 w-full">
                {t.nav.bookNow}
              </Button>
              <div className="mt-4">
                <SocialLinks inverted personalInstagram />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
