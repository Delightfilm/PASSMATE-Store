/**
 * 정밀측정기능사 실기 연습: 측정기 눈금 읽기와 측정값 계산을 무작위 값으로 끝없이 출제한다.
 * 기록 규칙은 Q-Net 공개문제(2025년 적용) 수험자 유의사항을 따른다:
 *  - mm 값은 소수 넷째 자리에서 반올림해 소수 셋째 자리까지 쓴다
 *  - 계산이 필요한 값은 계산 과정(공식 포함)을 쓰지 않으면 정답이어도 0점
 * 눈금 판독 원리는 사실 검수를 마친 학습 원고(정밀측정기능사)와 기기 사양(문제에 명시)을 따른다.
 */

import type { MeasureKind } from "./measure-meta";
export { MEASURE_KINDS, MEASURE_RUNS_KEY } from "./measure-meta";
export type { MeasureKind, MeasureRun } from "./measure-meta";

export type VernierView = { type: "vernier"; reading: number; least: 0.05 | 0.02 };
export type MicroView = { type: "micrometer"; reading: number; least: 0.01 | 0.001 };
export type DialView = { type: "dial"; reading: number };
export type MeasureView = VernierView | MicroView | DialView;

export type MeasureProblem = {
  kind: MeasureKind;
  seed: number;
  /** 공개문제 과제 번호와 연결 (화면 표시용) */
  task: string;
  title: string;
  prompt: string;
  /** 계산에 쓰는 주어진 값 (표로 보여 준다) */
  given?: { label: string; value: string }[];
  view?: MeasureView;
  answer: number;
  /** 판정 허용 오차(mm). 눈금 판독은 기기 최소 눈금의 절반 미만, 계산은 반올림 차이만 */
  tolerance: number;
  /** 계산 과정이 필요한 문항 (실전에서 비우면 0점) */
  needsWork: boolean;
  /** 해설: 판독·계산 과정 */
  explanation: string;
};


/** 결정적 난수 (같은 seed면 같은 문제) */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const pick = (r: () => number, lo: number, hi: number) => lo + Math.floor(r() * (hi - lo + 1));
/** 소수 넷째 자리에서 반올림해 셋째 자리까지 (부동소수 오차 보정) */
export const round3 = (v: number) => Math.round((v + Math.sign(v) * 1e-9) * 1000) / 1000;
export const fmt3 = (v: number) => round3(v).toFixed(3);

/** 버니어 눈금 구조: 0.05형은 주척 39 mm를 20등분, 0.02형은 49 mm를 50등분 */
export function vernierSpec(least: 0.05 | 0.02) {
  return least === 0.05 ? { divisions: 20, span: 39, pitch: 39 / 20 } : { divisions: 50, span: 49, pitch: 49 / 50 };
}
/** 버니어에서 주척 눈금과 일치하는 부척 눈금 번호 */
export function vernierCoincidence(reading: number, least: 0.05 | 0.02) {
  const frac = round3(reading - Math.floor(reading + 1e-9));
  return Math.round(frac / least);
}
/** 마이크로미터: 슬리브 읽음(0.5 mm 단위), 심블 눈금(0~49.x), 부척 일치 번호 */
export function microParts(reading: number) {
  const sleeve = Math.floor((reading + 1e-9) / 0.5) * 0.5;
  const thimble = round3((reading - sleeve) / 0.01);
  return { sleeve: round3(sleeve), thimble, thimbleWhole: Math.floor(thimble + 1e-9), vernier: Math.round((thimble - Math.floor(thimble + 1e-9)) * 10) };
}
/** 다이얼 게이지: 회전 지침(1 mm/회전)과 긴 바늘(0.01 mm/눈금, 100눈금) */
export function dialParts(reading: number) {
  const turns = Math.floor(reading + 1e-9);
  return { turns, divisions: round3((reading - turns) / 0.01) };
}

const cot = (rad: number) => 1 / Math.tan(rad);
const deg = (d: number) => (d * Math.PI) / 180;

export function makeProblem(kind: MeasureKind, seed: number): MeasureProblem {
  const r = rng(seed * 7919 + kind.length * 104729);
  switch (kind) {
    case "vernier05":
    case "vernier02": {
      const least = kind === "vernier05" ? 0.05 : 0.02;
      const steps = Math.round(1 / least);
      const reading = round3(pick(r, 8, 120) + pick(r, 0, steps - 1) * least);
      const k = vernierCoincidence(reading, least);
      const main = Math.floor(reading + 1e-9);
      const spec = vernierSpec(least);
      return {
        kind, seed, task: "과제 1", title: `버니어캘리퍼스 읽기 (최소 읽음 ${least} mm)`,
        prompt: `그림은 버니어캘리퍼스의 주척과 부척입니다. 이 캘리퍼스의 부척은 주척 ${spec.span} mm를 ${spec.divisions}등분한 것입니다. 측정값을 소수 셋째 자리까지 쓰시오.`,
        view: { type: "vernier", reading, least }, answer: reading, tolerance: least / 2 - 1e-6, needsWork: false,
        explanation: `부척 0 눈금 바로 왼쪽의 주척 눈금이 ${main} mm입니다. 주척 눈금과 일치하는 부척 눈금은 ${k}번째이고 한 눈금은 ${least} mm이므로 ${main} + ${k} × ${least} = ${fmt3(reading)} mm입니다. 기록 규칙에 따라 소수 셋째 자리까지 ${fmt3(reading)}로 씁니다.`,
      };
    }
    case "micro01":
    case "micro001": {
      const least = kind === "micro01" ? 0.01 : 0.001;
      const reading = least === 0.01 ? round3(pick(r, 500, 2499) * 0.01) : round3(pick(r, 5000, 24999) * 0.001);
      const p = microParts(reading);
      const extra = least === 0.001 ? ` 슬리브 위 부척은 심블 9눈금을 10등분한 것으로, 한 눈금이 0.001 mm입니다.` : "";
      return {
        kind, seed, task: "과제 2·3", title: `외측 마이크로미터 읽기 (최소 눈금 ${least} mm)`,
        prompt: `그림은 외측 마이크로미터(나사 피치 0.5 mm, 심블 50등분)의 슬리브와 심블입니다.${extra} 측정값을 소수 셋째 자리까지 쓰시오.`,
        view: { type: "micrometer", reading, least }, answer: reading, tolerance: least / 2 - 1e-7, needsWork: false,
        explanation: least === 0.01
          ? `슬리브에서 보이는 마지막 눈금은 ${p.sleeve.toFixed(1)} mm(반 mm 눈금 포함)입니다. 기준선에 맞는 심블 눈금은 ${p.thimbleWhole}이고 한 눈금은 0.01 mm이므로 ${p.sleeve.toFixed(1)} + ${p.thimbleWhole} × 0.01 = ${fmt3(reading)} mm입니다.`
          : `슬리브 ${p.sleeve.toFixed(1)} mm, 기준선 바로 아래 심블 눈금 ${p.thimbleWhole}(=${(p.thimbleWhole * 0.01).toFixed(2)} mm), 심블 눈금과 일치하는 부척 눈금 ${p.vernier}(=${(p.vernier * 0.001).toFixed(3)} mm)를 더해 ${fmt3(reading)} mm입니다.`,
      };
    }
    case "dial": {
      const reading = round3(pick(r, 2, 980) * 0.01);
      const p = dialParts(reading);
      return {
        kind, seed, task: "과제 4·6", title: "다이얼 게이지 읽기 (0.01 mm)",
        prompt: "그림은 측정 전 0에 맞춘 다이얼 게이지(한 눈금 0.01 mm, 긴 바늘 1회전 = 1 mm, 작은 바늘은 회전 수)의 지시입니다. 스핀들이 움직인 양을 소수 셋째 자리까지 쓰시오.",
        view: { type: "dial", reading }, answer: reading, tolerance: 0.005 - 1e-7, needsWork: false,
        explanation: `작은 바늘이 ${p.turns}과 ${p.turns + 1} 사이에 있으므로 긴 바늘이 ${p.turns}바퀴 돌았습니다(${p.turns} mm). 긴 바늘은 ${p.divisions}눈금(${(p.divisions * 0.01).toFixed(2)} mm)을 가리키므로 ${p.turns} + ${(p.divisions * 0.01).toFixed(2)} = ${fmt3(reading)} mm입니다.`,
      };
    }
    case "center": {
      const d1 = round3(pick(r, 600, 1600) * 0.01);
      const d2 = round3(pick(r, 600, 1600) * 0.01);
      const center = round3(pick(r, 2500, 6500) * 0.01);
      const outer = round3(center + (d1 + d2) / 2);
      const useOuter = r() < 0.5;
      const inner = round3(center - (d1 + d2) / 2);
      return {
        kind, seed, task: "과제 1", title: "구멍 중심거리 계산",
        prompt: useOuter
          ? "버니어캘리퍼스로 두 구멍의 지름과, 두 구멍의 바깥쪽 끝 사이 거리(내측 측정)를 쟀습니다. 두 구멍의 중심거리를 구하시오. 계산 과정을 쓰고 답은 소수 셋째 자리까지 쓰시오."
          : "버니어캘리퍼스로 두 구멍의 지름과, 두 구멍의 안쪽 끝 사이 거리(구멍 사이 벽 두께)를 쟀습니다. 두 구멍의 중심거리를 구하시오. 계산 과정을 쓰고 답은 소수 셋째 자리까지 쓰시오.",
        given: [
          { label: "구멍 1 지름 d₁", value: `${fmt3(d1)} mm` },
          { label: "구멍 2 지름 d₂", value: `${fmt3(d2)} mm` },
          useOuter ? { label: "바깥쪽 끝 사이 거리 L", value: `${fmt3(outer)} mm` } : { label: "안쪽 끝 사이 거리 ℓ", value: `${fmt3(inner)} mm` },
        ],
        answer: center, tolerance: 0.0015, needsWork: true,
        explanation: useOuter
          ? `바깥쪽 끝 사이 거리에는 두 구멍의 반지름이 더해져 있으므로 중심거리 = L − (d₁ + d₂)/2 = ${fmt3(outer)} − (${fmt3(d1)} + ${fmt3(d2)})/2 = ${fmt3(center)} mm입니다.`
          : `안쪽 끝 사이 거리에는 두 반지름이 빠져 있으므로 중심거리 = ℓ + (d₁ + d₂)/2 = ${fmt3(inner)} + (${fmt3(d1)} + ${fmt3(d2)})/2 = ${fmt3(center)} mm입니다.`,
      };
    }
    case "geometric": {
      const n = pick(r, 5, 7);
      const readings = Array.from({ length: n }, () => round3(pick(r, -25, 25) * 0.001));
      if (new Set(readings).size === 1) readings[0] = round3(readings[0] + 0.004);
      const max = Math.max(...readings); const min = Math.min(...readings);
      const what = r() < 0.5 ? "평행도" : "진직도";
      return {
        kind, seed, task: "과제 6", title: `${what} 측정값 정리`,
        prompt: what === "평행도"
          ? `데이텀 면을 정반에 놓고 하이트게이지에 단 다이얼 테스트 인디케이터로 반대쪽 면을 ${n}곳 측정했습니다(0점은 첫 측정 위치 부근에서 맞춤). 이 측정 방법에서 평행도 편차는 지시값의 최대와 최소의 차로 정리합니다. 평행도 편차를 구하시오. 계산 과정을 쓰고 답은 mm로 소수 셋째 자리까지 쓰시오.`
          : `정반 위에 놓은 부품의 한 모선을 따라 다이얼 테스트 인디케이터로 ${n}곳을 측정했습니다. 양 끝 지시값이 같도록 맞춘 상태에서의 지시값이며, 이 측정 방법에서 진직도 편차는 지시값의 최대와 최소의 차로 정리합니다. 진직도 편차를 구하시오. 계산 과정을 쓰고 답은 mm로 소수 셋째 자리까지 쓰시오.`,
        given: readings.map((v, i) => ({ label: `측정 위치 ${i + 1}`, value: `${v >= 0 ? "+" : "−"}${fmt3(Math.abs(v))} mm` })),
        answer: round3(max - min), tolerance: 0.0005, needsWork: true,
        explanation: `지시값의 최대는 ${max >= 0 ? "+" : "−"}${fmt3(Math.abs(max))} mm, 최소는 ${min >= 0 ? "+" : "−"}${fmt3(Math.abs(min))} mm입니다. 편차 = 최대 − 최소 = ${fmt3(max)} − (${fmt3(min)}) = ${fmt3(max - min)} mm입니다. 부호가 다른 값을 빼는 실수를 조심하세요.`,
      };
    }
    case "cylinder": {
      const ring = pick(r, 2, 8) * 5;
      const dev = round3(pick(r, -60, 60) * 0.001 || 0.012);
      const answer = round3(ring + dev);
      return {
        kind, seed, task: "과제 8", title: "실린더게이지로 안지름 구하기",
        prompt: `호칭 ${ring}.000 mm 링게이지에 실린더게이지를 넣고 다이얼을 0에 맞췄습니다. 같은 게이지로 부품의 안지름을 재니 다이얼이 ${dev >= 0 ? "+" : "−"}${fmt3(Math.abs(dev))} mm를 가리켰습니다(+는 링게이지보다 큼). 부품의 안지름을 구하시오. 계산 과정을 쓰고 답은 소수 셋째 자리까지 쓰시오.`,
        given: [{ label: "링게이지 기준값", value: `${ring}.000 mm` }, { label: "다이얼 지시(부호 포함)", value: `${dev >= 0 ? "+" : "−"}${fmt3(Math.abs(dev))} mm` }],
        answer, tolerance: 0.0005, needsWork: true,
        explanation: `실린더게이지는 기준과의 차이를 재는 비교측정기입니다. 안지름 = 링게이지 기준값 + 다이얼 지시값 = ${ring}.000 ${dev >= 0 ? "+" : "−"} ${fmt3(Math.abs(dev))} = ${fmt3(answer)} mm입니다. 실제 측정에서는 게이지를 축 방향으로 흔들어 지침이 되돌아가는 점(구멍 축에 수직인 위치)에서 읽는 등 기기 사용법을 따릅니다.`,
      };
    }
    case "dovetail": {
      const alpha = [45, 50, 55, 60][pick(r, 0, 3)];
      const d = [6, 8, 10][pick(r, 0, 2)];
      const b = round3(pick(r, 1500, 3500) * 0.01);
      const M = round3(b + (d / 2) * (1 + cot(deg(alpha / 2))));
      const answer = round3(M - (d / 2) * (1 + cot(deg(alpha / 2))));
      return {
        kind, seed, task: "과제 7", title: "더브테일 기준 치수 (롤러 이용)",
        prompt: `더브테일 홈의 아래 모서리(각도 α = ${alpha}°)에 지름 d = ${d}.000 mm 롤러를 넣고, 부품 왼쪽 바깥면에서 롤러 바깥쪽까지를 외측 마이크로미터로 재니 M = ${fmt3(M)} mm였습니다. 왼쪽 바깥면에서 홈 아래 모서리까지의 거리 b를 구하시오. 롤러는 홈 바닥면과 경사면에 동시에 닿습니다. 계산 과정을 쓰고 답은 소수 셋째 자리까지 쓰시오.`,
        given: [{ label: "측정값 M", value: `${fmt3(M)} mm` }, { label: "롤러 지름 d", value: `${d}.000 mm` }, { label: "더브테일 각도 α", value: `${alpha}°` }],
        answer, tolerance: 0.0015, needsWork: true,
        explanation: `바닥면과 경사면에 동시에 닿는 롤러의 중심은 모서리에서 바닥면을 따라 (d/2)·cot(α/2)만큼 떨어져 있습니다. 따라서 M = b + (d/2)·cot(α/2) + d/2 이고, b = M − (d/2)(1 + cot(α/2)) = ${fmt3(M)} − ${d / 2} × (1 + cot ${alpha / 2}°) = ${fmt3(M)} − ${fmt3((d / 2) * (1 + cot(deg(alpha / 2))))} = ${fmt3(answer)} mm입니다.`,
      };
    }
  }
}

export type MeasureCheck = { valueOk: boolean; formatOk: boolean; workOk: boolean; score: 0 | 1; message: string };

/** 기록 규칙 채점. 실전(strict)에서는 자릿수 규칙 위반·계산 과정 누락을 0점으로 한다 */
export function checkAnswer(problem: MeasureProblem, raw: string, work: string, strict: boolean): MeasureCheck {
  const text = raw.normalize("NFKC").replace(/\s|mm/gi, "").replace(/[−–]/g, "-");
  const value = Number(text);
  const valueOk = text !== "" && Number.isFinite(value) && Math.abs(value - problem.answer) <= problem.tolerance + 1e-9;
  const formatOk = /^-?\d+\.\d{3}$/.test(text);
  const workOk = !problem.needsWork || work.trim().length >= 3;
  const pass = valueOk && (!strict || (formatOk && workOk));
  const message = !valueOk ? `틀렸어요. 정답은 ${fmt3(problem.answer)} mm예요`
    : !formatOk ? (strict ? "값은 맞지만 소수 셋째 자리까지 쓰지 않아 0점이에요" : `값은 맞아요. 기록은 ${fmt3(problem.answer)}처럼 소수 셋째 자리까지 쓰세요`)
    : !workOk ? (strict ? "값은 맞지만 계산 과정을 쓰지 않아 0점이에요 (공개문제 유의사항)" : "값은 맞아요. 실제 시험에서는 계산 과정을 쓰지 않으면 0점이에요")
    : "정답이에요";
  return { valueOk, formatOk, workOk, score: pass ? 1 : 0, message };
}
