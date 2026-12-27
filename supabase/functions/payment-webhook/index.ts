import { attemptColumns, reconcile, routeFor, INICIS, KCP } from "../_shared/portone.ts";
import { createSupabaseContext } from "npm:@supabase/server@1.7.0";
import * as PortOne from "jsr:@portone/server-sdk@0.19.0";

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method !== "POST") return json(405, { error: "method_not_allowed" });
  const rawBody = await req.text();
  let webhook: { type?: string; data?: { paymentId?: string; storeId?: string } };
  try {
    webhook = JSON.parse(rawBody);
  } catch {
    return json(400, { error: "invalid_webhook_json" });
  }
  // The untrusted store ID only selects a candidate verification key.
  const route = [routeFor(INICIS), routeFor(KCP)]
    .find(candidate => candidate && candidate.storeId === webhook?.data?.storeId);
  if (!route) return json(400, { error: "webhook_store_mismatch" });
  try {
    await PortOne.Webhook.verify(route.webhookSecret, rawBody, Object.fromEntries(req.headers.entries()));
  } catch {
    return json(400, { error: "invalid_webhook_signature" });
  }
  const paymentId = webhook.data?.paymentId;
  if (!paymentId) return json(200, { result: "ignored" });
  if (typeof paymentId !== "string" || paymentId.length > 128)
    return json(400, { error: "invalid_payment_id" });
  const { data: ctx, error } = await createSupabaseContext(req, { auth: "none" });
  if (error || !ctx) return json(503, { error: "supabase_runtime_not_configured" });
  const admin = ctx.supabaseAdmin;
  const { data: attempt, error: attemptError } = await admin.from("payment_attempts")
    .select(attemptColumns).eq("provider", route.provider).eq("merchant_order_id", paymentId).maybeSingle();
  if (attemptError) return json(500, { error: "attempt_lookup_failed" });
  if (!attempt) return json(200, { result: "unknown_payment" });
  const outcome = await reconcile(admin, route, attempt, "webhook");
  // Do not acknowledge a notification before the provider record is readable.
  if (outcome.status === 202) return json(503, { error:"provider_pending" });
  return json(outcome.status, outcome.body);
});
