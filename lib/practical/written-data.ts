import type { WrittenSet } from "./written-types";
import { electricEngineerSet } from "./written/electric-engineer";
import { electricIndustrialSet } from "./written/electric-industrial";
import { hazmatCraftsmanSet } from "./written/hazmat-craftsman";
import { infoProcessingSet } from "./written/info-processing";
import { gasCraftsmanSet } from "./written/gas-craftsman";
import { industrialSafetySet } from "./written/industrial-safety";
import { gasIndustrialSet } from "./written/gas-industrial";
import { gasEngineerSet } from "./written/gas-engineer";
import { gasMasterSet } from "./written/gas-master";
import { industrialSafetyIndustrialSet } from "./written/industrial-safety-industrial";
import { constructionSafetySet } from "./written/construction-safety";
import { constructionSafetyIndustrialSet } from "./written/construction-safety-industrial";
import { waterproofingIndustrialSet } from "./written/waterproofing-industrial";
import { utCraftsmanSet } from "./written/ut-craftsman";
import { rtCraftsmanSet } from "./written/rt-craftsman";
import { mtCraftsmanSet } from "./written/mt-craftsman";
import { ptCraftsmanSet } from "./written/pt-craftsman";
import { stageAudio3Set } from "./written/stage-audio-3";
import { stageAudio2Set } from "./written/stage-audio-2";
import { stageAudio1Set } from "./written/stage-audio-1";
import { stageLighting3Set } from "./written/stage-lighting-3";
import { stageLighting2Set } from "./written/stage-lighting-2";
import { stageLighting1Set } from "./written/stage-lighting-1";
import { stageMachinery3Set } from "./written/stage-machinery-3";
import { stageMachinery2Set } from "./written/stage-machinery-2";
import { stageMachinery1Set } from "./written/stage-machinery-1";
import { bakeConfectionerySet } from "./written/bake-confectionery";
import { bakeBreadSet } from "./written/bake-bread";
import { fireMechSet } from "./written/fire-mech";
import { fireElecSet } from "./written/fire-elec";
import { architectureSet } from "./written/architecture";
import { civilSet } from "./written/civil";
import { industrialHygieneSet } from "./written/industrial-hygiene";
import { hvacSet } from "./written/hvac";
import { draftingMechSet } from "./written/drafting-mech";
import { draftingCivilSet } from "./written/drafting-civil";
import { autoMaintSet } from "./written/auto-maint";
import { explosivesSet } from "./written/explosives";

/** 필답형 답안 연습 문항 세트. 연습 화면과 실기 탭(동적 로딩)에서만 불러온다 (종목 slug 기준) */
export const WRITTEN_SETS: WrittenSet[] = [electricEngineerSet, electricIndustrialSet, hazmatCraftsmanSet, infoProcessingSet, gasCraftsmanSet, industrialSafetySet,
  gasIndustrialSet, gasEngineerSet, gasMasterSet, industrialSafetyIndustrialSet, constructionSafetySet, constructionSafetyIndustrialSet, waterproofingIndustrialSet,
  utCraftsmanSet, rtCraftsmanSet, mtCraftsmanSet, ptCraftsmanSet,
  stageAudio3Set, stageAudio2Set, stageAudio1Set, stageLighting3Set, stageLighting2Set, stageLighting1Set, stageMachinery3Set, stageMachinery2Set, stageMachinery1Set,
  bakeConfectionerySet, bakeBreadSet,
  fireMechSet, fireElecSet, architectureSet, civilSet, industrialHygieneSet, hvacSet,
  draftingMechSet, draftingCivilSet, autoMaintSet, explosivesSet];

export function findWrittenSet(slug: string) {
  return WRITTEN_SETS.find((set) => set.slug === slug);
}

/** 문항이 나온 순서를 유지한 출제 영역 목록 */
export function writtenAreas(set: WrittenSet) {
  return Array.from(new Set(set.items.map((item) => item.area)));
}

export type WrittenPartSummary = { id: string; name: string; seconds: number; points?: number; count: number; scenes: number; areas: string[] };
export type WrittenSummary = { count: number; calc: number; areas: string[]; timeLimitSeconds: number; parts?: WrittenPartSummary[] };
export function writtenSummary(slug: string): WrittenSummary | undefined {
  const set = findWrittenSet(slug);
  if (!set) return undefined;
  const summary: WrittenSummary = { count: set.items.length, calc: set.items.filter((item) => item.showWork).length, areas: writtenAreas(set), timeLimitSeconds: set.timeLimitSeconds };
  if (set.parts) summary.parts = set.parts.map((part) => {
    const items = set.items.filter((item) => item.part === part.id);
    const out: WrittenPartSummary = { id: part.id, name: part.name, seconds: part.seconds, count: items.length, scenes: items.filter((item) => item.scene).length, areas: Array.from(new Set(items.map((item) => item.area))) };
    if (part.points !== undefined) out.points = part.points;
    return out;
  });
  return summary;
}
