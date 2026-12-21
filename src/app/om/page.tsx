import type { Metadata } from "next";
import Image from "next/image";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { SiteVideo } from "@/components/ui/SiteVideo";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { Journey } from "@/components/sections/Journey";
import { GymInstagramLink, SocialLinks } from "@/components/layout/SocialLinks";
import { GymLogo } from "@/components/layout/GymLogo";
import { siteConfig } from "@/lib/utils";
import { pageSeo } from "@/lib/seo";
import { getRequestLocale } from "@/lib/i18n/locale";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  return pageSeo(
    "/om",
    {
      title: t.aboutPage.metaTitle,
      description: t.aboutPage.metaDescription,
    },
    locale
  );
}

export default async function AboutPage() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  const onlineOnly = locale === "en";

  return (
    <>
      <section className="bg-ink pt-40 pb-24 text-white md:pt-48 md:pb-32">
        <div className="container-custom">
          <div className="max-w-2xl">
            <p className="mb-8 text-xs font-semibold tracking-[0.22em] text-sage uppercase">
              {t.aboutPage.eyebrow}
            </p>
            <h1 className="font-display text-[2.85rem] font-extrabold italic uppercase leading-[0.92] tracking-tight sm:text-6xl md:text-7xl">
              {t.aboutPage.titleLine1}
              <span className="mt-2 block text-sage">{t.aboutPage.titleLine2}</span>
            </h1>
            <p className="mt-10 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg md:mt-12 md:text-xl">
              {t.aboutPage.intro}
            </p>
          </div>
        </div>
      </section>

      <AnimatedSection className="bg-[#eadfce] pb-10 md:pb-12 lg:pb-14">
        <div className="container-custom grid items-start gap-10 lg:grid-cols-2 lg:gap-12">
          <div className="relative aspect-[473/922] self-start overflow-hidden rounded-2xl bg-ink">
            <Image
              src="/images/lukas-portrait.png"
              alt={t.aboutTeaser.portraitAlt}
              fill
              priority
              className="object-cover object-top"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
          </div>
          <div>
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.22em] text-ink/45">
              {t.aboutPage.who}
            </span>
            <h2 className="font-display text-3xl font-extrabold italic tracking-tight text-ink sm:text-4xl md:text-5xl">
              {t.aboutPage.nameLine}
              <span className="mt-1 block">
                {t.aboutPage.headlineBefore}{" "}
                <span className="text-sage">{t.aboutPage.headlineAccent}</span>
                {t.aboutPage.headlineAfter}
              </span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-ink/65 md:text-lg">
              {t.aboutPage.p1}
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink/65 md:text-lg">
              {t.aboutPage.p2}
            </p>
            <p className="mt-4 text-base leading-relaxed text-ink/65 md:text-lg">
              {t.aboutPage.p3}
            </p>
            {onlineOnly ? null : (
              <div className="mt-10 mb-6 flex items-center gap-3">
                <GymLogo size={56} />
                <div>
                  <a
                    href={siteConfig.gymUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm font-medium text-ink hover:text-sage"
                  >
                    {siteConfig.venue}
                    <span className="block text-ink/50">{t.common.trainingVenue}: {siteConfig.address}</span>
                  </a>
                  <GymInstagramLink className="mt-1 block text-sm text-ink/50 hover:text-sage" />
                </div>
              </div>
            )}
            <SocialLinks />
          </div>
        </div>
      </AnimatedSection>

      <Journey />

      <AnimatedSection className="bg-ink">
        <div className="container-custom">
          <SectionHeading
            light
            eyebrow={t.aboutPage.storyEyebrow}
            title={t.aboutPage.storyTitle}
            description={t.aboutPage.storyDescription}
          />
          <SiteVideo
            src="/videos/min-rejse.mp4"
            poster="/images/from-boy-to-beast.jpg"
            className="mx-auto max-w-md rounded-[2rem]"
            videoClassName="aspect-[9/16] object-cover object-center"
            playOnClick
            controls
          />
        </div>
      </AnimatedSection>

      <AnimatedSection className="bg-sand/50">
        <div className="container-custom">
          <SectionHeading eyebrow={t.aboutPage.philosophyEyebrow} title={t.aboutPage.philosophyTitle} />
          <div className="grid gap-8 md:grid-cols-3">
            {t.aboutPage.philosophy.map((item) => (
              <div key={item.title} className="border-t border-ink/10 pt-5">
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 leading-relaxed text-ink/65">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      <AnimatedSection>
        <div className="container-custom grid items-start gap-14 md:grid-cols-2 md:gap-16 lg:gap-20">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
              {t.aboutPage.howTitle}
            </h2>
            <div className="mt-8 flex items-start gap-5">
              {onlineOnly ? null : <GymLogo size={72} />}
              <p className="leading-relaxed text-ink/65">
                {onlineOnly ? (
                  <>
                    {t.aboutPage.howBodyBefore} {t.aboutPage.howBodyAfter}
                  </>
                ) : (
                  <>
                    {t.aboutPage.howBodyBefore}{" "}
                    <a
                      href={siteConfig.gymUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-medium text-ink underline decoration-sage/50 underline-offset-4 hover:text-sage"
                    >
                      Viborg Fitness Gym
                    </a>
                    {t.aboutPage.howBodyAfter}
                  </>
                )}
              </p>
            </div>
          </div>
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink">
              {t.aboutPage.planTitle}
            </h2>
            <p className="mt-8 leading-relaxed text-ink/65">
              {t.aboutPage.planBody}
            </p>
            <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row">
              <Button
                href={onlineOnly ? "/booking?produkt=online" : "/booking?produkt=session"}
                trackEvent={onlineOnly ? "coaching_cta_clicked" : "pt_cta_clicked"}
              >
                {t.hero.bookPt}
              </Button>
              <Button href="/kontakt" variant="outline">
                {t.hero.talk}
              </Button>
            </div>
          </div>
        </div>
      </AnimatedSection>

      <CtaBanner />
    </>
  );
}
