// 결제 동의 고지. supabase/migrations/*_order_policy_consents.sql의
// record_order_policy_consent()와 같은 문구·버전이어야 한다
// (scripts/validate-order-consent.mjs가 검사한다).

export const REFUND_CONSENT = {
  policyKey: "digital_content_immediate_delivery",
  policyVersion: "2026-12-11",
  notice:
    "디지털 자료는 결제 후 바로 내려받을 수 있으며, 내려받은 뒤에는 단순 변심 환불이 제한됩니다. 자료가 설명과 다르거나 파일 오류가 있으면 환불됩니다.",
  checkbox: "위 내용을 확인했으며 즉시 제공에 동의합니다.",
} as const;
