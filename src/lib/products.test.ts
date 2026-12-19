import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  getProduct,
  getStripePriceId,
  isCheckoutProduct,
  products,
  resolveCheckoutAmountOre,
  startsCheckoutFromPublicForm,
  trackEventForProduct,
} from "./products";
import { priceLabel } from "./utils";

describe("products", () => {
  it("exposes PT at 450, the 5-pack at 1900, and online coaching at 799", () => {
    const pt = getProduct("session");
    const five = getProduct("pack-5");
    const online = getProduct("online");

    assert.ok(pt);
    assert.ok(five);
    assert.equal(getProduct("pack-10"), undefined);
    assert.ok(online);
    assert.equal(pt.price, 450);
    assert.equal(five.price, 1900);
    assert.equal(five.sessions, 5);
    assert.equal((pt.price ?? 0) * 5 - (five.price ?? 0), 350);
    assert.equal((five.price ?? 0) / five.sessions, 380);
    assert.equal((pt.memberPrice ?? 0) * 5 - (five.memberPrice ?? 0), 150);
    assert.equal((five.memberPrice ?? 0) / five.sessions, 320);
    assert.equal(five.badge, "Spar 350 kr.");
    assert.equal(five.perks.includes("350 kr. under 5 enkeltbookinger"), true);
    assert.equal(five.priceNote, "380 kr. pr. træning");
    assert.equal(five.perks.includes("380 kr. pr. træning"), true);
    assert.equal(online.price, 799);
    assert.equal(pt.memberPrice, 350);
    assert.equal(pt.memberPriceLabel, "VFG-medlem");
    assert.equal(pt.memberPriceNote, "pr. session");
    assert.match(pt.memberNote ?? "", /350 kr/);
    assert.equal(five.memberPrice, 1600);
    assert.equal(five.memberPriceLabel, "VFG-medlem");
    assert.equal(five.memberPriceNote, "320 kr. pr. træning");
    assert.match(five.memberNote ?? "", /1\.600 kr/);
    assert.equal(online.memberPrice, undefined);
    assert.equal(online.memberNote, undefined);
    assert.equal(online.pricePrefix, undefined);
    assert.equal(products.length, 3);
    assert.equal(products.filter((product) => product.kind === "pack").length, 1);
  });

  it("looks up checkout amount from product id and ignores client price", () => {
    assert.equal(resolveCheckoutAmountOre("session", 1), 45000);
    assert.equal(resolveCheckoutAmountOre("session", 1, true), 35000);
    assert.equal(resolveCheckoutAmountOre("pack-5", 999999), 190000);
    assert.equal(resolveCheckoutAmountOre("pack-5", 1, true), 160000);
    assert.equal(resolveCheckoutAmountOre("pack-10"), null);
    assert.equal(resolveCheckoutAmountOre("online", 1), null);
    assert.equal(resolveCheckoutAmountOre("unknown", 300), null);
  });

  it("has no Stripe Price IDs until they are provided for real", () => {
    assert.equal(getStripePriceId("session"), null);
    assert.equal(getStripePriceId("pack-5"), null);
    assert.equal(getStripePriceId("online"), null);
    assert.equal(getStripePriceId("unknown"), null);
    assert.equal(
      products.every((product) => !product.stripePriceId),
      true
    );
  });

  it("formats exact prices without Fra", () => {
    const pt = getProduct("session");
    const online = getProduct("online");
    assert.ok(pt);
    assert.ok(online);

    const ptLabel = priceLabel(pt);
    const onlineLabel = priceLabel(online);

    assert.match(ptLabel, /450/);
    assert.doesNotMatch(ptLabel, /250/);
    assert.doesNotMatch(ptLabel, /^Fra /);
    assert.match(onlineLabel, /799/);
    assert.match(onlineLabel, /md/);
    assert.doesNotMatch(onlineLabel, /^Fra /);
    assert.doesNotMatch(onlineLabel, /VFG-medlem/);
  });

  it("maps product CTAs to track events", () => {
    assert.equal(trackEventForProduct("session"), "pt_cta_clicked");
    assert.equal(trackEventForProduct("pack-5"), "pt_cta_clicked");
    assert.equal(trackEventForProduct("online"), "coaching_cta_clicked");
  });

  it("keeps online coaching as inquiry-only until payment model is decided", () => {
    const session = getProduct("session");
    const pack = getProduct("pack-5");
    const online = getProduct("online");
    assert.ok(session);
    assert.ok(pack);
    assert.ok(online);
    assert.equal(online.paymentsAvailable, false);
    assert.equal(online.bookingType, "inquiry");
    assert.equal(isCheckoutProduct(online), false);
    assert.equal(startsCheckoutFromPublicForm(online), false);
    assert.equal(isCheckoutProduct(session), true);
    assert.equal(startsCheckoutFromPublicForm(session), false);
    assert.equal(isCheckoutProduct(pack), true);
    assert.equal(startsCheckoutFromPublicForm(pack), true);
  });
});
