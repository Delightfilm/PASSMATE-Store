import type { HandworkInfo } from "./handwork-types";
import { HANDWORK_METAL } from "./handwork/metal";
import { HANDWORK_MACHINE } from "./handwork/machine";
import { HANDWORK_CRAFT } from "./handwork/craft";
import { HANDWORK_TEXTILE } from "./handwork/textile";
import { HANDWORK_BEAUTY } from "./handwork/beauty";
import { HANDWORK_FOOD } from "./handwork/food";
import { HANDWORK_NATURE } from "./handwork/nature";

/** 손작업·공정(작업형) 종목 점검표 자료 — 용접·금속 / 배관·기계 / 건축·공예 / 섬유·의류 / 미용·이용 / 조리·식품 / 농림·수산·생물 */
export const HANDWORK: HandworkInfo[] = [...HANDWORK_METAL, ...HANDWORK_MACHINE, ...HANDWORK_CRAFT, ...HANDWORK_TEXTILE, ...HANDWORK_BEAUTY, ...HANDWORK_FOOD, ...HANDWORK_NATURE];
