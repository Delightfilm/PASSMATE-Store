/**
 * 필답형 답안 채점. 실제 시험은 채점위원이 계산 과정·단위까지 보지만,
 * 연습 화면은 최종 답만 자동으로 채점하고 서술형은 스스로 채점한다.
 */
import type { WrittenBlank, WrittenItem, WrittenSet, WrittenSpot } from "./written-types";

/** AI 재확인 결과 (Claude가 모범 답안과 같은 뜻인지 판단). reason은 화면에 보여 주는 짧은 근거 */
export type AiVerdict = { verdict: "correct" | "partial" | "incorrect"; reason: string };
/** 한 칸에 적은 답. list는 줄마다 하나, self는 스스로 채점한 결과, spot은 "x,y;x,y" 표시 좌표, choice는 "0,2" 고른 보기 번호, ai는 AI 재확인 결과 */
export type BlankAnswer = { value: string; self?: "full" | "half" | "none"; ai?: AiVerdict };
/** ai: AI 재확인으로 점수가 올라간 칸 */
export type BlankResult = { score: number; max: number; correct: boolean; pending: boolean; ai?: boolean };
export type ItemResult = { id: string; score: number; max: number; blanks: BlankResult[]; pending: boolean };
export type SetResult = { score: number; max: number; percent: number; pass: boolean; pending: number; items: ItemResult[] };

export const PASS_PERCENT = 60;

/** 공백·대소문자·문장부호·첨자를 무시한 비교용 문자열 (분수의 / 는 남긴다: 1/3 ≠ 13) */
export function normalizeText(value: string) {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[₀-₉]/g, (d) => String(d.charCodeAt(0) - 0x2080))
    .replace(/△/g, "δ")
    .replace(/[\s.,·・'"`“”‘’()[\]{}<>:;!?~\-_\\|]+/g, "");
}

/** "1,234.5", "1.2e3", "−3" 같은 표기를 숫자로. 단위가 붙어 있으면 앞의 숫자만 읽는다 */
export function parseNumber(value: string) {
  const cleaned = value.normalize("NFKC").replace(/[−–]/g, "-").replace(/(\d),(?=\d{3}(\D|$))/g, "$1").trim();
  const match = cleaned.match(/^[-+]?(\d+(\.\d*)?|\.\d+)(e[-+]?\d+)?/i);
  if (!match) return null;
  const number = Number(match[0]);
  return Number.isFinite(number) ? number : null;
}

export function numberMatches(blank: Extract<WrittenBlank, { kind: "number" }>, value: string) {
  const got = parseNumber(value);
  if (got === null) return false;
  if (blank.abs !== undefined) return Math.abs(got - blank.answer) <= blank.abs + 1e-9;
  const tolerance = blank.tolerance ?? 0.01;
  if (blank.answer === 0) return Math.abs(got) <= tolerance;
  return Math.abs(got - blank.answer) <= Math.abs(blank.answer) * tolerance + 1e-9;
}

export function textMatches(accept: string[], value: string) {
  const got = normalizeText(value);
  return got.length > 0 && accept.some((answer) => normalizeText(answer) === got);
}

/** list 칸: 줄·쉼표·가운뎃점으로 나눈 답 가운데 서로 다른 정답 개수 */
export function listMatches(blank: Extract<WrittenBlank, { kind: "list" }>, value: string) {
  const parts = value.split(/[\n,，、·・]+/).map((part) => part.trim()).filter(Boolean);
  const used = new Set<number>();
  for (const part of parts) {
    const index = blank.options.findIndex((option, i) => !used.has(i) && textMatches(option, part));
    if (index >= 0) used.add(index);
  }
  return Math.min(used.size, blank.count);
}

/** choice 칸 답 읽기 ("0,2": 고른 보기 번호, 중복·범위 밖 제외는 채점에서) */
export function parseChoice(value: string): number[] {
  return Array.from(new Set(value.split(",").map((v) => v.trim()).filter((v) => /^\d+$/.test(v)).map(Number)));
}

/** 장면 위 정답 영역 번호 (해설 목록과 같은 순서) */
export const SPOT_MARKS = ["Ⓐ", "Ⓑ", "Ⓒ", "Ⓓ", "Ⓔ", "Ⓕ"];

/** spot 칸 표시 좌표 읽기 ("x,y;x,y", viewBox 좌표) */
export function parseMarks(value: string): { x: number; y: number }[] {
  return value.split(";").map((pair) => pair.split(",").map(Number)).filter((p) => p.length === 2 && p.every(Number.isFinite)).map(([x, y]) => ({ x, y }));
}
export function formatMarks(marks: { x: number; y: number }[]) { return marks.map((m) => `${Math.round(m.x)},${Math.round(m.y)}`).join(";"); }

/** 표시마다 아직 맞히지 않은 가장 가까운 정답 영역에 대응시킨다. 반환: 맞힌 영역 id 목록 */
export function matchSpots(spots: WrittenSpot[], marks: { x: number; y: number }[]) {
  const hit = new Set<string>();
  for (const mark of marks) {
    let best: WrittenSpot | undefined; let bestD = Infinity;
    for (const spot of spots) {
      if (hit.has(spot.id)) continue;
      const d = Math.hypot(mark.x - spot.x, mark.y - spot.y);
      if (d <= spot.r && d < bestD) { best = spot; bestD = d; }
    }
    if (best) hit.add(best.id);
  }
  return Array.from(hit);
}

/** AI로 다시 확인할 수 있는 칸: 답을 적었고, 자동 채점이 만점이 아니거나 서술형인 숫자·단어·여러 개·서술형 칸 (위치·보기 고르기는 자동 채점이 정확해 제외) */
export function aiCheckable(blank: WrittenBlank, answer: BlankAnswer | undefined) {
  if (!answer?.value?.trim() || !["number", "text", "list", "self"].includes(blank.kind)) return false;
  return blank.kind === "self" || !autoGrade(blank, answer, 1).correct;
}

/** 자동 채점에 AI 재확인을 더한다. AI는 점수를 올리기만 한다 (자동 채점이 맞힌 칸을 깎지 않는다).
 *  서술형은 스스로 채점이 우선이고, 스스로 채점 전이면 AI 판단을 점수로 쓴다 */
export function gradeBlank(blank: WrittenBlank, answer: BlankAnswer | undefined, max: number): BlankResult {
  const base = autoGrade(blank, answer, max);
  const ai = answer?.ai;
  if (!ai || !aiCheckableKind(blank)) return base;
  if (blank.kind === "self") {
    if (answer?.self) return base;
    const score = ai.verdict === "correct" ? max : ai.verdict === "partial" ? round1(max / 2) : 0;
    return { score, max, correct: ai.verdict === "correct", pending: false, ai: true };
  }
  const aiScore = ai.verdict === "correct" ? max : ai.verdict === "partial" ? round1(max / 2) : 0;
  return aiScore > base.score ? { score: aiScore, max, correct: ai.verdict === "correct", pending: false, ai: true } : base;
}
const aiCheckableKind = (blank: WrittenBlank) => blank.kind === "number" || blank.kind === "text" || blank.kind === "list" || blank.kind === "self";

function autoGrade(blank: WrittenBlank, answer: BlankAnswer | undefined, max: number): BlankResult {
  const value = answer?.value ?? "";
  switch (blank.kind) {
    case "number": { const ok = numberMatches(blank, value); return { score: ok ? max : 0, max, correct: ok, pending: false }; }
    case "text": { const ok = textMatches(blank.accept, value); return { score: ok ? max : 0, max, correct: ok, pending: false }; }
    case "list": {
      const hit = listMatches(blank, value);
      return { score: round1((max * hit) / blank.count), max, correct: hit === blank.count, pending: false };
    }
    case "spot": {
      const marks = parseMarks(value).slice(0, blank.count);
      const hit = Math.min(matchSpots(blank.spots, marks).length, blank.count);
      return { score: round1((max * hit) / blank.count), max, correct: hit === blank.count, pending: false };
    }
    case "choice": {
      const picked = parseChoice(value);
      const want = new Set(blank.answer);
      const hit = picked.filter((i) => want.has(i)).length;
      const wrong = picked.length - hit;
      const exact = hit === want.size && wrong === 0;
      if (!blank.multi) return { score: exact ? max : 0, max, correct: exact, pending: false };
      return { score: round1((max * Math.max(0, hit - wrong)) / want.size), max, correct: exact, pending: false };
    }
    case "self": {
      if (!answer?.self) return { score: 0, max, correct: false, pending: true };
      const score = answer.self === "full" ? max : answer.self === "half" ? round1(max / 2) : 0;
      return { score, max, correct: answer.self === "full", pending: false };
    }
  }
}

export function gradeItem(item: WrittenItem, answers: BlankAnswer[] = []): ItemResult {
  const each = item.points / item.blanks.length;
  const blanks = item.blanks.map((blank, i) => gradeBlank(blank, answers[i], each));
  return { id: item.id, score: round1(blanks.reduce((sum, b) => sum + b.score, 0)), max: item.points, blanks, pending: blanks.some((b) => b.pending) };
}

/** 고른 문항만 합산해 100점 만점으로 환산한다 */
export function gradeSet(items: WrittenItem[], answers: Record<string, BlankAnswer[]>): SetResult {
  const results = items.map((item) => gradeItem(item, answers[item.id]));
  const score = round1(results.reduce((sum, r) => sum + r.score, 0));
  const max = items.reduce((sum, item) => sum + item.points, 0);
  const percent = max ? Math.round((score / max) * 1000) / 10 : 0;
  return { score, max, percent, pass: percent >= PASS_PERCENT, pending: results.filter((r) => r.pending).length, items: results };
}

/** 정답 표시용 문자열 */
export function blankAnswerText(blank: WrittenBlank) {
  switch (blank.kind) {
    case "number": return `${formatNumber(blank.answer)}${blank.unit ? ` ${blank.unit}` : ""}`;
    case "text": return blank.accept[0] ?? "";
    case "list": return blank.options.map((option) => option[0]).join(", ") + (blank.options.length > blank.count ? ` 중 ${blank.count}가지` : "");
    case "self": return blank.model;
    case "spot": return blank.spots.map((spot, i) => `${SPOT_MARKS[i] ?? i + 1} ${spot.name}`).join(" · ") + (blank.spots.length > blank.count ? ` 중 ${blank.count}곳` : "");
    case "choice": return blank.answer.map((i) => blank.options[i]).join(", ");
  }
}

export type PartResult = { id: string; name: string; points?: number; result: SetResult };
export type PartsResult = { parts: PartResult[]; weighted: boolean; total: number | null; pass: boolean | null };

/** 복합형: 부분마다 100점 만점으로 채점하고, 모든 부분에 공식 배점이 있으면 그 배점으로 합산한다.
 *  배점이 공개되지 않은 종목은 합산하지 않는다 (지어내지 않음) */
export function gradeParts(set: WrittenSet, items: WrittenItem[], answers: Record<string, BlankAnswer[]>): PartsResult {
  const parts = set.parts ?? [{ id: "written", name: "필답형", seconds: set.timeLimitSeconds, points: 100 }];
  const results = parts.map((part) => ({ id: part.id, name: part.name, points: part.points, result: gradeSet(items.filter((item) => (item.part ?? "written") === part.id), answers) }))
    .filter((part) => part.result.max > 0);
  const weighted = results.length > 0 && results.every((part) => part.points !== undefined) && results.length === parts.length;
  const total = weighted ? Math.round(results.reduce((sum, part) => sum + (part.result.percent * (part.points ?? 0)) / 100, 0) * 10) / 10 : null;
  return { parts: results, weighted, total, pass: total === null ? null : total >= PASS_PERCENT };
}

export function formatNumber(value: number) {
  if (Number.isInteger(value)) return value.toLocaleString("ko-KR");
  const fixed = Math.abs(value) >= 100 ? value.toFixed(1) : Math.abs(value) >= 1 ? value.toFixed(2) : value.toPrecision(3);
  return Number(fixed).toLocaleString("ko-KR", { maximumFractionDigits: 6 });
}

function round1(value: number) { return Math.round(value * 10) / 10; }
