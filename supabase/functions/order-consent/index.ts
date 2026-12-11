import { createSupabaseContext } from "npm:@supabase/server@1.7.0";

// 결제창을 열기 직전 환불 제한·즉시 제공 동의를 주문에 기록한다.
// 금액·결제 상태·권한·다운로드는 바꾸지 않는다. IP·기기 정보는 받지 않는다.

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

const allowedRequestFields = new Set(["orderId", "policyKey", "policyVersion"]);
const allowedPolicies = new Map([
  ["digital_content_immediate_delivery", new Set(["2026-12-11"])],
]);
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function json(status: number, body: unknown) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  if (req.method !== "POST") {
    return json(405, { error: "method_not_allowed" });
  }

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

  if (Object.keys(body).some((field) => !allowedRequestFields.has(field))) {
    return json(400, { error: "unexpected_consent_field" });
  }

  const { orderId, policyKey, policyVersion } = body;
  if (typeof orderId !== "string" || !UUID_PATTERN.test(orderId)) {
    return json(400, { error: "invalid_order_id" });
  }
  if (
    typeof policyKey !== "string" ||
    typeof policyVersion !== "string" ||
    !allowedPolicies.get(policyKey)?.has(policyVersion)
  ) {
    return json(400, { error: "unknown_consent_policy" });
  }

  const { data, error } = await ctx.supabaseAdmin.rpc(
    "record_order_policy_consent",
    {
      p_user_id: ctx.userClaims.id,
      p_order_id: orderId,
      p_policy_key: policyKey,
      p_policy_version: policyVersion,
    }
  );

  if (error) {
    console.error("record_order_policy_consent failed", error.code);
    if (error.code === "P0002") {
      return json(404, { error: "order_not_found" });
    }
    if (error.code === "23514") {
      return json(409, { error: "order_not_awaiting_payment" });
    }
    return json(500, { error: "consent_not_recorded" });
  }

  const row = Array.isArray(data) ? data[0] : null;
  if (
    !row ||
    typeof row.consent_id !== "number" ||
    row.order_id !== orderId ||
    row.policy_key !== policyKey ||
    row.policy_version !== policyVersion ||
    typeof row.consented_at !== "string"
  ) {
    return json(500, { error: "consent_result_invalid" });
  }

  return json(200, {
    consentId: row.consent_id,
    orderId: row.order_id,
    policyKey: row.policy_key,
    policyVersion: row.policy_version,
    noticeSha256: row.notice_sha256,
    consentedAt: row.consented_at,
  });
});
