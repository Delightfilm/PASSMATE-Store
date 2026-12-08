import type { HandworkInfo } from "./handwork-types";
import { HANDWORK_METAL } from "./handwork/metal";
import { HANDWORK_MACHINE } from "./handwork/machine";
import { HANDWORK_CRAFT } from "./handwork/craft";
import { HANDWORK_TEXTILE } from "./handwork/textile";

/** 손작업(작업형) 종목 점검표 자료 — 용접·금속 / 배관·기계 / 건축·공예 / 섬유·의류 */
export const HANDWORK: HandworkInfo[] = [...HANDWORK_METAL, ...HANDWORK_MACHINE, ...HANDWORK_CRAFT, ...HANDWORK_TEXTILE];
