/** 필답형 답안 연습: 주소·기록 키 (문항 데이터는 written-data.ts, CBT 페이지 번들에 넣지 않으려고 나눴다) */

export type WrittenQuery = { mode?: "practice" | "exam"; area?: string; retry?: "wrong" };

/** 답안 연습 화면 (개인 연습 화면이라 noindex) */
export function writtenPracticeHref(slug: string, query: WrittenQuery = {}) {
  const params = new URLSearchParams(Object.entries(query).filter((entry): entry is [string, string] => Boolean(entry[1])));
  const qs = params.toString();
  return `/cbt/${encodeURIComponent(slug)}/practical/written/${qs ? `?${qs}` : ""}`;
}

export const writtenRunsKey = (slug: string) => `passmate:practical:written:${slug}:runs`;
export type WrittenRun = { at: string; mode: "practice" | "exam"; score: number; max: number; percent: number; pass: boolean; wrong: string[]; seconds: number };
