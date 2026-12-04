import type { WrittenSet } from "./written-types";
import { electricEngineerSet } from "./written/electric-engineer";
import { electricIndustrialSet } from "./written/electric-industrial";
import { hazmatCraftsmanSet } from "./written/hazmat-craftsman";
import { infoProcessingSet } from "./written/info-processing";

/** 필답형 답안 연습 문항 세트. 연습 화면과 실기 탭(동적 로딩)에서만 불러온다 (종목 slug 기준) */
export const WRITTEN_SETS: WrittenSet[] = [electricEngineerSet, electricIndustrialSet, hazmatCraftsmanSet, infoProcessingSet];

export function findWrittenSet(slug: string) {
  return WRITTEN_SETS.find((set) => set.slug === slug);
}

/** 문항이 나온 순서를 유지한 출제 영역 목록 */
export function writtenAreas(set: WrittenSet) {
  return Array.from(new Set(set.items.map((item) => item.area)));
}

export type WrittenSummary = { count: number; calc: number; areas: string[]; timeLimitSeconds: number };
export function writtenSummary(slug: string): WrittenSummary | undefined {
  const set = findWrittenSet(slug);
  return set && { count: set.items.length, calc: set.items.filter((item) => item.showWork).length, areas: writtenAreas(set), timeLimitSeconds: set.timeLimitSeconds };
}
