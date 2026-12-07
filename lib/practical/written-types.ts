import type { AudioClip } from "./stage-audio";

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
  | { kind: "self"; label: string; model: string }
  /** 장면 위 위치 찾기(동영상·작업형). 장면을 눌러 표시를 count개까지 놓고, 표시가 서로 다른 정답 영역(반지름 r 원) 안에 들어간 만큼 부분 점수.
   *  좌표는 장면 viewBox(0 0 640 400) 기준 */
  | { kind: "spot"; label: string; count: number; spots: WrittenSpot[] }
  /** 보기 고르기 (청음 문항 등). answer는 정답 보기 번호(0부터). multi면 여러 개를 고르고, 맞힌 수 − 잘못 고른 수 만큼 부분 점수 */
  | { kind: "choice"; label: string; options: string[]; answer: number[]; multi?: boolean };

export type WrittenSpot = { id: string; name: string; x: number; y: number; r: number };

/** 동영상·작업형 장면: PASSMATE가 직접 그린 SVG (viewBox 0 0 640 400). 시험 영상을 옮기지 않는다 */
export type WrittenScene = { svg: string; alt: string; caption?: string };

/** 청음 문항: 브라우저가 합성하는 소리 (A·B 비교 등). 시험 음원을 옮기지 않는다 */
export type WrittenAudio = { clips: AudioClip[]; caption?: string };

/** 복합형 실기의 부분 (필답형 + 동영상/작업형). points가 모두 있으면 공식 배점으로 합산한다 */
export type WrittenPart = { id: string; name: string; seconds: number; points?: number };

export type WrittenCode = { lang: "c" | "java" | "python" | "sql" | "text"; text: string };
export type WrittenTable = { caption?: string; head: string[]; rows: string[][] };

export type WrittenItem = {
  /** 종목 안에서 고유. 예: "ee-01" */
  id: string;
  /** 출제기준 영역 이름 (탭에서 영역별 묶음으로 보여 준다) */
  area: string;
  /** 배점. 한 종목(복합형이면 한 부분)의 문항 배점 합은 100 */
  points: number;
  /** 문제 본문 */
  prompt: string;
  code?: WrittenCode;
  table?: WrittenTable;
  /** 동영상·작업형 문항의 장면 */
  scene?: WrittenScene;
  /** 청음 문항의 소리 */
  audio?: WrittenAudio;
  /** 복합형 종목에서 이 문항이 속한 부분 id (WrittenSet.parts) */
  part?: string;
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
  /** 실제 시험 시간(초). 복합형이면 부분 시간의 합. drill이면 복습용 제한 시간 */
  timeLimitSeconds: number;
  /** 작업형 종목의 복습 문제: timeLimitSeconds는 실제 시험 시간이 아니라 복습용 제한 시간이다 */
  drill?: boolean;
  /** 복합형 실기의 부분. 없으면 필답형 한 부분 */
  parts?: WrittenPart[];
  items: WrittenItem[];
};
