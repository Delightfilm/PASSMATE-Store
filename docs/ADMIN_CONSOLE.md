# PASSMATE Admin Workspace

## 관리자 메뉴와 대시보드 (2026-12-30 · 로컬 개편)

관리자 기본 화면은 조회수·방문 시작·GA4 동의자 순방문·현재 회원을 구분하고 일별 방문과 가입을 함께 표시한다. 기본 기간은 오늘 1일(한국 시간 0시부터 조회 시점까지)이다. 오늘·최근 7일·최근 30일 선택은 운영 리포트와 방문 분석, 회원 관리, 인기 시험, GA4 동의자 분석의 초기 기간에 적용한다. 오늘은 하루 요약을, 여러 날은 일별 추이를 표시한다. 월 목표, 현재 상태와 저장된 검색 자료는 각자 명시한 기간을 유지한다. 회원 목록은 ‘선택 기간 가입자만’을 켰을 때 기간을 제한한다. 데이터가 없는 날짜는 0으로 채우지 않는다.

문제은행 관리에서 문항 검토와 신고를 먼저 보여준다. 검수 이력과 문제 가져오기는 같은 화면의 전환 버튼으로 연다. 인증·권한·외부 API와 운영 저장 절차는 기존 계약을 유지한다.

## 방문·회원 대시보드 — 2026-10-17 로컬 구현

관리자 기본 진입 메뉴를 대시보드로 바꾸고 방문·회원 현황을 상단에 추가한다. 기존 상품·주문 지표와 관리 기능은 유지한다. **아직 운영 반영 전**이며 실제 운영 데이터 대조는 별도다.

- 순방문자는 기존 GA4 `totalUsers`이고 상세 분석 동의자 기준을 표시한다. 자체 집계의 방문 시작 수·페이지 조회수와 합산하지 않는다.
- 전체 회원·오늘/최근 7일/선택 기간 가입은 Auth의 현재 영구 계정과 `created_at` 기준이다. 한국 시간, 관리자 포함, 삭제·익명 계정 제외다. 과거 탈퇴까지 포함한 역사적 누적 가입 수는 아니다.
- 7/30일 가입 그래프와 날짜별 수치 펼치기를 제공한다. 미연결·오류는 `—`와 안내를 표시하고 성공한 0과 구분한다.
- `회원 관리`는 이름/이메일 검색, 로그인 방식·가입 기간 필터, 20명 단위 페이지, 기본 정보·학습 요약의 읽기 전용 조회다. 삭제/정지/권한 변경 기능은 없다.
- 학습 요약은 기존 DB와 NAS 문항의 계정 저장 상태를 함께 읽는다. 오답 기록은 `wrong_count > 0`인 문항이며 복습 완료도 포함한다. 메모만 있는 문항은 제외한다. 답안·메모 본문은 반환하지 않는다.
- 새 `admin-members`는 JWT·DB 관리자 role을 검증한다. 새 RPC `admin_member_report`는 기존 지정 관리자까지 재검사하고 `service_role`만 실행한다. Auth 스키마의 공개/테이블 권한/회원가입 트리거를 변경하지 않는다.
- 보안·화면 검증, 적용 전 조건과 롤백: [ADMIN_MEMBERS_QA_20261017.md](ADMIN_MEMBERS_QA_20261017.md).

## 방문 분석

`방문 분석`은 `admin-traffic-aggregate`를 통해 식별자 없는 자체 일별 조회·방문 시작·활성 시간을 조회한다. 날짜/유입/공개 페이지와 기간/CSV를 제공하며, 전체 합계와 상위100행, 소량 항목, 측정 전/연결 전/오류를 구분한다. 기본 집계는 순방문자를 제공하지 않는다. 상세 구현·운영 검증은 `docs/FIRST_PARTY_ANALYTICS.md`를 따른다.

`GA4 동의자 분석`은 기존 `admin-analytics`로 별도 조회한다. 두 함수 모두 검증된 JWT와 DB 관리자 role을 검사하며 브라우저가 서비스 키·Google 자격 증명에 접근하지 않는다. 기존 GA4 캐시는 일반15분/최근 활성60초이며 자체 집계와 합산하지 않는다. 회원 응시의 `인기 시험`도 별도 출처로 보존한다. GA4 상세 설정은 `docs/ANALYTICS.md`를 따른다.

## Goal

관리자가 SSH/SQL 없이 상품 데이터, 주문, 발행 상태를 운영할 수 있게 한다.

## Current UI

SmartStore형 좌측 메뉴 Workspace:

- 홈
- 상품 관리
- 콘텐츠 · 버전
- 주문 관리
- 발행 · 다운로드
- 테스트 센터
- 관리자 설정

상품 관리에서 현재 가능한 작업:

- 상품 검색/상태 필터
- 제목/설명/연도/배지/가격/구성품 수정
- 신규 상품 생성
- 판매 공개 상태 변경
- 비공개 상품 Preview

관리자 설정에서 현재 가능한 작업:

- 최근 `admin_action_events` 100건 조회
- 상품 생성/수정, 발행 재시도/재생성, artifact 무결성 확인 이력 추적

신규 상품은 항상 **비공개 + draft**로 생성한다.
published 버전이 없는 상품은 DB에서 active 전환을 거부한다.

Preview는 static export 제약 때문에 다음 단일 경로를 사용한다.

```text
/admin/products/preview/?code=<PRODUCT_CODE>
```

## Admin identity

현재 지정 관리자:

- Kakao OAuth 계정
- DB profile role=admin
- 지정 계정 allowlist 조건 추가

권한은 UI 이메일 비교만으로 결정하지 않는다.

```text
User JWT
→ profile role
→ Admin Edge Function
→ DB admin actor assertion
→ service-backed RPC
```

상품 create/update RPC는 anon/authenticated 직접 execute를 허용하지 않고 service role 경로에서만 실행한다.
운영 변경 이력도 브라우저가 테이블을 직접 읽지 않고, 관리자 role을 확인한 `admin-data` Edge Function을 통해서만 조회한다.

## Issuance operations

- 최근 주문 조회
- Queue/job 조회
- retry_wait 즉시 재시도
- dead_letter 새 generation 발행
- artifact registry 조회
- private Storage object SHA-256/size 무결성 확인

과거 generation/audit는 삭제하지 않는다.

## Boundaries

현재 관리자에서 직접 처리하지 않는 것:

- 임의 DB 상태 변경으로 환불 처리
- NAS 파일시스템 직접 조작
- 고객 결제정보 열람
- hard-delete

실제 환불은 PG 성공/검증 후 DB event로 반영해야 한다.

## Remaining E2E

- 지정 Kakao 계정 실제 브라우저 운영 확인
- non-admin 접근 차단 확인
- 상품 create/edit/preview 실제 흐름 확인
- 실제 관리자 작업 후 운영 변경 이력 표시 확인
- real dead-letter retry
- 실결제 이후 주문/발행 상태 확인
- 실제 Storage artifact 무결성 verify

## CBT Mate 문제은행 가져오기

- 관리자 \`문제은행 관리\`에서 PASSMATE bundle JSON을 검증하고 100문항 단위로 운영 Supabase에 저장한다.
- \`sourceHash\`는 검색·비교용 인덱스이며 고유키가 아니다. 같은 내용이 여러 회차에 출현한 경우 모든 원본 문항을 보존한다.
- 실제 원본 출현 단위는 크롤러의 \`question_uid\`이며, \`(import_batch_id, question_uid)\`는 네트워크 재시도에 의한 같은 배치의 중복 삽입만 방지한다.
- 저장 직후 문항 상태는 \`needs_review\`다. 관리자가 \`문제은행에 공개\`를 실행하면 해당 배치가 \`published\`가 되고 \`/question-bank/\`에서 회차별·단원별로 조회된다.
- 같은 \`question_uid\`를 다시 가져와 공개하면 과거 행은 삭제하지 않고 \`draft\`로 보존하며 최신 행만 공개한다.
- 이미지 문항은 bundle의 \`visual_refs\`와 \`visual_assets[].source_url\`을 함께 저장한다.
- 검증 실패 시 관리자 화면에서 JSON 오류 보고서를 내려받을 수 있다.
- 신고 문항 편집과 수정/검수 이력 보존은 [QUESTION_REVIEW.md](QUESTION_REVIEW.md)를 따른다.

## 운영 리포트

- 대시보드 월 목표는 한국 시간 당월 1일부터 30,000 PV다. 자체 집계의 전체·페이지·출처 합계를 대조하고, 전날까지 온전한 집계가 있을 때만 현재 누계와 남은 일평균을 이용해 예측한다. 광고와 판매 설정을 바꾸지 않는다.
- 운영 리포트의 최근 7일과 30일에는 오늘이 포함된다. 기간 중 가입한 현재 회원, 해당 기간에 시작해 답을 저장한 고유 회원, 시작 수 기준 인기 종목, 신규 신고와 검수 활동을 센다. 미처리 신고와 업로드 검수 대기는 현재 잔량이다.
- GA4 조회는 기존 동의자 속성과 두 운영 호스트에 한정한다. 재방문자는 newVsReturning이 returning인 고유 이용자이며 분모는 전체 고유 이용자다. 유입은 세션 출처 기준이다. 출처가 없는 방문, 미동의자, AI 답변 내 언급 횟수는 채널별 성과로 추정하지 않는다.
- Search Console은 www URL 접두어 속성의 웹 실적만 읽는다. 승인된 기존 조회 계정에 제한된 속성 권한이 있고 API 사용이 가능할 때만 서버에서 PASSMATE_SEARCH_REPORTS_ENABLED=true로 켠다. 미국 태평양 시간 기준 3일 전까지의 확정 자료를 조회한다. 합계와 상위 검색어는 별개다. 연결 전이나 실패 시 기간이 명시된 이전 저장본을 표시한다.
- NAS는 조회 시마다 고정 주소 3개를 확인한다. 원격 응답 시간은 관리자의 기기 속도와 다르다. 해설 상태별 건수는 NAS에서 별도로 집계한 저장본이며 36시간이 지나면 갱신 필요로 표시한다. 해설 원문, 키, 회원 식별자를 전송하지 않는다.
- 관리자 JWT와 지정 계정을 모두 검증한다. DB 함수 admin_operations_report는 service_role 전용이며 private.admin_operations_snapshots는 웹 클라이언트 접근이 불가능하다. 함수와 관리 화면을 각각 배포한다. 롤백 시 관리자 화면부터 이전 배포로 되돌린 뒤 새 함수만 비활성화한다.
