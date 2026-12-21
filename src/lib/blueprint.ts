/**
 * 12-Week Hypertrophy Blueprint — digital product sold at /blueprint.
 * Price IDs come from env. Live mode may fall back to the known live Price ID.
 * Files live in /private/blueprint and are never served from /public.
 */

import {
  isPaymentsEnabledByFlag,
  stripeConfigBlocker,
} from "@/lib/commerce";
import { evaluateStripeConfig, getStripeMode } from "@/lib/stripe-config";
import { getSiteUrl, siteConfig } from "@/lib/utils";
import { isValidEmail } from "@/lib/validation";

export const BLUEPRINT_PRODUCT_KEY = "hypertrophy-blueprint" as const;
export const BLUEPRINT_STRIPE_PRODUCT_ID = "prod_VqZOphrONjUdQE";
export const BLUEPRINT_LIVE_PRICE_ID = "price_1UosG9ABNXfHu3onCg29FaYW";
export const BLUEPRINT_PRICE_ENV = "STRIPE_PRICE_HYPERTROPHY_BLUEPRINT";
export const BLUEPRINT_AMOUNT_CENTS = 1900;
export const BLUEPRINT_CURRENCY = "usd" as const;
export const BLUEPRINT_PRICE_LABEL = "$19 USD";

export const BLUEPRINT_TITLE =
  "12-Week Push / Pull / Legs + Excel/Google Sheets Tracker";

export const BLUEPRINT_SHORT_DESCRIPTION =
  "A plain-English 12-week Push / Pull / Legs plan you can actually stick to. Get the 11-page PDF guide and 5-tab Excel/Google Sheets tracker: Push A/B, Pull A/B, and Legs A/B, flexible 3-day, 4–5 day rotating, or 6-day schedules, 6 proven exercises per workout, simple double progression, 20 easy exercise swaps, and practical nutrition and recovery rules for a lifestyle that lasts. Instant download.";

export const BLUEPRINT_FILES = {
  pdf: {
    key: "pdf" as const,
    filename: "Lukas_Moller_12_Week_Hypertrophy_Program.pdf",
    contentType: "application/pdf",
    label: "12-Week Push / Pull / Legs (PDF Guide)",
  },
  tracker: {
    key: "tracker" as const,
    filename: "Lukas_Moller_12_Week_Hypertrophy_Tracker.xlsx",
    contentType:
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    label: "Interactive 12-Week Training Tracker (Excel & Google Sheets)",
  },
} as const;

export type BlueprintFileKey = keyof typeof BLUEPRINT_FILES;

export type BlueprintCheckoutSession = {
  id: string;
  payment_status?: string | null;
  amount_total?: number | null;
  currency?: string | null;
  customer_email?: string | null;
  customer_details?: { email?: string | null; name?: string | null } | null;
  metadata?: Record<string, string> | null;
  line_items?: {
    data?: Array<{
      price?:
        | string
        | {
            id?: string;
            product?: string | { id?: string } | null;
          }
        | null;
    }>;
  } | null;
};

export type BlueprintVerifyOk = {
  ok: true;
  sessionId: string;
  email: string | null;
  firstName: string;
};

export type BlueprintVerifyBlocked = {
  ok: false;
  reason:
    | "unpaid"
    | "amount_mismatch"
    | "currency_mismatch"
    | "price_mismatch"
    | "product_mismatch"
    | "missing_price";
};

export type BlueprintVerifyResult = BlueprintVerifyOk | BlueprintVerifyBlocked;

function readEnv(name: string) {
  return process.env[name]?.trim() ?? "";
}

export function isBlueprintFileKey(value: string): value is BlueprintFileKey {
  return value === "pdf" || value === "tracker";
}

export function isCheckoutSessionId(value: string) {
  return /^cs_(test|live)_[A-Za-z0-9]+$/.test(value);
}

/** Env Price ID first. Live production may use the known live Price ID. */
export function readBlueprintPriceId() {
  const fromEnv = readEnv(BLUEPRINT_PRICE_ENV);
  if (fromEnv) return fromEnv;
  if (getStripeMode() === "live") return BLUEPRINT_LIVE_PRICE_ID;
  return null;
}

export function isBlueprintCheckoutReady() {
  if (!isPaymentsEnabledByFlag()) return false;
  if (stripeConfigBlocker()) return false;
  if (!evaluateStripeConfig().ok) return false;
  return Boolean(readBlueprintPriceId());
}

export function blueprintCheckoutBlockedMessage() {
  if (!isPaymentsEnabledByFlag()) {
    return "Checkout is not available yet. Please try again shortly.";
  }
  const blocker = stripeConfigBlocker();
  if (blocker) return "Checkout is not available yet. Please try again shortly.";
  if (!evaluateStripeConfig().ok) {
    return "Checkout is not available yet. Please try again shortly.";
  }
  if (!readBlueprintPriceId()) {
    return "Checkout is not configured for this product yet.";
  }
  return "Checkout is not available yet. Please try again shortly.";
}

export function isBlueprintCheckoutSession(session: {
  metadata?: Record<string, string> | null;
}) {
  const productId = session.metadata?.productId?.trim();
  const product = session.metadata?.product?.trim();
  return productId === BLUEPRINT_PRODUCT_KEY || product === BLUEPRINT_PRODUCT_KEY;
}

export function priceIdsFromBlueprintSession(session: BlueprintCheckoutSession) {
  const priceIds: string[] = [];
  for (const item of session.line_items?.data ?? []) {
    const price = item.price;
    if (typeof price === "string") priceIds.push(price);
    else if (price?.id) priceIds.push(price.id);
  }
  return priceIds;
}

export function productIdsFromBlueprintSession(session: BlueprintCheckoutSession) {
  const productIds: string[] = [];
  for (const item of session.line_items?.data ?? []) {
    const price = item.price;
    if (!price || typeof price === "string") continue;
    const product = price.product;
    if (typeof product === "string") productIds.push(product);
    else if (product?.id) productIds.push(product.id);
  }
  return productIds;
}

export function customerEmailFromBlueprintSession(session: BlueprintCheckoutSession) {
  const email =
    session.customer_details?.email?.trim() || session.customer_email?.trim() || "";
  return isValidEmail(email) ? email : null;
}

export function firstNameFromBlueprintSession(session: BlueprintCheckoutSession) {
  const raw = session.customer_details?.name?.trim() ?? "";
  const first = raw.split(/\s+/)[0] ?? "";
  return first || "there";
}

/**
 * Paid access is granted only when Stripe reports paid, $19 USD, and the
 * Hypertrophy Blueprint Price (and Product, when expanded) match.
 */
export function verifyBlueprintCheckoutSession(
  session: BlueprintCheckoutSession
): BlueprintVerifyResult {
  const expectedPriceId = readBlueprintPriceId();
  if (!expectedPriceId) return { ok: false, reason: "missing_price" };

  if (session.payment_status !== "paid") {
    return { ok: false, reason: "unpaid" };
  }

  const currency = session.currency?.trim().toLowerCase() ?? "";
  if (currency !== BLUEPRINT_CURRENCY) {
    return { ok: false, reason: "currency_mismatch" };
  }

  if (session.amount_total !== BLUEPRINT_AMOUNT_CENTS) {
    return { ok: false, reason: "amount_mismatch" };
  }

  const priceIds = priceIdsFromBlueprintSession(session);
  if (priceIds.length === 0 || !priceIds.includes(expectedPriceId)) {
    return { ok: false, reason: "price_mismatch" };
  }

  const productIds = productIdsFromBlueprintSession(session);
  if (productIds.length > 0 && !productIds.includes(BLUEPRINT_STRIPE_PRODUCT_ID)) {
    return { ok: false, reason: "product_mismatch" };
  }

  return {
    ok: true,
    sessionId: session.id,
    email: customerEmailFromBlueprintSession(session),
    firstName: firstNameFromBlueprintSession(session),
  };
}

export function blueprintDownloadPath(sessionId: string, file: BlueprintFileKey) {
  const params = new URLSearchParams({ session_id: sessionId, file });
  return `/api/blueprint/download?${params.toString()}`;
}

export function blueprintDownloadUrl(sessionId: string, file: BlueprintFileKey) {
  return `${getSiteUrl()}${blueprintDownloadPath(sessionId, file)}`;
}

export function blueprintSuccessPath(sessionId: string) {
  return `/blueprint/success?session_id=${encodeURIComponent(sessionId)}`;
}

export function buildBlueprintDeliveryEmail(input: {
  firstName: string;
  pdfDownloadUrl: string;
  trackerDownloadUrl: string;
}) {
  const firstName = input.firstName.trim() || "there";
  return {
    subject: "Your 12-Week Push / Pull / Legs plan is ready (+ Training Tracker) 💪",
    text: `Hey ${firstName},

Thank you for picking up the 12-Week Push / Pull / Legs plan — let's get to work.

Everything you need for the next 12 weeks is linked below:

1. 12-Week Push / Pull / Legs (PDF Guide): ${BLUEPRINT_FILES.pdf.filename}
   Download Link: ${input.pdfDownloadUrl}
2. 12-Week Training Tracker (Excel & Google Sheets): ${BLUEPRINT_FILES.tracker.filename}
   Download Link: ${input.trackerDownloadUrl}

Your 3-Step Quick Start (takes 5 minutes):
1. Read pages 2–3 of the PDF: how hard sets should feel, the 5-minute warm-up, and simple double progression.
2. Open the Tracker in Microsoft Excel—or upload it to Google Drive and click Open with Google Sheets—then fill in Start & Overview (kg or lb, goal, start date).
3. Check page 8 if a machine is taken, pick the 3-day, 4–5 day, or 6-day schedule that fits your week, and start your first workout.

Stick to the logbook, keep your reps clean, and beat last week by even one extra rep. Small wins add up fast over 12 weeks.

If you hit a PR or want to share your progress, tag me on TikTok or Instagram (@lukasvmj_fit) or check out training breakdowns on YouTube (@lukasvmj).

If you have any trouble downloading your files, just reply directly to this email and I'll get you sorted out.

Train smart,
Lukas Møller
@lukasvmj_fit · @lukasvmj · lukasmoller.dk

Need help? ${siteConfig.links.email}`,
  };
}

export const BLUEPRINT_INCLUDED = [
  {
    title: "11-page plain-English PDF guide",
    text: "The full 12-week plan in clear language: how to train, the six workouts, exercise swaps, and simple nutrition and recovery rules.",
  },
  {
    title: "5-tab Excel / Google Sheets tracker",
    text: "Start & Overview, Weeks 1–4, Weeks 5–8, Weeks 9–12, and Exercise Swaps. Log weight and reps; estimated 1RM updates automatically.",
  },
  {
    title: "Push / Pull / Legs, A and B",
    text: "Push A/B, Pull A/B, and Legs A/B. Six proven exercises per workout, about 45–60 minutes a session.",
  },
  {
    title: "3, 4–5, or 6 days a week",
    text: "Train 3 days, rotate Push → Pull → Legs → Rest on 4–5 days, or run the full split 6 days. Pick the schedule you can keep.",
  },
  {
    title: "20 easy exercise swaps",
    text: "If a machine is taken or a lift feels off on your joints, swap it and stick with the version you can track.",
  },
  {
    title: "Nutrition and recovery that last",
    text: "Simple calorie and protein targets, sleep, steps, water, and the few supplements worth buying — a lifestyle that lasts.",
  },
] as const;

export const BLUEPRINT_FAQ = [
  {
    q: "What do I get after I pay?",
    a: "Instant access to the 11-page plain-English PDF guide and the 5-tab Excel/Google Sheets tracker. Download both on the confirmation page. If email delivery is available, the same links also arrive in your inbox.",
  },
  {
    q: "Do I need a specific gym?",
    a: "No. The plan works in a commercial gym or a well-equipped home gym. Page 8 lists 20 easy exercise swaps if a machine is taken or missing.",
  },
  {
    q: "Can I use Google Sheets instead of Excel?",
    a: "Yes. Upload the tracker to Google Drive and open it with Google Sheets. Fill in Start & Overview first (kg or lb, goal, start date).",
  },
  {
    q: "Is this a subscription?",
    a: "No. $19 USD is a one-time payment. The files are yours to keep and re-run.",
  },
  {
    q: "Who is this for?",
    a: "Anyone who wants a clear Push / Pull / Legs plan — whether you are newer to the gym or have been lifting for years — and would rather follow simple rules than hop programs.",
  },
  {
    q: "How many days a week do I train?",
    a: "You choose. Run 3 days a week, rotate Push → Pull → Legs → Rest on 4–5 days, or train 6 days with a full rest day. Consistency beats a perfect calendar.",
  },
  {
    q: "What if I cannot download the files?",
    a: `Use the confirmation page from your Stripe receipt, or email ${siteConfig.links.email} and Lukas will get you sorted.`,
  },
] as const;
