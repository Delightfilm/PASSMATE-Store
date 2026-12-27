# PASSMATE 신용카드 일반결제 전환

2026-12-27 기준 로컬 구현 및 검증 기록이다. 운영 반영과 가맹 승인, 외부 승인·환불 시험은 남아 있다. 일반 판매는 계속 꺼져 있다.

## 거래 경로

- 신규 주문은 payment-start가 로그인 사용자와 상품 목록만 받아 DB의 상품 버전과 원화 금액을 확정한다. 발급되는 결제 ID는 ASCII 38자이다. 구매자는 주문 금액과 즉시 제공·환불 안내에 동의한다. 이름과 휴대폰 번호, 로그인 이메일을 브라우저 SDK의 customer로 전달한다. 이름과 번호는 주문 생성이나 동의 저장 API에 보내지 않는다. [KG이니시스 연동 규격](https://developers.portone.io/opi/ko/integration/pg/v2/inicis-v2?v=v2)
- 신규 주문은 portone_inicis로 기록한다. 기존 portone_kcp 거래는 기존 가맹점 설정으로만 조회한다. 심사 테스트용 키와 일반 판매용 키는 독립적이다. 판매용 설정이 없으면 신규 주문을 차단한다.
- payment-sync는 주문 소유자를 확인한다. payment-webhook은 원본 본문과 해당 스토어의 서명을 먼저 검증한다. 두 경로는 저장된 결제 시도와 포트원 재조회 결과를 대조하고 동일한 apply_payment_event 함수를 사용한다. 브라우저 결과 또는 웹훅 본문의 금액만으로 권한을 주지 않는다. [웹훅 연동](https://developers.portone.io/opi/ko/integration/webhook/readme-v2?v=v2)
- 승인 전 CANCELLED와 FAILED는 발급하지 않는다. 인증창 닫힘 자체를 취소로 확정하지 않는다. 유효한 PAID만 주문별 권한과 구성품별 발급 대기열을 만든다. 고객 동의가 없는 신규 승인, 금액 불일치, 부분 취소는 자동 처리 대상에서 제외하고 운영자가 확인한다.
- 관리자 주문 관리의 전액 환불은 실제 결제된 KG 주문만 대상으로 한다. 취소 사유와 다운로드 내역은 관리자가 확인한다. 브라우저가 전달한 기대 금액은 대조용이다. 서버가 포트원 승인 거래를 재조회하고 DB 금액으로 취소 요청을 보낸다. 동일 거래의 취소 요청은 동일한 멱등 키를 사용한다. 전액 CANCELLED 재조회 이후에만 환불·권한 회수를 반영한다. 응답이 유실되면 포트원 거래를 먼저 확인한다. [결제 취소 규격](https://developers.portone.io/opi/ko/integration/cancel/v2/readme?v=v2)
- 환불된 주문의 신규 다운로드 권한은 즉시 차단한다. NAS에서 이미 발급한 링크의 유효기간은 최대 60초다. 내려받은 파일은 회수할 수 없다.

## 운영 전환 전 확인

1. 실제 판매용 스토어와 KG이니시스 V2 일반결제 채널을 확인한다. Edge 비밀 설정에 PORTONE_INICIS_STORE_ID, PORTONE_INICIS_CHANNEL_KEY, PORTONE_INICIS_API_SECRET, PORTONE_INICIS_WEBHOOK_SECRET을 별도로 준비한다. KCP의 PORTONE_STORE_ID, PORTONE_KCP_CHANNEL_KEY, PORTONE_API_SECRET, PORTONE_WEBHOOK_SECRET은 기존 거래용으로 유지한다. 키와 고객정보를 파일·콘솔 로그·채팅에 남기지 않는다.
2. 테스트용 PG 채널로 실제 승인 시험을 할 때는 별도 비운영 DB와 발급 경로를 사용한다. 이 브랜치의 실판매 처리기는 LIVE만 허용한다. 기존 /store/notes/는 결제창 확인까지만 허용하며 주문과 발급을 생성하지 않는다. 테스트 채널을 운영 승인 처리기에 연결하지 않는다.
3. 운영에 먼저 배포할 경우에도 신규 주문과 관리자 환불 스위치는 꺼 둔다. 공유 모듈을 포함한 payment-start, payment-sync, payment-webhook, admin-action의 버전을 맞춘다. 주문 동의 함수와 발급, 다운로드 관련 기존 DB 변경의 적용 여부를 확인한다. 이번 변경에는 추가 DB 마이그레이션이 없다.
4. 웹훅에는 사용자 세션을 요구하지 않고 포트원 서명 검증을 유지한다. 결제 및 관리자 함수는 세션과 권한 검사를 유지한다. 웹훅 도착, 실제 승인·취소·전액 환불, NAS Worker와 전용 저장소, 사용자별 다운로드, 환불 후 차단을 격리된 환경에서 점검한다. 새 개인정보 전달 항목과 처리 업체 고지, 고객센터 연락처, 판매 상품별 최종 검수도 확인한다.
5. 운영 전환 승인을 받은 뒤에만 PORTONE_INICIS_REFUNDS_ENABLED 및 PORTONE_INICIS_SALES_ENABLED를 각각 true로 설정하고 판매 개방을 별도로 결정한다. 중단 시 SALES_ENABLED를 먼저 해제하고 일반 판매를 닫는다. 이미 만들어진 거래의 조회·웹훅·환불은 유지한다. 기존 거래의 provider를 덮어쓰지 않는다.

## 격리 시험 재현

Node 22 이상, Python과 worker/requirements.txt의 pypdf를 사용한다. 저장소 밖 비어 있는 QA 폴더를 PM_QA_DEPS로 지정한다. 공식 PortOne SDK의 웹훅 검증과 PGlite를 그 폴더에 설치한다. 프로젝트 의존성은 npm ci로 준비한다.

```powershell
npm install --prefix $env:PM_QA_DEPS --ignore-scripts --no-audit --no-fund --save-exact @electric-sql/pglite@0.6.4 @portone/server-sdk@0.19.0
node scripts/test-inicis-sales.mjs
npm run check
node scripts/validate-order-consent.mjs
node scripts/test-store-availability.mjs
deno check --no-lock --node-modules-dir=none supabase/functions/payment-start/index.ts supabase/functions/payment-sync/index.ts supabase/functions/payment-webhook/index.ts supabase/functions/admin-action/index.ts supabase/functions/order-consent/index.ts supabase/functions/download-url/index.ts
```

기본 시험은 임시 PDF를 만든다. 실제 상품 파일까지 확인하려면 PM_QA_RELEASE를 PM-C2의 2026-v1.0/release 폴더로 설정하고 같은 시험을 실행한다. 원본의 SHA-256을 비교하고, 임시 폴더에서 주문 표식을 넣은 뒤 매 페이지를 검사한다. 파일을 포함한 테스트 결과는 외부로 전송하지 않는다.

격리 시험에서 외부 승인·취소 API 응답과 로그인 세션은 모의값이다. SQL 함수, 서명 검증, 발급 처리기, 링크 생성기는 저장소 코드로 실행한다. 대기열 실행은 로컬에서 직접 호출하며 다운로드는 루프백 HTTP로 확인한다. 운영 PG·배포된 Edge·실제 NAS 통신의 시험 결과로 사용하지 않는다.
