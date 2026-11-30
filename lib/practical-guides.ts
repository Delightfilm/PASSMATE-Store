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
  /** 화면 연습 도구. 지금은 지게차 코스 시뮬레이션만 있다 */
  simulator?: "forklift-course";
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
];

export function findPracticalGuide(value: string) {
  try { const slug = decodeURIComponent(value).normalize("NFKC"); return practicalGuides.find(guide => guide.slug === slug); }
  catch { return undefined; }
}

export function countRules(guide: PracticalGuide) {
  return guide.disqualifications.reduce((sum, group) => sum + group.rules.length, 0);
}
