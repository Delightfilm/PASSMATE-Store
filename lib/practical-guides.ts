/**
 * 실기 탭 종목 안내. 공식 자료(Q-Net 종목정보·공개문제)의 사실만 PASSMATE 문장으로 다시 정리한다.
 * 공개문제 원문·도면은 한국산업인력공단 저작물이므로 복제하지 않고 원문 링크로 안내한다.
 * 출처 사본과 대조 기록: 외곽 reports/practical-forklift-sources-20261201/
 */
export type PracticalSource = { id: string; label: string; href: string; publishedAt?: string };
export type PracticalFact = { label: string; value: string; note?: string; sourceIds: string[] };
export type PracticalStep = { title: string; actions: string[] };
export type PracticalRule = { id: string; text: string };
export type PracticalRuleGroup = { id: string; title: string; rules: PracticalRule[] };
export type PracticalNumber = { value: string; meaning: string };

export type PracticalGuide = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  introduction: string;
  examType: string;
  taskName: string;
  timeLimitSeconds: number;
  facts: PracticalFact[];
  zones: { name: string; range: string }[];
  steps: PracticalStep[];
  numbers: PracticalNumber[];
  disqualifications: PracticalRuleGroup[];
  examDay: string[];
  sources: PracticalSource[];
  /** 화면 연습 도구: 지게차 코스 시뮬레이션, 전기기능사 결선 연습, 필답형 답안 연습 */
  simulator?: "forklift-course" | "electric-wiring" | "written-answer" | "precision-measure";
  /** 이 종목 안내를 공식 자료와 대조한 날 (없으면 practicalGuideCheckedAt) */
  checkedAt?: string;
  /** 종목정보 '출제경향'에서 확인한 안내 (PASSMATE 문장) */
  notes?: string[];
};

export const practicalGuideCheckedAt = "2026-12-01";
/** CBT 종목 페이지의 '실기' 탭 (fragment라 검색엔진에 별도 주소로 잡히지 않는다) */
export function practicalTabHref(slug: string) { return `/cbt/${encodeURIComponent(slug)}/#practical`; }
/** 시뮬레이션 화면 (개인 연습 화면이라 noindex) */
export function practicalSimulatorHref(slug: string, query: { mode?: "exam" | "practice"; segment?: string } = {}) {
  const params = new URLSearchParams(Object.entries(query).filter((entry): entry is [string, string] => Boolean(entry[1])));
  const qs = params.toString();
  return `/cbt/${encodeURIComponent(slug)}/practical/course/${qs ? `?${qs}` : ""}`;
}

export const practicalGuides: PracticalGuide[] = [
  {
    slug: "지게차운전기능사",
    title: "지게차운전기능사 실기 코스운전 정리",
    shortTitle: "지게차운전기능사",
    description: "지게차운전기능사 실기(작업형) 4분 코스운전의 작업 순서, 꼭 기억할 숫자, 실격 기준 18가지를 공식 공개문제 기준으로 정리했습니다.",
    introduction: "지게차 실기는 정해진 코스를 4분 안에 돌며 화물을 싣고 내리는 작업형 시험입니다. 작업 순서를 먼저 머리에 넣고, 실격으로 이어지는 실수를 하나씩 지워가며 연습해 보세요.",
    examType: "작업형",
    taskName: "코스운전 및 작업",
    timeLimitSeconds: 240,
    facts: [
      { label: "시험 방식", value: "작업형 · 실외", note: "지게차를 직접 운전합니다", sourceIds: ["qnet-info"] },
      { label: "과제", value: "코스운전 및 작업", sourceIds: ["qnet-open"] },
      { label: "시험 시간", value: "4분", note: "앞바퀴가 출발선(도착선)을 지나는 시점을 기준으로 잽니다", sourceIds: ["qnet-open"] },
      { label: "배점", value: "하차 55점 · 상차 45점", sourceIds: ["qnet-open"] },
      { label: "합격 기준", value: "100점 만점에 60점 이상", note: "실격·기권하면 채점하지 않습니다", sourceIds: ["qnet-info", "qnet-open"] },
      { label: "복장", value: "작업복 · 작업화", note: "착용 여부도 채점에 들어갑니다", sourceIds: ["qnet-info", "qnet-open"] },
    ],
    zones: [
      { name: "작업구역①", range: "드럼통 쪽 화물 적재선부터 출발선(도착선)까지" },
      { name: "작업구역②", range: "표준 파렛트 쪽 화물 하차선부터 후진선까지" },
      { name: "주차구역", range: "주차보조선부터 주차선까지" },
      { name: "주행구간", range: "위 세 구역을 뺀 나머지 코스 전체" },
    ],
    steps: [
      {
        title: "출발하고 드럼통 위 파렛트 싣기",
        actions: [
          "출발 신호를 받으면 포크를 수평으로 지면에서 20~30 cm 올리고 출발선을 지나갑니다",
          "작업구역①의 드럼통 위 이동 파렛트 구멍에 리프트·틸트 레버로 포크를 정확히 넣고 들어 올립니다",
          "후진해서 멈춘 뒤 포크를 지면에서 20~30 cm 높이로 내리고, 도면의 전진 방향대로 코스를 돕니다",
        ],
      },
      {
        title: "표준 파렛트에 내리고 다시 싣기",
        actions: [
          "작업구역②의 표준 파렛트 위에 이동 파렛트를 가로·세로 어긋남 20 cm 이내로 내려놓습니다",
          "후진하면서 포크를 내려 후진선에 닿게 합니다. 후진선 밖의 바닥에는 닿지 않게 합니다",
          "다시 전진해 이동 파렛트를 싣습니다. 두 파렛트를 밀거나 부수지 않게 조심합니다",
        ],
      },
      {
        title: "후진으로 돌아와 원래 자리에 세우기",
        actions: [
          "포크 높이와 마스트 기울기를 맞추고 도면의 후진 방향대로 코스를 돕니다",
          "작업구역①의 드럼통 위에 이동 파렛트를 내려놓은 뒤 포크 높이를 다시 맞추고 후진합니다",
          "출발 전 자리로 후진해 주차보조선에 포크를 내려놓으면 끝입니다",
        ],
      },
    ],
    numbers: [
      { value: "4분", meaning: "시험 시간. 넘기면 실격" },
      { value: "1분", meaning: "출발 신호 뒤 앞바퀴가 출발선을 지나야 하는 시간" },
      { value: "20~30 cm", meaning: "코스를 이동할 때 유지할 포크 높이" },
      { value: "50 cm", meaning: "주행구간에서 넘으면 실격인 포크 높이 (작업구역 안은 제외)" },
      { value: "20 cm", meaning: "표준 파렛트 위 이동 파렛트의 가로·세로 어긋남 한도" },
      { value: "20 cm", meaning: "포크를 덜 넣었을 때 허용되는 한도" },
      { value: "0.03%", meaning: "시험 전 음주측정에서 응시가 막히는 혈중알코올농도" },
      { value: "60점", meaning: "합격 기준 (100점 만점)" },
    ],
    disqualifications: [
      {
        id: "time",
        title: "시간·출발",
        rules: [
          { id: "time-over", text: "4분 안에 끝내지 못함" },
          { id: "start-late", text: "출발 신호 뒤 1분 안에 앞바퀴가 출발선을 지나지 못함" },
          { id: "engine-stall", text: "조작이 서툴러 엔진이 한 번 꺼짐" },
          { id: "fork-drag-start", text: "출발 신호 뒤 포크가 바닥에 닿은 채로 포크 끝이 출발선까지 감" },
        ],
      },
      {
        id: "course",
        title: "코스",
        rules: [
          { id: "wrong-course", text: "요구사항과 도면대로 코스를 돌지 않음" },
          { id: "line-touch", text: "코스를 도는 중 라인을 밟음 (후진선은 제외, 출발선·도착선은 화물을 실었을 때만 해당)" },
        ],
      },
      {
        id: "fork",
        title: "포크 높이·바닥",
        rules: [
          { id: "fork-ground", text: "작업구역이나 주행구간에서 포크 또는 이동 파렛트가 바닥에 닿음 (후진선 터치는 제외)" },
          { id: "reverse-line-miss", text: "후진선을 터치할 때 후진선 밖의 바닥에 포크를 내림" },
          { id: "fork-high", text: "주행구간에서 포크가 지면에서 50 cm보다 높음" },
        ],
      },
      {
        id: "load",
        title: "드럼통·파렛트·화물",
        rules: [
          { id: "drop", text: "화물이나 이동 파렛트를 떨어뜨림" },
          { id: "drum-fall", text: "드럼통을 넘어뜨리거나 드럼통·파렛트를 부숨" },
          { id: "drum-touch", text: "포크(화물을 실은 상태 포함)로 드럼통을 건드림" },
          { id: "leave-empty", text: "이동 파렛트를 싣지 않고 작업구역①이나 ②를 벗어남" },
        ],
      },
      {
        id: "accuracy",
        title: "정확도",
        rules: [
          { id: "place-offset", text: "표준 파렛트 위에 내려놓은 이동 파렛트가 가로나 세로로 20 cm 넘게 어긋남" },
          { id: "push-offset", text: "싣거나 내릴 때 이동 파렛트를 밀어서 20 cm 넘게 어긋남" },
          { id: "push-standard", text: "싣거나 내릴 때 포크(화물을 실은 상태 포함)로 표준 파렛트를 밈" },
          { id: "shallow-insert", text: "포크를 덜 넣은 정도가 20 cm를 넘음 (주행 중 파렛트가 포크에서 빠진 경우 포함)" },
        ],
      },
      {
        id: "safety",
        title: "안전",
        rules: [
          { id: "unsafe", text: "서툰 조작으로 안전사고나 장비 손상이 우려됨" },
        ],
      },
    ],
    examDay: [
      "시험 전에 음주측정을 합니다. 측정을 거부하거나 기준 이상이면 응시할 수 없습니다",
      "작업복과 작업화를 갖춰 입습니다. 준비물은 Q-Net의 수험자 지참공구 목록에서 확인하세요",
      "휴대폰과 손목시계·스톱워치 같은 시계류는 시험 전에 제출합니다",
      "시험장 출입과 운전은 시험위원의 지시를 따릅니다",
      "운전 중 이상한 소리가 나거나 위험하다고 느끼면 바로 멈추고 시험위원에게 알립니다",
    ],
    simulator: "forklift-course",
    sources: [
      { id: "qnet-open", label: "Q-Net 공개문제 자료실 — [공개문제] 지게차운전기능사", href: "https://www.q-net.or.kr/cst006.do?artlSeq=5211260&brdId=Q006&gSite=Q&id=cst00602", publishedAt: "2025-12-22" },
      { id: "qnet-info", label: "Q-Net 종목정보 — 지게차운전기능사 시험정보", href: "https://www.q-net.or.kr/crf005.do?id=crf00505&gSite=Q&gId=&jmCd=7875" },
    ],
  },
  {
    // 근거 사본과 대조 기록: 외곽 reports/practical-electric-sources-20261201/
    slug: "전기기능사",
    title: "전기기능사 실기 배선·배관 작업 정리",
    shortTitle: "전기기능사",
    description: "전기기능사 실기(작업형) 4시간 30분 배선·배관 작업의 전선 규칙, 꼭 기억할 숫자, 작품 실격 기준 15가지를 공식 공개문제 기준으로 정리했습니다.",
    introduction: "전기기능사 실기는 주어진 도면대로 작업판에 배관하고 제어판에 기구를 배선하는 작업형 시험입니다. 전원을 넣어 볼 수 없으니 시퀀스도를 정확히 읽고 결선 규칙을 몸에 익혀 두세요.",
    examType: "작업형",
    taskName: "전기 설비의 배선 및 배관 공사",
    timeLimitSeconds: 16200,
    facts: [
      { label: "시험 방식", value: "작업형 · 실내", note: "전기 설비 작업", sourceIds: ["qnet-info"] },
      { label: "과제", value: "배선 및 배관 공사", note: "제어판은 제어함으로 보고 전선관·케이블을 접속합니다", sourceIds: ["qnet-open"] },
      { label: "시험 시간", value: "4시간 30분", sourceIds: ["qnet-open"] },
      { label: "전원 방식", value: "3상 3선식 220 V", note: "전동기는 연결하지 않고 단자대까지 배선합니다", sourceIds: ["qnet-open"] },
      { label: "점검 방법", value: "회로시험기 · 벨시험기", note: "전원을 넣는 동작시험은 할 수 없습니다", sourceIds: ["qnet-open"] },
      { label: "공개도면", value: "18종", note: "2025년 기능사 제3회부터 적용된 공개문제 기준", sourceIds: ["qnet-open"] },
    ],
    zones: [],
    steps: [
      {
        title: "재료 확인과 배치",
        actions: [
          "시험 시작 전에 지급 재료에 이상이 있는지 보고, 이상이 있으면 감독위원 승인을 받아 바꿉니다. 시작 뒤 망가진 재료는 다시 받을 수 없습니다",
          "배관·기구 배치도대로 컨트롤 박스, 8각 박스, 제어판, 단자대를 작업판에 놓습니다. 도면에 없는 치수는 부품 중심이 기준입니다",
          "제어판 기구는 기구 배치도처럼 균형 있게 고정하고, 소켓은 홈이 아래로 가게 놓습니다",
        ],
      },
      {
        title: "제어판 배선",
        actions: [
          "주회로는 2.5 mm² 전선으로 L1 갈색, L2 흑색, L3 회색을 쓰고 보조회로는 1.5 mm² 황색, 보호도체는 2.5 mm² 녹색-황색을 씁니다",
          "퓨즈홀더 1차 쪽은 2.5 mm² 갈색·회색, 2차 쪽은 1.5 mm² 황색으로 잇고 퓨즈를 끼워 둡니다",
          "전선은 앞면에 수평·수직으로 드러나게 배선하고 케이블 타이로 정리합니다. 기구와 기구 사이로는 배선하지 않습니다",
          "한 단자에는 2가닥까지만 잇고, 나선이 2 mm 넘게 보이거나 피복이 단자에 물리지 않게 조입니다",
        ],
      },
      {
        title: "배관과 점검",
        actions: [
          "전선관·케이블은 수평·수직을 맞추고, 전선관 곡률 반지름은 안지름의 6~8배로 합니다",
          "기구와 만나는 곳에는 커넥터를 쓰고(제어판은 5 mm 정도 올림), 300 mm 이내에 새들로 고정합니다. 단자대 접속부에는 커넥터를 쓰지 않습니다",
          "전원 측 단자대는 전선 색에 맞춰 100 mm 정도 빼고 끝에서 10 mm 정도 피복을 벗겨 둡니다",
          "회로시험기나 벨시험기로 결선을 점검합니다",
        ],
      },
    ],
    numbers: [
      { value: "4시간 30분", meaning: "시험 시간" },
      { value: "2.5 mm²", meaning: "주회로(갈·흑·회)와 보호도체(녹색-황색) 전선 굵기" },
      { value: "1.5 mm²", meaning: "보조회로(황색) 전선 굵기" },
      { value: "2가닥", meaning: "한 단자에 이을 수 있는 최대 전선 수. 3가닥이면 실격" },
      { value: "±30 mm · ±5 mm", meaning: "치수 허용 오차. 외관(전선관·박스·단자대) · 제어판 내부" },
      { value: "6~8배", meaning: "전선관 곡률 반지름 (전선관 안지름 기준)" },
      { value: "300 mm", meaning: "기구 접속부에서 새들을 고정할 거리. 굴곡 없는 400 mm 미만 구간은 1개도 됨" },
      { value: "±50 mm 3곳 · ±100 mm 1곳", meaning: "배관·기구 배치가 이만큼 벗어나면 실격" },
    ],
    disqualifications: [
      {
        id: "wiring",
        title: "결선·동작",
        rules: [
          { id: "diagram", text: "도면·배치도·시퀀스 동작 사항과 다르게 결선하거나 동작함 (전자접촉기·타이머·릴레이·누름버튼·램프 색 포함)" },
          { id: "no-power", text: "배선이나 배관·케이블 가공이 불량해 전기가 공급되지 않음" },
          { id: "unverifiable", text: "기구를 꽂을 수 없는 등 배선 상태 때문에 동작을 확인할 수 없음" },
          { id: "via-tb", text: "제어판 밖으로 나가는 배선을 제어판 단자대를 거치지 않고 바로 이음" },
          { id: "between", text: "제어판 안에서 기구와 기구 사이로 수직 배선함" },
        ],
      },
      {
        id: "wire",
        title: "전선·접지·단자",
        rules: [
          { id: "wire-spec", text: "주회로(갈색·흑색·회색)와 보조회로(황색) 전선의 굵기·색이 도면·유의사항과 다름" },
          { id: "pe", text: "보호도체(접지)를 결선하지 않았거나 녹색-황색 2.5 mm²가 아님 (전동기로 나가는 쪽은 제외)" },
          { id: "three-wires", text: "한 단자에 전선 3가닥 이상을 접속함" },
          { id: "tb-order", text: "전원(L1·L2·L3·PE), 전동기(U·V·W·PE), 리밋스위치(LS1·LS2), 플로트리스(E1·E2·E3) 단자대 배치 순서가 다름" },
        ],
      },
      {
        id: "piping",
        title: "배관·외관",
        rules: [
          { id: "tolerance", text: "배관·기구 배치가 ±50 mm를 넘는 곳이 3곳 이상이거나 ±100 mm를 넘는 곳이 1곳 이상" },
          { id: "connector", text: "컨트롤 박스·8각 박스·제어판과 전선관·케이블 접속부에 커넥터를 제대로 쓰지 않음 (빠뜨리거나 필요 없는 곳에 씀)" },
          { id: "saddle", text: "기구와 전선관·케이블이 만나는 곳 가까이(300 mm 이하)에 새들 고정을 빠뜨림" },
          { id: "rolled", text: "전선관이나 케이블을 말아서 배관함" },
          { id: "cover", text: "컨트롤 박스 커버 등을 조립하지 않아 속이 보임" },
          { id: "kec", text: "전기설비기술기준·한국전기설비규정(KEC)대로 공사하지 않음" },
        ],
      },
      {
        id: "general",
        title: "그 밖의 실격",
        rules: [
          { id: "give-up", text: "시험 중 스스로 작업을 포기한다고 밝힘" },
          { id: "foreign-material", text: "지급한 재료가 아닌 재료를 쓴 작품" },
          { id: "hazard", text: "시설·장비 조작이나 재료 취급이 서툴러 위험하다고 감독위원 전원이 합의함" },
          { id: "skill", text: "기능이 해당 등급 수준에 전혀 미치지 못한다고 감독위원 전원이 합의함" },
          { id: "cheating", text: "부정에 해당하는 장비·재료를 썼다고 감독위원 전원이 합의함 (사전 준비작업, 시험용으로 만든 전용 공구 포함)" },
        ],
      },
    ],
    examDay: [
      "작업 복장 상태와 안전 수칙을 지키는지도 채점에 들어갑니다",
      "작업에 대한 질문은 시험 시작 전에 하고, 시험 중에는 삼갑니다",
      "범용 공구가 아닌 시험용으로 만든 공구는 쓸 수 없습니다",
      "리밋스위치(LS)가 있는 과제의 LS1·LS2는 단자대로 잇는 외부 스위치라 재료로 주지 않습니다",
      "시험이 끝난 뒤 완성 작품만 감독위원에게 작동 여부를 확인받을 수 있고, 작품 해체에 협조합니다",
    ],
    simulator: "electric-wiring",
    sources: [
      { id: "qnet-open", label: "Q-Net 공개문제 자료실 — [공개문제] 전기기능사 (2025-08-04 수정본)", href: "https://www.q-net.or.kr/cst006.do?artlSeq=5208377&brdId=Q006&gSite=Q&id=cst00602", publishedAt: "2025-09-02" },
      { id: "qnet-info", label: "Q-Net 종목정보 — 전기기능사 시험정보", href: "https://www.q-net.or.kr/crf005.do?id=crf00503&gSite=Q&gId=&jmCd=7780" },
    ],
  },
  ...writtenGuide({
    slug: "전기기사", jmCd: "1150", subject: "전기설비설계 및 관리", time: "2시간 30분", seconds: 9000,
    introduction: "전기기사 실기는 '전기설비설계 및 관리' 한 과목을 필답형으로 치릅니다. 수변전 설비 용량, 단락전류, 역률 개선, 전압강하, 조명 설계처럼 계산 과정을 직접 써서 답을 내는 문제가 많아요.",
  }),
  ...writtenGuide({
    slug: "전기산업기사", jmCd: "2140", subject: "전기설비설계 및 관리", time: "2시간", seconds: 7200,
    introduction: "전기산업기사 실기는 '전기설비설계 및 관리' 한 과목을 필답형으로 치릅니다. 전기기사와 과목 이름은 같고 시험 시간이 30분 짧아요. 설비 용량과 전기 계산을 풀이 과정까지 써서 답해요.",
    notes: ["전기설비기술기준과 한국전기설비규정(KEC) 같은 기준은 시험일 기준으로 최근 고시된 내용으로 준비해야 해요"],
  }),
  ...writtenGuide({
    slug: "위험물기능사", jmCd: "6697", subject: "위험물 취급 실무", time: "1시간 30분", seconds: 5400,
    introduction: "위험물기능사 실기는 '위험물 취급 실무'를 필답형으로 치릅니다. 유별 성질과 지정수량, 반응식과 생성 가스, 저장·취급 기준과 소화 방법을 직접 써서 답해요.",
  }),
  ...writtenGuide({
    slug: "정보처리기사", jmCd: "1320", subject: "정보처리 실무", time: "2시간 30분", seconds: 9000,
    introduction: "정보처리기사 실기는 '정보처리 실무'를 필답형으로 치릅니다. C·Java·Python 코드의 실행 결과, SQL, 소프트웨어 공학·데이터베이스·보안 용어를 직접 써서 답해요.",
  }),
  ...writtenGuide({
    slug: "가스기능사", jmCd: "6335", subject: "가스 실무", time: "필답형 1시간 + 동영상 1시간", seconds: 7200,
    combined: { method: "필답형 + 동영상", split: "부분별 배점 비율은 공개되지 않았어요" },
    introduction: "가스기능사 실기는 '가스 실무'를 필답형 1시간과 동영상 1시간으로 치릅니다. 동영상에서는 가스 설비와 작업 장면을 보고 장치 이름, 역할, 위험 요인과 안전 조치를 써요.",
    notes: ["2021년 1월 1일부터 실기 시험 방법이 바뀌어 배관 작업은 없어요"],
  }),
  ...writtenGuide({
    slug: "산업안전기사", jmCd: "1431", subject: "산업안전관리실무", time: "필답형 1시간 30분 + 작업형 1시간 정도", seconds: 9000,
    combined: { method: "필답형 + 작업형", split: "필답형 55점 + 작업형 45점" },
    introduction: "산업안전기사 실기는 '산업안전관리실무'를 필답형(55점)과 영상 자료를 보는 작업형(45점)으로 치릅니다. 작업형에서는 사업장 작업 장면을 보고 위험 요인, 재해 형태, 법령상 안전 조치를 써요.",
    notes: ["작업형은 영상 자료로 시행하며, 제조·건설·서비스 등 사업 현장의 안전관리 지식과 관련 법령을 평가해요"],
  }),
  ...writtenGuide({
    slug: "가스산업기사", jmCd: "2471", subject: "가스실무", time: "필답형 1시간 30분 + 작업형 1시간 정도", seconds: 9000,
    combined: { method: "필답형 + 작업형(동영상)", split: "필답형 60점 + 작업형 40점" },
    introduction: "가스산업기사 실기는 '가스실무'를 필답형(60점)과 동영상을 보는 작업형(40점)으로 치릅니다. 가스 설비와 장치의 원리·계산, 운전·점검과 안전관리를 써서 답해요.",
    notes: ["작업형은 가스 제조·설비 운전·저장·공급 취급, 가스장치 고장 진단과 유지관리, 가스기기·설비 검사와 안전관리 업무 능력을 평가해요"],
  }),
  ...writtenGuide({
    slug: "가스기사", jmCd: "1471", subject: "가스 실무", time: "필답형 1시간 30분 + 작업형 1시간 30분 정도", seconds: 10800,
    combined: { method: "필답형 + 작업형(동영상)", split: "필답형 60점 + 작업형 40점" },
    introduction: "가스기사 실기는 '가스 실무'를 필답형(60점)과 동영상을 보는 작업형(40점)으로 치릅니다. 가스 제조·저장 설비의 설계 계산, 검사와 안전관리를 써서 답해요.",
    notes: ["작업형은 가스 제조·설비 운전·저장·공급 취급, 가스장치 고장 진단과 유지관리, 가스기기·설비 검사와 안전관리 업무 능력을 평가해요"],
  }),
  ...writtenGuide({
    slug: "가스기능장", jmCd: "3375", subject: "가스 실무", time: "필답형 1시간 30분 + 작업형 1시간 30분 정도", seconds: 10800,
    combined: { method: "필답형 + 작업형", split: "부분별 배점 비율은 공개되지 않았어요" },
    introduction: "가스기능장 실기는 '가스 실무'를 필답형과 작업형으로 치릅니다. 가스 설비 시공·검사와 현장 안전관리, 공정 관리 지식을 써서 답해요.",
    notes: ["작업형은 가스 제조·설비 운전·저장·공급 취급, 가스장치 고장 진단과 유지관리, 가스기기·설비 검사와 안전관리 업무 능력을 평가해요"],
  }),
  ...writtenGuide({
    slug: "산업안전산업기사", jmCd: "2381", subject: "산업안전관리실무", time: "필답형 1시간 + 작업형 1시간 정도", seconds: 7200,
    combined: { method: "필답형 + 작업형", split: "필답형 55점 + 작업형 45점" },
    introduction: "산업안전산업기사 실기는 '산업안전관리실무'를 필답형(55점)과 영상 자료를 보는 작업형(45점)으로 치릅니다. 작업 장면의 위험 요인과 법령상 안전 조치를 써서 답해요.",
    notes: ["작업형은 영상 자료로 시행하며, 제조·건설·서비스 등 사업 현장의 안전관리 지식과 관련 법령을 평가해요"],
  }),
  ...writtenGuide({
    slug: "건설안전기사", jmCd: "1440", subject: "건설안전실무", time: "필답형 1시간 30분 + 작업형 50분 정도", seconds: 8400,
    combined: { method: "필답형 + 작업형", split: "필답형 60점 + 작업형 40점" },
    introduction: "건설안전기사 실기는 '건설안전실무'를 필답형(60점)과 작업형(40점)으로 치릅니다. 굴착·가설·양중 같은 건설 현장 장면의 위험 요인과 법령상 안전 조치를 써서 답해요.",
    notes: ["건설안전에 관한 이론 지식과 관련 법령을 바탕으로 일반·전문 지식과 응용·실무 능력을 평가해요"],
  }),
  ...writtenGuide({
    slug: "건설안전산업기사", jmCd: "2390", subject: "건설안전실무", time: "필답형 1시간 + 작업형 50분 정도", seconds: 6600,
    combined: { method: "필답형 + 작업형", split: "필답형 60점 + 작업형 40점" },
    introduction: "건설안전산업기사 실기는 '건설안전실무'를 필답형(60점)과 작업형(40점)으로 치릅니다. 가설 구조물과 건설 기계 작업 장면의 위험 요인과 법령상 안전 조치를 써서 답해요.",
    notes: ["건설안전에 관한 이론 지식과 관련 법령을 바탕으로 일반·전문 지식과 응용·실무 능력을 평가해요"],
  }),
  ...writtenGuide({
    slug: "방수산업기사", jmCd: "2630", subject: "방수시공 실무", time: "필답형 2시간 + 동영상 1시간", seconds: 10800,
    combined: { method: "필답형 + 작업형(동영상)", split: "필답형 60점 + 작업형 40점" },
    introduction: "방수산업기사 실기는 '방수시공 실무'를 필답형(60점)과 동영상으로 보는 작업형(40점)으로 치릅니다. 방수 공법과 재료, 바탕 처리와 시공 순서, 하자 원인을 써서 답해요.",
  }),
  ...writtenGuide({
    slug: "초음파비파괴검사기능사", jmCd: "7472", subject: "초음파비파괴검사 실무", time: "40분 (공개문제)", seconds: 2400,
    work: { note: "스텝웨지 수직탐상 깊이 측정 10분 + 경사각탐상 30분", artlSeq: "5204384", publishedAt: "2026-01-06" },
    introduction: "초음파비파괴검사기능사 실기는 작업형으로, 스텝웨지 시험편의 깊이를 수직탐상으로 재고(10분) 지급된 시험편을 경사각탐상으로 검사해(30분) 답안지에 기록합니다.",
    notes: ["표 안의 길이·깊이는 소수 둘째 자리에서 반올림해 첫째 자리까지 쓰고, 입사점·굴절각·탐상감도는 단위를 붙여 써요", "Q-Net 종목정보의 검정방법은 작업형(30~60분 정도, 100점)이에요"],
  }),
  ...writtenGuide({
    slug: "방사선비파괴검사기능사", jmCd: "7471", subject: "방사선비파괴검사 실무", time: "30분 (공개문제)", seconds: 1800,
    work: { note: "투과사진 10매 판독 10분 + 촬영 계획서 작성·X선 투과사진 촬영 20분", artlSeq: "5204375", publishedAt: "2024-12-11" },
    introduction: "방사선비파괴검사기능사 실기는 작업형으로, 지급된 방사선 투과사진을 판독하고(10분) 시험편의 X선 투과사진 촬영 계획서를 써서 촬영합니다(20분).",
    notes: ["필름배지를 차고 서베이미터로 선량을 확인해요. 안전수칙을 어기면 실격이에요", "Q-Net 종목정보의 검정방법은 작업형(30분~1시간, 100점)이에요"],
  }),
  ...writtenGuide({
    slug: "자기비파괴검사기능사", jmCd: "7473", subject: "자기비파괴검사 실무", time: "30분 (공개문제)", seconds: 1800,
    work: { note: "비형광 건식 자분·극간법으로 시험편 탐상 후 지시 위치·분류 기록", artlSeq: "5204383", publishedAt: "2026-01-06" },
    introduction: "자기비파괴검사기능사 실기는 작업형으로, 지급된 시험편을 극간법(비형광 건식 자분)으로 탐상하고 지시의 위치와 분류를 답안지에 기록합니다.",
    notes: ["지시는 감독위원이 정한 기준점에서 순서대로 번호를 매겨요. 순서대로 매기지 않으면 실격이에요", "Q-Net 종목정보의 검정방법은 작업형(30~60분 정도, 100점)이에요"],
  }),
  ...writtenGuide({
    slug: "침투비파괴검사기능사", jmCd: "7474", subject: "침투비파괴검사 실무", time: "30분 (공개문제)", seconds: 1800,
    work: { note: "VC-S 방법으로 시험편 탐상 후 지시 위치·분류 기록", artlSeq: "5204388", publishedAt: "2026-01-06" },
    introduction: "침투비파괴검사기능사 실기는 작업형으로, 지급된 시험편을 VC-S(염색 침투액·용제 제거·속건식 현상) 방법으로 탐상하고 지시의 위치와 분류를 답안지에 기록합니다.",
    notes: ["다른 탐상 방법을 쓰거나 정해진 작업 순서를 바꾸면 실격이에요", "Q-Net 종목정보의 검정방법은 작업형(30~60분 정도, 100점)이에요"],
  }),
  {
    // 근거 사본과 대조 기록: 외곽 reports/practical-measure-sources-20261207/
    slug: "정밀측정기능사",
    title: "정밀측정기능사 실기 측정 작업 정리",
    shortTitle: "정밀측정기능사",
    description: "정밀측정기능사 실기(작업형, 4시간) 8개 측정 과제의 구성과 기록 규칙을 Q-Net 공개문제 기준으로 정리하고, 측정기 눈금 읽기·측정값 계산 연습을 제공합니다.",
    introduction: "정밀측정기능사 실기는 지급된 부품을 측정기로 재서 답안지에 값을 쓰는 작업형 시험입니다. 8개 과제를 과제마다 30분 안에 측정하고, 값은 정해진 자릿수와 단위로 기록해야 해요.",
    examType: "작업형",
    taskName: "정밀측정 작업",
    timeLimitSeconds: 14400,
    checkedAt: "2026-12-07",
    facts: [
      { label: "실기 과목", value: "정밀측정 작업", sourceIds: ["qnet-info"] },
      { label: "시험 방식", value: "작업형", note: "8개 과제, 과제마다 30분", sourceIds: ["qnet-info", "qnet-open"] },
      { label: "시험 시간", value: "4시간", sourceIds: ["qnet-info", "qnet-open"] },
      { label: "합격 기준", value: "100점 만점 60점 이상", sourceIds: ["qnet-info"] },
    ],
    zones: [],
    steps: [
      { title: "기본 측정기", actions: ["과제 1: 버니어캘리퍼스로 길이·지름·구멍 중심거리 (요구 정밀도 ±0.10~±0.20)", "과제 2: 외측 마이크로미터로 길이·지름·거리 (±0.010~±0.020)", "과제 3: 외측 마이크로미터로 핀 5개의 지름·길이 (±0.010)"] },
      { title: "정밀 측정기", actions: ["과제 4: 하이트 마이크로미터로 높이 (±0.006)", "과제 5: 투영기(대물렌즈 ×10)로 길이·각도 (±0.030~±0.040, 각도 ±0°15′)", "과제 8: 실린더게이지와 링게이지로 부품 4개의 안지름 (±0.020)"] },
      { title: "기하편차·각도", actions: ["과제 6: 진직도·평면도·평행도·대칭도 (±0.006)", "과제 7: 외측 마이크로미터와 롤러로 더브테일 각도와 거리 (각도 ±0°4′, 거리 ±0.020)"] },
    ],
    numbers: [
      { value: "30분", meaning: "과제 하나의 제한 시간 (감독위원 시작 선언부터 제출까지)" },
      { value: "소수 셋째 자리", meaning: "mm 값 기록 자릿수 (넷째 자리에서 반올림)" },
      { value: "소수 첫째 자리", meaning: "μm 값 기록 자릿수 (둘째 자리에서 반올림)" },
      { value: "초 단위", meaning: "각도 값 기록 단위" },
      { value: "0점", meaning: "계산이 필요한 값에 계산 과정(공식 포함)을 쓰지 않은 경우" },
    ],
    disqualifications: [
      { id: "general", title: "실격", rules: [
        { id: "give-up", text: "시험 도중 스스로 포기한다고 밝힘" },
        { id: "absent", text: "실기 과정 중 하나라도 참여하지 않음" },
        { id: "help", text: "다른 사람의 도움이나 협조를 받아 작업함" },
      ] },
    ],
    examDay: [
      "답안은 검은색 필기구로만 써요. 연필·색 필기구·지워지는 펜으로 쓴 답안은 0점이에요",
      "고칠 때는 두 줄을 긋고 다시 쓰거나 수정테이프를 써요 (수정액은 안 돼요)",
      "단위가 필요한 답에는 단위를 써요. 길이 단위를 쓰지 않으면 mm로 채점해요",
      "감독위원이 측정기기 변경 등 요구사항을 바꾸면 바뀐 내용대로 작업해요",
    ],
    simulator: "precision-measure",
    sources: [
      { id: "qnet-open", label: "Q-Net 공개문제 자료실 — [공개문제] 정밀측정기능사 (2025년 적용)", href: "https://www.q-net.or.kr/cst006.do?artlSeq=5206680&brdId=Q006&gSite=Q&id=cst00602", publishedAt: "2024-12-31" },
      { id: "qnet-info", label: "Q-Net 종목정보 — 정밀측정기능사 시험정보", href: "https://www.q-net.or.kr/crf005.do?id=crf00503&gSite=Q&gId=&jmCd=6120" },
    ],
  },
];

/** 필답형 실기 종목 안내: Q-Net 종목정보 '취득방법'의 실기 과목·검정방법·합격기준 */
function writtenGuide(input: { slug: string; jmCd: string; subject: string; time: string; seconds: number; introduction: string; notes?: string[]; combined?: { method: string; split?: string }; work?: { note: string; artlSeq: string; publishedAt: string } }): PracticalGuide[] {
  const examType = input.combined ? "복합형" : input.work ? "작업형" : "필답형";
  return [{
    slug: input.slug,
    title: `${input.slug} 실기 ${examType} 정리`,
    shortTitle: input.slug,
    description: `${input.slug} 실기(${examType}, ${input.time}) '${input.subject}'의 시험 방식과 합격 기준을 Q-Net 종목정보 기준으로 정리하고, 답안 연습 문제를 제공합니다.`,
    introduction: input.introduction,
    examType,
    taskName: input.subject,
    timeLimitSeconds: input.seconds,
    facts: [
      { label: "실기 과목", value: input.subject, sourceIds: ["qnet-info"] },
      input.combined
        ? { label: "시험 방식", value: input.combined.method, note: input.combined.split, sourceIds: ["qnet-info"] }
        : input.work
          ? { label: "시험 방식", value: "작업형", note: input.work.note, sourceIds: ["qnet-info", "qnet-open"] }
          : { label: "시험 방식", value: "필답형", note: "답안지에 풀이와 답을 직접 써요", sourceIds: ["qnet-info"] },
      { label: "시험 시간", value: input.time, sourceIds: input.work ? ["qnet-open"] : ["qnet-info"] },
      { label: "합격 기준", value: "100점 만점 60점 이상", sourceIds: ["qnet-info"] },
    ],
    zones: [],
    steps: [],
    numbers: [],
    disqualifications: [],
    examDay: [],
    simulator: "written-answer",
    checkedAt: "2026-12-04",
    notes: input.notes,
    sources: [
      { id: "qnet-info", label: `Q-Net 종목정보 — ${input.slug} 시험정보`, href: `https://www.q-net.or.kr/crf005.do?id=crf00503&gSite=Q&gId=&jmCd=${input.jmCd}` },
      ...(input.work ? [{ id: "qnet-open", label: `Q-Net 공개문제 자료실 — [공개문제] ${input.slug}`, href: `https://www.q-net.or.kr/cst006.do?artlSeq=${input.work.artlSeq}&brdId=Q006&gSite=Q&id=cst00602`, publishedAt: input.work.publishedAt }] : []),
    ],
  }];
}

export function findPracticalGuide(value: string) {
  try { const slug = decodeURIComponent(value).normalize("NFKC"); return practicalGuides.find(guide => guide.slug === slug); }
  catch { return undefined; }
}

export function countRules(guide: PracticalGuide) {
  return guide.disqualifications.reduce((sum, group) => sum + group.rules.length, 0);
}
