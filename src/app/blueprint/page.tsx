import type { Metadata } from "next";
import { BlueprintLanding } from "@/components/blueprint/BlueprintLanding";
import { BLUEPRINT_SHORT_DESCRIPTION, BLUEPRINT_TITLE } from "@/lib/blueprint";
import { pageSeo } from "@/lib/seo";

export const metadata: Metadata = pageSeo("/blueprint", {
  title: BLUEPRINT_TITLE,
  description: BLUEPRINT_SHORT_DESCRIPTION,
  openGraph: {
    locale: "en_US",
    title: BLUEPRINT_TITLE,
    description: BLUEPRINT_SHORT_DESCRIPTION,
    images: [
      {
        url: "/images/blueprint-cover.png",
        width: 720,
        height: 960,
        alt: "12-Week Hypertrophy Blueprint cover",
      },
    ],
  },
});

export default function BlueprintPage() {
  return <BlueprintLanding />;
}
