import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  BLUEPRINT_AMOUNT_CENTS,
  BLUEPRINT_LIVE_PRICE_ID,
  BLUEPRINT_PRODUCT_KEY,
  BLUEPRINT_STRIPE_PRODUCT_ID,
  blueprintDownloadPath,
  buildBlueprintDeliveryEmail,
  isBlueprintCheckoutSession,
  isBlueprintFileKey,
  isCheckoutSessionId,
  readBlueprintPriceId,
  verifyBlueprintCheckoutSession,
  type BlueprintCheckoutSession,
} from "./blueprint";

const KEYS = [
  "STRIPE_PRICE_HYPERTROPHY_BLUEPRINT",
  "STRIPE_MODE",
  "NODE_ENV",
  "VERCEL_ENV",
] as const;

function withEnv(
  values: Partial<Record<(typeof KEYS)[number], string>>,
  run: () => void
) {
  const env = process.env as Record<string, string | undefined>;
  const previous = Object.fromEntries(KEYS.map((key) => [key, env[key]]));
  try {
    for (const key of KEYS) {
      const value = values[key];
      if (value === undefined) delete env[key];
      else env[key] = value;
    }
    run();
  } finally {
    for (const key of KEYS) {
      const value = previous[key];
      if (value === undefined) delete env[key];
      else env[key] = value;
    }
  }
}

function paidSession(
  overrides: Partial<BlueprintCheckoutSession> = {}
): BlueprintCheckoutSession {
  return {
    id: "cs_test_blueprint1",
    payment_status: "paid",
    amount_total: BLUEPRINT_AMOUNT_CENTS,
    currency: "usd",
    customer_email: "lifter@example.com",
    customer_details: { email: "lifter@example.com", name: "Alex Lifter" },
    metadata: { productId: BLUEPRINT_PRODUCT_KEY },
    line_items: {
      data: [
        {
          price: {
            id: "price_test_blueprint",
            product: BLUEPRINT_STRIPE_PRODUCT_ID,
          },
        },
      ],
    },
    ...overrides,
  };
}

describe("blueprint product", () => {
  it("reads the Price ID from env and falls back only in live mode", () => {
    withEnv({ NODE_ENV: "development" }, () => {
      assert.equal(readBlueprintPriceId(), null);
    });
    withEnv(
      {
        NODE_ENV: "development",
        STRIPE_PRICE_HYPERTROPHY_BLUEPRINT: "price_test_blueprint",
      },
      () => {
        assert.equal(readBlueprintPriceId(), "price_test_blueprint");
      }
    );
    withEnv(
      {
        NODE_ENV: "production",
        VERCEL_ENV: "production",
        STRIPE_MODE: "live",
      },
      () => {
        assert.equal(readBlueprintPriceId(), BLUEPRINT_LIVE_PRICE_ID);
      }
    );
  });

  it("accepts a paid $19 USD session for the blueprint price", () => {
    withEnv({ STRIPE_PRICE_HYPERTROPHY_BLUEPRINT: "price_test_blueprint" }, () => {
      const result = verifyBlueprintCheckoutSession(paidSession());
      assert.equal(result.ok, true);
      if (!result.ok) return;
      assert.equal(result.email, "lifter@example.com");
      assert.equal(result.firstName, "Alex");
    });
  });

  it("rejects unpaid, wrong amount, wrong currency, and wrong price", () => {
    withEnv({ STRIPE_PRICE_HYPERTROPHY_BLUEPRINT: "price_test_blueprint" }, () => {
      assert.equal(
        verifyBlueprintCheckoutSession(paidSession({ payment_status: "unpaid" })).ok,
        false
      );
      assert.equal(
        verifyBlueprintCheckoutSession(paidSession({ amount_total: 45000 })).ok,
        false
      );
      assert.equal(
        verifyBlueprintCheckoutSession(paidSession({ currency: "dkk" })).ok,
        false
      );
      assert.equal(
        verifyBlueprintCheckoutSession(
          paidSession({
            line_items: { data: [{ price: { id: "price_other" } }] },
          })
        ).ok,
        false
      );
    });
  });

  it("identifies blueprint sessions from metadata and validates download inputs", () => {
    assert.equal(
      isBlueprintCheckoutSession({ metadata: { productId: BLUEPRINT_PRODUCT_KEY } }),
      true
    );
    assert.equal(isBlueprintCheckoutSession({ metadata: { orderId: "ord_1" } }), false);
    assert.equal(isCheckoutSessionId("cs_live_abc123"), true);
    assert.equal(isCheckoutSessionId("not-a-session"), false);
    assert.equal(isBlueprintFileKey("pdf"), true);
    assert.equal(isBlueprintFileKey("secret"), false);
    assert.match(blueprintDownloadPath("cs_test_blueprint1", "pdf"), /file=pdf/);
  });

  it("builds the approved thank-you email with both download links", () => {
    const mail = buildBlueprintDeliveryEmail({
      firstName: "Alex",
      pdfDownloadUrl: "https://lukasmoller.dk/api/blueprint/download?file=pdf",
      trackerDownloadUrl: "https://lukasmoller.dk/api/blueprint/download?file=tracker",
    });
    assert.match(mail.subject, /Push \/ Pull \/ Legs/);
    assert.match(mail.text, /Hey Alex/);
    assert.match(mail.text, /file=pdf/);
    assert.match(mail.text, /file=tracker/);
    assert.match(mail.text, /Start & Overview/);
    assert.doesNotMatch(mail.text, /RIR|ULPPL|Dashboard & Setup|14-page|32\+/);
  });
});
