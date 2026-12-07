/** 정밀측정 연습: 실기 탭(CBT 페이지 번들)에서도 쓰는 작은 목록·기록 키. 문제 생성 코드는 measure.ts */
export type MeasureKind = "vernier05" | "vernier02" | "micro01" | "micro001" | "dial" | "center" | "geometric" | "cylinder" | "dovetail";

export const MEASURE_KINDS: { kind: MeasureKind; label: string; task: string; group: "read" | "calc" }[] = [
  { kind: "vernier05", label: "버니어캘리퍼스 0.05 mm", task: "과제 1", group: "read" },
  { kind: "vernier02", label: "버니어캘리퍼스 0.02 mm", task: "과제 1", group: "read" },
  { kind: "micro01", label: "외측 마이크로미터 0.01 mm", task: "과제 2·3", group: "read" },
  { kind: "micro001", label: "마이크로미터 0.001 mm (부척)", task: "과제 2·3", group: "read" },
  { kind: "dial", label: "다이얼 게이지 0.01 mm", task: "과제 4·6", group: "read" },
  { kind: "center", label: "구멍 중심거리 계산", task: "과제 1", group: "calc" },
  { kind: "geometric", label: "기하편차 (최대−최소)", task: "과제 6", group: "calc" },
  { kind: "cylinder", label: "실린더게이지 비교측정", task: "과제 8", group: "calc" },
  { kind: "dovetail", label: "더브테일 롤러 측정", task: "과제 7", group: "calc" },
];

export const MEASURE_RUNS_KEY = "passmate:practical:measure:runs";
export type MeasureRun = { at: string; mode: "practice" | "exam"; correct: number; total: number; seconds: number };
