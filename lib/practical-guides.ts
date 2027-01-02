/**
 * 실기 탭 종목 안내. 공식 자료(Q-Net 종목정보·공개문제)의 사실만 PASSMATE 문장으로 다시 정리한다.
 * 공개문제 원문·도면은 한국산업인력공단 저작물이므로 복제하지 않고 원문 링크로 안내한다.
 * 출처 사본과 대조 기록: 외곽 reports/practical-forklift-sources-20261201/
 */
import type { HandworkInfo } from "./practical/handwork-types";
import { HANDWORK } from "./practical/handwork-data";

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
  simulator?: "forklift-course" | "electric-wiring" | "written-answer" | "precision-measure" | "stage-practice" | "bake-process" | "drawing-read" | "tool-practice" | "handwork-checklist";
  /** 이 종목 안내를 공식 자료와 대조한 날 (없으면 practicalGuideCheckedAt) */
  checkedAt?: string;
  /** 종목정보 '출제경향'에서 확인한 안내 (PASSMATE 문장) */
  notes?: string[];
  /** 응시자 후기에서 알려진 시험 진행 형태 (비공식, PASSMATE 문장). 근거 링크는 외곽 reports에 기록 */
  reported?: string[];
  /** 연습 문제가 다루지 않는 범위 (원고 범위 제한 등) */
  scopeNote?: string;
  /** 무대예술전문인(국립극장) 종목: 출제기준·공지 장비·응시 후기에서 알려진 형태 */
  stage?: StageInfo;
  /** 제과·제빵기능사: 공개과제 표와 배합 계산 연습을 보여 줄 분야 */
  bake?: { field: "제과" | "제빵" };
  /** CAD 제도 종목: 도면 읽기 연습 (실제 시험은 CAD 작업형) */
  drawing?: { field: "기계" | "토목"; task: string };
  /** 손작업(작업형) 종목: 시험 방식·준비물·작업 흐름·실격 기준 점검표 */
  handwork?: { tasks?: string[]; safety?: HandworkInfo["safety"]; openFiles?: string[]; drills?: HandworkInfo["drills"]; timings?: HandworkInfo["timings"] };
  /** 연습 도구 하나를 쓰는 종목: 엑셀 함수(sheet)·분개(journal)·CNC 프로그램(cnc) */
  tool?: PracticalTool;
};

export type PracticalTool = {
  /** written이면 문항 세트(복습용 drill)를 답안 연습 화면으로 연다 */
  route: "sheet" | "journal" | "cnc" | "written" | "phonetic";
  title: string;
  bullets: string[];
  start: string;
  grade?: "1급" | "2급";
  machine?: "lathe" | "mill";
};

/** 실기 탭에서 문항 세트(필답형 답안 연습 화면)를 쓰는 연습 도구 */
export const WRITTEN_SET_SIMULATORS = ["written-answer", "stage-practice", "bake-process", "drawing-read"] as const;
export function usesWrittenSet(guide: Pick<PracticalGuide, "simulator" | "tool">) {
  return (WRITTEN_SET_SIMULATORS as readonly string[]).includes(guide.simulator ?? "") || guide.tool?.route === "written";
}

export type StageField = "무대음향" | "무대조명" | "무대기계";
export type StageInfo = {
  field: StageField;
  grade: 1 | 2 | 3;
  /** 2026년도 실기 출제기준 대분류·중분류 (급수 공통) */
  criteria: PracticalStep[];
  /** 2026년 실기 장비 공지 (급수 구분 없음) */
  equipment: string[];
  /** 응시자 후기에서 알려진 출제 형태 (비공식). 찾지 못했으면 빈 배열 */
  reported: string[];
};

export const practicalGuideCheckedAt = "2026-12-01";
/** 종목별 실기 안내 공개 페이지 (검색에 노출되는 주소) */
export function practicalGuideHref(slug: string) { return `/cbt/${encodeURIComponent(slug)}/practical/`; }
/** CBT 종목 페이지의 '실기' 탭 (fragment라 검색엔진에 별도 주소로 잡히지 않는다) */
export function practicalTabHref(slug: string) { return `/cbt/${encodeURIComponent(slug)}/#practical`; }
/** 시뮬레이션 화면 (개인 연습 화면이라 noindex) */
export function practicalSimulatorHref(slug: string, query: { mode?: "exam" | "practice"; segment?: string } = {}) {
  const params = new URLSearchParams(Object.entries(query).filter((entry): entry is [string, string] => Boolean(entry[1])));
  const qs = params.toString();
  return `/cbt/${encodeURIComponent(slug)}/practical/course/${qs ? `?${qs}` : ""}`;
}

/* ---------- 무대예술전문인 (국립극장) ----------
 * 근거 사본과 대조 기록: 외곽 reports/practical-stage-sources-20261207/
 * 시험 시간·방식: 제28회(2026) 실기 유의사항 공지 · 합격 기준·과목: 자격검정시험 안내 · 장비: 2026 실기 장비 공지 · 출제기준: 2026년도 출제기준표(실기) */
const STAGE_TIME = { 3: { text: "약 30~40분", seconds: 2400 }, 2: { text: "약 40~50분", seconds: 3000 }, 1: { text: "약 60~120분", seconds: 7200 } } as const;
const ROMAN = ["Ⅰ", "Ⅱ", "Ⅲ"];

export const STAGE_CRITERIA: Record<StageField, PracticalStep[]> = {
  무대음향: [
    { title: "음향 시스템 디자인", actions: ["음향 기기의 이해와 시스템 구성", "객석 구조 및 형태의 분석", "스피커 시스템 디자인"] },
    { title: "음향이론의 이해와 청취", actions: ["음향 현상의 이해", "소리를 듣고 분석하기"] },
    { title: "음향 시스템 설치", actions: ["음향 기기의 연결", "아날로그 및 디지털 음향 신호 계통의 운영", "음향 신호와 적정레벨 설정"] },
    { title: "음향 시스템 운용", actions: ["믹싱 콘솔의 운용", "음향효과기의 운용", "무선마이크의 운용"] },
    { title: "마이크로폰의 사용", actions: ["음악 장르와 목적에 따른 마이크의 선택과 사용", "스테레오 마이킹의 적용"] },
    { title: "음향 시스템 최적화", actions: ["음향 시스템 최적화의 기술 요소 이해", "스피커 시스템의 측정 및 조정"] },
  ],
  무대조명: [
    { title: "조명디자인", actions: ["도면 및 서류의 판독과 작성", "공연장 기술정보 활용", "조명계획도 분석과 물량 산출", "작업계획 수립과 관리"] },
    { title: "조명장비 운용", actions: ["조명기구 분해조립, 기능 조작", "부수기재 취급 요령", "부수기재 제작"] },
    { title: "조명작업 실행", actions: ["매달기, 철거하기", "시설 오류검출", "빛 맞추기"] },
    { title: "컨트롤 시스템 운용", actions: ["컨트롤 시스템의 이해", "시스템 설계 및 구성", "시스템 조작 및 운용"] },
    { title: "조명전기", actions: ["전기의 이해", "회로구성 및 점검", "전기안전 및 케이블 취급"] },
    { title: "작업안전 및 유지보수", actions: ["고소작업장비 운용", "작업용품 및 안전장구 취급", "조명장비 유지보수 요령", "소통 및 위기 대응 능력"] },
  ],
  무대기계: [
    { title: "무대장치와 소통", actions: ["도면 및 기술문서의 준비", "기술 디자인 프로세스"] },
    { title: "무대기술공학", actions: ["힘의 응용", "무대기계 하중계획"] },
    { title: "평면장치", actions: ["상부 트랙 시스템"] },
    { title: "무대장치 연결", actions: ["리깅요소/연결 철물", "장치봉/트러스", "하중이동장치 기본 계산"] },
    { title: "로프와 와이어로프", actions: ["섬유로프", "와이어로프"] },
    { title: "상부무대 전환장치", actions: ["카운터웨이트 시스템", "상부무대장치 전환", "무대 공중 연기 기술"] },
    { title: "하부무대 전환장치", actions: ["하부 전환장치", "무대기계와 무대기계장치 요소"] },
    { title: "무대전기", actions: ["전기 이론", "제어 네트워크 구성", "무대기계와 전동장치", "무대기계 하중 안전 계획", "도면의 이해"] },
  ],
};

const STAGE_EQUIPMENT: Record<StageField, string[]> = {
  무대음향: ["디지털 믹싱 콘솔", "파워드 스피커", "노트북", "오디오 인터페이스"],
  무대조명: ["컨벤셔널 라이트 (집스트립 포함)", "무빙라이트 (Martin MAC TW1 포함)", "전원 배전반", "전원 커넥터", "콘트롤 시스템"],
  무대기계: ["합성섬유 무대슬링", "단조 섀클", "주조·단조 턴버클", "와이어로프·심블", "합성섬유 로프·로프 심블", "카라비너", "더블 도르래", "버니어캘리퍼스", "토크렌치", "계산기·제도자", "컨트롤 판넬 점검·구성요소", "위험성 평가서 (1급)"],
};

/** 응시자 후기에서 알려진 형태 (비공식, 연도마다 다름). 후기를 찾지 못한 급수는 비워 둔다 */
const STAGE_REPORTED: Partial<Record<`${StageField}-${1 | 2 | 3}`, string[]>> = {
  "무대음향-3": [
    "객석에서 스피커로 틀어 주는 소리를 듣고 고르는 청음 문항: 사인파 주파수, 원음과 비교해 바뀐 대역, 걸린 효과, 잡음·고장의 종류",
    "커넥터 결선(XLR·TRS·TS·3.5 mm)과 3상 전선 색, 지연시간·거리 감쇠 같은 지필 문항",
  ],
  "무대음향-2": [
    "디지털 믹싱 콘솔을 직접 조작: 채널 문제 찾기, 인이어 모니터 믹스, 덕킹(사이드체인), 채널 딜레이",
    "디지털 오디오 네트워크 구성도와 IP 주소, 케이블 결선도 작성",
    "해에 따라 구역별 스피커 소리를 돌아가며 듣고 문제점과 해결을 쓰는 형태도 있었어요",
  ],
  "무대음향-1": [
    "공연장 도면과 장비 매뉴얼을 보고 음향 시스템을 설계하는 지필형: 블록다이어그램, 주·예비 네트워크, 스피커 배치와 커버리지, 딜레이 정렬",
  ],
  "무대조명-3": [
    "필답: 조명 용어, 3상 4선 전선 색, 옴의 법칙·전력, 빔 지름 계산",
    "작업형: 배튼에 걸린 LED 프로파일(ERS)의 DMX 주소·모드·색온도 설정, 고보·아이리스 장착과 초점, 필터 고르기",
    "케이블 제작·점검: 커넥터 결선과 전선 굵기, 통전 시험기로 불량 케이블 찾기",
  ],
};

function stageGuide(field: StageField, grade: 1 | 2 | 3): PracticalGuide {
  const slug = `${field}-${grade}급`;
  const name = `${field} ${grade}급`;
  const subject = `${field} ${ROMAN.slice(0, 4 - grade).join("·")}`;
  const time = STAGE_TIME[grade];
  const reported = STAGE_REPORTED[`${field}-${grade}`] ?? [];
  const what = field === "무대음향" ? "음향 장비 연결·운용과 소리 분석" : field === "무대조명" ? "조명기구 조작과 컨트롤·전기 작업" : "리깅·로프·평형추와 무대기계 전기";
  return {
    slug,
    title: `${name} 실기 정리`,
    shortTitle: name,
    description: `${name} 실기(${subject}, ${time.text}) 시험 방식·합격 기준과 2026년 실기 출제기준·공지 장비를 국립극장 자료로 정리하고, 실기 연습 문제를 제공합니다.`,
    introduction: `${name} 실기는 국립극장에서 작업형을 원칙으로 치르고 필기형을 섞을 수 있어요. 공지된 장비로 ${what}을 평가하며, 실기 문제와 세부 배점은 공개되지 않아요.`,
    examType: "작업형",
    taskName: subject,
    timeLimitSeconds: time.seconds,
    checkedAt: "2026-12-07",
    facts: [
      { label: "실기 과목", value: subject, note: grade === 3 ? undefined : "로마 숫자는 난이도 단계예요", sourceIds: ["ntok-exam"] },
      { label: "시험 방식", value: "작업형 (필기형 혼용 가능)", note: "시험 장비는 모두 제공하고 개인 장비는 쓸 수 없어요", sourceIds: ["ntok-notice"] },
      { label: "시험 시간", value: time.text, sourceIds: ["ntok-notice"] },
      { label: "합격 기준", value: "100점 만점 60점 이상", sourceIds: ["ntok-exam"] },
    ],
    zones: [],
    steps: [],
    numbers: [],
    disqualifications: [],
    examDay: [],
    simulator: "stage-practice",
    stage: { field, grade, criteria: STAGE_CRITERIA[field], equipment: STAGE_EQUIPMENT[field], reported },
    sources: [
      { id: "ntok-exam", label: "시험과목 및 합격결정기준", href: "https://www.ntok.go.kr/staff/examguide/qualificationexam" },
      { id: "ntok-notice", label: "제28회 실기시험 유의사항", href: "https://www.ntok.go.kr/staff/community/notice/detail/242" },
      { id: "ntok-equipment", label: "제28회 실기시험 장비 목록", href: "https://www.ntok.go.kr/staff/community/notice/detail/241", publishedAt: "2026-07-06" },
      { id: "ntok-criteria", label: "2026년도 출제기준표", href: "https://www.ntok.go.kr/staff/community/notice/detail/225", publishedAt: "2026-03-05" },
    ],
  };
}

export const practicalGuides: PracticalGuide[] = [
  {
    slug: "지게차운전기능사",
    title: "지게차운전기능사 실기 코스 9단계·실격 기준과 모의연습",
    shortTitle: "지게차운전기능사",
    description: "지게차 실기 코스를 출발부터 주차까지 9단계로 확인하고 전진·후진·상하차를 구간별로 연습해 보세요. 실격 기준 18가지와 모의연습에서 자동 판정하는 항목을 구분해 안내합니다.",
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
  /* 화약취급기능사: 실기 과목·검정방법·작업형 장비·보호구는 Q-Net 종목정보(2026-12-08 확인).
   * 후기 근거와 범위 제한 기록: 외곽 reports/practical-explosives-20261208/ */
  ...writtenGuide({
    slug: "화약취급기능사", jmCd: "7970", subject: "화약취급 및 발파 작업 실무", time: "필답형 1시간 + 작업형 1시간 정도", seconds: 7200, checkedAt: "2026-12-08",
    combined: { method: "필답형 + 작업형", split: "필답형 50점 + 작업형 50점" },
    introduction: "화약취급기능사 실기는 '화약취급 및 발파 작업 실무'를 필답형(1시간, 50점)과 작업형(1시간 정도, 50점)으로 치릅니다. 필답형은 용어 설명·법령·계산을 직접 쓰고, 작업형은 모형 기자재를 다루면서 감독관의 질문에 답해요.",
    notes: [
      "작업형은 화약류 취급과 발파작업의 실무경험·일반지식·전문지식·응용능력을 평가해요",
      "작업형 주요 장비는 모형 다이너마이트, 모형 전기뇌관, 전기 발파기, 발파작업용 파이프예요. 실내에서 치러요",
      "보호구는 안전모·작업복·작업화예요. 보호구 착용, 정리정돈 상태, 안전사항도 채점될 수 있어요",
    ],
    reported: [
      "필답형은 주관식 10문제 안팎이에요. 단답·빈칸 채우기와 함께 계산 문제가 여러 개 나오고, 계산은 식과 풀이 과정까지 써야 한다고 해요. 공식마다 단위가 달라 헷갈린다는 후기가 많아요",
      "필답형에서는 화약·뇌관의 종류, 용어 설명(예: 노이만 효과), 천공 방식과 심빼기 종류, 벤치·터널 발파, 법규를 정리해 외웠다는 후기가 많아요",
      "작업형은 대기실에서 기다리다 호출되면 한 명씩 들어가, 감독관 앞에서 기자재를 다루며 질문에 답하는 면접 형식이었다고 해요",
      "모형 화약을 파이프 구멍에 넣고 모형 뇌관을 연결해 모의 발파하는 과제와, 파이프를 꽂아 천공·심빼기 방식을 보여 주고 설명하는 과제가 나왔다는 후기가 있어요",
      "감독관은 진행 중에 이론, 화약·뇌관 종류, 운반할 때의 신고·표지, 현장에서 화약을 받아 쓰기까지의 관리 과정을 물었다고 해요",
      "모의 발파가 되지 않으면 실격이고 실격이면 필답형까지 무효라는 정리가 있어요. 발파기 안전키를 빼지 않아 감점된 것 같다는 후기도 있어요",
      "감독관마다 질문과 엄격함이 달라 작업형 점수 편차가 크다는 후기가 많아요. 학원 실습에서 기자재를 직접 만져 본 것이 가장 도움이 됐다는 수험자가 많아요",
    ],
    scopeNote: "PASSMATE 연습은 법령·안전 기준·용어와 진동·소음 계산까지 다뤄요. 장약량·최소저항선 설계 계산, 기폭약포 만들기, 결선·도통시험·점화 순서, 심빼기 배치는 다루지 않아요",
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
  ...writtenGuide({
    slug: "소방설비기사(기계분야)", jmCd: "1900", checkedAt: "2026-12-08", subject: "소방기계시설 설계 및 시공실무", time: "3시간", seconds: 10800,
    introduction: "소방설비기사(기계분야) 실기는 '소방기계시설 설계 및 시공실무'를 필답형으로 치릅니다. 스프링클러·옥내소화전 같은 수계 설비의 수원·펌프·배관 계산과 화재안전기술기준의 설치 기준을 풀이 과정까지 써서 답해요.",
    notes: ["화재안전기술기준(NFTC)과 관계 법령은 시험일 기준 최근 고시된 내용으로 준비해야 해요"],
  }),
  ...writtenGuide({
    slug: "소방설비기사(전기분야)", jmCd: "1910", checkedAt: "2026-12-08", subject: "소방전기시설 설계 및 시공실무", time: "3시간", seconds: 10800,
    introduction: "소방설비기사(전기분야) 실기는 '소방전기시설 설계 및 시공실무'를 필답형으로 치릅니다. 자동화재탐지설비·비상방송·유도등의 설치 기준, 감지기 수와 경계구역, 전선·전압강하 계산과 시퀀스 회로를 써서 답해요.",
    notes: ["화재안전기술기준(NFTC)과 관계 법령은 시험일 기준 최근 고시된 내용으로 준비해야 해요"],
  }),
  ...writtenGuide({
    slug: "건축기사", jmCd: "1630", checkedAt: "2026-12-08", subject: "건축시공 실무", time: "3시간", seconds: 10800,
    introduction: "건축기사 실기는 '건축시공 실무'를 필답형으로 치릅니다. 공정표 작성과 공기 단축, 적산(물량 산출), 구조 계산, 시공·재료 용어를 풀이 과정까지 써서 답해요.",
  }),
  ...writtenGuide({
    slug: "토목기사", jmCd: "1250", checkedAt: "2026-12-08", subject: "토목설계 및 시공 실무", time: "3시간", seconds: 10800,
    introduction: "토목기사 실기는 '토목설계 및 시공 실무'를 필답형으로 치릅니다. 토질·기초 계산, 토공량과 공정 관리, 콘크리트·포장·교량 시공과 품질관리를 풀이 과정까지 써서 답해요.",
  }),
  ...writtenGuide({
    slug: "산업위생관리기사", jmCd: "1472", checkedAt: "2026-12-08", subject: "작업환경관리 실무", time: "3시간", seconds: 10800,
    introduction: "산업위생관리기사 실기는 '작업환경관리 실무'를 필답형으로 치릅니다. 유해물질 농도와 노출기준 계산, 소음·환기 계산, 국소배기장치 설계와 보호구, 관련 법령을 풀이 과정까지 써서 답해요.",
  }),
  ...writtenGuide({
    slug: "공조냉동기계기사", jmCd: "1730", checkedAt: "2026-12-08", subject: "냉동 및 냉난방설계", time: "3시간", seconds: 10800,
    introduction: "공조냉동기계기사 실기는 '냉동 및 냉난방설계'를 필답형으로 치릅니다. 냉동 사이클과 성적계수, 습공기 선도와 냉난방 부하, 덕트·배관 설계 계산을 풀이 과정까지 써서 답해요.",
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
  bakeGuide("제과"),
  bakeGuide("제빵"),
  drawingGuide({
    slug: "전산응용기계제도기능사", jmCd: "6151", subject: "기계설계제도실무", time: "5시간 정도", field: "기계",
    task: "CAD 시스템으로 산업표준 규격(KS)에 맞춰 기계 도면을 제도하고 출력해요",
    introduction: "전산응용기계제도기능사 실기는 '기계설계제도실무'를 작업형으로 치릅니다. 컴퓨터와 CAD로 도면을 그려 출력하는 시험이라, 투상과 단면을 바르게 정하고 치수·공차·기하공차·표면 거칠기를 규격대로 표기하는 능력이 필요해요.",
    notes: ["Q-Net 종목정보: CAD 시스템으로 제품 개발·설계·생산기술 부문의 도면을 산업표준 규격에 맞춰 제도하는 직무를 평가해요 (공개문제 참조)"],
  }),
  drawingGuide({
    slug: "전산응용토목제도기능사", jmCd: "7072", subject: "전산응용 토목제도 작업", time: "3시간 정도", field: "토목",
    task: "주어진 토목도면을 해석해 컴퓨터로 입력·편집·수정하며 설계도면을 작성하고 출력해요. 과제는 Q-Net 예시문제에서 확인하세요",
    introduction: "전산응용토목제도기능사 실기는 '전산응용 토목제도 작업'을 작업형으로 치릅니다. 주어진 토목도면을 해석해 CAD로 도면을 작성하는 시험이라, 축척과 치수, 철근 표시와 단면 표현을 정확히 읽는 능력이 필요해요.",
    notes: ["시험장에 계산기를 가져갈 수 없어요. 계산은 CAD 안의 계산기(명령어 QUICKCALC 또는 QC)로만 하고, 엑셀 같은 다른 프로그램은 쓸 수 없어요", "2022년부터 출제기준 개정으로 실기 평가 방법이 바뀌었어요. 자세한 내용은 Q-Net 공지사항을 확인하세요"],
  }),
  qnetToolGuide({
    slug: "컴퓨터응용선반기능사", jmCd: "6012", subject: "컴퓨터응용선반가공 실무", time: "3시간 30분",
    introduction: "컴퓨터응용선반기능사 실기는 '컴퓨터응용선반가공 실무'를 작업형으로 치릅니다. 가공 도면을 해독해 작업 계획을 세우고, 범용선반과 CNC선반으로 내외경 단차·홈·테이퍼·나사를 가공한 뒤 측정해 수정해요.",
    equipment: "CNC선반, 범용선반, 컴퓨터",
    steps: [{ title: "Q-Net 출제경향", actions: ["가공 도면 해독과 작업 계획", "범용선반·CNC선반으로 내외경 단차·홈·테이퍼·나사 가공", "공작물 측정과 수정", "장비 점검·정비·관리"] }],
    tool: { route: "cnc", machine: "lathe", title: "CNC 선반 프로그램 연습", start: "프로그램 연습 시작", bullets: ["도면 윤곽을 G00·G01·G02·G03으로 프로그래밍, 공구 경로를 도면 위에 그려 채점", "틀린 줄 찾기 · 좌표 계산"] },
  }),
  qnetToolGuide({
    slug: "컴퓨터응용밀링기능사", jmCd: "6032", subject: "컴퓨터응용밀링작업", time: "3시간",
    introduction: "컴퓨터응용밀링기능사 실기는 '컴퓨터응용밀링작업'을 작업형으로 치릅니다. 범용밀링 작업과 머시닝센터 작업으로 나뉘고, 도면을 해독해 평면·곡면·홈·구멍·나사를 가공한 뒤 측정해 수정해요.",
    equipment: "머시닝센터, 범용밀링, 컴퓨터",
    steps: [{ title: "Q-Net 출제경향", actions: ["범용밀링 작업", "머시닝센터 작업", "평면·곡면·홈·구멍·나사 가공", "공작물 측정과 수정, 장비 점검·관리"] }],
    tool: { route: "cnc", machine: "mill", title: "머시닝센터 프로그램 연습", start: "프로그램 연습 시작", bullets: ["윤곽·포켓을 G00·G01·G02·G03으로 프로그래밍, 공구 경로를 도면 위에 그려 채점", "틀린 줄 찾기 · 좌표 계산"] },
  }),
  qnetToolGuide({
    slug: "자동차정비기능사", jmCd: "6281", subject: "자동차정비 실무", time: "4시간 정도",
    introduction: "자동차정비기능사 실기는 '자동차정비 실무'를 작업형으로 치릅니다. 공구와 점검 장비로 엔진·섀시·전기장치의 결함이나 고장 부위를 진단하고, 부품을 교체하거나 정비·검사하며 안전 수칙을 지키는지 평가해요.",
    equipment: "자동차, 엔진, 검사기기, 각종 수공구",
    steps: [{ title: "Q-Net 출제경향", actions: ["엔진·섀시·전기장치의 결함·고장 부위 진단", "알맞은 부품으로 교체하거나 정비", "검사와 안전 수칙 준수"] }],
    tool: { route: "written", title: "정비 진단 문제", start: "진단 문제 시작", bullets: ["측정값과 규정값을 비교해 양호·불량 판정, 정비 조치를 쓰는 답안지 형식"] },
  }),
  toolGuideBase({
    slug: "항공무선통신사",
    subject: "무선통신술",
    time: "3분 (송신·수신)",
    method: "구술 송신·수신",
    methodNote: "영문보통어를 전파관계법규의 영문통화표에 따라 1분에 50자 속도로",
    pass: "과목당 40점 이상, 전 과목 평균 60점 이상",
    examType: "실기",
    introduction: "항공무선통신사 실기는 '무선통신술' 한 과목으로, 영문보통어를 전파관계법규(무선국의 운용 등에 관한 규정)에서 정한 영문통화표에 따라 1분에 50자 속도로 3분 동안 말로 송신하고 받아 적습니다.",
    steps: [{ title: "무선통신술 (KCA 교육과정 내용)", actions: ["통화표", "항공업무 무선통신약어", "항공통신술 연습"] }],
    notes: [
      "숫자 통화표는 국내 고시 통화표(NADAZERO·UNAONE·BISSOTWO…)를 써요. 필기 영어에 나오는 ICAO 통화표(TREE·FIFE·NINER)와 달라요",
      "실기 준비물은 수험표·신분증·흑색 볼펜이에요",
      "글자 수를 세는 방법과 채점 방식은 공개되지 않았어요",
    ],
    tool: { route: "phonetic", title: "통화표 송·수신 연습", start: "통화표 연습 시작", bullets: ["송신: 글자를 통화표 단어로 써서 채점", "수신: 분당 30~70자로 읽는 통화표 받아 적기 (영어 음성 필요)", "통화표 암기 카드"] },
    sources: [{ id: "kca", label: "한국방송통신전파진흥원 KCA — 항공무선통신사 자격검정안내", href: "https://www.cq.or.kr/qh_quagm02_003.do" }],
  }),
  kactaJournalGuide("1급"),
  kactaJournalGuide("2급"),
  korchamSheetGuide("1급"),
  korchamSheetGuide("2급"),
  ...(["무대음향", "무대조명", "무대기계"] as const).flatMap((field) => ([3, 2, 1] as const).map((grade) => stageGuide(field, grade))),
  ...HANDWORK.map(handworkGuide),
];


/** 필답형 실기 종목 안내: Q-Net 종목정보 '취득방법'의 실기 과목·검정방법·합격기준 */
function writtenGuide(input: { slug: string; jmCd: string; subject: string; time: string; seconds: number; introduction: string; checkedAt?: string; notes?: string[]; reported?: string[]; scopeNote?: string; combined?: { method: string; split?: string }; work?: { note: string; artlSeq: string; publishedAt: string } }): PracticalGuide[] {
  const examType = input.combined ? "복합형" : input.work ? "작업형" : "필답형";
  return [{
    slug: input.slug,
    title: new Map([
      ["가스기능사", "가스기능사 실기 필답형과 동영상 유형 연습"],
      ["가스산업기사", "가스산업기사 실기 필답형 계산과 작업형 연습"],
      ["가스기능장", "가스기능장 실기 필답형과 작업형 답안 연습"],
      ["위험물기능사","위험물기능사 실기 필답형 · 시험 시간과 답안 연습"],
      ["자기비파괴검사기능사","자기비파괴검사기능사 실기 작업형 · 시험 기준과 연습 문제"],
      ["방사선비파괴검사기능사","방사선비파괴검사기능사 실기 작업형 · 시험 방식과 답안 연습"]
    ]).get(input.slug) ?? `${input.slug} 실기 ${examType} 정리`,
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
    checkedAt: input.checkedAt ?? "2026-12-04",
    notes: input.notes,
    reported: input.reported,
    scopeNote: input.scopeNote,
    sources: [
      { id: "qnet-info", label: `Q-Net 종목정보 — ${input.slug} 시험정보`, href: `https://www.q-net.or.kr/crf005.do?id=crf00503&gSite=Q&gId=&jmCd=${input.jmCd}` },
      ...(input.work ? [{ id: "qnet-open", label: `Q-Net 공개문제 자료실 — [공개문제] ${input.slug}`, href: `https://www.q-net.or.kr/cst006.do?artlSeq=${input.work.artlSeq}&brdId=Q006&gSite=Q&id=cst00602`, publishedAt: input.work.publishedAt }] : []),
    ],
  }];
}
/* ---------- 제과기능사·제빵기능사 ----------
 * 근거 사본과 대조 기록: 외곽 reports/practical-bake-sources-20261208/
 * 실기 과목·검정방법·합격기준: Q-Net 종목정보 · 과제·시간·실격 기준: 2026년도 공개문제(문제지 원문은 복제하지 않는다) */
function bakeGuide(field: "제과" | "제빵"): PracticalGuide {
  const slug = `${field}기능사`;
  const bread = field === "제빵";
  return {
    slug,
    title: `${slug} 실기 작업형 정리`,
    shortTitle: slug,
    description: `${slug} 실기(작업형) 2026년 공개과제 20개의 시험시간·반죽법·반죽온도와 실격 기준을 Q-Net 공개문제 기준으로 정리하고, 공정 확인 문제와 배합·온도 계산 연습을 제공합니다.`,
    introduction: `${slug} 실기는 '${field} 실무'를 작업형으로 치릅니다. 공개된 20개 과제 가운데 시험장에서 정해 준 과제를 계량부터 ${bread ? "반죽·발효·성형·굽기" : "반죽·성형·굽기"}까지 시간 안에 만들어 제출해요. 반죽법과 반죽온도, 분할·성형 수량을 지키지 않으면 크게 감점되거나 실격이에요.`,
    examType: "작업형",
    taskName: `${field} 실무`,
    timeLimitSeconds: 1800,
    checkedAt: "2026-12-08",
    facts: [
      { label: "실기 과목", value: `${field} 실무`, sourceIds: ["qnet-info"] },
      { label: "시험 방식", value: "작업형", note: "2026년 공개과제 20개, 배점은 제조공정 55점 + 제품평가 45점", sourceIds: ["qnet-info", "qnet-open"] },
      { label: "시험 시간", value: bread ? "과제별 2시간 30분~3시간 40분" : "과제별 1시간 30분~2시간 30분", note: "Q-Net 종목정보: 2~4시간 정도", sourceIds: ["qnet-open", "qnet-info"] },
      { label: "합격 기준", value: "100점 만점 60점 이상", sourceIds: ["qnet-info"] },
    ],
    zones: [],
    steps: [
      { title: "계량", actions: ["배합표의 재료를 과제마다 정해진 시간(재료당 약 1분) 안에 계량해 재료별로 진열해요", "감독위원이 계량을 확인해요. 늦거나 틀리면 추가 시간 없이 제조 시간에서 다시 맞춰요"] },
      { title: "제조", actions: [bread ? "지정된 반죽법(스트레이트법·비상스트레이트법)과 표준 반죽온도를 지켜 반죽해요" : "지정된 반죽법(크림법·공립법·별립법·시퐁법 등)과 표준 반죽온도를 지켜 반죽해요", "요구사항의 분할 무게·개수와 모양대로 성형·팬닝하고 구워요"] },
      { title: "제출·정리", actions: ["제출 수량에 맞춰 만들고, 남은 반죽은 감독위원 확인 뒤 따로 제출해요", "작업대와 기구를 정리정돈해요"] },
    ],
    numbers: [
      { value: "55 + 45", meaning: "제조공정 55점 + 제품평가 45점" },
      { value: "10점", meaning: "지정 수량보다 많이 만들었을 때 총점에서 감점 ('○개 이상' 과제는 제외)" },
      { value: "0점 + 10점", meaning: "반죽 제조법을 어기면 반죽 제조 항목 0점, 총점에서 10점 추가 감점" },
    ],
    disqualifications: [
      { id: "general", title: "실격 (채점 대상에서 제외)", rules: [
        { id: "give-up", text: "시험 도중 스스로 포기 의사를 밝힘" },
        { id: "uniform", text: "위생복 상의·하의(또는 앞치마)·위생모·마스크 중 하나라도 착용하지 않음 (평상복 상의·일반 모자 포함)" },
        { id: "time", text: "시험시간 안에 제품을 제출하지 못함" },
        { id: "count", text: "수량이 모자라거나 모양을 지키지 않음 (모양별 수량을 어겨도 수량 미달)" },
        { id: "burnt", text: "상품성이 없을 만큼 타거나 익지 않음" },
        { id: "material", text: "지급된 재료 이외의 재료를 사용함" },
        { id: "danger", text: "시설·장비 조작이나 재료 취급이 미숙해 위해를 일으킬 것으로 감독위원 전원이 판단함" },
      ] },
    ],
    examDay: [
      "위생복 상의는 전체 흰색, 팔꿈치가 덮이는 길이 이상이어야 하고 금속 배지·핀은 달 수 없어요",
      "하의는 흰색 위생복 긴바지 또는 발목 길이 긴바지 + 무릎 아래까지 덮는 흰색 앞치마예요",
      "위생모는 머리카락이 보이지 않는 흰색 제과점용이어야 해요. 망사형·두건형은 안 돼요",
      "반지·시계·귀걸이 같은 장신구는 모두 빼요. 미끄럽거나 발등이 드러나는 신발은 안 돼요",
      "문제지와 수험자 인적사항은 검은색 필기구로만 써요",
    ],
    simulator: "bake-process",
    bake: { field },
    notes: ["시험장 팬의 크기나 개수가 공개문제와 다르면 감독위원이 수량을 따로 정해 줘요. 정해 준 수량을 지켜야 해요"],
    sources: [
      { id: "qnet-info", label: `Q-Net 종목정보 — ${slug} 시험정보`, href: `https://www.q-net.or.kr/crf005.do?id=crf00503&gSite=Q&gId=&jmCd=${bread ? "7893" : "7892"}` },
      { id: "qnet-open", label: `Q-Net 공개문제 자료실 — [공개문제]${slug}(2026년도)`, href: `https://www.q-net.or.kr/cst006.do?artlSeq=${bread ? "5250955" : "5250954"}&brdId=Q006&gSite=Q&id=cst00602`, publishedAt: "2026-07-10" },
    ],
  };
}

/* ---------- CAD 제도 종목 (도면 읽기 연습) ----------
 * 실기 과목·검정방법·합격기준: Q-Net 종목정보(2026-12-08 확인). 실제 시험은 CAD 작업형이고, PASSMATE 연습은 도면 읽기 복습이다 */
function drawingGuide(input: { slug: string; jmCd: string; subject: string; time: string; field: "기계" | "토목"; task: string; introduction: string; notes?: string[] }): PracticalGuide {
  return {
    slug: input.slug,
    title: `${input.slug} 실기 작업형 정리`,
    shortTitle: input.slug,
    description: `${input.slug} 실기(작업형, ${input.time}) '${input.subject}'의 시험 방식과 합격 기준을 Q-Net 종목정보 기준으로 정리하고, 도면 읽기 문제와 투상도 훈련을 제공합니다.`,
    introduction: input.introduction,
    examType: "작업형",
    taskName: input.subject,
    timeLimitSeconds: 1800,
    checkedAt: "2026-12-08",
    facts: [
      { label: "실기 과목", value: input.subject, sourceIds: ["qnet-info"] },
      { label: "시험 방식", value: "작업형", note: "컴퓨터·CAD로 도면을 그려 프린터로 출력", sourceIds: ["qnet-info"] },
      { label: "시험 시간", value: input.time, sourceIds: ["qnet-info"] },
      { label: "합격 기준", value: "100점 만점 60점 이상", sourceIds: ["qnet-info"] },
    ],
    zones: [],
    steps: [{ title: "실기 작업", actions: [input.task] }],
    numbers: [],
    disqualifications: [],
    examDay: [],
    simulator: "drawing-read",
    drawing: { field: input.field, task: input.task },
    notes: input.notes,
    sources: [{ id: "qnet-info", label: `Q-Net 종목정보 — ${input.slug} 시험정보`, href: `https://www.q-net.or.kr/crf005.do?id=crf00503&gSite=Q&gId=&jmCd=${input.jmCd}` }],
  };
}

/* ---------- 연습 도구 하나를 쓰는 종목 ---------- */
function toolGuideBase(input: { slug: string; subject: string; time: string; pass: string; method: string; methodNote?: string; introduction: string; steps?: PracticalStep[]; notes?: string[]; tool: PracticalTool; sources: PracticalSource[]; examType?: string }): PracticalGuide {
  const examType = input.examType ?? "작업형";
  return {
    slug: input.slug,
    title: input.slug === "컴퓨터응용선반기능사" ? "컴퓨터응용선반기능사 실기 작업형 · CNC 선반 프로그램 연습"
      : input.slug === "항공무선통신사" ? "항공무선통신사 실기 영문통화표 송신·수신 연습" : `${input.slug} 실기 ${examType} 정리`,
    shortTitle: input.slug,
    description: input.slug === "항공무선통신사" ? "영문통화표를 듣고 받아쓰거나 문자를 통화표로 바꿔 보세요. 항공무선통신사 무선통신술 시험 방식과 송신·수신 연습을 한곳에서 확인할 수 있습니다." : `${input.slug} 실기(${examType}, ${input.time}) '${input.subject}'의 시험 방식과 합격 기준을 시행기관 안내 기준으로 정리하고, ${input.tool.title}을 제공합니다.`,
    introduction: input.introduction,
    examType,
    taskName: input.subject,
    timeLimitSeconds: input.tool.route === "written" ? 1800 : 0,
    checkedAt: "2026-12-08",
    facts: [
      { label: "실기 과목", value: input.subject, sourceIds: [input.sources[0].id] },
      { label: "시험 방식", value: input.method, note: input.methodNote, sourceIds: [input.sources[0].id] },
      { label: "시험 시간", value: input.time, sourceIds: [input.sources[0].id] },
      { label: "합격 기준", value: input.pass, sourceIds: [input.sources[0].id] },
    ],
    zones: [],
    steps: input.steps ?? [],
    numbers: [],
    disqualifications: [],
    examDay: [],
    simulator: "tool-practice",
    tool: input.tool,
    notes: input.notes,
    sources: input.sources,
  };
}

/** Q-Net 종목정보(취득방법·출제경향, 2026-12-08 확인) 기반 작업형 종목 */
function qnetToolGuide(input: { slug: string; jmCd: string; subject: string; time: string; introduction: string; equipment: string; steps: PracticalStep[]; tool: PracticalTool }): PracticalGuide {
  return toolGuideBase({
    ...input, method: "작업형", methodNote: `주요 장비: ${input.equipment}`, pass: "100점 만점 60점 이상",
    sources: [{ id: "qnet-info", label: `Q-Net 종목정보 — ${input.slug} 시험정보`, href: `https://www.q-net.or.kr/crf005.do?id=crf00503&gSite=Q&gId=&jmCd=${input.jmCd}` }],
    notes: ["과제 도면은 Q-Net 공개도면에서 확인하세요"],
  });
}

/** 컴퓨터활용능력 (대한상공회의소 종목 안내, 2026-12-08 확인) */
function korchamSheetGuide(grade: "1급" | "2급"): PracticalGuide {
  const first = grade === "1급";
  return toolGuideBase({
    slug: `컴퓨터활용능력 ${grade}`,
    subject: first ? "스프레드시트 실무 · 데이터베이스 실무" : "스프레드시트 실무",
    time: first ? "90분 (과목별 45분)" : "40분",
    method: "컴퓨터 작업형",
    methodNote: "MS 오피스 LTSC 2021",
    pass: first ? "100점 만점 70점 이상 (두 과목 모두)" : "100점 만점 70점 이상",
    examType: "작업형",
    introduction: first
      ? "컴퓨터활용능력 1급 실기는 스프레드시트 실무(엑셀)와 데이터베이스 실무(액세스)를 과목별 45분씩 컴퓨터로 작업합니다. 두 과목 모두 70점 이상이어야 합격이고, 엑셀 계산작업에서는 여러 함수를 중첩한 수식을 직접 써야 해요."
      : "컴퓨터활용능력 2급 실기는 스프레드시트 실무(엑셀)를 40분 동안 컴퓨터로 작업합니다. 70점 이상이면 합격이고, 계산작업에서는 조건 집계·찾기·반올림 같은 함수 수식을 직접 써야 해요.",
    notes: ["윈도우 계산기와 메모장은 쓸 수 없어요", "실기는 필기 합격 후 2년 안에 응시할 수 있어요"],
    tool: { route: "sheet", grade, title: "엑셀 함수 계산 연습", start: "함수 연습 시작", bullets: ["요구사항대로 수식을 써서 채점, 아래로 채우기한 칸까지 확인", first ? "INDEX·MATCH, 중첩 IF, 데이터베이스 함수 조합" : "SUMIF·COUNTIF·VLOOKUP·ROUND 계산작업"] },
    sources: [{ id: "korcham", label: "대한상공회의소 자격평가사업단 — 컴퓨터활용능력 종목소개", href: "https://license.korcham.net/co/examguide.do?mm=21&cd=0103" }],
  });
}

/** 전산회계 (한국세무사회 시험개요, 2026-12-08 확인) */
function kactaJournalGuide(grade: "1급" | "2급"): PracticalGuide {
  const first = grade === "1급";
  return toolGuideBase({
    slug: `전산회계 ${grade}`,
    subject: "실무 (KcLep 프로그램)",
    time: "60분 (이론과 함께)",
    method: "이론 30% + 실무 70%",
    methodNote: "실무 프로그램 KcLep(케이렙)",
    pass: "100점 만점 70점 이상",
    examType: "실무형",
    introduction: first
      ? "전산회계 1급은 한국세무사회가 시행하는 국가공인 자격으로, 이론(30%)과 KcLep 프로그램으로 하는 실무(70%)를 60분 동안 함께 봅니다. 1급 실무는 2급 내용에 매입매출전표(부가가치세)와 제조업 결산이 더해져요."
      : "전산회계 2급은 한국세무사회가 시행하는 국가공인 자격으로, 이론(30%)과 KcLep 프로그램으로 하는 실무(70%)를 60분 동안 함께 봅니다. 실무는 일반전표 입력과 수정, 상기업 결산이 중심이에요.",
    steps: [{ title: "실무 범위 (시험개요)", actions: first ? ["2급 실무 전체", "매입매출전표 입력", "제조업을 포함한 결산"] : ["일반전표 입력·수정·삭제", "상기업 결산"] }],
    
    tool: { route: "journal", grade, title: "분개 연습", start: "분개 연습 시작", bullets: ["거래를 읽고 차변·대변 계정과목과 금액 입력", first ? "매입매출전표 하단 분개(부가세예수금·부가세대급금), 유가증권·자본 거래 포함" : "상품 매매, 채권·채무, 급여·경비, 예금·차입, 유형자산, 결산정리"] },
    sources: [{ id: "kacta", label: "한국세무사회 국가공인자격시험 — 시험개요", href: "https://license.kacta.or.kr/web/info/info_outline.aspx" }],
  });
}

/* ---------- 손작업(작업형) 종목 점검표 ----------
 * 근거 사본과 대조 기록: 외곽 reports/practical-handwork-sources-20261208/ (Q-Net 종목정보 글자, 공개문제 추출 글자)
 * 공개문제 문장·도면은 옮기지 않고 사실만 정리한다. 실제 작업은 화면으로 연습할 수 없다. */
function handworkGuide(h: HandworkInfo): PracticalGuide {
  const qnet = `https://www.q-net.or.kr/crf005.do?id=crf00503&gSite=Q&gId=&jmCd=${h.jmCd}`;
  const open = (h.openFiles?.length ?? 0) > 0;
  // 필답형이 함께 있으면 복합형 (작업 부분만 점검표로 다룬다)
  const examType = /필답형/.test(h.method) ? "복합형" : "작업형";
  return {
    slug: h.slug,
    title: `${h.slug} 실기 ${examType} 점검표`,
    shortTitle: h.slug,
    description: `${h.slug} 실기(${h.method}) '${h.subject}'의 시험 방식${open ? ", 작업 흐름, 실격 기준" : ""}과 준비물을 Q-Net 종목정보${open ? "·공개문제" : ""} 기준으로 정리한 점검표입니다.`,
    introduction: h.introduction,
    examType,
    taskName: h.subject,
    timeLimitSeconds: h.seconds,
    facts: [
      { label: "실기 과목", value: h.subject, sourceIds: ["qnet-info"] },
      { label: "시험 방식", value: h.method, sourceIds: ["qnet-info"] },
      { label: "시험 시간", value: h.time, sourceIds: open ? ["qnet-info", "qnet-open"] : ["qnet-info"] },
      { label: "합격 기준", value: h.pass, sourceIds: ["qnet-info"] },
    ],
    zones: [],
    steps: h.steps,
    numbers: [],
    disqualifications: h.rules.map((group, gi) => ({ id: `r${gi + 1}`, title: group.title, rules: group.items.map((text, ri) => ({ id: `r${gi + 1}-${ri + 1}`, text })) })),
    examDay: h.prepare,
    notes: h.notes,
    simulator: "handwork-checklist",
    handwork: { tasks: h.tasks, safety: h.safety, openFiles: h.openFiles, drills: h.drills, timings: h.timings },
    checkedAt: "2026-12-08",
    scopeNote: "실제 작업은 화면으로 연습할 수 없어요. 공구 다루기와 작품 완성은 Q-Net 공개문제와 교육기관 실습으로 준비하세요",
    sources: [
      { id: "qnet-info", label: `Q-Net 종목정보 — ${h.slug} 시험정보`, href: qnet },
      ...(open ? [{ id: "qnet-open", label: `Q-Net 종목정보 — ${h.slug} 공개문제`, href: qnet }] : []),
    ],
  };
}

export function findPracticalGuide(value: string) {
  try { const slug = decodeURIComponent(value).normalize("NFKC"); return practicalGuides.find(guide => guide.slug === slug); }
  catch { return undefined; }
}

export function countRules(guide: PracticalGuide) {
  return guide.disqualifications.reduce((sum, group) => sum + group.rules.length, 0);
}
