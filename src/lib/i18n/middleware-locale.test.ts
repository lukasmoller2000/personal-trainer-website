import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { NextRequest } from "next/server";
import { middleware } from "../../middleware";

function request(url: string, cookie?: string) {
  return new NextRequest(url, {
    headers: cookie ? { cookie } : undefined,
  });
}

describe("host locale middleware", () => {
  it("redirects lukasmoller.com public pages to /en by default", () => {
    const response = middleware(request("https://lukasmoller.com/ydelser"));
    assert.equal(response.status, 307);
    assert.equal(response.headers.get("location"), "https://lukasmoller.com/en/ydelser");
  });

  it("keeps an explicit Danish choice on lukasmoller.com", () => {
    const response = middleware(request("https://lukasmoller.com/ydelser", "lm_lang=da"));
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("x-locale"), "da");
  });

  it("defaults lukasmoller.dk to Danish and still serves /en", () => {
    const danish = middleware(request("https://www.lukasmoller.dk/"));
    assert.equal(danish.status, 200);
    assert.equal(danish.headers.get("x-locale"), "da");

    const english = middleware(request("https://www.lukasmoller.dk/en"));
    assert.equal(english.status, 200);
    assert.equal(english.headers.get("x-middleware-rewrite"), "https://www.lukasmoller.dk/");
    assert.equal(english.headers.get("x-locale"), "en");

    const links = middleware(request("https://www.lukasmoller.dk/links"));
    assert.equal(links.status, 200);
    assert.equal(links.headers.get("x-locale"), "da");
  });

  it("does not intercept API, webhook, or metadata routes", () => {
    for (const path of [
      "/api/checkout",
      "/api/stripe/webhook",
      "/api/blueprint/download",
      "/robots.txt",
      "/sitemap.xml",
    ]) {
      const response = middleware(request(`https://lukasmoller.com${path}`));
      assert.equal(response.status, 200, path);
      assert.equal(response.headers.get("location"), null, path);
    }
  });
});
