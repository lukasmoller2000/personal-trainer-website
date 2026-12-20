/**
 * Customer-facing payment success/cancel copy.
 * No session IDs, Stripe objects, or internal dumps.
 */

export const PAYMENT_CANCEL_QUERY = "annulleret";

export type CustomerOrderStatus = "paid" | "pending" | "failed" | "cancelled" | "unknown";

export function customerOrderStatusLabel(status: string, locale: "da" | "en" = "da"): string {
  if (locale === "en") {
    if (status === "paid") return "Paid";
    if (status === "failed" || status === "cancelled") return "Not paid";
    if (status === "pending") return "Awaiting confirmation";
    return "Unknown";
  }
  if (status === "paid") return "Betalt";
  if (status === "failed" || status === "cancelled") return "Ikke betalt";
  if (status === "pending") return "Afventer bekræftelse";
  return "Ukendt";
}

export function paymentSuccessNextStep(
  input: {
    productId?: string | null;
    hasClipCard: boolean;
    hasTimeslot: boolean;
  },
  locale: "da" | "en" = "da"
) {
  if (locale === "en") {
    if (input.hasClipCard || input.productId === "pack-5") {
      return "Next step: book your first session with the clip card. You can see how many sessions you have left.";
    }
    if (input.hasTimeslot || input.productId === "session") {
      return "Next step: the time is valid once the payment is confirmed. I will get back to you by email if anything is missing.";
    }
    return "Next step: I will get back to you by email or phone.";
  }
  if (input.hasClipCard || input.productId === "pack-5") {
    return "Næste skridt: book din første træning med klippekortet. Du kan se, hvor mange træninger du har tilbage.";
  }
  if (input.hasTimeslot || input.productId === "session") {
    return "Næste skridt: tiden gælder, når betalingen er bekræftet. Jeg vender tilbage på mail, hvis der mangler noget.";
  }
  return "Næste skridt: jeg vender tilbage på mail eller telefon.";
}

export function paymentCancelCopy(locale: "da" | "en" = "da") {
  if (locale === "en") {
    return {
      title: "The payment was not completed",
      body: "No money was charged, and nothing is marked as paid. You can try again or go back.",
      tryAgain: "Try again",
      goBack: "Back to booking",
    };
  }
  return {
    title: "Betalingen blev ikke gennemført",
    body: "Der blev ikke trukket penge, og intet er markeret som betalt. Du kan prøve igen eller gå tilbage.",
    tryAgain: "Prøv igen",
    goBack: "Tilbage til booking",
  };
}

export function bookingCancelQuery(productId: string) {
  return `/booking?produkt=${encodeURIComponent(productId)}&betaling=${PAYMENT_CANCEL_QUERY}`;
}
