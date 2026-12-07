import type { WrittenSet } from "../written-types";
import { OCTAVE, THIRD_OCTAVE, fmtHz } from "../stage-audio";

/**
 * 무대음향 3급 실기 연습 (과목: 무대음향 Ⅰ, 작업형·필기형 혼용, 약 30~40분, 100점 만점 60점 이상)
 * 근거: 국립극장 2026년도 출제기준표(실기) 무대음향(소리를 듣고 분석하기·음향 기기의 연결·적정레벨 등),
 *       제28회 실기 장비 공지, passmate-store-pdf/_production/jobs/official-stage-audio-3/draft 원고(사실 검수 완료본).
 * 응시 후기(외곽 reports/practical-stage-sources-20261207)로 알려진 3급 형태 — 객석에서 함께 듣는 청음 객관식과
 * 결선·전기·계산 지필 — 를 따랐다. 실제 문제·음원은 공개되지 않아 옮기지 않았고, 소리는 브라우저 합성음이다.
 */

const SINE = THIRD_OCTAVE.filter((hz) => hz >= 100 && hz <= 10000);
const sineOptions = SINE.map(fmtHz);
const octaveOptions = OCTAVE.map(fmtHz);
const EFFECTS = ["플랜저", "딜레이", "코러스", "비브라토", "트레몰로", "리버브", "오토팬", "페이저"];
const PROBLEMS = ["험", "버즈", "히스", "피드백", "RF 드롭아웃", "팝", "디스토션", "역상", "콤필터링", "우퍼 손상", "고음 드라이버 손상", "로우컷", "하이컷"];
const COLORS = ["갈색", "흑색", "회색", "청색", "녹색-노란색"];

export const stageAudio3Set: WrittenSet = {
  slug: "무대음향-3급",
  subject: "무대음향 Ⅰ",
  timeLimitSeconds: 2400,
  items: [
    {
      id: "sa3-01", area: "청음 — 주파수", points: 6,
      prompt: "스피커에서 순음(사인파)이 나옵니다. 들리는 주파수를 1/3옥타브 표에서 고르세요.",
      audio: { clips: [{ label: "소리", source: { type: "sine", freq: 630 } }] },
      blanks: [{ kind: "choice", label: "주파수", options: sineOptions, answer: [SINE.indexOf(630)] }],
      explanation: "630 Hz 순음이에요. 1 kHz보다 2칸(1/3옥타브 두 칸) 아래로, 사람 목소리의 중심 대역에 가까운 '오—' 소리예요. 1 kHz를 기준음으로 기억하고, 1/3옥타브 한 칸은 약 1.26배라는 감각으로 거리를 재 보세요.",
      basis: "출제기준 2-2 소리를 듣고 분석하기 / 원고 1-2 주파수·주기 / 1/3옥타브 중심주파수(ISO 266 표기)",
    },
    {
      id: "sa3-02", area: "청음 — 주파수", points: 6,
      prompt: "다른 순음이 나옵니다. 들리는 주파수를 1/3옥타브 표에서 고르세요.",
      audio: { clips: [{ label: "소리", source: { type: "sine", freq: 4000 } }] },
      blanks: [{ kind: "choice", label: "주파수", options: sineOptions, answer: [SINE.indexOf(4000)] }],
      explanation: "4 kHz 순음이에요. 1 kHz에서 두 옥타브(2배씩 두 번) 위로, 귀가 가장 예민한 대역이라 같은 레벨이라도 날카롭고 크게 느껴져요.",
      basis: "원고 1-2 주파수 / 1-7 등청감(2~5 kHz 감도 높음)",
    },
    {
      id: "sa3-03", area: "청음 — 주파수", points: 6,
      prompt: "핑크노이즈 원음(A)과 비교해 B에서 크게 올라간 옥타브 대역을 고르세요.",
      audio: { clips: [{ label: "A 원음", source: { type: "pink" } }, { label: "B 변형", source: { type: "pink" }, fx: [{ type: "peak", freq: 250, gain: 12, q: 1.4 }] }] },
      blanks: [{ kind: "choice", label: "올라간 대역", options: octaveOptions, answer: [OCTAVE.indexOf(250)] }],
      explanation: "250 Hz 대역을 약 12 dB 올렸어요. 낮은 중음이 부풀어 '웅웅'거리고 답답하게 들려요. 핑크노이즈는 옥타브마다 에너지가 같아 대역 변화를 비교하기 좋아요.",
      basis: "원고 1-23 EQ·필터·대역폭(벨형 PEQ) / 1-34 측정(핑크노이즈)",
    },
    {
      id: "sa3-04", area: "청음 — 주파수", points: 6,
      prompt: "음악 원음(A)과 비교해 B에서 올라간 옥타브 대역을 고르세요.",
      audio: { clips: [{ label: "A 원음", source: { type: "music" } }, { label: "B 변형", source: { type: "music" }, fx: [{ type: "peak", freq: 4000, gain: 12, q: 1.4 }] }] },
      blanks: [{ kind: "choice", label: "올라간 대역", options: octaveOptions, answer: [OCTAVE.indexOf(4000)] }],
      explanation: "4 kHz 대역을 올렸어요. 하이햇·멜로디의 윤곽이 쏘듯이 도드라지고 귀가 피로해져요. 음악에서는 악기별로 그 대역에 해당하는 성분이 함께 커지는 것을 찾아요.",
      basis: "원고 1-23 EQ / 1-7 등청감",
    },
    {
      id: "sa3-05", area: "청음 — 효과·문제", points: 6,
      prompt: "원음(A)과 비교해 B에 걸린 효과를 모두 고르세요.",
      audio: { clips: [{ label: "A 원음", source: { type: "pluck" } }, { label: "B 효과", source: { type: "pluck" }, fx: [{ type: "delay", ms: 375, feedback: 0.45 }, { type: "tremolo" }] }] },
      blanks: [{ kind: "choice", label: "걸린 효과", options: EFFECTS, answer: [EFFECTS.indexOf("딜레이"), EFFECTS.indexOf("트레몰로")], multi: true }],
      explanation: "딜레이와 트레몰로가 함께 걸렸어요. 음이 일정한 간격으로 되풀이되는 것은 딜레이, 음량이 빠르게 출렁이는 것(음높이는 그대로)은 트레몰로예요. 음높이가 출렁이면 비브라토예요.",
      basis: "원고 1-25 리버브·딜레이·센드·인서트(딜레이=설정 시간 뒤 반복) / 출제기준 4-2 음향효과기의 운용",
    },
    {
      id: "sa3-06", area: "청음 — 효과·문제", points: 6,
      prompt: "원음(A)과 비교해 B에 걸린 효과를 고르세요.",
      audio: { clips: [{ label: "A 원음", source: { type: "music" } }, { label: "B 효과", source: { type: "music" }, fx: [{ type: "flanger" }] }] },
      blanks: [{ kind: "choice", label: "걸린 효과", options: EFFECTS, answer: [EFFECTS.indexOf("플랜저")] }],
      explanation: "플랜저예요. 아주 짧고 계속 변하는 지연을 원음과 섞어 패인 대역(콤필터)이 위아래로 움직이며 '쉬익' 하는 금속성 울림이 나요. 지연이 더 길고 여러 갈래면 코러스, 올패스 필터로 몇 개의 패인 곳만 움직이면 페이저예요.",
      basis: "원고 1-25 코러스·플랜저(변조 지연과 혼합, 플랜저는 짧고 변하는 지연의 간섭)",
    },
    {
      id: "sa3-07", area: "청음 — 효과·문제", points: 6,
      prompt: "정상 소리(A)와 비교해 B에서 생긴 문제를 고르세요.",
      audio: { clips: [{ label: "A 정상", source: { type: "pluck" } }, { label: "B 문제", source: { type: "pluck" }, fx: [{ type: "hum" }] }] },
      blanks: [{ kind: "choice", label: "문제", options: PROBLEMS, answer: [PROBLEMS.indexOf("험")] }],
      explanation: "험이에요. 전원 주파수(국내 60 Hz)와 낮은 배음이 '웅—' 하고 계속 깔려요. 접지 루프 등이 원인일 수 있는데, 보호접지를 임의로 떼어 해결하면 안 되고 밸런스 연결·제조사가 마련한 그라운드 리프트 등을 확인해요. 고조파가 많아 '지지직' 거칠면 버즈예요.",
      basis: "원고 1-16 기준레벨·밸런스·단자(보호접지 보존, ground lift 구분) / 1-36 장애 분리",
    },
    {
      id: "sa3-08", area: "청음 — 효과·문제", points: 6,
      prompt: "공연 중 모니터 스피커에서 나는 소리입니다. 생긴 문제와, 문제가 생긴 주파수에 가장 가까운 것을 고르세요.",
      audio: { clips: [{ label: "A 정상", source: { type: "music" } }, { label: "B 문제", source: { type: "music" }, fx: [{ type: "feedback", freq: 400 }] }] },
      blanks: [
        { kind: "choice", label: "문제", options: PROBLEMS, answer: [PROBLEMS.indexOf("피드백")] },
        { kind: "choice", label: "주파수", options: ["160Hz", "250Hz", "400Hz", "630Hz", "1kHz", "1.6kHz"], answer: [2] },
      ],
      explanation: "400 Hz 피드백(하울링)이에요. 한 주파수가 점점 커지며 울리는 것이 특징이에요. 마이크·모니터의 위치와 지향성 영점을 먼저 확인하고, 그 대역을 좁게 깎거나 모니터 레벨을 낮춰요.",
      basis: "원고 1-35 모니터·피드백·무대 소통 / 1-17 지향성(영점) / 1-23 벨형 PEQ",
    },
    {
      id: "sa3-09", area: "청음 — 효과·문제", points: 6,
      prompt: "헤드폰으로 들어 보세요. 정상(A)과 비교해 B에서 생긴 문제를 고르세요.",
      audio: { clips: [{ label: "A 정상", source: { type: "music" } }, { label: "B 문제", source: { type: "music" }, fx: [{ type: "polarity" }] }] },
      blanks: [{ kind: "choice", label: "문제", options: PROBLEMS, answer: [PROBLEMS.indexOf("역상")] }],
      explanation: "한쪽 채널만 극성이 뒤집힌 역상이에요. 헤드폰에서는 가운데 있던 소리가 흐려지고 머릿속이 빈 듯 퍼지며, 스피커로 합쳐 들으면 저음이 빠져요. 케이블의 2·3번 핀이 바뀐 결선이나 극성 설정을 확인해요.",
      basis: "원고 1-5 합산·위상·극성(극성 반전은 신호 부호를 뒤집음) / 1-16 XLR 핀맵",
    },
    {
      id: "sa3-10", area: "청음 — 효과·문제", points: 6,
      prompt: "같은 음악을 두 스피커로 재생했습니다. 정상(A)과 비교해 스피커 B의 문제를 고르세요.",
      audio: { clips: [{ label: "A 정상", source: { type: "music" } }, { label: "B 문제", source: { type: "music" }, fx: [{ type: "driver" }] }] },
      blanks: [{ kind: "choice", label: "문제", options: PROBLEMS, answer: [PROBLEMS.indexOf("고음 드라이버 손상")] }],
      explanation: "고음 드라이버(트위터·컴프레션 드라이버)가 손상돼 고음 쪽이 찌그러져 거칠게 깨지고 가늘어졌어요. 고음이 깨끗하게 깎이기만 하면 하이컷 EQ, 저음이 떨리며 찌그러지면 우퍼 손상이에요. 스피커 하나만 그렇다면 유닛 고장이나 크로스오버·앰프 채널을 의심해요.",
      basis: "원고 1-30 스피커 유닛 / 1-31 크로스오버·대역 / 1-36 장애 분리",
    },
    {
      id: "sa3-11", area: "결선", points: 6,
      prompt: "TRS(모노 밸런스) 플러그를 XLR 커넥터로 바꾸는 케이블을 만듭니다. 각 단자를 XLR 몇 번 핀에 연결해야 할까요? (통상 핀맵 기준)",
      blanks: [
        { kind: "number", label: "Tip → XLR", answer: 2, abs: 0, unit: "번" },
        { kind: "number", label: "Ring → XLR", answer: 3, abs: 0, unit: "번" },
        { kind: "number", label: "Sleeve → XLR", answer: 1, abs: 0, unit: "번" },
      ],
      explanation: "XLR은 1번 실드(접지), 2번 양(+), 3번 음(−), TRS 모노 밸런스는 Tip 양, Ring 음, Sleeve 실드예요. 그래서 Tip→2, Ring→3, Sleeve→1이에요. 실제 장비는 명세서의 핀맵을 확인해요.",
      basis: "원고 1-16 표: 3핀XLR 1실드·2양·3음, TRS 모노 밸런스 T양·R음·S실드",
    },
    {
      id: "sa3-12", area: "결선", points: 6,
      prompt: "노트북의 3.5 mm 스테레오(TRS) 헤드폰 출력을 콘솔의 두 채널(L·R)로 보내려고 합니다. 3.5 mm 플러그 각 단자의 역할을 고르세요.",
      blanks: [
        { kind: "choice", label: "Tip", options: ["왼쪽(L)", "오른쪽(R)", "공통(접지)"], answer: [0] },
        { kind: "choice", label: "Ring", options: ["왼쪽(L)", "오른쪽(R)", "공통(접지)"], answer: [1] },
        { kind: "choice", label: "Sleeve", options: ["왼쪽(L)", "오른쪽(R)", "공통(접지)"], answer: [2] },
      ],
      explanation: "같은 TRS 모양이라도 헤드폰(스테레오)용은 Tip 왼쪽, Ring 오른쪽, Sleeve 공통 귀환이에요. 그래서 L 채널 XLR 2번에는 Tip, R 채널 XLR 2번에는 Ring을 잇고, 두 XLR의 1번(과 언밸런스로 받을 때 3번)은 Sleeve 공통에 이어요. 커넥터 모양만 보고 모노 밸런스로 판단하지 않아요.",
      basis: "원고 1-16: TRS 헤드폰은 T좌·R우·S공통귀환, 커넥터 모양만으로 모노·스테레오를 판정하지 않음",
    },
    {
      id: "sa3-13", area: "전기", points: 6,
      prompt: "공연장 분전반의 3상 4선식 전선을 식별합니다. 한국전기설비규정(KEC)의 색으로 고르세요.",
      blanks: [
        { kind: "choice", label: "L1", options: COLORS, answer: [0] },
        { kind: "choice", label: "L2", options: COLORS, answer: [1] },
        { kind: "choice", label: "L3", options: COLORS, answer: [2] },
        { kind: "choice", label: "N (중성선)", options: COLORS, answer: [3] },
      ],
      explanation: "KEC 121.2 전선 식별: L1 갈색, L2 흑색, L3 회색, N 청색, 보호도체(PE) 녹색-노란색이에요. 예전 표기(R·S·T)와 색이 다르니 현장 표시와 함께 확인해요.",
      basis: "한국전기설비규정 121.2 전선 식별 / 출제기준 3 음향 시스템 설치(전원 계통) · 원고 1-41 전기·소방·피난 안전",
    },
    {
      id: "sa3-14", area: "계산", points: 6, showWork: true,
      prompt: "기온이 15 °C인 공연장에서 메인 스피커보다 17 m 앞에 딜레이 스피커를 놓았습니다. 음속 c = 331.5 + 0.6t (m/s)로 계산할 때, 음속과 딜레이 스피커에 줄 지연시간을 구하세요.",
      blanks: [
        { kind: "number", label: "음속", answer: 340.5, abs: 0.05, unit: "m/s" },
        { kind: "number", label: "지연시간", answer: 49.93, tolerance: 0.01, unit: "ms" },
      ],
      explanation: "c = 331.5 + 0.6 × 15 = 340.5 m/s, 지연시간 t = 17 ÷ 340.5 ≈ 0.04993 s ≈ 49.9 ms예요. 실제 정렬은 같은 관측점에서 측정해 장치 지연까지 맞춰요.",
      basis: "원고 1-3 도달시간 t=r/c, 온도 조건이 주어지면 지정 근사식 사용 / 1-33 메인·필·딜레이",
    },
    {
      id: "sa3-15", area: "계산", points: 5, showWork: true,
      prompt: "점음원 스피커에서 2 m 떨어진 곳의 음압레벨이 94 dB SPL입니다. 자유음장 모델에서 32 m 떨어진 곳의 음압레벨은 몇 dB SPL일까요?",
      blanks: [{ kind: "number", label: "음압레벨", answer: 69.92, abs: 0.2, unit: "dB SPL" }],
      explanation: "ΔL = 20 log₁₀(32/2) = 20 log₁₀16 ≈ 24.08 dB 줄어요. 94 − 24.08 ≈ 69.9 dB SPL이에요. 거리가 2배가 될 때마다 약 6 dB씩, 16배는 2배를 네 번 → 약 24 dB예요.",
      basis: "원고 1-3 ΔL=−20log10(r2/r1), 거리 2배 약 −6.02 dB",
    },
    {
      id: "sa3-16", area: "계산", points: 6,
      prompt: "공칭 임피던스 8 Ω 스피커 4개를 2개씩 직렬로 묶고, 그 두 묶음을 병렬로 연결했습니다. 한 묶음과 전체의 합성 임피던스를 구하세요. (이상 저항 모델)",
      blanks: [
        { kind: "number", label: "직렬 한 묶음", answer: 16, abs: 0, unit: "Ω" },
        { kind: "number", label: "전체", answer: 8, abs: 0, unit: "Ω" },
      ],
      explanation: "직렬은 더해서 8 + 8 = 16 Ω, 같은 16 Ω 두 묶음의 병렬은 16 ÷ 2 = 8 Ω이에요. 스피커 4개를 써도 앰프가 보는 부하는 한 개와 같은 8 Ω이 돼요. 4개를 모두 병렬로 이으면 2 Ω이라 앰프 정격을 확인해야 해요.",
      basis: "원고 1-14 직렬 R합, 같은 R의 n개 병렬 R/n, 8Ω 두 개 직렬 16Ω",
    },
    {
      id: "sa3-17", area: "계산", points: 5, showWork: true,
      prompt: "마이크로 들어오는 직접음과 뒷벽 반사음의 경로 차이가 2 m입니다. 음속을 340 m/s로 할 때, 두 소리가 처음으로 상쇄되는(180° 차이) 주파수를 구하세요.",
      blanks: [{ kind: "number", label: "첫 상쇄 주파수", answer: 85, abs: 0.5, unit: "Hz" }],
      explanation: "시간차 τ = 2 ÷ 340 ≈ 5.88 ms. 위상차 φ = 360fτ가 180°가 되는 첫 주파수는 f = 1/(2τ) = 340/(2 × 2) = 85 Hz예요. 그 홀수 배(255 Hz, 425 Hz…)에서도 패이는 콤필터가 생겨요.",
      basis: "원고 1-5 지연의 순음 위상 φ=360fτ, 동진폭 180° 상쇄 / 1-3 Δt=Δr/c",
    },
  ],
};
