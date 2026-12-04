/** 필답형 답안 연습: 주소·기록 키 (문항 데이터는 written-data.ts, CBT 페이지 번들에 넣지 않으려고 나눴다) */

export type WrittenQuery = { mode?: "practice" | "exam"; part?: string; area?: string; retry?: "wrong" };

/** 답안 연습 화면 (개인 연습 화면이라 noindex) */
export function writtenPracticeHref(slug: string, query: WrittenQuery = {}) {
  const params = new URLSearchParams(Object.entries(query).filter((entry): entry is [string, string] => Boolean(entry[1])));
  const qs = params.toString();
  return `/cbt/${encodeURIComponent(slug)}/practical/written/${qs ? `?${qs}` : ""}`;
}

export const writtenRunsKey = (slug: string) => `passmate:practical:written:${slug}:runs`;
/** percent·pass: 필답형 종목은 100점 환산, 복합형은 공식 배점 합산(배점 비공개 종목은 null). parts: 복합형 부분별 100점 환산 */
export type WrittenRun = { at: string; mode: "practice" | "exam"; score: number; max: number; percent: number | null; pass: boolean | null; wrong: string[]; seconds: number; parts?: { id: string; name: string; percent: number }[] };
