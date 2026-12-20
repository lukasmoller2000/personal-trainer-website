import { NextRequest, NextResponse } from "next/server";
import {
  BLUEPRINT_FILES,
  isBlueprintFileKey,
  isCheckoutSessionId,
  verifyBlueprintCheckoutSession,
  type BlueprintCheckoutSession,
} from "@/lib/blueprint";
import { readBlueprintFile } from "@/lib/blueprint-files";
import { getClientKey, rateLimit } from "@/lib/rate-limit";
import { getStripe } from "@/lib/stripe";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function limited(request: NextRequest) {
  const result = rateLimit(`blueprint-download:${getClientKey(request)}`, 30);
  if (result.ok) return null;
  return NextResponse.json(
    { error: "Too many attempts. Wait a moment and try again." },
    { status: 429, headers: { "Retry-After": String(result.retryAfterSec) } }
  );
}

export async function GET(request: NextRequest) {
  const blocked = limited(request);
  if (blocked) return blocked;

  const sessionId = request.nextUrl.searchParams.get("session_id")?.trim() ?? "";
  const file = request.nextUrl.searchParams.get("file")?.trim() ?? "";

  if (!isCheckoutSessionId(sessionId) || !isBlueprintFileKey(file)) {
    return NextResponse.json({ error: "Download is not available." }, { status: 400 });
  }

  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json({ error: "Download is not available." }, { status: 503 });
  }

  try {
    const session = (await stripe.checkout.sessions.retrieve(sessionId, {
      expand: ["line_items.data.price.product"],
    })) as BlueprintCheckoutSession;

    const verified = verifyBlueprintCheckoutSession(session);
    if (!verified.ok) {
      return NextResponse.json({ error: "Download is not available." }, { status: 403 });
    }

    const bytes = await readBlueprintFile(file);
    const meta = BLUEPRINT_FILES[file];

    return new NextResponse(bytes, {
      status: 200,
      headers: {
        "Content-Type": meta.contentType,
        "Content-Disposition": `attachment; filename="${meta.filename}"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error(
      "Blueprint download failed",
      error instanceof Error ? error.name : "unknown"
    );
    return NextResponse.json({ error: "Download is not available." }, { status: 403 });
  }
}
