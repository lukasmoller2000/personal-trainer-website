import { NextRequest, NextResponse } from "next/server";
import {
  BLUEPRINT_PRODUCT_KEY,
  blueprintCheckoutBlockedMessage,
  isBlueprintCheckoutReady,
  readBlueprintPriceId,
} from "@/lib/blueprint";
import { getClientKey, rateLimit } from "@/lib/rate-limit";
import { getStripe } from "@/lib/stripe";
import { STRIPE_CHECKOUT_MODE } from "@/lib/stripe-config";
import { siteUrlFromRequest } from "@/lib/i18n/locale";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function limited(request: NextRequest) {
  const result = rateLimit(`blueprint-checkout:${getClientKey(request)}`);
  if (result.ok) return null;
  return NextResponse.json(
    { error: "Too many attempts. Wait a moment and try again." },
    { status: 429, headers: { "Retry-After": String(result.retryAfterSec) } }
  );
}

export async function POST(request: NextRequest) {
  const blocked = limited(request);
  if (blocked) return blocked;

  if (!isBlueprintCheckoutReady()) {
    return NextResponse.json(
      { error: blueprintCheckoutBlockedMessage() },
      { status: 503 }
    );
  }

  const stripe = getStripe();
  const priceId = readBlueprintPriceId();
  if (!stripe || !priceId) {
    return NextResponse.json(
      { error: blueprintCheckoutBlockedMessage() },
      { status: 503 }
    );
  }

  try {
    const siteUrl = siteUrlFromRequest(request);
    const session = await stripe.checkout.sessions.create({
      mode: STRIPE_CHECKOUT_MODE,
      locale: "en",
      success_url: `${siteUrl}/blueprint/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/blueprint`,
      metadata: {
        productId: BLUEPRINT_PRODUCT_KEY,
        fulfillment: "digital-download",
      },
      line_items: [{ price: priceId, quantity: 1 }],
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Could not start checkout. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error(
      "Blueprint checkout failed",
      error instanceof Error ? error.name : "unknown"
    );
    return NextResponse.json(
      { error: "Could not start checkout. Please try again." },
      { status: 500 }
    );
  }
}
