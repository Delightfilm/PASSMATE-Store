# 핵심노트 NAS 직접 전송 · 실결제 연결 계획

작성 2026-12-10. 기존 V4(NAS Worker)·V5(다운로드) 계약을 바꾸는 계획이다. 구현 전까지 기존 계약 문서가 유효하다.

## 사용자 결정 (2026-12-10)

| 항목 | 결정 |
| --- | --- |
| 원본 보관 | NAS `01_MASTER/notes` |
| 전달 경로 | NAS에서 직접 전송. Supabase Storage를 쓰지 않음 |
| 구매자 표시 | 주문번호만. 이름·이메일 넣지 않음 |
| 판매 상품 | 핵심노트(CORE·SHEET·CHECK 3종) 5,900원 |

## 원본

```text
/volume2/PASSMATE/01_MASTER/notes/<code>/<version>/
  CORE.pdf  SHEET.pdf  CHECK.pdf   release PDF 원본 바이트 (컨테이너에는 :ro로만 마운트)
  release-manifest.json            제작 기록 원본
  MASTER_MANIFEST.json             파일별 sha256·크기·쪽수
```

- `<code>`: 종목 코드 (예: 가스기능사 `gas`, 제과기능사 `j7`)
- 425종목 · 525버전 · 1,575 PDF · 6.74 GB
- 올리기·검증 도구: `passmate-store-pdf/_shared/nas_master/upload_masters.py` (`upload` / `verify`)
- 같은 버전 폴더를 다른 내용으로 덮어쓰지 않는다. 개정은 새 버전 폴더.

## 결제 후 흐름

```text
결제 확정 (payment-webhook / payment-sync)
 → entitlement + 구성품별 issuance job 3개 (core·sheet·check)
 → NAS Worker: 01_MASTER/<master_key>/MASTER_MANIFEST.json 해시 확인
 → 모든 쪽 하단에 "PASSMATE ORDER <주문번호>" + PDF 메타데이터
 → 02_ISSUED/issued/<상품코드>/<버전>/<order_id>/<job_id>-g<n>.pdf
 → 3개 모두 succeeded → 주문 fulfillment ready
 → 내 자료: 버튼 3개 → download-url {entitlementId, artifactCode}
 → 60초 서명 URL https://files.mypassmate.com/issued/...pdf?md5=&expires=&name=
 → passmate-note-downloads (nginx secure_link, 02_ISSUED 읽기 전용)
```

- 환불: entitlement 회수 → 새 URL 발급 거절. NAS 파일은 지우지 않는다.
- NAS가 꺼져 있으면 job은 queued, 내 자료는 '준비 중'.

## 구현 (브랜치 `claude/nas-direct-download`)

| 위치 | 내용 |
| --- | --- |
| `worker/` | `master_key` 3종 MASTER, 주문번호 표시, `PASSMATE_STORAGE_MODE=nas`(기본) |
| `supabase/migrations/20261210120000_*` | `product_versions.master_key·artifact_codes`, enqueue 구성품별, claim에 `master_key`, `resolve_download_artifact(uuid,uuid,text)` |
| `supabase/migrations/20261210120100_*` | 425종목 상품(`is_active=false`)·버전 등록. 생성기 `passmate-store-pdf/_shared/nas_master/build_product_seed.py` |
| `download-url` | `artifactCode` 있으면 NAS 서명 URL. 없으면 기존 bundle 경로 |
| 내 자료 | 구성품 버튼 3개 |
| `nas/note-downloads/` | nginx compose·설정 |

검증: Worker 단위 테스트 40개, `npm run check`, `tsc`, `next build`, `deno check`, NAS 임시 컨테이너 서명 검사(200·410·403·404).

## 배포 순서 (각 단계 사용자 승인)

진행(2026-12-10): 1~5 완료. Worker `passmate-worker`(nas-prod-01, production, `/volume2/PASSMATE/note-worker`) 기동, `worker_nodes` 보고 확인. 다운로드 서버 `passmate-note-downloads` 기동, 터널 경로 `files.mypassmate.com`, Supabase secrets 2개(NAS 값과 해시 일치), migration 2개 적용, `download-url` v16 배포. 실제 비밀값 서명 링크로 외부 200·만료 410·파일명 변조 403 확인.

NAS ACL은 소유자 `1000:10`만 읽기·쓰기를 허용한다. 다운로드 nginx와 Worker 컨테이너는 `user: "1000:10"`로 실행한다.

1. NAS: `/volume2/PASSMATE/note-downloads/`에 compose·template·`.env`(NAS_DOWNLOAD_SECRET) → `docker compose up -d`
2. Cloudflare Tunnel `passmate-question-bank`: public hostname `files.mypassmate.com` → `http://passmate-note-downloads:8080`
3. Supabase secrets: `NAS_DOWNLOAD_SECRET`(1과 같은 값), `NAS_DOWNLOAD_BASE_URL=https://files.mypassmate.com`
4. migration 2개 적용 → `download-url` 배포
5. NAS Worker: `.env`에 `PASSMATE_PROCESSOR_MODE=production` → `--check-config` → 기동
6. 사이트 배포 (내 자료가 `artifact_codes` 열을 읽으므로 4 다음)

## 실결제 연결

사용자가 할 일 (비밀값은 사용자가 직접 입력):

1. PortOne 관리자콘솔 → 결제 연동 → 채널 관리에서 NHN KCP **실연동** 채널 존재 확인
2. 실채널이 없으면 PortOne 경유 KCP 가맹 신청 상태 확인
3. Supabase Edge secrets 4개 입력: `PORTONE_STORE_ID`, `PORTONE_KCP_CHANNEL_KEY`, `PORTONE_API_SECRET`, `PORTONE_WEBHOOK_SECRET`
4. PortOne 콘솔에 웹훅 URL 등록: `https://<project-ref>.supabase.co/functions/v1/payment-webhook`

검증 순서:

1. 테스트 채널: 결제 성공 → paid → entitlement 1회 → job 1회 → NAS 발행 → 다운로드
2. 테스트 채널: 실패·취소·전액 환불 → 다운로드 차단, webhook·sync 경합
3. 실채널로 채널키 교체 → 소액 실결제 1건 → 다운로드 → 환불
4. 환불 규정 문구 확정 후 `STORE_ENABLED` 켜기
