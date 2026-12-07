/**
 * 제과·제빵 배합·온도 계산 문제 만들기. 숫자는 매번 새로 만들고, 공식은 학습 원고의 기준을 따른다.
 * - 배합률·반죽량·손실·비중: 제과기능사 CORE 1-9·1-10·1-32·1-33
 * - 사용수 온도·마찰계수(직접법 3요인): 제빵기능사 CORE(j8) 반죽온도 단원
 * - 얼음 사용량: 제빵 이론의 표준식 (얼음이 녹는 데 드는 열 80 cal/g). 원고에 없는 표준 사실이라 해설에 공식을 함께 보인다
 * 공개문제의 배합표를 옮기지 않는다. 재료와 배합률은 흔히 쓰는 범위에서 무작위로 만든다.
 */
import type { BakeKind } from "./bake-meta";

export type BakeQuestion = {
  kind: BakeKind;
  prompt: string;
  given: { label: string; value: string }[];
  unit: string;
  answer: number;
  /** 이 차이 안이면 정답 */
  abs: number;
  /** 정답 표시 자릿수 */
  digits: number;
  formula: string;
  steps: string[];
  tip: string;
};

type Rand = () => number;
const pick = <T,>(list: readonly T[], r: Rand) => list[Math.floor(r() * list.length)];
const step = (min: number, max: number, by: number, r: Rand) => min + by * Math.floor(r() * (Math.round((max - min) / by) + 1));
const fmt = (n: number, digits = 2) => {
  const v = Number(n.toFixed(digits));
  return v.toLocaleString("ko-KR", { maximumFractionDigits: digits });
};

const INGREDIENTS: { name: string; min: number; max: number; by: number }[] = [
  { name: "설탕", min: 4, max: 120, by: 2 },
  { name: "버터", min: 6, max: 100, by: 2 },
  { name: "달걀", min: 20, max: 160, by: 5 },
  { name: "우유", min: 20, max: 70, by: 5 },
  { name: "물", min: 50, max: 70, by: 1 },
  { name: "생이스트", min: 2, max: 6, by: 0.5 },
  { name: "소금", min: 1, max: 2.5, by: 0.5 },
  { name: "탈지분유", min: 2, max: 6, by: 1 },
  { name: "베이킹파우더", min: 1, max: 4, by: 0.5 },
  { name: "쇼트닝", min: 4, max: 12, by: 1 },
];

export function makeBakeQuestion(kind: BakeKind, rand: Rand = Math.random): BakeQuestion {
  if (kind === "weigh") {
    const flour = step(300, 1200, 50, rand);
    const ing = pick(INGREDIENTS, rand);
    const pct = step(ing.min, ing.max, ing.by, rand);
    const answer = (flour * pct) / 100;
    return {
      kind, prompt: `밀가루를 ${fmt(flour)} g 쓰는 배합에서 ${ing.name}의 배합률이 ${fmt(pct)}%입니다. ${ing.name}은 몇 g을 계량해야 하나요?`,
      given: [{ label: "밀가루", value: `${fmt(flour)} g (100%)` }, { label: ing.name, value: `${fmt(pct)}%` }],
      unit: "g", answer, abs: 0.1, digits: 2,
      formula: "재료 무게 = 밀가루 무게 × 배합률 ÷ 100",
      steps: [`${fmt(flour)} × ${fmt(pct)} ÷ 100 = ${fmt(answer)} g`],
      tip: "배합률의 기준(100%)은 전체 반죽이 아니라 밀가루예요",
    };
  }
  if (kind === "dough") {
    const piece = step(40, 500, 10, rand);
    const count = step(6, 30, 1, rand);
    const total = step(160, 200, 1, rand);
    const loss = pick([0, 0, 1, 2, 3], rand);
    const dough = piece * count;
    const need = loss ? dough / (1 - loss / 100) : dough;
    const answer = (need * 100) / total;
    return {
      kind,
      prompt: `한 개 ${fmt(piece)} g씩 ${count}개로 분할할 반죽이 필요합니다.${loss ? ` 분할하기 전까지 반죽의 ${loss}%가 손실된다고 할 때,` : ""} 총배합률이 ${total}%이면 밀가루는 몇 g 필요한가요? (소수 첫째 자리에서 반올림)`,
      given: [{ label: "분할", value: `${fmt(piece)} g × ${count}개` }, ...(loss ? [{ label: "손실률", value: `${loss}% (투입량 기준)` }] : []), { label: "총배합률", value: `${total}%` }],
      unit: "g", answer: Math.round(answer), abs: 1, digits: 0,
      formula: loss ? "밀가루 = 분할 반죽 합계 ÷ (1 − 손실률) × 100 ÷ 총배합률" : "밀가루 = 반죽 무게 × 100 ÷ 총배합률",
      steps: [
        `분할 반죽 합계 = ${fmt(piece)} × ${count} = ${fmt(dough)} g`,
        ...(loss ? [`손실을 감안한 반죽 = ${fmt(dough)} ÷ ${fmt(1 - loss / 100)} = ${fmt(need, 1)} g`] : []),
        `밀가루 = ${fmt(need, 1)} × 100 ÷ ${total} = ${fmt(answer, 1)} → ${fmt(Math.round(answer), 0)} g`,
      ],
      tip: loss ? "손실률은 더하지 말고 남는 비율(1 − 손실률)로 나눠요" : "총배합률에는 밀가루 100%가 들어 있어요",
    };
  }
  if (kind === "water" || kind === "friction") {
    const room = step(20, 30, 1, rand);
    const flourT = step(18, 28, 1, rand);
    const friction = step(14, 26, 1, rand);
    const target = step(26, 30, 1, rand);
    if (kind === "water") {
      const answer = 3 * target - room - flourT - friction;
      return {
        kind, prompt: `직접법(스트레이트법) 반죽을 희망 반죽온도 ${target}℃로 맞추려고 합니다. 사용할 물의 온도는 몇 ℃인가요?`,
        given: [{ label: "희망 반죽온도", value: `${target}℃` }, { label: "실내 온도", value: `${room}℃` }, { label: "밀가루 온도", value: `${flourT}℃` }, { label: "마찰계수", value: String(friction) }],
        unit: "℃", answer, abs: 0.1, digits: 0,
        formula: "사용수 온도 = 희망 반죽온도 × 3 − (실내 온도 + 밀가루 온도 + 마찰계수)",
        steps: [`${target} × 3 = ${target * 3}`, `${target * 3} − (${room} + ${flourT} + ${friction}) = ${answer}℃`],
        tip: answer < 10 ? "물 온도가 수돗물보다 많이 낮으면 얼음으로 맞춰요 (얼음 사용량 연습)" : "직접법은 실내·밀가루·물 세 요인이라 ×3이에요. 사전반죽이 있으면 ×4",
      };
    }
    const water = step(5, 25, 1, rand);
    const result = step(25, 31, 1, rand);
    const answer = 3 * result - room - flourT - water;
    return {
      kind, prompt: `직접법 반죽을 마쳤더니 반죽온도가 ${result}℃였습니다. 이 믹서의 마찰계수는 얼마인가요?`,
      given: [{ label: "결과 반죽온도", value: `${result}℃` }, { label: "실내 온도", value: `${room}℃` }, { label: "밀가루 온도", value: `${flourT}℃` }, { label: "사용한 물 온도", value: `${water}℃` }],
      unit: "", answer, abs: 0.1, digits: 0,
      formula: "마찰계수 = 결과 반죽온도 × 3 − (실내 온도 + 밀가루 온도 + 사용한 물 온도)",
      steps: [`${result} × 3 = ${result * 3}`, `${result * 3} − (${room} + ${flourT} + ${water}) = ${answer}`],
      tip: "마찰계수는 희망 온도가 아니라 실제 결과 온도로 구해요",
    };
  }
  if (kind === "ice") {
    const waterG = step(300, 900, 10, rand);
    const tap = step(15, 25, 1, rand);
    const use = step(Math.max(0, tap - 18), tap - 4, 1, rand);
    const answer = (waterG * (tap - use)) / (80 + tap);
    return {
      kind, prompt: `물 ${fmt(waterG)} g을 ${use}℃로 맞춰 쓰려고 합니다. 수돗물이 ${tap}℃일 때 얼음은 몇 g이 필요한가요? (소수 첫째 자리까지)`,
      given: [{ label: "물 사용량", value: `${fmt(waterG)} g` }, { label: "수돗물 온도", value: `${tap}℃` }, { label: "사용수 온도", value: `${use}℃` }],
      unit: "g", answer: Number(answer.toFixed(1)), abs: 0.15, digits: 1,
      formula: "얼음 = 물 사용량 × (수돗물 온도 − 사용수 온도) ÷ (80 + 수돗물 온도)",
      steps: [`${fmt(waterG)} × (${tap} − ${use}) = ${fmt(waterG * (tap - use))}`, `${fmt(waterG * (tap - use))} ÷ (80 + ${tap}) = ${fmt(answer, 1)} g`, `수돗물은 ${fmt(waterG)} − ${fmt(answer, 1)} = ${fmt(waterG - answer, 1)} g`],
      tip: "80은 얼음 1 g이 녹을 때 흡수하는 열(80 cal)이에요. 얼음만큼 수돗물을 줄여요",
    };
  }
  // gravity
  const cup = step(40, 80, 1, rand);
  const water = step(180, 260, 1, rand);
  const ratio = step(0.4, 0.95, 0.01, rand);
  const batter = Math.round((water - cup) * ratio + cup);
  const answer = (batter - cup) / (water - cup);
  return {
    kind, prompt: `같은 비중컵으로 잰 무게가 다음과 같습니다. 반죽의 비중은 얼마인가요? (소수 셋째 자리에서 반올림)`,
    given: [{ label: "빈 컵", value: `${cup} g` }, { label: "컵 + 물", value: `${water} g` }, { label: "컵 + 반죽", value: `${batter} g` }],
    unit: "", answer: Number(answer.toFixed(2)), abs: 0.006, digits: 2,
    formula: "비중 = (반죽 + 컵 − 컵) ÷ (물 + 컵 − 컵)",
    steps: [`반죽 = ${batter} − ${cup} = ${batter - cup} g`, `물 = ${water} − ${cup} = ${water - cup} g`, `${batter - cup} ÷ ${water - cup} = ${fmt(answer, 3)} → ${fmt(answer, 2)}`],
    tip: "비중은 단위가 없어요. 빈 컵 무게를 양쪽에서 빼야 해요",
  };
}

/** 사용자가 쓴 값 채점 */
export function gradeBake(question: BakeQuestion, value: string) {
  const n = Number(value.replace(/,/g, "").trim());
  if (!value.trim() || !Number.isFinite(n)) return null;
  return Math.abs(n - question.answer) <= question.abs + 1e-9;
}
