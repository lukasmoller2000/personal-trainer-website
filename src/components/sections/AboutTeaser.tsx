import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { AnimatedSection } from "@/components/ui/AnimatedSection";
import { GymInstagramLink, SocialLinks } from "@/components/layout/SocialLinks";
import { GymLogo } from "@/components/layout/GymLogo";
import { siteConfig } from "@/lib/utils";
import { getRequestLocale } from "@/lib/i18n/locale";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function AboutTeaser() {
  const locale = await getRequestLocale();
  const t = getDictionary(locale);
  const onlineOnly = locale === "en";

  return (
    <AnimatedSection className="bg-[#eadfce] pb-10 md:pb-12 lg:pb-14">
      <div className="container-custom grid items-start gap-8 lg:grid-cols-[auto_1fr] lg:gap-10">
        <figure className="relative m-0 mx-auto h-[180px] w-[160px] shrink-0 self-start overflow-hidden rounded-2xl bg-ink lg:mx-0 lg:h-[165px] lg:w-[130px] lg:justify-self-start">
          <Image
            src="/images/lukas-portrait.png"
            alt={t.aboutTeaser.portraitAlt}
            fill
            className="object-cover object-[center_24%]"
            sizes="(min-width: 1024px) 130px, 160px"
          />
        </figure>
        <div className="min-w-0">
          <SectionHeading
            align="left"
            eyebrow={t.aboutTeaser.eyebrow}
            title={siteConfig.trainer}
            description={t.aboutTeaser.description}
          />
          <p className="mb-4 leading-relaxed text-ink/65">
            {t.aboutTeaser.body}
          </p>
          {onlineOnly ? null : (
            <div className="mb-6 flex items-center gap-3">
              <GymLogo size={56} />
              <div>
                <a href={siteConfig.gymUrl} target="_blank" rel="noreferrer" className="text-sm font-medium text-ink hover:text-sage">
                  {siteConfig.venue}
                  <span className="block text-ink/50">{t.common.trainingVenue}: {siteConfig.address}</span>
                </a>
                <GymInstagramLink className="mt-1 block text-sm text-ink/50 hover:text-sage" />
              </div>
            </div>
          )}
          <div className="mb-8">
            <SocialLinks />
          </div>
          <Button href="/om" variant="outline">
            {t.aboutTeaser.readMore}
          </Button>
        </div>
      </div>
    </AnimatedSection>
  );
}
