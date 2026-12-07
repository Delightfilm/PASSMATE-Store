/** 제과·제빵 배합·온도 계산 연습: 주소·기록 키·문제 종류 (CBT 페이지 번들에 들어가므로 작게 유지한다) */

export type BakeKind = "weigh" | "dough" | "water" | "friction" | "ice" | "gravity";
export const BAKE_KINDS: { kind: BakeKind; label: string; detail: string }[] = [
  { kind: "weigh", label: "배합표 계량", detail: "밀가루 무게와 배합률(%)로 재료 무게 구하기" },
  { kind: "dough", label: "반죽량·밀가루", detail: "분할 무게·개수와 손실률로 필요한 밀가루 구하기" },
  { kind: "water", label: "사용수 온도", detail: "희망 반죽온도를 맞출 물 온도 구하기" },
  { kind: "friction", label: "마찰계수", detail: "결과 반죽온도로 믹서 마찰계수 구하기" },
  { kind: "ice", label: "얼음 사용량", detail: "찬물을 만들 얼음 무게 구하기" },
  { kind: "gravity", label: "비중", detail: "같은 컵의 반죽·물 무게로 비중 구하기" },
];

/** 배합·온도 계산 연습 화면 (개인 연습 화면이라 noindex) */
export function bakeDrillHref(slug: string, kind?: BakeKind) {
  return `/cbt/${encodeURIComponent(slug)}/practical/bake/${kind ? `?kind=${kind}` : ""}`;
}
export const BAKE_STATS_KEY = "passmate:practical:bake:stats";
export type BakeStats = Partial<Record<BakeKind, { tried: number; correct: number; best: number }>>;
