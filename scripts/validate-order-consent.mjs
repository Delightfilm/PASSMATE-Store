import fs from "node:fs";

// 결제 동의 기록: 화면 문구·버전, DB 함수의 고지 원문, Edge 허용 버전이 일치하는지,
// 동의 저장이 결제창보다 먼저인지, 브라우저 권한·추가 개인정보 수집이 없는지 검사한다.

const read = (path) => fs.readFileSync(new URL("../" + path, import.meta.url), "utf8");
const fail = (message) => {
  throw new Error("order consent contract: " + message);
};

const config = read("lib/legal-config.ts");
const pick = (name) => {
  const match = config.match(new RegExp(name + ':\\s*\\n?\\s*"([^"]+)"'));
  if (!match) fail("lib/legal-config.ts missing " + name);
  return match[1];
};
const policyKey = pick("policyKey");
const policyVersion = pick("policyVersion");
const notice = pick("notice");
const checkbox = pick("checkbox");

const migrationName = fs
  .readdirSync(new URL("../supabase/migrations/", import.meta.url))
  .find((name) => name.endsWith("_order_policy_consents.sql"));
if (!migrationName) fail("migration missing");
const migration = read("supabase/migrations/" + migrationName);

if (!migration.includes(`p_policy_key = '${policyKey}'`) ||
    !migration.includes(`p_policy_version = '${policyVersion}'`)) {
  fail("DB function policy key/version differs from lib/legal-config.ts");
}
if (!migration.includes(`'${notice} / ${checkbox}'`)) {
  fail("DB notice text differs from the checkout notice and checkbox");
}
for (const required of [
  "enable row level security",
  "revoke all on public.order_policy_consents from anon, authenticated",
  "security definer",
  "set search_path = ''",
  "from public, anon, authenticated",
  "to service_role",
  "on delete restrict",
  "constraint order_policy_consents_once",
  "v_order.user_id is distinct from p_user_id",
  "('pending', 'payment_pending', 'failed')",
]) {
  if (!migration.includes(required)) fail("migration missing: " + required);
}
if (/to\s+(anon|authenticated)\s*;/.test(migration.replace(/revoke[^;]+;/g, ""))) {
  fail("browser roles must not be granted access");
}

const edge = read("supabase/functions/order-consent/index.ts");
if (!edge.includes(`["${policyKey}", new Set(["${policyVersion}"])]`)) {
  fail("Edge allowed policy differs from lib/legal-config.ts");
}
if (!edge.includes('auth: "user"') || !edge.includes("p_user_id: ctx.userClaims.id")) {
  fail("Edge function must take the user from the verified session");
}
if (/x-forwarded-for|x-real-ip|cf-connecting-ip|user-agent/i.test(edge)) {
  fail("Edge function must not collect IP or device information");
}

const client = read("components/checkout-client.tsx");
const consentAt = client.indexOf("await recordRefundConsent(payment.orderId)");
const paymentAt = client.indexOf("window.PortOne.requestPayment(");
if (consentAt < 0 || paymentAt < 0 || consentAt > paymentAt) {
  fail("consent must be recorded before the payment window opens");
}
if (!client.includes("if (!consentRecorded) {")) {
  fail("payment must not start when the consent was not recorded");
}
if (!client.includes("{REFUND_CONSENT.notice}") || !client.includes("{REFUND_CONSENT.checkbox}")) {
  fail("checkout must show the configured notice and checkbox text");
}
if (!client.includes("setRefundAgreed(false);")) {
  fail("refund consent must reset when the order is prepared again");
}

console.log("order consent contract ok");
