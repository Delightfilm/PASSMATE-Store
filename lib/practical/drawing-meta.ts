/** 도면 읽기 연습: 투상도 훈련 주소·기록 키 (CBT 페이지 번들에 들어가므로 작게 유지한다) */
import type { ViewKind } from "./projection";

export const PROJECTION_KINDS: { kind: ViewKind; label: string; detail: string }[] = [
  { kind: "front", label: "정면도 찾기", detail: "화살표 방향에서 본 정면도 고르기" },
  { kind: "top", label: "평면도 찾기", detail: "위에서 내려다본 평면도 고르기" },
  { kind: "right", label: "우측면도 찾기", detail: "오른쪽에서 본 우측면도 고르기" },
];

/** 투상도 훈련 화면 (개인 연습 화면이라 noindex) */
export function projectionHref(slug: string, kind?: ViewKind) {
  return `/cbt/${encodeURIComponent(slug)}/practical/projection/${kind ? `?kind=${kind}` : ""}`;
}
export const PROJECTION_STATS_KEY = "passmate:practical:projection:stats";
export type ProjectionStats = Partial<Record<ViewKind, { tried: number; correct: number; best: number }>>;
