import Image from "next/image";
import type { ReactNode } from "react";
import { LocaleLink } from "@/components/i18n/LocaleLink";
import { LinksChrome } from "@/components/links/LinksChrome";

const socials = [
  {
    label: "YouTube",
    href: "https://www.youtube.com/@lukasvmj",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
        <path d="M23.5 7.2a3 3 0 0 0-2.1-2.1C19.5 4.6 12 4.6 12 4.6s-7.5 0-9.4.5A3 3 0 0 0 .5 7.2 31.5 31.5 0 0 0 0 12a31.5 31.5 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.5 31.5 0 0 0 24 12a31.5 31.5 0 0 0-.5-4.8ZM9.8 15.5v-7l6.2 3.5-6.2 3.5Z" />
      </svg>
    ),
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/lukasvmj_fit",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8" aria-hidden>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: "TikTok",
    href: "https://www.tiktok.com/@lukasvmj_fit",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
        <path d="M14.5 3c.4 2.6 1.9 4.4 4.5 4.7v3.1c-1.5 0-2.9-.5-4.1-1.3v6.7c0 3.5-2.8 6.3-6.3 6.3S2.3 19.7 2.3 16.2 5.1 9.9 8.6 9.9c.4 0 .8 0 1.2.1v3.2a3.2 3.2 0 0 0-1.2-.2 3.1 3.1 0 1 0 3.1 3.1V3h2.8Z" />
      </svg>
    ),
  },
  {
    label: "Gym",
    href: "https://www.viborgfitnessgym.dk",
    ariaLabel: "Viborg Fitness Gym",
    icon: (
      <svg viewBox="0 0 24 24" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8" aria-hidden>
        <path d="M6.5 8.5v7M17.5 8.5v7M4 10v4M20 10v4M6.5 12h11" />
      </svg>
    ),
  },
] as const;

function ActionCard({
  href,
  featured = false,
  badge,
  title,
  subtitle,
}: {
  href: string;
  featured?: boolean;
  badge?: string;
  title: string;
  subtitle: string;
}) {
  return (
    <LocaleLink
      href={href}
      className={
        featured
          ? "group relative block overflow-hidden rounded-[1.35rem] border border-[#e4c56a]/40 bg-[linear-gradient(160deg,#1c1910_0%,#101616_55%,#0b1414_100%)] p-4 shadow-[0_18px_40px_-24px_rgb(228_197_106_/_0.55)] transition-transform duration-200 active:scale-[0.99]"
          : "group relative block rounded-[1.35rem] border border-white/10 bg-white/[0.04] p-4 transition-colors duration-200 hover:border-white/20 hover:bg-white/[0.07] active:scale-[0.99]"
      }
    >
      {featured ? (
        <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#e4c56a]/80 to-transparent" />
      ) : null}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          {badge ? (
            <p className="mb-2 inline-flex rounded-full bg-[#e4c56a] px-2.5 py-0.5 text-[10px] font-bold tracking-[0.16em] text-ink uppercase">
              {badge}
            </p>
          ) : null}
          <h2 className="font-display text-[1.15rem] leading-tight font-extrabold tracking-tight text-white italic sm:text-xl">
            {title}
          </h2>
          <p className="mt-1.5 text-sm leading-snug text-white/60">{subtitle}</p>
        </div>
        <span
          className={
            featured
              ? "mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e4c56a] text-ink"
              : "mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white/10 text-white"
          }
          aria-hidden
        >
          <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2.2">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </span>
      </div>
    </LocaleLink>
  );
}

function SocialButton({
  href,
  label,
  ariaLabel,
  icon,
}: {
  href: string;
  label: string;
  ariaLabel?: string;
  icon: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel ?? label}
      className="flex min-h-14 flex-col items-center justify-center gap-1 rounded-2xl border border-white/10 bg-white/[0.04] px-1 py-2 text-white/80 transition-colors hover:border-sage/40 hover:text-sage"
    >
      {icon}
      <span className="text-[10px] font-medium tracking-wide">{label}</span>
    </a>
  );
}

export function LinksPage() {
  return (
    <div lang="en" className="relative min-h-dvh overflow-hidden bg-ink text-white">
      <LinksChrome />
      <div className="hero-ambient pointer-events-none absolute inset-0" />
      <div className="relative mx-auto flex min-h-dvh w-full max-w-md flex-col px-5 pt-[max(1.25rem,env(safe-area-inset-top))] pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <header className="flex flex-col items-center pt-2 text-center">
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-br from-sage/70 via-[#e4c56a]/50 to-sage/20" />
            <div className="relative h-[5.25rem] w-[5.25rem] overflow-hidden rounded-full ring-2 ring-ink">
              <Image
                src="/images/tiktok-avatar.jpg"
                alt="Lukas Møller"
                fill
                priority
                sizes="84px"
                className="origin-top scale-[1.35] object-cover object-top"
              />
            </div>
          </div>
          <h1 className="font-display mt-3.5 text-[1.7rem] leading-none font-extrabold tracking-tight italic">
            Lukas Møller
          </h1>
          <p className="mt-1.5 text-sm font-medium tracking-wide text-sage">@lukasvmj_fit</p>
          <p className="mt-1.5 text-[13px] text-white/55">Bodybuilding · Online Coaching & Programs</p>
        </header>

        <div className="mt-6 flex flex-col gap-3">
          <ActionCard
            featured
            href="/blueprint"
            badge="$19 · INSTANT DOWNLOAD"
            title="12-Week Hypertrophy Blueprint + Tracker"
            subtitle="14-page training guide + Excel/Google Sheets logbook"
          />
          <ActionCard
            href="/"
            title="1:1 Coaching & Personal Training"
            subtitle="Online coaching & PT at Viborg Fitness Gym"
          />
        </div>

        <nav aria-label="Social and gym links" className="mt-4 grid grid-cols-4 gap-2">
          {socials.map((item) => (
            <SocialButton
              key={item.label}
              href={item.href}
              label={item.label}
              ariaLabel={"ariaLabel" in item ? item.ariaLabel : undefined}
              icon={item.icon}
            />
          ))}
        </nav>

        <p className="mt-auto pt-6 text-center text-[11px] tracking-[0.18em] text-white/30 uppercase">
          lukasmoller.dk
        </p>
      </div>
    </div>
  );
}
