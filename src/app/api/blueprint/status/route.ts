import { NextRequest, NextResponse } from "next/server";
import {
  isCheckoutSessionId,
  verifyBlueprintCheckoutSession,
  type BlueprintCheckoutSession,
} from "@/lib/blueprint";
import { getClientKey, rateLimit } from "@/lib/rate-limit";
import { getStripe } from "@/lib/stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const limited = rateLimit(`blueprint-status:${getClientKey(request)}`, 40);
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many attempts. Wait a moment and try again." },
      { status: 429, headers: { "Retry-After": String(limited.retryAfterSec) } }
    );
  }

  const sessionId = request.nextUrl.searchParams.get("session_id")?.trim() ?? "";
  if (!isCheckoutSessionId(sessionId)) {
    return NextResponse.json({ paid: false, error: "Payment could not be verified." }, { status: 400 });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ paid: false, error: "Payment could not be verified." }, { status: 503 });
  }

  try {
    const session = (await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["line_items.data.price.product"],
    })) as BlueprintCheckoutSession;
    const verified = verifyBlueprintCheckoutSession(session);
    if (!verified.ok) {
      return NextResponse.json({
        paid: false,
        pending: verified.reason === "unpaid",
      });
    }
    return NextResponse.json({
      paid: true,
      email: verified.email,
      firstName: verified.firstName,
    });
  } catch {
    return NextResponse.json({ paid: false, error: "Payment could not be verified." }, { status: 403 });
  }
}
