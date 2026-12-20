import { trySendCustomerEmail } from "@/lib/mail";
import {
  blueprintDownloadUrl,
  buildBlueprintDeliveryEmail,
  isBlueprintCheckoutSession,
  verifyBlueprintCheckoutSession,
  type BlueprintCheckoutSession,
} from "@/lib/blueprint";

export async function fulfillPaidBlueprintSession(session: BlueprintCheckoutSession) {
  const verified = verifyBlueprintCheckoutSession(session);
  if (!verified.ok) {
    return { ok: false as const, reason: verified.reason };
  }

  if (verified.email) {
    const mail = buildBlueprintDeliveryEmail({
      firstName: verified.firstName,
      pdfDownloadUrl: blueprintDownloadUrl(verified.sessionId, "pdf"),
      trackerDownloadUrl: blueprintDownloadUrl(verified.sessionId, "tracker"),
    });
    await trySendCustomerEmail({
      to: verified.email,
      subject: mail.subject,
      text: mail.text,
    });
  }

  return { ok: true as const, email: verified.email };
}

export function shouldFulfillBlueprintSession(session: {
  metadata?: Record<string, string> | null;
}) {
  return isBlueprintCheckoutSession(session);
}
