/**
 * 필답형 실기 답안 연습(M1) 문항 형식.
 * 문항은 PASSMATE가 공식 출제기준 범위와 사실 검수를 마친 원고를 근거로 새로 만든 연습용이다.
 * 기출 문항을 옮기지 않는다.
 */

/** 답 칸 하나. 문항 배점은 칸 수로 똑같이 나눈다 */
export type WrittenBlank =
  /** 계산 답. 상대오차 tolerance(기본 0.01 = 1%) 또는 절대오차 abs 안이면 정답. 단위는 칸 옆에 표시한다 */
  | { kind: "number"; label: string; answer: number; tolerance?: number; abs?: number; unit?: string }
  /** 짧은 답. 공백·대소문자·문장부호를 무시하고 accept 중 하나와 같으면 정답 */
  | { kind: "text"; label: string; accept: string[] }
  /** 여러 개 쓰기(순서 무관). options의 각 줄은 같은 답의 다른 표현. 서로 다른 답을 count개 맞히면 만점, 맞힌 만큼 부분 점수 */
  | { kind: "list"; label: string; count: number; options: string[][] }
  /** 서술형. 자동 채점하지 않고 모범 답안과 비교해 스스로 채점한다 */
  | { kind: "self"; label: string; model: string };

export type WrittenCode = { lang: "c" | "java" | "python" | "sql" | "text"; text: string };
export type WrittenTable = { caption?: string; head: string[]; rows: string[][] };

export type WrittenItem = {
  /** 종목 안에서 고유. 예: "ee-01" */
  id: string;
  /** 출제기준 영역 이름 (탭에서 영역별 묶음으로 보여 준다) */
  area: string;
  /** 배점. 한 종목의 모든 문항 배점 합은 100 */
  points: number;
  /** 문제 본문 */
  prompt: string;
  code?: WrittenCode;
  table?: WrittenTable;
  blanks: WrittenBlank[];
  /** 계산 문항이면 true: 풀이 과정 칸을 보여 준다 (채점하지 않음) */
  showWork?: boolean;
  /** 해설: 풀이 과정과 근거 개념 */
  explanation: string;
  /** 내부 근거 기록 (화면에 표시하지 않음): 사용한 원고 단원·공식 기준 */
  basis: string;
};

export type WrittenSet = {
  slug: string;
  /** 공식 실기 과목명 */
  subject: string;
  /** 실제 시험 시간(초) */
  timeLimitSeconds: number;
  items: WrittenItem[];
};
