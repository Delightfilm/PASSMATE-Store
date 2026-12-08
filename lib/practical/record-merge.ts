/**
 * 실기 연습 기록을 기기와 계정 사이에서 합치는 규칙 (외부 의존 없음).
 *
 * 저장 형태는 두 가지다.
 * - 최근 기록 목록(…:runs): 기록 시각 `at`으로 합치고 최신순으로 자른다.
 * - 누적 통계(…:stats): 기기마다 따로 센 값이라 더하면 두 번 셈이 된다. 숫자는 큰 값,
 *   참/거짓은 하나라도 참, 문자열 목록은 합집합으로 합친다.
 */

export const PHONETIC_RECORD_KEY = "passmate.practical.phonetic.v1";

/** 계정에 올리는 키 (화면 설정·작성 중 회로처럼 기기에만 둘 값은 뺀다) — DB의 record_key 검사와 같다 */
export function isPracticalRecordKey(key: string): boolean {
  if (key.length < 1 || key.length > 200) return false;
  return /^passmate:practical:[a-z]+:(runs|stats)$/.test(key)
    || /^passmate:practical:written:[^:]{1,80}:runs$/.test(key)
    || key === PHONETIC_RECORD_KEY;
}

export function runLimit(key: string): number {
  return key === "passmate:practical:forklift:runs" ? 30 : 20;
}

type Json = null | boolean | number | string | Json[] | { [key: string]: Json };

const isObject = (value: unknown): value is Record<string, Json> => typeof value === "object" && value !== null && !Array.isArray(value);

function runId(item: Json): string {
  return isObject(item) && typeof item.at === "string" ? `at:${item.at}` : `json:${JSON.stringify(item)}`;
}

function runTime(item: Json): number {
  if (!isObject(item) || typeof item.at !== "string") return 0;
  const time = Date.parse(item.at);
  return Number.isFinite(time) ? time : 0;
}

function mergeRuns(local: Json[], remote: Json[], limit: number): Json[] {
  const seen = new Map<string, Json>();
  for (const item of [...local, ...remote]) if (!seen.has(runId(item))) seen.set(runId(item), item);
  return [...seen.values()].sort((a, b) => runTime(b) - runTime(a)).slice(0, limit);
}

function mergeStats(local: Json, remote: Json, depth = 0): Json {
  if (remote === undefined || remote === null) return local;
  if (local === undefined || local === null) return remote;
  if (typeof local === "number" && typeof remote === "number") return Math.max(local, remote);
  if (typeof local === "boolean" && typeof remote === "boolean") return local || remote;
  if (Array.isArray(local) && Array.isArray(remote)) {
    if (local.every((v) => typeof v === "string") && remote.every((v) => typeof v === "string")) return [...new Set([...local, ...remote] as string[])];
    return local;
  }
  if (isObject(local) && isObject(remote) && depth < 6) {
    const out: Record<string, Json> = { ...remote };
    for (const [key, value] of Object.entries(local)) out[key] = key in remote ? mergeStats(value, remote[key], depth + 1) : value;
    return out;
  }
  return local;
}

/** 기기 값과 계정 값을 합친다. 한쪽이 없거나 형태가 다르면 쓸 수 있는 쪽을 고른다 */
export function mergePracticalRecord(key: string, local: unknown, remote: unknown): Json | undefined {
  const usable = (value: unknown) => Array.isArray(value) || isObject(value);
  const l = usable(local) ? (local as Json) : undefined;
  const r = usable(remote) ? (remote as Json) : undefined;
  if (l === undefined) return r;
  if (r === undefined) return l;
  if (key.endsWith(":runs")) {
    if (Array.isArray(l) && Array.isArray(r)) return mergeRuns(l, r, runLimit(key));
    return Array.isArray(l) ? l : r;
  }
  if (isObject(l) && isObject(r)) return mergeStats(l, r);
  return isObject(l) ? l : r;
}

/** 순서까지 같은 값인지 (불필요한 저장을 줄인다) */
export function sameRecord(a: unknown, b: unknown): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}
