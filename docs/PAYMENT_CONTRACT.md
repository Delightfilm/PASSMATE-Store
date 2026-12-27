# PASSMATE V3 Payment Contract

## Goal

V3는 특정 PG에 종속되지 않는 결제 경계를 먼저 고정한다.

2026-12-27 기준 신규 카드 일반결제는 [포트원 KG이니시스 V2](INICIS_SALES.md)로 준비한다. 이미 생성한 KCP 거래에는 기존 주문의 PG와 인증 설정을 쓴다. 심사 페이지는 독립된 테스트 경로다.

## Core rule

브라우저는 절대 주문을 `paid`로 만들 수 없다.

```text
Browser
  → checkout API / Edge Function
  → PG
  → server-side verification
  → service_role RPC
  → payment_attempts / payment_events
  → orders.status = paid
  → entitlement
  → issuance queue
```

## Tables

### payment_attempts

한 번의 실제 결제 시도를 나타낸다.

중복 방지:

- `provider + idempotency_key` unique
- `provider + merchant_order_id` unique
- `provider + provider_payment_id` unique when present

### payment_events

PG의 성공/실패/취소/환불 이벤트를 정규화해 기록한다.

중복 webhook 방지:

- `provider + provider_event_id` unique

raw webhook body는 DB에 저장하지 않는다.
검증에 사용한 body의 SHA-256 fingerprint만 저장한다.

## Start payment

`start_payment_attempt()`

서버가 검증하는 항목:

- order status가 pending 또는 failed
- direct order는 user_id 필수
- order item 존재
- 모든 order item이 published product version을 pin
- item 합계와 order total 일치
- provider/idempotency/merchant order id 형식

성공하면 order:

```text
pending|failed → payment_pending
```

## Apply provider event

`apply_payment_event()`

service-role only.

### paid

검증:

- attempt = pending
- order = payment_pending
- provider 일치
- provider payment id 존재
- verified amount = attempt amount = order amount

성공 transaction:

```text
attempt → paid
order → paid
entitlement grant/re-activate
enqueue_order_issuance()
```

### failed

```text
attempt → failed
order → failed
```

재시도는 새 payment attempt를 만든다.

### cancelled

결제 완료 전 취소만 허용한다.

```text
attempt → cancelled
order → cancelled
```

### refunded

V3에서는 전액 환불만 지원한다.

```text
attempt paid → refunded
order paid → refunded + revoked
```

기존 refund trigger가 entitlement/issuance revoke를 이어서 처리한다.

## P0 entitlement and checkout rules

### Order-scoped entitlements

Every successful order creates at most one grant for the tuple `(user_id, source_order_id, product_id, product_version_id)`. Replaying a paid or refunded provider event is a no-op. A repurchase creates a new order grant; refunding one order revokes only that order's grant, so an older paid order remains usable. The Library chooses one effective grant per product/version, preferring a paid and ready grant and then the newest active grant.

### Server-authoritative checkout

The browser sends only the catalog slug and an idempotency key to `payment-start`. The function resolves the currently purchasable catalog row and returns the exact product code, version, title, and KRW amount. Checkout displays those returned values and requires the customer to confirm the exact amount before calling PortOne with the same server-authoritative amount. Browser-supplied title or amount fields are rejected.

## Provider adapter

`lib/payment-provider.ts`의 `PaymentProviderAdapter`가 provider-specific 코드를 감싼다.

필수 구현:

- prepare()
- verifyAndNormalizeWebhook()
- refund()

provider-specific secret / webhook signing key는 server/Edge Function secret로만 관리한다.

## Exit Gate

- 실제 PG 1개 선정
- sandbox 결제 성공 → paid
- 금액 불일치 차단
- 동일 idempotency key 중복 생성 차단
- 동일 webhook event 중복 처리 차단
- 결제 실패/취소 정상 기록
- 전액 환불 → refunded/revoked
- 결제 성공 → entitlement + issuance queue

## 결제 동의 기록 (2026-12-12)

- 결제 화면은 금액 동의와 별도로 환불 제한·즉시 제공 동의를 받는다. 결제창을 열기 직전 `order-consent` Edge 함수가 동의를 저장하고, 저장에 실패하면 결제창을 열지 않는다.
- `order-consent`는 로그인 세션의 사용자만 쓰고, 요청 필드는 `orderId`·`policyKey`·`policyVersion`뿐이다. 서비스 역할 전용 `record_order_policy_consent()`가 주문 소유자·결제 대기 상태(`pending`·`payment_pending`·`failed`)를 확인한다.
- `order_policy_consents`에는 주문·사용자·동의 종류·고지 버전·고지 원문·SHA-256·서버 시각을 남긴다. 같은 주문·버전은 한 건이다. IP·기기 정보는 받지 않는다. 브라우저 역할은 테이블·함수에 접근할 수 없다. 주문 삭제는 동의 기록이 막는다(`on delete restrict`).
- 고지 문구·버전은 `lib/legal-config.ts`와 migration 함수가 같아야 하며 `scripts/validate-order-consent.mjs`가 검사한다. 문구를 바꾸면 버전을 새로 만들고 함수·Edge 허용 목록을 함께 바꾼다.
- KG이니시스 승인 재조회 시 해당 주문의 동의가 없으면 자동 발급을 보류하고 `order_consent_missing`을 반환한다. 실제 승인 여부와 환불 필요성을 관리자와 확인한다. 외부 결제창 호출 자체를 차단하는 기능은 아니다.
- DB 검사: `supabase/tests/order_policy_consents.sql`.
