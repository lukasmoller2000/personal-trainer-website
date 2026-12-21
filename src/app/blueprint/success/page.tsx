import type { Metadata } from "next";
import { BlueprintChrome } from "@/components/blueprint/BlueprintChrome";
import { BlueprintSuccess } from "@/components/blueprint/BlueprintSuccess";
import { pageSeo } from "@/lib/seo";

export const metadata: Metadata = pageSeo("/blueprint/success", {
  title: "Your Push / Pull / Legs download",
  description: "Download your 12-Week Push / Pull / Legs guide and training tracker.",
  robots: { index: false, follow: false },
  twitter: {
    card: "summary",
    title: "Your Push / Pull / Legs download",
    description: "Download your 12-Week Push / Pull / Legs guide and training tracker.",
  },
});

export default async function BlueprintSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { session_id: sessionId } = await searchParams;

  return (
    <section lang="en" className="bg-cream pb-20 pt-32 md:pb-28 md:pt-40">
      <BlueprintChrome />
      <div className="container-custom">
        <BlueprintSuccess sessionId={sessionId?.trim() ?? ""} />
      </div>
    </section>
  );
}
