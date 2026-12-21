import { Mail, Phone } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { GymLogo } from "@/components/layout/GymLogo";
import { Button } from "@/components/ui/Button";
import { LocaleLink } from "@/components/i18n/LocaleLink";
import { siteConfig } from "@/lib/utils";
import { companyAddressLines, getCompanyConfig } from "@/lib/commerce";
import { getRequestLocale } from "@/lib/i18n/locale";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function Footer() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  const company = getCompanyConfig();
  const onlineOnly = locale === "en";

  const footerLinks = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.services, href: "/ydelser" },
    { label: t.nav.booking, href: "/booking" },
    { label: t.nav.about, href: "/om" },
    { label: t.nav.faq, href: "/faq" },
    { label: t.nav.contact, href: "/kontakt" },
    { label: t.nav.blueprint, href: "/blueprint" },
  ];

  const legalLinks = [
    { label: t.footer.terms, href: "/vilkaar" },
    { label: t.footer.privacy, href: "/privatliv" },
  ];

  return (
    <footer className="bg-ink text-cream">
      <div className="container-custom pt-16 pb-8 md:pt-20">
        <div className="grid items-start gap-12 md:grid-cols-2 md:gap-x-14 md:gap-y-12 lg:grid-cols-[1fr_0.75fr_1.4fr_1.2fr] lg:gap-x-16 xl:gap-x-20">
          <div className="min-w-0">
            <Logo inverted size="footer" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/55">
              {company.name} · {t.footer.blurb}
            </p>
            {company.cvr ? (
              <p className="mt-2 text-sm leading-relaxed text-cream/70">
                CVR: {company.cvr}
              </p>
            ) : null}
            {company.address ? (
              <p className="mt-2 text-sm leading-relaxed text-cream/70">
                {companyAddressLines(company.address).map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            ) : null}
            <div className="mt-5">
              <SocialLinks inverted personalInstagram />
            </div>
          </div>

          <div className="min-w-0">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-cream/70">
              {t.footer.navigation}
            </h2>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <LocaleLink href={link.href} className="text-cream/70 transition-colors hover:text-cream">
                    {link.label}
                  </LocaleLink>
                </li>
              ))}
            </ul>
            <ul className="mt-8 space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <LocaleLink href={link.href} className="text-cream/70 transition-colors hover:text-cream">
                    {link.label}
                  </LocaleLink>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-cream/70">
              {t.footer.contact}
            </h2>
            <ul className="mt-4 space-y-3 text-cream/70">
              <li>
                <a
                  href={`mailto:${company.email}`}
                  className="flex items-center gap-2.5 hover:text-cream"
                >
                  <Mail className="h-4 w-4 shrink-0" />
                  {company.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.links.phone.replace(/\s/g, "")}`}
                  className="flex items-center gap-2.5 hover:text-cream"
                >
                  <Phone className="h-4 w-4 shrink-0" />
                  {siteConfig.links.phone}
                </a>
              </li>
            </ul>
            {onlineOnly ? (
              <p className="mt-5 text-sm leading-relaxed text-cream/55">{t.hours}</p>
            ) : (
              <div className="mt-5">
                <GymLogo size={40} />
                <p className="mt-3">
                  <a
                    href={siteConfig.gymUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-cream/70 hover:text-sage"
                  >
                    {siteConfig.venue}
                  </a>
                </p>
                <p className="mt-1 text-cream/70">
                  {t.common.trainingVenue}: {siteConfig.address}
                </p>
                <p className="mt-1 text-cream/55">
                  {t.common.open} {t.hours}
                </p>
                <a
                  href={siteConfig.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-cream/55 hover:text-sage"
                >
                  {t.footer.instagramGym}
                </a>
              </div>
            )}
          </div>

          <div className="min-w-0">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-cream/70">
              {t.footer.book}
            </h2>
            <p className="mt-4 mb-5 text-sm leading-relaxed text-cream/70">
              {t.footer.bookBody}
            </p>
            <Button
              href={onlineOnly ? "/booking?produkt=online" : "/booking?produkt=session"}
              trackEvent={onlineOnly ? "coaching_cta_clicked" : "pt_cta_clicked"}
              className="whitespace-nowrap"
            >
              {t.footer.bookPt}
            </Button>
            <p className="mt-4 text-sm text-cream/55">
              {onlineOnly ? null : (
                <>
                  <LocaleLink href="/booking?produkt=online" className="hover:text-cream">
                    {t.footer.online}
                  </LocaleLink>
                  {" · "}
                </>
              )}
              <LocaleLink href="/kontakt" className="hover:text-cream">
                {t.footer.talk}
              </LocaleLink>
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 text-sm">
          <p className="text-cream/70">
            © {new Date().getFullYear()} {siteConfig.name}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
