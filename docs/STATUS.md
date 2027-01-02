# PASSMATE Current Status

> Last updated: **2027-01-02**

### 공개 기출 목록과 개념 복습 — 2027-01-02

- 자료 버전과 연도별 수량의 합이 검증된 종목은 첫 HTML에서 최근 수록 연도 6개까지 안내한다. 문제를 불러오지 못하면 다시 시도 버튼과 전체 수록 연도를 제공한다. 연도 미확인 종목의 날짜는 추정하지 않는다.
- 기출 목록 하단의 개념 질문에서 학습 안내의 근거와 직접 만든 풀이 예시로 이동한다. 학습 안내의 LearningResource는 화면에 표시한 제목, 개념, 자료 출처를 사용한다. 가스 실기 3종의 문항 수는 패스메이트 연습 세트 기준이다.
- 사이트맵의 공개 주소와 비공개 화면의 검색 제외 정책은 유지한다. 운영 배포와 변경 알림 접수, 실제 색인·인용은 별도로 확인한다.

### 스토어 사전 공개 종료 — 2027-01-01

- `STORE_ENABLED`와 `OPENING_CATALOG_ENABLED`를 모두 꺼서 스토어, 상품 목록·상세, 장바구니, 신규 결제에 “준비중이에요!”를 표시한다.
- 116종의 상품 정보와 미리보기 파일은 유지한다. KG이니시스 심사용 `/store/notes/`, 기존 주문 완료 화면과 내 자료는 그대로 이용할 수 있다.

### 검색 유입과 복습 연결 — 2026-12-29

- 학습 안내 50종의 예제 151개를 숫자 입력, 해설 확인, 틀린 예제 재도전과 같은 종목의 기출 연습으로 연결한다. 예제 링크에는 공개된 문제의 ID만 넣는다. 입력한 답과 채점 결과는 전송하지 않는다.
- 진행 중인 시험을 유지하고 홈과 문제은행에 최근 완료 또는 저장한 종목을 최대 3개까지 표시한다. 최근 7일은 한국 날짜 기준 제출일의 수다. 7일 학습표는 이용자가 직접 저장할 때만 브라우저에 저장하고 해당 종목 단위로 삭제할 수 있다. 기기별 학습표는 계정 동기화와 분리한다.
- 광고는 도입하지 않는다. 월별 목표는 한국 시간 자체 방문 집계의 total/all 30,000PV다. 광고 도입은 초과 시 별도 검토한다. 동의 설정과 분석 데이터 범위, 결제·판매 상태를 유지한다. 이 변경 설명만으로 운영 반영을 판단하지 않는다.

### 판매 대기 핵심노트의 본문 미리보기와 표지 — 2026-12-28

- 116종의 상품 상세에서 요약노트 3쪽, 한눈표 1쪽, 체크리스트 1쪽을 볼 수 있다. 축소판, 이전·다음, 좌우 스와이프와 방향키, 큰 화면과 확대를 지원한다. 목록에서는 미리보기 이미지를 내려받지 않는다.
- 목록 표지의 제목 영역을 넓히고 글자 수에 맞게 크기를 조절한다. 선택과목은 시험명과 차수를 별도로 적어 과목명이 끊기지 않게 한다.
- 판매 대기 상품 추가 시 발급 서버와 해시가 일치하는 최종 판본에서 본문 5쪽을 뽑는다. 기존 NAS의 공개 미리보기 경로에 상품 코드별로 새 판본 폴더를 추가하고 01~05.webp를 검증한다. 기존 캐시 경로를 덮어쓰지 않는다.
- `data/opening-samples.json`에는 상품별 미리보기 버전과 PDF 안의 실제 쪽 번호만 기록한다. 판매 대기 목록과 함께 검사한다. 실제 판매, 결제 차단, 심사용 상품, 구매자 파일 경로는 변경하지 않았다.

### 스토어 핵심노트 116종 판매 대기 — 2026-12-28

- 검수한 18종을 추가했다. 추가한 자료는 PDF 54개 1,071쪽이며, 기존 98종을 포함한 전체는 PDF 348개 9,418쪽이다.
- 변리사 1차 3교시는 지균풍의 힘 평형을, 토양환경기사는 일일 제거량의 단위 환산을 도표에서 보완했다. 두 종은 2026-v1.5를, 나머지 16종은 2026-v1.4를 쓴다.
- 염색기능사(날염)와 한국수어교육능력 검정시험의 상품명을 표지와 맞췄다. 사회보험법은 국민연금 보험료율을 연도별로 구분했다. 선택과목과 공통 단원이 있는 교재에 구매 안내를 추가했다.
- 116종은 종당 예정가 5,900원으로 판매 준비 중이다. 상품은 모두 비활성으로 두고, 장바구니와 결제 차단 및 기존 발급 경로를 유지했다.

### 스토어 핵심노트 98종 판매 대기 — 2026-12-28

- 기존 80종을 유지하고 검수한 18종을 추가했다. 신규 PDF는 54개 875쪽이며, 전체 294개 8,347쪽이다. 종당 예정가는 5,900원이다.
- 신발제조기능사 명칭과 2027년 적용 최저임금, 자연환경보전법 조문 변경 시점을 반영했다. 공인노무사 노동법1과 자연생태복원기사는 도표까지 수정한 2026-v1.5, 나머지 신규 16종은 2026-v1.4를 사용한다.
- 판매 대기 98종은 모두 비활성이다. 공개 안내 목록만 확장하며 장바구니와 결제 차단, 심사용 페이지 및 기존 구매자의 자료 접근은 그대로 유지한다.

### 스토어 핵심노트 80종 판매 대기 — 2026-12-27

- 기존 10종에 2026-v1.4 판본 70종을 더했다. 공개 목록의 80종은 종당 5,900원 예정이며, PDF 240개 총 7,472쪽이다. 상품명 검색은 공개된 목록 안에서만 작동한다.
- 등록 전에 NAS와 발급 서버에서 신규 210개 파일을 대조했다. 기존 판본을 보존하고 80종 모두 비활성을 유지했다. 공개 데이터에는 상품명, 식별용 경로, 학습 범위, 단원 수, 안내, 분량과 예정가만 포함한다.
- 실판매는 계속 차단한다. 일반 고객의 결제, 미검수 상품 노출과 실제 PG 전환은 이번 작업에 포함하지 않는다. 결제 심사용 페이지는 그대로 유지한다.

### 스토어 핵심노트 10종 사전 공개 — 2026-12-27

- `OPENING_CATALOG_ENABLED`는 /store/와 /products/의 목록, 해당 10종의 상세 설명만 표시한다. `lib/store-opening.json`은 검수한 2026-v1.3의 공개 필드만 담은 스냅샷이다. 운영 가격이나 판본 변경 시 쪽수·내용·예정가도 다시 대조한다.
- `STORE_ENABLED=false`를 유지한다. 기존 전체 판매 화면은 별개의 경로이며 이 값을 단독 전환하면 기존 활성 상품도 노출될 수 있다. 판매 전에는 V8 검증, 운영 PG 실연동, 판매 대상 코드 및 가격 대조가 필요하다.
- 이번 범위는 핵심노트 10종, 각 5,900원 예정, 총 30파일 1,086쪽이다. 비공개 원본 경로와 주문 정보는 목록에 포함하지 않는다. 심사 전용 /store/notes/와 내 자료는 이전 동작을 유지한다.
- 공개 범위와 결제 차단 회귀 검사는 `node scripts/test-store-availability.mjs`로 실행한다. 사전 공개만 종료할 때는 판매를 닫은 상태에서 `OPENING_CATALOG_ENABLED=false`로 되돌린다.

### CBT 문제은행 첫 화면 종목 목록 — 2026-12-09 (branch `claude/cbt-index-layout`)

- `/cbt/`: 큰 카드 500개를 정렬 없이 늘어놓던 화면(PC 높이 약 17,650px)을 다시 짰다.
  위쪽은 구글 첫 화면처럼 가운데 큰 검색창(추천 8개, 방향키·Enter, "결과 모두 보기")과
  '많이 찾는 종목' 8개(사람이 고른 목록, 방문 통계 아님).
  아래 '종목 둘러보기'는 분류 순서 기능사 → 기사 → 산업기사 → 기능장 → 공무원 → 기타이고,
  '전체'에서는 분류마다 문제 많은 종목 12개(휴대폰 6개)와 '모두 보기'를 보인다.
  분류를 고르면 전체 목록을 '문제 많은 순 / 가나다순'으로 정렬한다.
- 휴대폰(≤559px): 한 줄에 하나씩(카드 안 얇은 구분선), 분류 칩은 머리말 아래에 고정되고,
  검색창을 누르면 화면을 위로 올려 키보드에 추천이 가리지 않게 한다.
- 코드: `lib/cbt-catalog-layout.ts`(분류 순서·미리보기·검색 순위), `components/cbt-home-search.tsx`,
  `app/cbt-catalog.css`. 검사: `scripts/test-cbt-catalog-layout.mjs`(check:question-bank).
- 확인: 로컬 1440·390·360px. 실제 휴대폰 기기는 확인하지 않음.

### Practical tab / M10·M1·M8·M7·M5 expansion — 2026-12-08 (branch `claude/practical-next`, not deployed)

- 제과·제빵기능사 (`bake-process`): Q-Net 2026 public-task table (20+20 tasks: time, weighing
  time, mixing method, dough temperature, key requirements), 실격·감점 and 위생복장 rules,
  40 공정 확인 questions (30-minute `drill` set) and an endless 배합·온도 계산 drill
  `/practical/bake/` (baker's %, dough/flour, water temp, friction, ice, specific gravity).
- 필답형 answer practice for 소방설비기사(기계·전기), 건축기사, 토목기사, 산업위생관리기사,
  공조냉동기계기사 (Q-Net 종목정보 checked 2026-12-08; 94 items from fact-checked manuscripts).
- 전산응용기계·토목제도기능사 (`drawing-read`): 도면 읽기 drill (39 items, 14 self-drawn
  scenes) + endless 투상도 훈련 `/practical/projection/` (random block solids, 3각법 views).
- `tool-practice` guides with one practice tool each:
  - 컴퓨터활용능력 1·2급 (대한상공회의소): `/practical/sheet/` — safe formula engine with
    fill-down, 26 tasks.
  - 전산회계 1·2급 (한국세무사회): `/practical/journal/` — 56 journal-entry templates.
  - 컴퓨터응용선반·밀링기능사: `/practical/cnc/` — G-code parser/2D simulator, 23 tasks.
  - 자동차정비기능사: 정비 진단 drill set (21 items, 정비지침서 values only as stated conditions).
  - 항공무선통신사 (KCA): `/practical/phonetic/` — 영문통화표 송신·수신(speechSynthesis)·카드.
- Not done from the plan: 손작업 49종목 checklists, 생물·수목 식별, 공압·PLC 결선 (M4 extension),
  more 동영상 (M2) subjects. 전산응용건축제도기능사 has no fact-checked manuscript yet.
- Sources: reports/practical-bake-sources-20261208 (outside the repo).
- 화약취급기능사 (복합형, Q-Net jmCd 7970 checked 2026-12-08: 필답형 1시간 50점 + 작업형 1시간 정도
  50점): 필답형 20 items + '작업형 문답' 14 items (감독관 질문에 말로 답하는 면접형 연습, from
  응시 후기 on the 작업형 format). Tab shows a 응시자 후기 section (`guide.reported`) and a scope note
  (`guide.scopeNote`). The q3 manuscript is restricted (법령·안전·비작동적 기초이론), so 장약량 설계,
  기폭약포 제작, 결선·도통·점화 순서 and 심빼기 배치 are intentionally not practised.
- Practical UI follows the existing site (PR #80, 2026-12-08): tabs use the 회차별 기출 layout
  (`components/practical/practical-ui.tsx`: PracticeChooser, InfoCard), practice screens use the
  exam-style top bar (`PracticeBack` logo/arrow, green 남은 시간 pill) and `app/practical-ui.css`
  (loaded last). Type scale matches the exam screen: question 21px (18px ≤767px), labels and
  answers/explanations 15px, nothing under 13px; all answer inputs share 52px height and 13·16px padding.
- 필답형·판독 연습 문항 확장 (branch `claude/practical-written-more`, 2026-12-08): 38종목 625 → 1,189문항,
  화약취급기능사(34, q3 범위 제한 유지)를 뺀 37종목을 종목당 30~40문항으로. 새 문항은 각 파일 머리의 사실 검수
  원고(CORE·SHEET·CHECK)와 법령 원문(산업안전보건기준에 관한 규칙 시행 2026-03-02 사본, 공연법·시행령
  2026-12-08 law.go.kr 대조)에만 근거하고 `basis`에 단원·조문을 적었다. 기존 문항 문장은 그대로 두고 배점만
  다시 나눠 종목(부분)별 합 100. 원고에 수치가 없거나 범위 밖인 단원(KS 판정값, 별표 미확보 수치 등)은 만들지 않았다.
  채점기가 하이픈·괄호를 지우므로 음수·좌표 답은 숫자 칸으로 나눴다. 계산 답은 다시 계산해 확인.
- 손작업(작업형) 44종목 시험 전 점검표 (branch `claude/practical-handwork`, 2026-12-08): `simulator: "handwork-checklist"`,
  자료 `lib/practical/handwork/*.ts`(`HandworkInfo`), 탭 `components/practical/handwork-practical-tab.tsx`(준비·실격 기준
  체크, 이 브라우저에만 저장). 근거는 Q-Net 종목정보 글자와 Q-Net 공개문제 26개 파일(24종목, 사용자 승인 후 내려받음,
  외곽 reports/practical-handwork-sources-20261208/). 공개문제가 없는 20종목은 작업 흐름·실격 기준·과제를 만들지 않는다
  (test-handwork가 검사). 공개문제 문장은 옮기지 않았다(30자 이상 같은 구간 0). Q-Net 현행 종목이 아닌 용접기능사·
  특수용접기능사·도자기공예기능사·신발류제조기능사와 실기 안내가 없는 의류기사는 뺐다. 염색기능사는 날염(7302) 기준.
  실기 탭과 안내 자료는 `next/dynamic`으로 탭을 열 때만 불러오고 CBT 페이지는 `lib/practical-slugs.ts`만 쓴다
  (CBT 종목 페이지 첫 화면 JS 294 kB → 242 kB).
- 공정·식별형 21종목 추가 (branch `claude/practical-process`, 2026-12-08): 미용사(일반·피부·네일)·미용장·이용사·이용장,
  한식조리기능사·조리산업기사(공통, 한식조리산업기사 기준)·조리기능장·조주기능사·식품가공기능사·식품산업기사·세탁기능사,
  버섯종균·산림·임업종묘·축산·수산양식·화훼장식기능사·생물분류기사(동물·식물). 근거는 Q-Net 종목정보와 공개문제 40개
  파일(외곽 reports/practical-process-sources-20261208/, 조주기능사는 스캔 PDF를 쪽 이미지로 읽음). `HandworkInfo`에
  `drills`(공개문제에 정해진 절차만, 순서 맞추기)와 `timings`(과제별 분, 거꾸로 세는 타이머) 추가, 손작업 종목은 작업 흐름
  단계로 순서 맞추기를 자동 제공(`components/practical/handwork-drills.tsx`). 실기 안내 113종목.
  바리스타-2급은 공식 시행기관 자료를 확인하지 못해(협회 사이트 접속 거부) 넣지 않았다.
- Practical records sync to the account (branch `claude/practical-account-sync`, 2026-12-08): new table
  `practical_records` (migration `20261208120000_practical_records.sql`, own-row RLS, key pattern,
  ≤64 KB value, ≤200 rows per user, cascade on account delete). Browser localStorage stays the working
  copy; `lib/practical/record-merge.ts` merges run lists by `at` (newest first, 20/30 cap) and stats by
  max/OR/union (no double counting). Practice screens only fire `notePracticalWrite()`; the Supabase
  code is loaded lazily by `PracticalAccountSync` (tab chooser + `app/cbt/[certSlug]/practical/layout.tsx`).
  If the table is missing or the request fails, nothing is claimed as saved. The migration was applied by hand to Supabase
  `fmecqeadghrdisirucqm` on 2026-12-08 (CLI `db query --file` in one transaction + `schema_migrations` row
  `20261208120000`; checked RLS on, 4 policies, limit trigger, anon no select). Merging alone does not apply it.
  Verified: PGlite in-memory run of the migration (own-row access, anon denied, key/size/count limits,
  cascade); logged-out UI on the dev server. Not verified: logged-in sync across two real devices.
  Sources: reports/practical-explosives-20261208.

### Practical tab / stage equipment practice (M9) — 2026-12-07 (released, PR #77·#78)

- 무대음향·무대조명·무대기계 1~3급 (국립극장 무대예술전문인): practical tab with official facts
  (작업형 원칙·필기형 혼용, 3급 약 30~40분 / 2급 40~50분 / 1급 60~120분, 100점 만점 60점),
  the 2026 실기 출제기준 areas and the 2026 equipment notice; a separately labelled section
  lists formats known only from candidate reports (none found for 조명 1·2급 and 기계).
- Practice sets on the written-practice route (`stage-practice` simulator) with two new
  answer features: `choice` blanks (single/multi) and `audio` items synthesised in the
  browser (Web Audio OfflineAudioContext — sine, pink noise, short music/drum/pluck loops,
  EQ, effects and fault recipes). Exam mode limits each clip to 3 plays.
- 무대음향 also gets an endless 청음 훈련 at `/cbt/<slug>/practical/listen/` (noindex):
  sine frequency, boosted octave band, effect and fault identification.
- Sources and the downloaded 2026 출제기준 file are kept outside the repo
  (reports/practical-stage-sources-20261207).

### Practical tab / measurement & reading practice (M6) — 2026-12-07 (released)

- 정밀측정기능사: new noindex route `/cbt/정밀측정기능사/practical/measure/` with
  generated drills (vernier 0.05/0.02, micrometer 0.01/0.001 with sleeve vernier,
  dial gauge, hole centre distance, geometric deviation, cylinder-gauge comparison,
  dovetail roller). Instrument drawings are computed from the answer; graded with
  the Q-Net public problem recording rules (mm to 3 decimals, calculation steps
  required — strict in exam mode: 9 items / 30 min). Tab shows the 8 official tasks.
- 초음파·방사선·자기·침투비파괴검사기능사: 작업형 single-part sets (12 items each,
  44 PASSMATE-drawn screens/films/test pieces) on the written-practice route, from
  fact-checked manuscripts and Q-Net public problems (times 40/30/30/30 min).
- Public problem files are kept outside the repo (reports/practical-measure-sources-20261207).

### Practical tab / seven more combined-exam subjects — 2026-12-07 (released)

- 가스산업기사, 가스기사, 가스기능장, 산업안전산업기사, 건설안전기사, 건설안전산업기사,
  방수산업기사 gain the `#practical` tab on `/cbt/<종목>/practical/written/`
  (Q-Net facts checked 2026-12-04). Each has 10 written + 8 scene items (126 items,
  56 PASSMATE-drawn SVG scenes). Official part weights where published (가스산업기사·
  가스기사·건설안전·방수 60/40, 산업안전산업기사 55/45); 가스기능장 shows per-part
  scores only (split not published).
- Sources: gas and 방수 sets use fact-checked manuscripts (jobs no/df/fs/vn); safety and
  construction sets cite 산업안전보건기준에 관한 규칙 (시행 2026-03-02) articles. No
  engine changes. 13 subjects / 210 items in total.

### Practical tab / video & work-type practice (M2) + combined exam sets — 2026-12-04 (released)

- 가스기능사 (필답형 1시간 + 동영상 1시간) and 산업안전기사 (필답형 55점 + 작업형
  45점) gain the `#practical` tab on the same noindex route
  `/cbt/<종목>/practical/written/`. Each has 10 written + 8 scene items; scenes are
  PASSMATE-drawn SVGs (viewBox 640×400, rendered as data-URI images, no scripts),
  with tap-to-mark hazard spots graded by hit circles plus text/list answers.
- Exam mode runs the parts in official order with separate timers. 산업안전기사
  totals use the official 55/45 split; 가스기능사 shows per-part scores only because
  the split is not published. Practice can be filtered by part (`?part=`).
- Sources: 가스기능사 fact-checked manuscript; 산업안전기사 has no manuscript, so
  values cite 산업안전보건기준에 관한 규칙 (시행 2026-03-02) articles. Scenes are
  practice drawings, not exam videos. Browser-only storage.

### Practical tab / written-answer practice (M1) — 2026-12-04 (released)

- 전기기사, 전기산업기사, 위험물기능사, 정보처리기사 gain the `#practical` tab:
  Q-Net info facts (실기 과목, 필답형, 시험 시간, 100점 만점 60점 이상; checked
  2026-12-04) plus a noindex answer-sheet route `/cbt/<종목>/practical/written/`.
  12 PASSMATE-original items per subject (48 total, 100 points each), built from
  fact-checked manuscripts and standard formulas; numeric answers re-derived by
  script, code/SQL outputs executed (Java 21, Python 3.12, sqlite3; C item via an
  equivalent program). Practice mode grades per item; exam mode uses the official
  time and scores out of 100. Number/text/list answers are auto-graded, essay
  answers are self-graded. The CBT page bundle only carries a generated summary
  (`lib/practical/written-summary.ts`). Browser-only storage. Not a substitute for
  examiner grading of working and units; not verified on real iOS/Android devices.

### Practical tab / 전기기능사 wiring practice — 2026-12-04 (released)

- 전기기능사 gains the `#practical` tab: official guide card (Q-Net public
  problem 2025-08-04, info page) plus a noindex wiring practice route
  `/cbt/전기기능사/practical/wiring/`. Three PASSMATE-original practice circuits
  (not the 18 official drawings). Flow follows exam reviews: 제도 (assign TB5/TB6
  terminals, outer TB order, pin numbers) → panel wiring → meter check → submit
  and examiner operation check. Six of the 15 official disqualification items
  are judged automatically. Browser-only storage. Details and limits:
  PRACTICAL_ELECTRIC_WIRING.md. Not verified on real iOS/Android devices.

### Practical tab / forklift course simulator — 2026-12-01 (released)

- CBT exam pages gain a `#practical` tab where a practical guide exists
  (지게차운전기능사 first). A noindex simulator route runs the course in 3D on
  PC (>=1024px, fine pointer, WebGL2) and as a 2D plan view on phones. three.js
  0.160.0 loads lazily for PC 3D only. Runs are stored in the browser only.
  Details and limits: PRACTICAL_FORKLIFT_SIM.md. Not yet verified on real
  iOS/Android devices or low-end PCs.

### Public favicon repair — 2026-11-15 (release verification in progress)

- Daily authenticated Naver diagnosis identified `/favicon.ico` as its one
  restricted URL. Fresh browser and previous local production build reproduce404.
  Add a small multi-resolution ICO using the existing PASSMATE logo mark and
  Next's metadata-file convention. Source/HTTP tests are distinct from verified
  main/deployment and Naver recrawl. See FAVICON_REPAIR_20261115.md and outer daily
  evidence; do not claim the historical Naver finding has cleared before its
  report updates. Other public/SEO/NAS/private boundaries are preserved.

### NAS independent backup and public bundle edge — 2026-11-13

- NAS static Brotli sidecars for738 current bundles are decoded-identical to
  original gzip data; total187324600→135679151bytes. Verified live nginx SHA
  8860ddf39f96e7dc4cd099d2a5238395a31dbd7a24aae363b0b937d7d15313fd, public
  JSON/hash and real electric/audio preparation. Origin protection, private
  routes, catalog freshness and original source gzip remain. Initial failed
  candidate was rolled back; final uses try_files rather than if child locations.
- Independent PC public-question-bank backup verified245795 archive files and
  current738qualification catalog coverage; full isolated restore verified all
  245795 physical files. Windows PASSMATE-Public-NAS-Backup daily11:30KST ran with
  exit0 and captured the live config. Existing user login/SMB access is required;
  no passwords stored, no backup retention deletion,12GiB disk reserve. This is
  public runtime/config protection, not a claim of private AI/user DB or offsite
  whole-NAS backup. Evidence: outer reports/nas-recovery-backup-20261113.
- Remaining public NAS browser connections used Cloudflare LAX while www edge
  cache used ICN. Prepare a strict public bundle-only site-edge rewrite with
  nonempty safe header overrides and direct-NAS error recovery. Catalog, images,
  server AI lookups, legacy hashes and all private routes retain existing paths.
  Source tests/review are distinct from preview/production cache and browser
  verification; final deployment identity belongs in the dated outer report.
- Google individual URL inspection confirmed electric/audio guides indexed;
  forklift guide remains pending. Original Soft40456 cycle remains Started,
  pending56/failed0 with original full URL set unchanged. Noon operations and
  SEO/GEO reporting remain active; do not restart validation or submit duplicates.

>
> This file records the **current verified state**, not the full history. Historical work remains in `SESSION_LOG.md` and `docs/archive/`.

## Current Focus

### SEO / GEO guide growth — 2026-11-13

- User approved immediate implementation and verified production rollout of the three-guide strategy. Bounded source/QA/rollout contract: `docs/SEO_GEO_GROWTH_20261113.md`.
- Authenticated forklift performance for2026-10-14–11-10 is0clicks/69impressions/average40.9. Its title is retained; major-query positions do not establish a title defect. Three guide URL Inspection results, indexing requests and completed indexing must remain distinct.
- Add seven sourced concept answers, one original voltage example (ten total examples), direct home/CBT guide discovery and fixed actual-review-date sitemap entries. Keep private/store noindex, unknown404, actual practice/data flow and security/consent boundaries.
- Local contract/type/build and independent review are release gates. Final main/deployment identity, browser evidence and search-state results are recorded in operator `reports/seo-geo-growth-20261113`; this note alone does not establish deployment, indexing or traffic improvement.
- Daily12:00 operations/recovery and SEO/GEO execution/reporting remain, including originalSoft40456 and backup/cache tracking. No new recurring job or third-party channel publication is included.

### NAS transfer latency and backup review — 2026-11-12

- User authorized investigating/improving NAS delivery and checking backup state while retaining daily12:00 operations. Origin loopback519509byte bundle200 measured below0.01s display precision; public TLS/transfer and repeated no-cache revalidation contribute to delay, not observed source corruption.
- Backed up exact active nginx source and changed only the two public bundle cache headers plus an HTTP map. Valid digest200/304 responses get browser300s/edge3600s, legacy remains no-cache and errors/recovery no-store. nginx-t passed, graceful reload succeeded, gzip hash unchanged, public MISS→HIT and no-store404/recovery verified. Exact-peer protection/read-only mounts/CORS/private/catalog/health boundaries remain.
- Browser adapter now versions bundle URL by catalog SHA and respects HTTP freshness, with one unique-query/no-store recovery for invalid/cacheable errors; access/rate/abort errors do not retry. Focused rollback/negative-cache tests, full checks/build and independent review are required before web rollout. Final delivery identity/browser measurements belong to outer reports/nas-latency-backup-20261112.
- NAS backup app currently has no backup jobs or execution logs. Same-volume release archives/config copies and an examined local727qualification recovery copy are distinct from current738qualification complete independent backup; backup/restore completeness remains under review, not declared healthy.

### Daily operations follow-up — 2026-11-12

- User authorized immediate full checks, minimal incident recovery, and applying supported SEO/GEO improvements during each daily12:00 report. Preserve original data/private/auth/payment boundaries and distinguish completed deployment from Google processing.
- Fresh public www response200 showed missing MIME/referrer/framing headers. Prepare nosniff, strict-origin-when-cross-origin and SAMEORIGIN without cache/CORS/auth changes. Add BreadcrumbList matching the visible hierarchy on the three public guides; no invented expertise/rating/FAQ claims or UI redesign.
- New regression checks were observed failing before implementation. Code/deployment verification belongs in dated outer `reports/daily-operations/2026-11-12-evening/` evidence; production completion requires main/deployment identity and actual responses.

### NAS incident, security patches and qualification 404 — 2026-11-12

- Final operator evidence at16:35KST confirms public NAS chain and browser selectors recovered, origin healthy and automatic restart enabled after applying `restart: always`. Host reboot/backup restoration was not tested.
- Security/qualification404 patch is deployed: main91ed4e7645daed75c88d706dd7ea06294a53bcd1, production dpl_GSRRLS7nimWCugg4obi33CnP2H1D; live200/404/308 confirmed. Final evidence is in the operator workspace `reports/operations-recovery-20261112/RESULT.md`.
- Google live URL sample passed; Soft40456 validation requested and Started on November12. Final Google processing remains pending. The existing daily12:00 Asia/Seoul monitor includes completion follow-up.

### SEO / GEO public-learning pilot — 2026-11-12 (in progress)

- User authorized three public learning guides and nine original conceptual examples for 전기기능사, 지게차운전기능사 and 무대음향3급, existing practice links, search baseline and training/search crawler separation.
- Existing private/auth/store/payment/learning persistence boundaries remain. Scope and verification ledger: `docs/SEO_GEO_PILOT_20261112.md`. Do not infer deployment or performance gains until recorded against live evidence.
- Authenticated Search Console baseline2026-10-14–11-10:17web clicks/808impressions, separate Google generative-AI impressions75. Three original guides/nine examples passed tests/build and independent review; no ranking/traffic gain asserted.
- Firewall category-only change is live at version7 after explicit publish approval: training crawlers denied, search/assistants allowed; bot challenge and all three custom rules unchanged. Final code deployment identity and live page proof belong to dated operator report `reports/seo-geo-pilot-20261112/RESULT.md`.

### Admin member dashboard — 2026-10-17 (local verified; not deployed)

- User-approved overview/member management implemented on `codex/admin-member-dashboard`, based on main `94b661657089e52cbacca7e4251ad2be4c60550b`.
- GA4 consenting users and first-party visit starts/pageviews remain separate. Actual Auth signup/member counts use KST; deleted/anonymous accounts excluded. Read-only searchable/paginated members and saved-study summaries include both legacy and NAS state.
- Final check, TypeScript, Next production build, Deno Edge type check, 12 member tests and disposable PostgreSQL migration/security fixtures passed. 360/390/430/1280 browser fixtures verified; screenshots are fictional data, not production counts.
- Production Supabase metadata query was refused by the connected account. No production schema/data/function/web deployment changes were made. The new migration and Edge Function must be applied with separately authorized operational access before web activation. Existing six legal-content/business warnings remain.
- Evidence and rollout/rollback: `docs/ADMIN_MEMBERS_QA_20261017.md`.

### Admin visitor analytics and popular exams — 2026-10-14 (server connected; web release in progress)

- Approved GA4 dashboard plus member-only popular-exam sheet are in PR #48. Analytics tests passed 51/51. Original GA review findings and the bounded new sheet's identity/cohort findings were corrected. SQL fixtures and CSV metadata checks passed.
- GA4 stream, readonly Viewer/server secret, Data API and five custom dimensions are connected. All actual provider report combinations succeeded. Operational Supabase cache/RLS and JWT/admin-only functions are applied; existing learner/order data is preserved.
- Browser consent rejection sends no Google requests; grant sends sanitized page/qualification events with 204 responses. Actual GA realtime API received test events. This proof is from the enabled local build; actual www release and new admin/mobile/report reconciliation remain in progress. Prior disabled preview is not evidence for current changes. User chose to keep existing GA advertising region settings.
- Scope, verification limits, decisions and rollback: `docs/ANALYTICS_QA.md`; activation runbook: `docs/ANALYTICS.md`.

### Automated access policy / edge protection — 2026-10-12

- User-authorized automated-access clauses are published at `/terms/` with actual footer/menu/sitemap links. This is the scoped automated-access policy, not a fabricated complete service contract; full terms/privacy/refund/copyright and legal warnings remain pending.
- Main project WAF now uses bot challenges, recognized AI-bot denial, exploit-probe denial and temporary CBT API IP limits (600/60s). An isolated 20/10s live probe returned 20 allowed/nonexistent-route responses and ten 429s, then was removed. No MAC/permanent device ban is claimed.
- NAS public data is a separate Cloudflare origin; operator authentication was unavailable and NAS settings were not modified. Automated WebKit is challenged; public iOS Safari proof remains pending. Details and separate WAF/code rollback: `docs/SECURITY_BOT_POLICY.md`; deployment evidence is recorded in outer `reports/bot-security-20261012/RESULT.md`.

### Reversible store pause / CBT launch audit — 2026-10-11

- Store presentation is paused via `STORE_ENABLED = false`; store/product/cart/new-checkout pages show “스토어는 준비중이에요!” without product or price reads. Store tab remains available; library, prior purchases, downloads and payment completion are preserved. No auth/payment/CBT persistence contract or DB changes.
- Local check/TypeScript/build and Chromium/WebKit store route/tab verification passed. CBT was audited without corrections: guest quota-failure submission/retry bugs, conditional historic-score mismatch and existing font/target issues are documented in `docs/STORE_PAUSE_CBT_AUDIT.md`.
- Resolve the two storage-failure launch blockers before marketing. Personalization, onboarding motion and guest-inclusive cumulative counts are proposals only. Production release evidence belongs to outer `reports/cbt-launch-audit-20261011/RESULT.md`.

### Store / CBT interactions — 2026-10-10

- The approved next bundle implements six store and six CBT interactions with existing tokens and reduced-motion/keyboard fallbacks. Price/SKU, auth, payment, PDF download, grading and persistence protocols remain intact; no dependency or schema change.
- Store samples are not currently supplied to the public gallery. Its crossfade/loading behavior was verified with a temporary local probe, removed before the release build. Local save checks explicitly mean this browser, not confirmed account sync.
- Checks, captures, production build and release evidence: `docs/STORE_CBT_INTERACTIONS_QA.md` and outer `reports/store-cbt-interactions-20261010/RESULT.md`.

### Account learning dashboard — 2026-10-10

- Six approved account interactions implemented: below-fold reveal, graph guide/delta, review hover/press, completion ring, header-aware floating summary and contextual attempt links. Local production Edge/WebKit feature/regression tests plus check/tsc/build passed, including fixture navigation into actual exam/result screens. Production evidence and the original store/CBT proposals are recorded separately in outer `reports/account-motion-20261010/RESULT_SIX.md`; their subsequent implementation is recorded above.

- User-requested number count-up and left-to-right accuracy reveal now run once on visibility, respecting reduced motion. Hover/touch/keyboard tooltips expose the existing scores. Local production Edge/WebKit motion and dashboard regression checks passed; release evidence is recorded separately in `reports/account-motion-20261010/RESULT.md` in the outer workspace. Initial account loading CLS and real iOS device checks remain separate follow-ups.

- Account-owned learning summary, recent accuracy graph, review links and history table now precede separate profile settings. Guest browser history is excluded; study reads are user-scoped, paginated and fail with retry rather than fake totals. Header greeting uses the real profile/name and updates after the existing name save.
- Local Edge/WebKit responsive, error/empty/delay/name, menu keyboard, guest/logout and cross-page header checks passed with fixture responses. Existing live RLS ownership policies were read-only verified; no production account writes, schema, auth provider or payment/download contract changes. Check / TypeScript / production build passed.
- Details: `docs/ACCOUNT_DASHBOARD_QA.md`; workspace captures: `reports/account-ui-20261010/`. Production release proof is recorded separately in the workspace report after deployment.

### Recent login method hint — 2026-10-09

- Login-only `최근 로그인` badge identifies the last successful email/Google/Kakao method in this browser. Stores only the method, with safe optional storage and no auth/payment/download/DB contract change. Existing users acquire the hint on their next successful login; old history is not guessed.
- Local Chromium/WebKit UI matrices (360/390/430/768/1280px, four history states), malformed/denied storage, signup suppression and six fixture auth success/failure/cancellation cases per engine passed. These are simulated auth responses, not real-account OAuth proof. Contract checks, TypeScript and production build passed. Deployment verification is recorded separately in the workspace report.
- Details: `docs/AUTH_RECENT_LOGIN.md`; captures/tests: `reports/recent-login-20261009/` in the outer workspace.

### Official parser/presentation review — 2026-10-05, local verification complete

- Confirmed full-source-crop duplication in stage questions and some driving questions.
- Rechecked all 18,054 admitted official questions. Separate audited display modes:
  12,358 text questions without duplicate evidence images; 5,696 original-image
  questions displayed once with numbered answer controls.
- Repaired driving 965's preceding-explanation crop overlap and stage audio grade
  1 round 10 major question 19's clipped 1/3 numerator. Original assets and repair
  history retained, MASTER/staging backups created; source text, IDs, choices and
  all grading/candidate metadata unchanged.
- Source checks, full real-data rendering regression and final application build
  passed. Matching NAS package prepared; code/data production activation and live
  browser verification pending the NAS browser connection. See
  `OFFICIAL_PARSER_REVIEW.md`. This does not supersede the currently deployed code.

### Learning home stage 1 — 2026-10-05

- Implemented synchronous `/` learning shell, local certification search and source-derived shortcuts. Preserved the previous store home at `/store/`; the main body and service switcher link there.
- Catalog JSON is committed with release `2026-10-04-image-choices` (727 qualifications). Only the explicit `catalog:snapshot` command fetches its source. Builds validate local JSON and do not generate it.
- Confirmed business footer: 딜라이트 커머스 / 876-59-00934 / 김주환 / 서울특별시 노원구 상계로 35길 15-8 / report@mypassmate.com / 통신판매업 신고번호 2026-서울노원-1344. Latest user-provided `PASSMATE Home.dc.html` specifies a dark footer, copyright/service menu row, horizontal divider and labeled business detail grid (2026-10-05). Policy Markdown remains pending. Phone is intentionally unpublished at the user's request despite being a statutory disclosure item; support hours are unconfirmed. C4 consent/schema work remains excluded.
- Contact mail routing for `report@mypassmate.com` is Active in Cloudflare Email Routing, with a verified destination and public MX records checked on 2026-10-05. The user's private destination stays outside this public repository. End-to-end receipt testing was not performed.
- Payment, download, issuance and authentication contracts passed existing checks. Production DB changes, live payment and automatic AI generation are not part of this release.
- Local QA and commit rollback evidence: `docs/LEARNING_HOME_RELEASE_QA.md`. Deployment verification is recorded separately after production deployment completes.

### CBT AI explanations — 2026-10-04

- On-demand `해설보기`, shared NAS persistence, correction-aware key and distributed claim/lease implementation: `docs/AI_EXPLANATIONS.md`.
- Cheapest eligible live Gateway model selected: `alibaba/qwen3.7-flash`; fixed registered answer, separate semantic check, bounded native-resolution image/GIF input, no automatic paid retries.
- Isolated route/model concurrency tests, Python NAS persistence/auth/quotas tests, TypeScript and full production build passed. Local browser confirms the wrong-answer button and fail-closed “storage server preparing” response, with no automatic generation.
- NAS private cache and matching server-only Vercel configuration are deployed. Live text generation, durable NAS storage and identical cache reuse without new Gateway calls passed.
- Live concurrent image generation made one shared draft/verifier pair, but independent factual QA found a contradiction that the original verifier approved. The strengthened Preview-only blind-answer guard withholds old unverified cache text without deleting entries or automatically rebilling.
- Production verified: PR #19 merged as `9704f5c`, Vercel `passmate-store-80ztd9lxv` Production READY, aliases `mypassmate.com`/`www.mypassmate.com`. Live wrong-answer UI showed the exact AI-inaccuracy notice and the NAS-stored text explanation; no mandatory human approval. Fresh strengthened-verifier text generation and NAS reuse passed; two fresh image questions were safely refused and are not positive vision acceptance tests. Existing public content and crawler work untouched.
- Application build passed and sampled production error logs had no error rows. Supabase Preview check separately failed with remote migration versions missing locally. No production migration/data mutation was made; investigate that history mismatch separately.
- Guest-generation update (2026-10-04): PR #20 merged as `12f1c28`; Vercel `passmate-store-8dwgtm4st` Production READY on both public domains. Login no longer mandatory for new explanations; signed HttpOnly guest cookie retains existing NAS/global quotas. Same-browser fresh-success counter invites signup at 10 without blocking explanations; cache reads/failures excluded. Route/counter tests, TypeScript/full build and five NAS tests passed; mock-only localhost UI confirmed 9/10 boundary and reload persistence. Actual logged-out Preview question 3 and Production question 4 both generated new text and reused identical NAS entries. Zero sampled production error rows; no source-content/COMCBT/NAS service/production DB mutation.

**Content Factory 재확보/검증 → Stage Sound 실제 원고·속지 → V3 Payment E2E → V4 NAS → V5 download E2E → V8 launch**

사용자 결정에 따라 결제 실검증과 NAS는 이후로 두고, 현재는 콘텐츠 원본과 문제지→Markdown 파서를 먼저 정리한다.

## Verified Live State

### GitHub / Vercel

- Repository: `Delightfilm/PASSMATE-Store`
- 장바구니 + 패키지 선택 UI, 관리자 감사 로그 UI, 상품 이미지 갤러리가 main에 반영됨
- 최신 애플리케이션 commit `10f4453`의 상품 갤러리 UI가 Vercel production에 반영되고 PC·모바일 검수 완료
- 관리자 Workspace V2, static-export-safe 상품 Preview, 상품 create/edit 코드 반영
- Supabase Preview용 local/live migration history 정합화
- 불필요한 Vercel 반복 배포는 중단하고 변경을 묶어서 진행

### Product / Supabase Catalog

Live DB:

| Code | Product | Price | Active | Version |
|---|---|---:|---|---|
| PM-C2 | 컴퓨터활용능력 2급 (UI: 핵심노트) | 5,900원 | true | `2027-v1.0` published |
| PM-C2-PASS | 컴퓨터활용능력 2급 합격팩 (UI: 시험대비 완성패키지) | 9,900원 | true | `2027-v1.0` published |
| PM-SS3-CORE | 무대음향 3급 핵심요약 패키지 (UI: 핵심노트) | 5,900원 | false | `2026-v0.1-test` draft |
| PM-SS3-PASS | 무대음향 3급 합격팩 (UI: 시험대비 완성패키지) | 9,900원 | false | `2026-v0.1-test` draft |

현재 출시 타깃은 무대음향 3급이며, CORE/PASS 모두 QA 전까지 비공개 draft를 유지한다. PM-C2도 동일한 2-SKU 구조로 정리되어 있다.

### Locked Product Structure

- 핵심노트 = 핵심개념 요약노트 + 공식·수치 한눈표 + 시험 직전 체크리스트
- 시험대비 완성패키지 = 핵심노트 전체 + 상세 개념해설서 + 단원별 확인문제·해설
- 내부 SKU/파일 코드는 CORE/PASS/PASS PACK/SHEET/CHECK 유지
- 기본 출시가는 5,900원 / 9,900원이며 실제 운영 가격은 관리자 페이지에서 SKU별 변경
- 결제 가격 Source of Truth는 `products.price_krw`
- 별도 CRAM/벼락치기 상품 없음
- 고객 UI 명칭과 표지 + 빈 속지 3장 상품 갤러리 운영 반영 및 PC·모바일 검수 완료
- live DB 상품명은 UI 승인 후 별도 변경

### Admin

완료:

- 지정 Kakao 관리자 계정 기반 권한
- DB actor + Edge + UI 다중 검증
- SmartStore형 좌측 메뉴
- 상품 조회/검색/필터
- 상품 create/edit
- draft 상품 Preview
- 주문/발행/Artifact 조회
- 재시도 및 무결성 확인 기반
- `admin-data` v5 감사 로그 조회 경로 ACTIVE/JWT required
- 관리자 설정의 운영 변경 이력 UI production 반영

남음:

- 실제 브라우저 운영 E2E 최종 확인
- 관리자 action 1건 수행 후 운영 변경 이력 표시 확인
- PG 실제 환불 Admin action은 V3 실결제 검증 후

### Payment

구현 완료:

- PortOne V2 + NHN KCP
- `payment-start`
- `payment-sync`
- signed `payment-webhook`
- 서버 기준 가격/금액 검증
- idempotency
- entitlement + issuance enqueue transaction boundary
- Edge Functions ACTIVE

외부 진행:

- PortOne NHN KCP **테스트 채널 생성 완료**
- Codex 작업에서 live Edge Functions가 재배포된 흔적은 확인됨
- 그러나 GitHub main에는 결제 설정 관련 새 commit이 아직 없음

Live DB 현재:

- `payment_pending / not_started` 주문: **2건**
- PortOne payment attempt `pending`: **2건**
- payment event: **0건**
- active entitlement: **0건**
- issuance job: **0건**

따라서 **sandbox paid E2E는 아직 완료되지 않았다.**

### Cart / Package Selection

GitHub main과 live Supabase에 반영 완료.

- CORE/PASS를 실제 독립 SKU로 처리
- 시험대비 완성패키지 구성: PASS PACK + CORE + SHEET + CHECK
- 폐기된 별도 벼락치기 문구 제거
- 디지털 상품 수량 중복 제거
- 같은 자격증 패키지 선택은 교체
- 상품 카드/상세/장바구니 가격은 runtime에 Supabase active SKU에서 조회
- 관리자 가격 수정은 `products.price_krw`를 변경하고 신규 checkout 총액에 직접 반영
- checkout은 DB 가격을 `order_items.unit_price_krw`에 pin하고 서버 합계를 PortOne `totalAmount`로 전달
- live migration 목록에서 `cart_checkout` 적용 이력 2건 확인
- `payment-start`는 live Edge에서 ACTIVE이며 실제 결제 E2E는 Payment 항목에서 별도 검증

### NAS / Worker

코드 기반은 완료:

- Queue claim / lease / heartbeat / retry
- Production PDF processor
- MASTER manifest 검증
- private Storage upload
- immutable MASTER version rule
- modern Supabase secret 지원
- Docker hardening

실환경:

- UGREEN NAS PASSMATE 공유폴더 구조 생성됨
- SSH 활성화/22번 포트 설정 화면 확인
- Mac → NAS `192.168.0.48:22` 접속은 timeout
- NAS 작업은 집에서 재개하기로 함
- `--check-config` 미실행
- 실제 MASTER 미등록
- 실제 `--once` 미실행

### Download / Issuance

구현 완료:

- private `passmate-artifacts` bucket
- signed URL
- entitlement/order/job gate
- Registry lifecycle
- SHA-256/size integrity tracking

실제 PDF가 아직 없으므로 real artifact → Library → download E2E는 미완료.

### Stage Sound Content

현재:

- 2016–2024 기출 corpus/원고는 기존 문서상 기록만 있고 현재 로컬 실파일은 미확인
- 2025·2026 공식 게시 이력과 법령 기준은 [공식자료 점검 문서](./STAGE_SOUND_SOURCE_AUDIT_2026-09-20.md)에 분리 정리
- 운영 관리자 Preview에 무대음향 Light/Dark 표지 비교 적용
- 상품 카피 1차 QA 완료: 근거 없는 기출 기반/출제이력 표현 제거, CORE/SHEET/CHECK 구조 통일
- 카피 정리용 Supabase migration `20260920011743` live 적용 및 CORE/PASS `inactive + draft` 검증 완료
- 관리자 로그인 상태 PC·모바일 실제 QA 완료: Light/Dark 전환, Light 기본 복귀, 모바일 가로 넘침 수정
- PM-SS3-CORE 테스트 상품 등록
- Light Theme는 고객 노출 기본안, Dark Theme는 비교안으로 유지

### Content Factory / 문제지 파서

별도 ChatGPT 작업 `PDF 대본 제작`의 최종 기록:

- `PASSMATE Content Factory v0.5.1`
- 금속도장기능사 교사용 PDF 17개에서 1,020문항 / 보기 4,080개 / 정답표 1,020건 교차검증 보고
- 프로그램 ZIP 재해제 기준 자동 테스트 58/58 통과 보고
- 요약본 제작용 Markdown과 문제은행용 JSON/SQLite를 한 번에 생성
- 이미지 문항 33개는 `pending_human_review`
- 해설 1,020건은 모두 `explanation_status=missing`

현재 프로젝트에서 확인된 실제 상태:

- 파서 프로그램 ZIP·소스·테스트가 현재 GitHub 저장소와 로컬 작업공간에 없음
- 위 수치는 별도 작업의 완료 보고이며, 이 저장소에서 독립 재실행한 결과는 아님
- 무대음향 3급 문제지로 실행한 검증 결과와 생성 Markdown은 현재 작업공간에 없음
- 다음 단계는 최종 프로그램 ZIP/소스 재확보 → 테스트 재현 → 무대음향 원본 E2E 실행

Release Blocker:

- 2025·2026 공식 문제지/확정답안 실파일 확보 및 이용 범위 확인
- 2025·2026 출제기준표·표준교재 정오표 실파일 확보
- 시험일 시행 법령과 현행 법령의 조문별 검증
- 최종 QA
- 최종 PDF
- NAS MASTER 등록

## Current Blockers

1. **Content Factory v0.5.1 프로그램 ZIP/소스 재확보 및 현재 저장소에서 재검증**
2. **무대음향 공식 문제지/확정답안 실파일과 실제 Stage Sound Release PDF / MASTER**
3. **PortOne sandbox paid E2E** — 사용자 요청으로 이후 진행
4. **NAS SSH/Worker 실환경 연결** — 사용자 요청으로 이후 진행
5. 결제 → 발행 → 다운로드 전체 E2E

## Next Actions

1. `PASSMATE Content Factory v0.5.1` 최종 프로그램 ZIP 또는 소스 폴더를 현재 작업공간에 다시 확보
2. 포함 테스트 58개 재실행 및 샘플 PDF E2E로 보고 수치 재현
3. Stage Sound 공식 원본 확보 → 파서 실행 → MASTER/Markdown 원고 생성
4. 이미지 문항·정답·법령·해설 QA 후 실제 속지로 상품 갤러리 교체
5. 이후 PortOne sandbox paid → NAS `--check-config`/`--once` → Library download/환불 차단 검증

## Security Note

Supabase Security Advisor의 계정 설정 WARN(Leaked Password Protection) 외에 현재 확인된 DB/RLS 핵심 권한 문제는 별도 신규 blocker로 확인되지 않았다. 관리자 계정은 Kakao OAuth 지정 계정으로 제한한다.

## CBT Mate 운영 문제은행

- PASSMATE v0.7.2 bundle JSON 스키마(\`qualification\`, \`exam_sessions\`, \`subjects\`, \`questions\`)를 관리자에서 직접 가져오는 경로 구현
- 7MB급 파일을 브라우저에서 검증한 뒤 100문항 단위로 \`question-bank-admin\` Edge Function에 전송
- 내용 중복 제거를 폐지하고 원본 \`question_uid\` 단위로 모든 회차 문항 보존
- 운영 DB 저장 → 검수 대기 → 공개/되돌리기 배치 흐름 구현
- 공개 문항을 \`/question-bank/\`가 Supabase에서 페이지 단위로 읽어 회차별·단원별·사용자 조합 모의고사에 사용
- 이미지 URL 문항 표시 및 검증 오류 보고서 다운로드 구현

## NAS 콘텐츠 연결 — 2026-10-03

### 이미지 보기 복구 — 2026-10-04 진행 중

- 제외 21,068문항을 단순 원본 누락으로 간주할 수 없음: 이미지 보기 수집 누락과 빈 텍스트 보기 제거에 따른 정답 위치 이동을 확인.
- CBTBANK MASTER 백업 검증 후, 완료 HTML을 재파싱하여 이미지 참조만 추가하는 별도 복구 파이프라인 실행 중. COMCBT·운영 NAS·AI 캐시는 변경하지 않음.
- 보기 이미지 표시, 위치 보존, 기존 검수 패치의 이미지 유지, AI 입력 위치 표식, 5지선다 OMR 지원 수정. 웹 검사 7종·크롤러 테스트 25개·운영 빌드 통과. 실제 원본 3문항의 이미지 10개와 정답 위치를 독립 대조하고 360px 화면 확인.
- 전체 재파싱·누락 이미지 보충·새 번들·전체 QA가 남아 있음. 최종 복구 수치는 QA 완료 후 확정. 기존 979,863문항 운영 릴리스 유지.
- 관리자 DB 사전 확인 연결 시간 초과로 원격 SQL/Edge 반영은 보류. NAS 업로드·운영 배포는 아직 하지 않음. 상세 절차는 `NAS_QUESTION_BANK.md` 참조.

- 공개 원본: `https://content.mypassmate.com`, Cloudflare Tunnel → 읽기 전용 NAS 서버.
- Vercel Production/Preview에 `NEXT_PUBLIC_QUESTION_BANK_CONTENT_URL` 설정. 최신 CBT UI를 유지하며 종목 목록 우선/선택 종목 번들 지연 로드 구현.
- 727종목·15,767회차·979,863풀이 가능 문항·136,044이미지. 제외 21,068문항은 풀이 수에서 제외.
- 응시 기록은 기존 테이블 유지, NAS 즐겨찾기/오답은 본인 전용 작은 상태 테이블 사용. 본문·이미지 DB 업로드 없음.
- 개인 기록 RLS 본인 CRUD/타인 접근 차단 및 익명 접근 차단 확인, 테스트 기록은 롤백. 오류 신고 기존 검수 큐 연결.
- 기존 계약 검사/타입 검사/운영 빌드와 NAS 캐시·재시도·종목별 로드 검증 통과. 검증 배포에서 727종목·979,863문항 표시, 회차/문항 선택, 북마크, NAS 이미지, 최종 제출/채점 확인. 모바일 390px 가로 넘침 없음, 새로고침 뒤 결과 복원 확인. 일시적 전송 오류는 1회 자동 재시도하며 HTTP 접근 제한 오류는 우회하지 않는다.
# 2026-10-14 자체 기본 방문 집계 작업

승인 설계/계획을 전용 브랜치에서 구현하고 PR50/51로 운영 반영했다. 자동 팝업/배너 대신 noindex 설정 페이지, 식별자 없는 공개 화면 집계, 관리자 자체 통계·CSV, 별도 기존 GA4 메뉴를 제공한다. 최종 빌드와 분석81개 및 격리 DB 검사가 통과했다. 검증된 운영 웹 코드는 `b2d8b01055a67372a0d32a50a825b67e0de7f704`, READY `dpl_JA171Cr7TzwyPfmaaPThwV9nTBwn`이다. 실제 정상 요청17개와 DB/관리자/CSV 합계가 일치했고 기존 응시34/주문7 및 GA4를 보존했다. [운영 검증·롤백 기록](FIRST_PARTY_ANALYTICS_VERIFICATION_20261014.md)을 따른다.

