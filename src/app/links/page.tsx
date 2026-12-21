import type { Metadata, Viewport } from "next";
import { LinksPage } from "@/components/links/LinksPage";
import { pageSeo } from "@/lib/seo";

const title = "Lukas Møller — Links";
const description =
  "12-Week Push / Pull / Legs guide, 1:1 Online Coaching, and socials for Lukas Møller (@lukasvmj_fit).";

export const viewport: Viewport = {
  themeColor: "#011010",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  ...pageSeo("/links", {
    title,
    description,
    openGraph: {
      locale: "en_US",
      title,
      description,
      images: [
        {
          url: "/images/lukas-portrait.png",
          width: 473,
          height: 922,
          alt: "Lukas Møller",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/images/lukas-portrait.png"],
    },
  }),
  title: { absolute: title },
};

export default function LinksRoute() {
  return <LinksPage />;
}
