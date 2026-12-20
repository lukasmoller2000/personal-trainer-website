import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { Stats } from "@/components/sections/Stats";
import { Values } from "@/components/sections/Values";
import { ForWhom } from "@/components/sections/ForWhom";
import { Offerings } from "@/components/sections/Offerings";
import { BlueprintCallout } from "@/components/sections/BlueprintCallout";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Testimonials } from "@/components/sections/Testimonials";
import { AboutTeaser } from "@/components/sections/AboutTeaser";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { pageSeo } from "@/lib/seo";
import { getRequestLocale } from "@/lib/i18n/locale";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return pageSeo("/", {}, locale);
}

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <Values />
      <ForWhom />
      <Offerings />
      <BlueprintCallout />
      <Testimonials />
      <HowItWorks />
      <AboutTeaser />
      <CtaBanner />
    </>
  );
}
