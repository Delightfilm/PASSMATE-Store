/**
 * 실기 연습 기록 신호 (가벼운 모듈: 연습 화면 번들에 Supabase를 넣지 않는다).
 * - 기록을 저장한 화면은 notePracticalWrite()를 부른다 → 동기화 부품이 계정에 올린다
 * - 계정 기록을 브라우저에 합친 뒤에는 PRACTICAL_SYNCED_EVENT가 온다 → 화면이 다시 읽는다
 */
export const PRACTICAL_WRITE_EVENT = "passmate:practical-written";
export const PRACTICAL_SYNCED_EVENT = "passmate:practical-synced";

export function notePracticalWrite(): void {
  if (typeof window === "undefined") return;
  try { window.dispatchEvent(new Event(PRACTICAL_WRITE_EVENT)); } catch { /* 신호 없이 계속 */ }
}
