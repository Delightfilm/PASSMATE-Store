import { attemptColumns, reconcile, routeFor, INICIS, KCP } from "../_shared/portone.ts";
import { createSupabaseContext } from "npm:@supabase/server@1.7.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json(405, { error: "method_not_allowed" });

  const { data: ctx, error: contextError } =
    await createSupabaseContext(req, { auth: "user" });

  if (contextError || !ctx?.userClaims?.id) {
    return json(contextError?.status ?? 401, { error: "invalid_session" });
  }

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await req.json();
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return json(400, { error: "invalid_request_body" });
    }
    body = parsed as Record<string, unknown>;
  } catch {
    return json(400, { error: "invalid_json" });
  }

  if (
    Object.keys(body).some((field) => field !== "paymentId") ||
    typeof body.paymentId !== "string" ||
    body.paymentId.length < 1 ||
    body.paymentId.length > 128
  ) {
    return json(400, { error: "invalid_payment_id" });
  }

  const paymentId = body.paymentId;
  const admin = ctx.supabaseAdmin;

  const { data: attempt, error: attemptError } = await admin
    .from("payment_attempts")
    .select(attemptColumns)
    .in("provider", [INICIS, KCP])
    .eq("merchant_order_id", paymentId)
    .maybeSingle();

  if (attemptError) {
    console.error("payment-sync attempt lookup failed");
    return json(500, { error: "attempt_lookup_failed" });
  }
  if (!attempt) return json(404, { error: "payment_not_found" });

  const { data: order, error: orderError } = await admin
    .from("orders")
    .select("id,user_id,status")
    .eq("id", attempt.order_id)
    .maybeSingle();

  if (orderError) {
    console.error("payment-sync order lookup failed");
    return json(500, { error: "order_lookup_failed" });
  }
  if (!order || order.user_id !== ctx.userClaims.id) {
    return json(404, { error: "payment_not_found" });
  }

  const route = routeFor(attempt.provider);
  if (!route) return json(503, { error: "payment_sync_runtime_not_configured" });
  const outcome = await reconcile(admin, route, attempt, "sync");
  return json(outcome.status, outcome.body);
});
