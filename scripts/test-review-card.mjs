import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import fs from "node:fs";
import { parseEnv } from "node:util";
import { loadAnalyticsTs } from "./helpers/load-analytics-ts.mjs";

// No network. Only the browser-visible test identifiers are used if installed.
const local = fs.existsSync(".env.local") ? parseEnv(fs.readFileSync(".env.local", "utf8")) : {};
const env = {
  NODE_ENV: "production",
  REVIEW_ACCESS_HASH: createHash("sha256").update("fixture-only").digest("hex"),
  REVIEW_EXPIRES_AT: new Date(Date.now() + 600_000).toISOString() + "\r\n",
  REVIEW_PORTONE_STORE_ID: local.REVIEW_PORTONE_STORE_ID,
  REVIEW_INICIS_TEST_CHANNEL: local.REVIEW_INICIS_TEST_CHANNEL,
};
let price = 5900;
let reads = 0;
const { POST } = loadAnalyticsTs("app/api/review-card/route.ts",
  { process: { env }, Response, Buffer },
  { "server-only": {}, "@/lib/server-product-prices": {
    getServerProductPrices: async (slugs) => {
      reads++;
      assert.equal(slugs.join(","), "computer-literacy-2");
      return { "computer-literacy-2": price };
    },
  } });
const origin = "https://www.mypassmate.com";
async function call(changes = {}, overrides = {}) {
  const body = JSON.stringify({ code: "fixture-only", consent: true, ...changes });
  const response = await POST(new Request(origin + "/api/review-card/", {
    method: "POST", body, headers: {
      origin, host: "www.mypassmate.com", "content-type": "application/json",
      "content-length": String(Buffer.byteLength(body)), ...overrides,
    },
  }));
  assert.match(response.headers.get("cache-control"), /no-store/);
  return response;
}
assert.equal((await call({}, {origin:"https://other.example"})).status, 403);
assert.equal((await call({}, {host:"other.example"})).status, 403);
assert.equal((await call({}, {"content-length":"10000"})).status, 403);
const channel = env.REVIEW_INICIS_TEST_CHANNEL;
env.REVIEW_INICIS_TEST_CHANNEL = "channel-key-00000000-0000-0000-0000-000000000000";
assert.equal((await call()).status, 503);
env.REVIEW_INICIS_TEST_CHANNEL = channel;
assert.equal(reads, 0);
if (channel && env.REVIEW_PORTONE_STORE_ID) {
  assert.equal((await call({code:"incorrect"})).status, 403);
  assert.equal(reads, 0);
  assert.equal((await call({consent:false})).status, 409);
  price = 9900;
  assert.equal((await call()).status, 409);
  price = 5900;
  const one = await (await call({totalAmount:1,channelKey:"forged",payMethod:"TRANSFER"})).json();
  assert.equal(one.totalAmount, 5900);
  assert.equal(one.channelKey === channel, true);
  assert.equal(one.payMethod, "CARD");
  assert.ok(one.paymentId.startsWith("pm-review-"));
  assert.notEqual(one.paymentId, (await (await call()).json()).paymentId);
  assert.equal(one.customer.email,"review@example.com");
  assert.equal(one.orderId, undefined);
  env.REVIEW_EXPIRES_AT = "2000-01-01T00:00:00Z";
  assert.equal((await call()).status, 503);
  console.log("Verified code, consent, expiry, disabled channel, single SKU, price, test buyer and unique payment IDs.");
} else {
  assert.equal((await call()).status, 503);
  console.log("Fail-closed checks passed. Set local review identifiers to exercise the test-channel branch.");
}
