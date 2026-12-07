/**
 * 청음 훈련 문제 만들기. 소리는 stage-audio의 합성 레시피로 만든다.
 * 효과·고장 설명은 학습 원고(무대음향 1-23·1-25·1-31·1-35·1-36 등)의 개념을 PASSMATE 문장으로 정리했다.
 */
import { OCTAVE, THIRD_OCTAVE, fmtHz, type AudioClip, type AudioFx, type AudioSource } from "./stage-audio";
import type { ListenKind } from "./listen-meta";

export type ListenOption = { id: string; label: string; note: string };
export type ListenQuestion = { kind: ListenKind; prompt: string; clips: AudioClip[]; options: ListenOption[]; answer: string; explain: string };

/** 사인파 보기: 시험 보기처럼 100 Hz ~ 10 kHz의 1/3옥타브 */
export const SINE_BANDS = THIRD_OCTAVE.filter((hz) => hz >= 100 && hz <= 10000);

export const EFFECTS: (ListenOption & { fx: AudioFx; source: "music" | "pluck" })[] = [
  { id: "reverb", label: "리버브", note: "소리가 끝난 뒤에도 공간에 퍼지는 잔향이 길게 남아요", fx: { type: "reverb", seconds: 2.4 }, source: "pluck" },
  { id: "delay", label: "딜레이", note: "같은 소리가 일정한 간격으로 또렷하게 되풀이돼요", fx: { type: "delay", ms: 375, feedback: 0.45 }, source: "pluck" },
  { id: "pingpong", label: "핑퐁 딜레이", note: "되풀이되는 소리가 왼쪽·오른쪽을 번갈아 오가요", fx: { type: "pingpong", ms: 330 }, source: "pluck" },
  { id: "chorus", label: "코러스", note: "여러 대가 함께 연주하듯 소리가 넓고 살짝 출렁여요", fx: { type: "chorus" }, source: "music" },
  { id: "flanger", label: "플랜저", note: "제트기가 지나가듯 '쉬익' 하는 금속성 울림이 오르내려요", fx: { type: "flanger" }, source: "music" },
  { id: "phaser", label: "페이저", note: "몇 개의 패인 대역이 천천히 쓸고 지나가 '우웅' 하고 소용돌이쳐요", fx: { type: "phaser" }, source: "music" },
  { id: "tremolo", label: "트레몰로", note: "음량이 빠르게 커졌다 작아졌다 해요 (음높이는 그대로)", fx: { type: "tremolo" }, source: "pluck" },
  { id: "vibrato", label: "비브라토", note: "음높이가 빠르게 오르내려요 (음량은 그대로)", fx: { type: "vibrato" }, source: "pluck" },
  { id: "autopan", label: "오토팬", note: "소리가 왼쪽과 오른쪽을 천천히 오가요", fx: { type: "autopan" }, source: "music" },
  { id: "wah", label: "와우", note: "강조되는 대역이 위아래로 움직여 '와우와우' 하고 말하듯 들려요", fx: { type: "wah" }, source: "music" },
];

export const FAULTS: (ListenOption & { fx: AudioFx | ((rand: () => number) => AudioFx); source: "music" | "pluck" })[] = [
  { id: "hum", label: "험", note: "전원 주파수(60 Hz)와 낮은 배음이 '웅—' 하고 깔려요. 접지 루프 등에서 생겨요", fx: { type: "hum" }, source: "pluck" },
  { id: "buzz", label: "버즈", note: "60 Hz 계열이지만 고조파가 많아 '지지직' 하는 거친 잡음이에요", fx: { type: "buzz" }, source: "pluck" },
  { id: "hiss", label: "히스", note: "고음 쪽 '쉬—' 하는 넓은 잡음이 계속 깔려요", fx: { type: "hiss" }, source: "pluck" },
  { id: "feedback", label: "피드백(하울링)", note: "한 주파수가 점점 커지며 울려요. 마이크와 스피커 사이의 되먹임이에요", fx: (r) => ({ type: "feedback", freq: [250, 315, 400, 500, 630, 800, 1000, 1250, 1600, 2000][Math.floor(r() * 10)] }), source: "music" },
  { id: "dropout", label: "RF 드롭아웃", note: "무선 수신이 순간순간 끊기며 소리가 사라지고 잡음이 튀어요", fx: { type: "dropout" }, source: "music" },
  { id: "pop", label: "팝·클릭", note: "'툭', '딱' 하는 짧은 충격음이 불규칙하게 섞여요", fx: { type: "pop" }, source: "pluck" },
  { id: "clip", label: "디스토션(클리핑)", note: "과입력으로 파형 꼭대기가 잘려 소리가 찌그러지고 거칠어요", fx: { type: "clip" }, source: "music" },
  { id: "polarity", label: "역상(극성 반전)", note: "한쪽 채널의 극성이 뒤집혀 가운데 소리가 흐려지고 머릿속이 비는 느낌이 들어요 (헤드폰)", fx: { type: "polarity" }, source: "music" },
  { id: "comb", label: "콤필터링", note: "같은 소리가 아주 짧은 시간차로 겹쳐 속이 빈 듯 '통' 속 같은 음색이 돼요", fx: { type: "comb", ms: 1.2 }, source: "music" },
  { id: "woofer", label: "우퍼 손상", note: "저음이 나올 때마다 떨리고 찌그러져요", fx: { type: "woofer" }, source: "music" },
  { id: "driver", label: "고음 드라이버 손상", note: "고음 쪽이 찌그러져 '지직' 거칠게 깨지고 가늘어져요. 고음이 깨끗하게 깎이기만 하면 하이컷이에요", fx: { type: "driver" }, source: "music" },
  { id: "lowcut", label: "로우컷", note: "저음이 잘려 소리가 가볍고 얇아요", fx: { type: "hpf", freq: 400 }, source: "music" },
  { id: "highcut", label: "하이컷", note: "고음이 잘려 소리가 둔하고 멀게 들려요", fx: { type: "lpf", freq: 2500 }, source: "music" },
];

const pick = <T,>(list: T[], r: () => number) => list[Math.floor(r() * list.length)];

export function makeListenQuestion(kind: ListenKind, rand: () => number = Math.random): ListenQuestion {
  if (kind === "sine") {
    const hz = pick(SINE_BANDS, rand);
    return {
      kind, prompt: "들리는 순음(사인파)의 주파수를 고르세요.",
      clips: [{ label: "소리", source: { type: "sine", freq: hz } }],
      options: SINE_BANDS.map((f) => ({ id: String(f), label: fmtHz(f), note: "" })), answer: String(hz),
      explain: `${fmtHz(hz)} 순음이에요. 1 kHz를 기준으로 기억하고, 한 옥타브 위아래(2배·절반)와 1/3옥타브 간격(약 1.26배)으로 거리를 재 보세요.`,
    };
  }
  if (kind === "band") {
    const hz = pick(OCTAVE, rand);
    const source: AudioSource = rand() < 0.5 ? { type: "pink" } : { type: "music" };
    return {
      kind, prompt: `${source.type === "pink" ? "핑크노이즈" : "음악"}의 원음(A)과 비교해 B에서 올라간 옥타브 대역을 고르세요.`,
      clips: [{ label: "A 원음", source }, { label: "B 변형", source, fx: [{ type: "peak", freq: hz, gain: 12, q: 1.4 }] }],
      options: OCTAVE.map((f) => ({ id: String(f), label: fmtHz(f), note: "" })), answer: String(hz),
      explain: `${fmtHz(hz)} 대역을 약 12 dB 올렸어요. 저음은 울림·무게(63~250 Hz), 중음은 코맹맹이·나팔(500 Hz~2 kHz), 고음은 쏘는 소리·치찰음(4 kHz 이상)으로 연결해 기억하세요.`,
    };
  }
  if (kind === "effect") {
    const e = pick(EFFECTS, rand);
    const source: AudioSource = { type: e.source };
    return {
      kind, prompt: "원음과 비교해 B에 걸린 효과를 고르세요.",
      clips: [{ label: "A 원음", source }, { label: "B 효과", source, fx: [e.fx] }],
      options: EFFECTS.map(({ id, label, note }) => ({ id, label, note })), answer: e.id, explain: e.note,
    };
  }
  const f = pick(FAULTS, rand);
  const source: AudioSource = { type: f.source };
  const fx = typeof f.fx === "function" ? f.fx(rand) : f.fx;
  return {
    kind, prompt: "정상 소리(A)와 비교해 B에서 생긴 문제를 고르세요.",
    clips: [{ label: "A 정상", source }, { label: "B 문제", source, fx: [fx] }],
    options: FAULTS.map(({ id, label, note }) => ({ id, label, note })), answer: f.id,
    explain: fx.type === "feedback" ? `${f.note}. 이번 소리는 ${fmtHz(fx.freq)} 근처였어요` : f.note,
  };
}
