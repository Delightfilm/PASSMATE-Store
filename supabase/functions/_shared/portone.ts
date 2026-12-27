import type { createSupabaseContext } from "npm:@supabase/server@1.7.0";

type Admin = NonNullable<Awaited<ReturnType<typeof createSupabaseContext<any>>>["data"]>["supabaseAdmin"];
export const INICIS = "portone_inicis";
export const KCP = "portone_kcp";
export type Route = {
  provider: typeof INICIS | typeof KCP;
  storeId: string;
  channelKey: string;
  secret: string;
  webhookSecret: string;
};

// The Commerce store is separate from the old KCP account. Review keys are never read here.
export function routeFor(provider: string): Route | null {
  if (provider !== INICIS && provider !== KCP) return null;
  const kg = provider === INICIS;
  const route = {
    provider,
    storeId: (kg ? Deno.env.get("PORTONE_INICIS_STORE_ID") : Deno.env.get("PORTONE_STORE_ID"))?.trim(),
    channelKey: Deno.env.get(kg ? "PORTONE_INICIS_CHANNEL_KEY" : "PORTONE_KCP_CHANNEL_KEY")?.trim(),
    secret: Deno.env.get(kg ? "PORTONE_INICIS_API_SECRET" : "PORTONE_API_SECRET")?.trim(),
    webhookSecret: Deno.env.get(kg ? "PORTONE_INICIS_WEBHOOK_SECRET" : "PORTONE_WEBHOOK_SECRET")?.trim(),
  };
  if (!route.storeId || !route.channelKey || !route.secret || !route.webhookSecret) return null;
  if (kg && (!/^store-[0-9a-f-]{36}$/i.test(route.storeId) ||
      !/^channel-key-[0-9a-f-]{36}$/i.test(route.channelKey) ||
      route.storeId === Deno.env.get("PORTONE_STORE_ID")?.trim())) return null;
  return route as Route;
}

export type Attempt = {
  id: string; order_id: string; provider: string; status: string;
  merchant_order_id: string; amount_krw: number; currency: string;
  provider_payment_id: string | null;
};
export const attemptColumns = "id,order_id,provider,status,merchant_order_id,amount_krw,currency,provider_payment_id";
type Payment = {
  id?: string; transactionId?: string; status?: string; storeId?: string;
  channel?: { type?: string; key?: string; pgProvider?: string };
  currency?: string; amount?: { total?: number; cancelled?: number };
  method?: { type?: string };
  cancellations?: { status?: string }[];
  failure?: { pgCode?: string; code?: string };
};
export type Outcome = { status: number; body: Record<string, unknown> };
const fail = (status: number, error: string): Outcome => ({ status, body: { error } });
const done = (result: string, status: string): Outcome => ({ status: 200, body: { result, status } });

async function digest(text: string) {
  const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, "0")).join("");
}

export async function salesRoute() {
  const route = routeFor(INICIS);
  if (!route || Deno.env.get("PORTONE_INICIS_SALES_ENABLED") !== "true") return null;
  // Reject even an accidentally copied Commerce/INIpayTest pair before opening checkout.
  if (await digest(route.storeId + "|" + route.channelKey) ===
      "1354433e443d64d8a88506e84b6f751c1818a0f888726796179960d5673243d5") return null;
  return route;
}

function url(route: Route, attempt: Attempt, suffix = "") {
  return "https://api.portone.io/payments/" + encodeURIComponent(attempt.merchant_order_id)
    + (suffix || "?storeId=" + encodeURIComponent(route.storeId));
}

async function lookup(route: Route, attempt: Attempt): Promise<{payment: Payment} | Outcome> {
  if (route.provider !== attempt.provider) return fail(409, "provider_mismatch");
  let payment: Payment;
  try {
    const response = await fetch(url(route, attempt), {
      headers: { Authorization: "PortOne " + route.secret, Accept: "application/json" },
      signal: AbortSignal.timeout(10000), redirect: "error",
    });
    if (response.status === 404) return { status: 202, body: {result:"provider_pending"} };
    if (!response.ok) return fail(502, "provider_lookup_failed");
    payment = await response.json();
  } catch { return fail(502, "provider_lookup_failed"); }

  if (!payment || payment.id !== attempt.merchant_order_id || payment.storeId !== route.storeId ||
      payment.currency !== "KRW" || attempt.currency !== "KRW")
    return fail(409, "provider_identity_mismatch");
  if (!payment.amount || !Number.isSafeInteger(payment.amount.total) ||
      payment.amount.total !== attempt.amount_krw || attempt.amount_krw <= 0)
    return fail(409, "payment_amount_mismatch");

  const channel = payment.channel;
  const kg = route.provider === INICIS;
  // Inicis test transactions must never create library access. KCP is reconciliation-only.
  if (channel && (channel.key !== route.channelKey ||
      (kg ? channel.pgProvider !== "INICIS_V2" || channel.type !== "LIVE"
        : !["KCP", "KCP_V2"].includes(channel.pgProvider ?? ""))))
    return fail(409, "provider_channel_mismatch");
  if (!channel && ["PAID", "CANCELLED", "PARTIAL_CANCELLED"].includes(payment.status ?? ""))
    return fail(409, "provider_channel_missing");
  if (kg && payment.status === "PAID" && payment.method?.type !== "PaymentMethodCard")
    return fail(409, "provider_method_mismatch");
  if (attempt.provider_payment_id && attempt.provider_payment_id !== payment.transactionId)
    return fail(409, "provider_transaction_mismatch");
  return { payment };
}

export async function reconcile(admin: Admin, route: Route, attempt: Attempt,
  source: "sync" | "webhook" | "refund"): Promise<Outcome> {
  const lookupResult = await lookup(route, attempt);
  if ("body" in lookupResult) return lookupResult;
  const {payment} = lookupResult;
  const status = payment.status;
  const settled = attempt.status === "paid" || attempt.status === "refunded";
  let event: "paid" | "failed" | "cancelled" | "refunded";
  switch (status) {
    case "PAID":
      if (source === "refund") return { status:202, body:{result:"refund_pending"} };
      if (payment.cancellations?.some(c => c.status === "REQUESTED"))
        return source === "webhook" ? done("ignored_status", "CANCEL_PENDING")
          : {status:202,body:{result:"provider_pending",status:"CANCEL_PENDING"}};
      if (payment.amount?.cancelled !== 0) return fail(409, "unexpected_cancellation_amount");
      if (route.provider === INICIS && !settled) {
        const { data, error } = await admin.from("order_policy_consents").select("order_id")
          .eq("order_id", attempt.order_id).eq("policy_key", "digital_content_immediate_delivery")
          .eq("policy_version", "2026-12-11").maybeSingle();
        if (error || !data) return fail(409, "order_consent_missing");
      }
      event = "paid";
      break;
    case "CANCELLED":
      if (settled && payment.amount?.cancelled !== attempt.amount_krw)
        return fail(409, "refund_amount_mismatch");
      event = settled ? "refunded" : "cancelled";
      break;
    case "FAILED": event = "failed"; break;
    case "PARTIAL_CANCELLED":
      return source === "webhook"
        ? {status:200,body:{result:"manual_review_required",reason:"partial_cancellation_not_supported"}}
        : fail(409, "partial_cancellation_not_supported");
    case "READY": case "PENDING": case "PAY_PENDING": case "VIRTUAL_ACCOUNT_ISSUED": case "CANCEL_PENDING":
      return source === "webhook" ? done("ignored_status", status)
        : {status:202,body:{result:"provider_pending",status}};
    default: return fail(409, "unexpected_provider_status");
  }
  if (!payment.transactionId) return fail(409, "provider_transaction_missing");
  const identity = [attempt.id, payment.transactionId, status].join("|");
  const {data: result, error} = await admin.rpc(
    "apply_payment_event",
    {
      p_attempt_id: attempt.id, p_provider: attempt.provider,
      p_provider_event_id: source + ":" + await digest(identity),
      p_event_type: event, p_payload_sha256: await digest(JSON.stringify(payment)),
      p_provider_payment_id: payment.transactionId, p_amount_krw: attempt.amount_krw,
      p_failure_code: payment.failure?.pgCode ?? payment.failure?.code ?? null,
      p_failure_detail: null,
    },
  );
  if (error) return fail(409, "payment_state_rejected");
  return done(result, status);
}

// Only the authenticated administrator endpoint may call this. No amount from the client
// is ever sent to PortOne. A retry first reads the current transaction, including pending cancellation.
export async function refundInicis(admin: Admin, orderId: string, expectedAmount: number): Promise<Outcome> {
  const route = routeFor(INICIS);
  if (!route || Deno.env.get("PORTONE_INICIS_REFUNDS_ENABLED") !== "true")
    return fail(503, "refund_not_configured");
  const {data: attempt, error} = await admin.from("payment_attempts").select(attemptColumns)
    .eq("order_id", orderId).eq("provider", INICIS).in("status", ["paid","refunded"]).maybeSingle();
  if (error || !attempt || !attempt.provider_payment_id || attempt.amount_krw !== expectedAmount)
    return fail(409, "refund_order_mismatch");
  if (attempt.status === "refunded") return done("already_refunded","CANCELLED");
  const before = await lookup(route, attempt);
  if ("body" in before) return before;
  if (before.payment.status === "CANCELLED") return reconcile(admin, route, attempt, "refund");
  if (before.payment.status === "CANCEL_PENDING" || before.payment.cancellations?.some(c => c.status === "REQUESTED"))
    return {status:202, body:{result:"refund_pending"}};
  if (before.payment.status !== "PAID" || before.payment.amount?.cancelled !== 0)
    return fail(409,"refund_manual_review");
  try {
    const response = await fetch(url(route, attempt, "/cancel"), {
      method:"POST", signal:AbortSignal.timeout(15000), redirect:"error",
      headers:{Authorization:"PortOne " + route.secret,"Content-Type":"application/json",
        "Idempotency-Key":JSON.stringify("pm-refund-" + attempt.id)},
      body:JSON.stringify({ storeId:route.storeId, requester:"ADMIN", reason:"관리자 승인 전액 환불",
        amount:attempt.amount_krw, currentCancellableAmount:attempt.amount_krw }),
    });
    if (!response.ok) return fail(502,"refund_request_unconfirmed");
  } catch { return fail(502,"refund_request_unconfirmed"); }
  return reconcile(admin, route, attempt, "refund");
}
