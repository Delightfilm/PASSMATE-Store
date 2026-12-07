/** 무대음향 청음 훈련: 주소·기록 키·문제 종류 (CBT 페이지 번들에 들어가므로 작게 유지한다) */

export type ListenKind = "sine" | "band" | "effect" | "fault";
export const LISTEN_KINDS: { kind: ListenKind; label: string; detail: string }[] = [
  { kind: "sine", label: "사인파 주파수", detail: "1/3옥타브 표에서 들리는 순음의 주파수 고르기" },
  { kind: "band", label: "바뀐 대역", detail: "원음과 비교해 올라간 옥타브 대역 고르기" },
  { kind: "effect", label: "효과 고르기", detail: "원음에 걸린 효과(리버브·딜레이·코러스 등) 고르기" },
  { kind: "fault", label: "잡음·고장", detail: "험·버즈·피드백·역상·유닛 손상 등 문제 고르기" },
];

/** 청음 훈련 화면 (개인 연습 화면이라 noindex) */
export function listenPracticeHref(slug: string, kind?: ListenKind) {
  return `/cbt/${encodeURIComponent(slug)}/practical/listen/${kind ? `?kind=${kind}` : ""}`;
}
export const LISTEN_STATS_KEY = "passmate:practical:listen:stats";
export type ListenStats = Partial<Record<ListenKind, { tried: number; correct: number; best: number }>>;
