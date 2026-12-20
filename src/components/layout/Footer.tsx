import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Logo } from "@/components/layout/Logo";
import { SocialLinks } from "@/components/layout/SocialLinks";
import { GymLogo } from "@/components/layout/GymLogo";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/utils";
import { companyAddressLines, getCompanyConfig } from "@/lib/commerce";

const footerLinks = [
  { label: "Forside", href: "/" },
  { label: "Ydelser", href: "/ydelser" },
  { label: "Booking", href: "/booking" },
  { label: "Om", href: "/om" },
  { label: "FAQ", href: "/faq" },
  { label: "Kontakt", href: "/kontakt" },
  { label: "Blueprint", href: "/blueprint" },
];

const legalLinks = [
  { label: "Vilkår", href: "/vilkaar" },
  { label: "Privatliv", href: "/privatliv" },
];

export function Footer() {
  const company = getCompanyConfig();

  return (
    <footer className="bg-ink text-cream">
      <div className="container-custom pt-16 pb-8 md:pt-20">
        <div className="grid items-start gap-12 md:grid-cols-2 md:gap-x-14 md:gap-y-12 lg:grid-cols-[1fr_0.75fr_1.4fr_1.2fr] lg:gap-x-16 xl:gap-x-20">
          <div className="min-w-0">
            <Logo inverted size="footer" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-cream/55">
              {company.name} · Personlig træning i {siteConfig.location}.
              <br />
              Målrettet 1:1 træning med fokus på muskelopbygning, styrke og fedttab.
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
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-cream/70 transition-colors hover:text-cream">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-8 space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-cream/70 transition-colors hover:text-cream">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-cream/70">
              Kontakt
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
              <p className="mt-1 text-cream/70">Træningssted: {siteConfig.address}</p>
              <p className="mt-1 text-cream/55">Åbent {siteConfig.hours}</p>
              <a
                href={siteConfig.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-cream/55 hover:text-sage"
              >
                Instagram: Viborg Fitness Gym
              </a>
            </div>
          </div>

          <div className="min-w-0">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-cream/70">
              Book
            </h2>
            <p className="mt-4 mb-5 text-sm leading-relaxed text-cream/70">
              Book 1:1 i Viborg, eller start online coaching.
            </p>
            <Button
              href="/booking?produkt=session"
              trackEvent="pt_cta_clicked"
              className="whitespace-nowrap"
            >
              Book personlig træning
            </Button>
            <p className="mt-4 text-sm text-cream/55">
              <Link href="/booking?produkt=online" className="hover:text-cream">
                Online coaching
              </Link>
              {" · "}
              <Link href="/kontakt" className="hover:text-cream">
                Tag en snak
              </Link>
            </p>
          </div>
        </div>

        <div className="mt-14 border-t border-white/10 pt-6 text-sm">
          <p className="text-cream/70">
            © {new Date().getFullYear()} {siteConfig.name}. Alle rettigheder forbeholdes.
          </p>
        </div>
      </div>
    </footer>
  );
}
