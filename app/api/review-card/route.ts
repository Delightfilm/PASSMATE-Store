import { createHash, timingSafeEqual, randomUUID } from "node:crypto";
import { reviewPrice, reviewProduct } from "@/lib/review-product";

export const runtime = "nodejs";
const headers = { "Cache-Control": "private, no-store", "X-Robots-Tag": "noindex" };
const unavailable = (status: number) => Response.json({ available: false }, { status, headers });
// Public identifiers pinned to the verified Commerce / INIpayTest pair.
// Even misconfigured deployment variables must never select a live channel.
const testIdentity = "1354433e443d64d8a88506e84b6f751c1818a0f888726796179960d5673243d5";

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const local = process.env.NODE_ENV !== "production" && /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin || "");
  if (!origin || (!local && origin !== "https://www.mypassmate.com") || req.headers.get("host") !== new URL(origin).host ||
    !req.headers.get("content-type")?.startsWith("application/json") ||
    !/^[1-9]\d{0,2}$/.test(req.headers.get("content-length") ?? "")) return unavailable(403);

  const hash = (process.env.REVIEW_ACCESS_HASH ?? "").trim();
  const storeId = (process.env.REVIEW_PORTONE_STORE_ID ?? "").trim();
  const channelKey = (process.env.REVIEW_INICIS_TEST_CHANNEL ?? "").trim();
  const expiry = Date.parse((process.env.REVIEW_EXPIRES_AT ?? "").trim());
  if (!/^[a-f0-9]{64}$/.test(hash) || !(expiry > Date.now()) ||
      createHash("sha256").update(storeId + "|" + channelKey).digest("hex") !== testIdentity ||
      !/^store-[0-9a-f-]{36}$/.test(storeId) || !/^channel-key-[0-9a-f-]{36}$/.test(channelKey))
    return unavailable(503);

  const payload = await req.json().catch(() => null);
  if (typeof payload?.code !== "string" || payload.code.length > 64 ||
      !timingSafeEqual(Buffer.from(hash, "hex"), createHash("sha256").update(payload.code).digest()))
    return unavailable(403);

  const price = await reviewPrice();
  if (!price || payload.consent !== true) return unavailable(409);
  // Isolated browser SDK call. No orders or payment events in the sales system.
  return Response.json({
    storeId, channelKey, paymentId: "pm-review-" + randomUUID().replaceAll("-", "").slice(0, 24),
    orderName: reviewProduct, totalAmount: price, currency: "CURRENCY_KRW", payMethod: "CARD",
    // Required by Inicis PC checkout. Only synthetic buyer details are sent on the test channel.
    customer: { fullName: "결제창테스트", phoneNumber: "010-0000-0000", email: "review@example.com" },
  }, { headers });
}
