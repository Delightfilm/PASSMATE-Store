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
      id: "sa3-01", area: "청음 — 주파수", points: 2,
      prompt: "스피커에서 순음(사인파)이 나옵니다. 들리는 주파수를 1/3옥타브 표에서 고르세요.",
      audio: { clips: [{ label: "소리", source: { type: "sine", freq: 630 } }] },
      blanks: [{ kind: "choice", label: "주파수", options: sineOptions, answer: [SINE.indexOf(630)] }],
      explanation: "630 Hz 순음이에요. 1 kHz보다 2칸(1/3옥타브 두 칸) 아래로, 사람 목소리의 중심 대역에 가까운 '오—' 소리예요. 1 kHz를 기준음으로 기억하고, 1/3옥타브 한 칸은 약 1.26배라는 감각으로 거리를 재 보세요.",
      basis: "출제기준 2-2 소리를 듣고 분석하기 / 원고 1-2 주파수·주기 / 1/3옥타브 중심주파수(ISO 266 표기)",
    },
    {
      id: "sa3-02", area: "청음 — 주파수", points: 2,
      prompt: "다른 순음이 나옵니다. 들리는 주파수를 1/3옥타브 표에서 고르세요.",
      audio: { clips: [{ label: "소리", source: { type: "sine", freq: 4000 } }] },
      blanks: [{ kind: "choice", label: "주파수", options: sineOptions, answer: [SINE.indexOf(4000)] }],
      explanation: "4 kHz 순음이에요. 1 kHz에서 두 옥타브(2배씩 두 번) 위로, 귀가 가장 예민한 대역이라 같은 레벨이라도 날카롭고 크게 느껴져요.",
      basis: "원고 1-2 주파수 / 1-7 등청감(2~5 kHz 감도 높음)",
    },
    {
      id: "sa3-03", area: "청음 — 주파수", points: 2,
      prompt: "핑크노이즈 원음(A)과 비교해 B에서 크게 올라간 옥타브 대역을 고르세요.",
      audio: { clips: [{ label: "A 원음", source: { type: "pink" } }, { label: "B 변형", source: { type: "pink" }, fx: [{ type: "peak", freq: 250, gain: 12, q: 1.4 }] }] },
      blanks: [{ kind: "choice", label: "올라간 대역", options: octaveOptions, answer: [OCTAVE.indexOf(250)] }],
      explanation: "250 Hz 대역을 약 12 dB 올렸어요. 낮은 중음이 부풀어 '웅웅'거리고 답답하게 들려요. 핑크노이즈는 옥타브마다 에너지가 같아 대역 변화를 비교하기 좋아요.",
      basis: "원고 1-23 EQ·필터·대역폭(벨형 PEQ) / 1-34 측정(핑크노이즈)",
    },
    {
      id: "sa3-04", area: "청음 — 주파수", points: 2,
      prompt: "음악 원음(A)과 비교해 B에서 올라간 옥타브 대역을 고르세요.",
      audio: { clips: [{ label: "A 원음", source: { type: "music" } }, { label: "B 변형", source: { type: "music" }, fx: [{ type: "peak", freq: 4000, gain: 12, q: 1.4 }] }] },
      blanks: [{ kind: "choice", label: "올라간 대역", options: octaveOptions, answer: [OCTAVE.indexOf(4000)] }],
      explanation: "4 kHz 대역을 올렸어요. 하이햇·멜로디의 윤곽이 쏘듯이 도드라지고 귀가 피로해져요. 음악에서는 악기별로 그 대역에 해당하는 성분이 함께 커지는 것을 찾아요.",
      basis: "원고 1-23 EQ / 1-7 등청감",
    },
    {
      id: "sa3-05", area: "청음 — 효과·문제", points: 2,
      prompt: "원음(A)과 비교해 B에 걸린 효과를 모두 고르세요.",
      audio: { clips: [{ label: "A 원음", source: { type: "pluck" } }, { label: "B 효과", source: { type: "pluck" }, fx: [{ type: "delay", ms: 375, feedback: 0.45 }, { type: "tremolo" }] }] },
      blanks: [{ kind: "choice", label: "걸린 효과", options: EFFECTS, answer: [EFFECTS.indexOf("딜레이"), EFFECTS.indexOf("트레몰로")], multi: true }],
      explanation: "딜레이와 트레몰로가 함께 걸렸어요. 음이 일정한 간격으로 되풀이되는 것은 딜레이, 음량이 빠르게 출렁이는 것(음높이는 그대로)은 트레몰로예요. 음높이가 출렁이면 비브라토예요.",
      basis: "원고 1-25 리버브·딜레이·센드·인서트(딜레이=설정 시간 뒤 반복) / 출제기준 4-2 음향효과기의 운용",
    },
    {
      id: "sa3-06", area: "청음 — 효과·문제", points: 2,
      prompt: "원음(A)과 비교해 B에 걸린 효과를 고르세요.",
      audio: { clips: [{ label: "A 원음", source: { type: "music" } }, { label: "B 효과", source: { type: "music" }, fx: [{ type: "flanger" }] }] },
      blanks: [{ kind: "choice", label: "걸린 효과", options: EFFECTS, answer: [EFFECTS.indexOf("플랜저")] }],
      explanation: "플랜저예요. 아주 짧고 계속 변하는 지연을 원음과 섞어 패인 대역(콤필터)이 위아래로 움직이며 '쉬익' 하는 금속성 울림이 나요. 지연이 더 길고 여러 갈래면 코러스, 올패스 필터로 몇 개의 패인 곳만 움직이면 페이저예요.",
      basis: "원고 1-25 코러스·플랜저(변조 지연과 혼합, 플랜저는 짧고 변하는 지연의 간섭)",
    },
    {
      id: "sa3-07", area: "청음 — 효과·문제", points: 2,
      prompt: "정상 소리(A)와 비교해 B에서 생긴 문제를 고르세요.",
      audio: { clips: [{ label: "A 정상", source: { type: "pluck" } }, { label: "B 문제", source: { type: "pluck" }, fx: [{ type: "hum" }] }] },
      blanks: [{ kind: "choice", label: "문제", options: PROBLEMS, answer: [PROBLEMS.indexOf("험")] }],
      explanation: "험이에요. 전원 주파수(국내 60 Hz)와 낮은 배음이 '웅—' 하고 계속 깔려요. 접지 루프 등이 원인일 수 있는데, 보호접지를 임의로 떼어 해결하면 안 되고 밸런스 연결·제조사가 마련한 그라운드 리프트 등을 확인해요. 고조파가 많아 '지지직' 거칠면 버즈예요.",
      basis: "원고 1-16 기준레벨·밸런스·단자(보호접지 보존, ground lift 구분) / 1-36 장애 분리",
    },
    {
      id: "sa3-08", area: "청음 — 효과·문제", points: 2,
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
      id: "sa3-09", area: "청음 — 효과·문제", points: 2,
      prompt: "헤드폰으로 들어 보세요. 정상(A)과 비교해 B에서 생긴 문제를 고르세요.",
      audio: { clips: [{ label: "A 정상", source: { type: "music" } }, { label: "B 문제", source: { type: "music" }, fx: [{ type: "polarity" }] }] },
      blanks: [{ kind: "choice", label: "문제", options: PROBLEMS, answer: [PROBLEMS.indexOf("역상")] }],
      explanation: "한쪽 채널만 극성이 뒤집힌 역상이에요. 헤드폰에서는 가운데 있던 소리가 흐려지고 머릿속이 빈 듯 퍼지며, 스피커로 합쳐 들으면 저음이 빠져요. 케이블의 2·3번 핀이 바뀐 결선이나 극성 설정을 확인해요.",
      basis: "원고 1-5 합산·위상·극성(극성 반전은 신호 부호를 뒤집음) / 1-16 XLR 핀맵",
    },
    {
      id: "sa3-10", area: "청음 — 효과·문제", points: 2,
      prompt: "같은 음악을 두 스피커로 재생했습니다. 정상(A)과 비교해 스피커 B의 문제를 고르세요.",
      audio: { clips: [{ label: "A 정상", source: { type: "music" } }, { label: "B 문제", source: { type: "music" }, fx: [{ type: "driver" }] }] },
      blanks: [{ kind: "choice", label: "문제", options: PROBLEMS, answer: [PROBLEMS.indexOf("고음 드라이버 손상")] }],
      explanation: "고음 드라이버(트위터·컴프레션 드라이버)가 손상돼 고음 쪽이 찌그러져 거칠게 깨지고 가늘어졌어요. 고음이 깨끗하게 깎이기만 하면 하이컷 EQ, 저음이 떨리며 찌그러지면 우퍼 손상이에요. 스피커 하나만 그렇다면 유닛 고장이나 크로스오버·앰프 채널을 의심해요.",
      basis: "원고 1-30 스피커 유닛 / 1-31 크로스오버·대역 / 1-36 장애 분리",
    },
    {
      id: "sa3-11", area: "결선", points: 3,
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
      id: "sa3-12", area: "결선", points: 2,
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
      id: "sa3-13", area: "전기", points: 2,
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
      id: "sa3-14", area: "계산", points: 4, showWork: true,
      prompt: "기온이 15 °C인 공연장에서 메인 스피커보다 17 m 앞에 딜레이 스피커를 놓았습니다. 음속 c = 331.5 + 0.6t (m/s)로 계산할 때, 음속과 딜레이 스피커에 줄 지연시간을 구하세요.",
      blanks: [
        { kind: "number", label: "음속", answer: 340.5, abs: 0.05, unit: "m/s" },
        { kind: "number", label: "지연시간", answer: 49.93, tolerance: 0.01, unit: "ms" },
      ],
      explanation: "c = 331.5 + 0.6 × 15 = 340.5 m/s, 지연시간 t = 17 ÷ 340.5 ≈ 0.04993 s ≈ 49.9 ms예요. 실제 정렬은 같은 관측점에서 측정해 장치 지연까지 맞춰요.",
      basis: "원고 1-3 도달시간 t=r/c, 온도 조건이 주어지면 지정 근사식 사용 / 1-33 메인·필·딜레이",
    },
    {
      id: "sa3-15", area: "계산", points: 4, showWork: true,
      prompt: "점음원 스피커에서 2 m 떨어진 곳의 음압레벨이 94 dB SPL입니다. 자유음장 모델에서 32 m 떨어진 곳의 음압레벨은 몇 dB SPL일까요?",
      blanks: [{ kind: "number", label: "음압레벨", answer: 69.92, abs: 0.2, unit: "dB SPL" }],
      explanation: "ΔL = 20 log₁₀(32/2) = 20 log₁₀16 ≈ 24.08 dB 줄어요. 94 − 24.08 ≈ 69.9 dB SPL이에요. 거리가 2배가 될 때마다 약 6 dB씩, 16배는 2배를 네 번 → 약 24 dB예요.",
      basis: "원고 1-3 ΔL=−20log10(r2/r1), 거리 2배 약 −6.02 dB",
    },
    {
      id: "sa3-16", area: "계산", points: 4,
      prompt: "공칭 임피던스 8 Ω 스피커 4개를 2개씩 직렬로 묶고, 그 두 묶음을 병렬로 연결했습니다. 한 묶음과 전체의 합성 임피던스를 구하세요. (이상 저항 모델)",
      blanks: [
        { kind: "number", label: "직렬 한 묶음", answer: 16, abs: 0, unit: "Ω" },
        { kind: "number", label: "전체", answer: 8, abs: 0, unit: "Ω" },
      ],
      explanation: "직렬은 더해서 8 + 8 = 16 Ω, 같은 16 Ω 두 묶음의 병렬은 16 ÷ 2 = 8 Ω이에요. 스피커 4개를 써도 앰프가 보는 부하는 한 개와 같은 8 Ω이 돼요. 4개를 모두 병렬로 이으면 2 Ω이라 앰프 정격을 확인해야 해요.",
      basis: "원고 1-14 직렬 R합, 같은 R의 n개 병렬 R/n, 8Ω 두 개 직렬 16Ω",
    },
    {
      id: "sa3-17", area: "계산", points: 4, showWork: true,
      prompt: "마이크로 들어오는 직접음과 뒷벽 반사음의 경로 차이가 2 m입니다. 음속을 340 m/s로 할 때, 두 소리가 처음으로 상쇄되는(180° 차이) 주파수를 구하세요.",
      blanks: [{ kind: "number", label: "첫 상쇄 주파수", answer: 85, abs: 0.5, unit: "Hz" }],
      explanation: "시간차 τ = 2 ÷ 340 ≈ 5.88 ms. 위상차 φ = 360fτ가 180°가 되는 첫 주파수는 f = 1/(2τ) = 340/(2 × 2) = 85 Hz예요. 그 홀수 배(255 Hz, 425 Hz…)에서도 패이는 콤필터가 생겨요.",
      basis: "원고 1-5 지연의 순음 위상 φ=360fτ, 동진폭 180° 상쇄 / 1-3 Δt=Δr/c",
    },
    {
      id: "sa3-18", area: "청음 — 효과·문제", points: 2,
      prompt: "원음(A)과 비교해 B에 적용된 처리를 고르고, 이 처리를 가리키는 필터 이름을 고르세요.",
      audio: { clips: [{ label: "A 원음", source: { type: "music" } }, { label: "B 처리", source: { type: "music" }, fx: [{ type: "hpf", freq: 400 }] }] },
      blanks: [
        { kind: "choice", label: "처리", options: PROBLEMS, answer: [PROBLEMS.indexOf("로우컷")] },
        { kind: "choice", label: "필터 이름", options: ["LPF", "셸빙", "HPF", "올패스"], answer: [2] },
      ],
      explanation: "낮은 대역이 깎여 소리가 가볍고 얇아졌어요. 낮은 쪽을 감쇠하고 높은 쪽을 통과시키는 HPF(로우컷)예요. 필터 이름은 '통과하는 쪽'으로 읽어서, HPF는 높은 쪽 통과·LPF는 낮은 쪽 통과예요. HPF를 고역을 없애는 필터로 읽지 않아요.",
      basis: "official-stage-audio-3 CORE 1-23 표(HPF·LPF 통과하는 쪽으로 이름 읽기, HPF 적용=저역 불필요 성분 감쇠)",
    },
    {
      id: "sa3-19", area: "청음 — 효과·문제", points: 2,
      prompt: "원음(A)과 비교해 B에 걸린 효과를 고르세요. 이어서 이 효과의 Pre-delay를 늘리면 무엇이 바뀌는지 고르세요.",
      audio: { clips: [{ label: "A 원음", source: { type: "pluck" } }, { label: "B 효과", source: { type: "pluck" }, fx: [{ type: "reverb", seconds: 2.5 }] }] },
      blanks: [
        { kind: "choice", label: "걸린 효과", options: EFFECTS, answer: [EFFECTS.indexOf("리버브")] },
        { kind: "choice", label: "Pre-delay를 늘리면", options: ["잔향이 사라지는 데 걸리는 전체 감쇠시간", "원음과 효과가 시작되는 사이의 간격", "효과음의 반복 횟수", "원음의 음높이"], answer: [1] },
      ],
      explanation: "반사가 촘촘히 겹치며 서서히 사라지는 꼬리가 붙었으니 리버브예요. Pre-delay는 원음과 효과가 시작되는 사이의 간격을 바꾸는 값이라, 잔향 감쇠시간이 길어지는 것과는 별개예요. 일정한 간격으로 또렷하게 되풀이되면 딜레이예요.",
      basis: "official-stage-audio-3 CORE 1-25 표(리버브=반사 밀도·감쇠·공간 인상, Pre-delay와 잔향 감쇠시간은 별개, Pre-delay 증가=원음과 효과 시작 사이 간격 변화)",
    },
    {
      id: "sa3-20", area: "청음 — 효과·문제", points: 2,
      prompt: "무선마이크로 받은 소리입니다. 정상(A)과 비교해 B에서 생긴 문제를 고르고, 배우가 무대의 특정 위치에 설 때만 이 증상이 난다면 먼저 확인할 것을 고르세요.",
      audio: { clips: [{ label: "A 정상", source: { type: "music" } }, { label: "B 문제", source: { type: "music" }, fx: [{ type: "dropout" }] }] },
      blanks: [
        { kind: "choice", label: "문제", options: PROBLEMS, answer: [PROBLEMS.indexOf("RF 드롭아웃")] },
        { kind: "choice", label: "먼저 확인할 것", options: ["콘솔 채널 EQ", "리버브 리턴 레벨", "안테나 시야·다중경로·간섭", "스피커 극성"], answer: [2] },
      ],
      explanation: "소리가 순간순간 끊기는 RF 드롭아웃이에요. 특정 위치에서만 끊기면 안테나 시야, 반사 전파가 다른 경로로 들어오는 다중경로, 외부 간섭을 확인해요. 주파수나 배터리 하나만 원인으로 고정하지 않고, RF(전파) 상태와 AF(소리) 상태를 따로 봐요.",
      basis: "official-stage-audio-3 CORE 1-20 표(다중경로=위치에 따른 강약·드롭아웃, 특정 위치 끊김→안테나 시야·다중경로·간섭 확인, RF·AF 구분)",
    },
    {
      id: "sa3-21", area: "계산", points: 4, showWork: true,
      prompt: "다음 레벨 변화를 구하세요. (1) 전력이 2배가 될 때, (2) 같은 조건에서 음압이 2배가 될 때, (3) 공기 중 실효 음압이 2 Pa일 때의 음압레벨 (기준 20 μPa)",
      blanks: [
        { kind: "number", label: "전력 2배", answer: 3.01, abs: 0.05, unit: "dB" },
        { kind: "number", label: "음압 2배", answer: 6.02, abs: 0.05, unit: "dB" },
        { kind: "number", label: "2 Pa의 음압레벨", answer: 100, abs: 0.2, unit: "dB SPL" },
      ],
      explanation: "전력은 10log: 10 log₁₀2 ≈ 3.01 dB. 음압은 진폭이라 20log: 20 log₁₀2 ≈ 6.02 dB. 2 Pa는 20 log₁₀(2 ÷ 0.00002) = 20 log₁₀100000 = 100 dB SPL이에요(1 Pa ≈ 94 dB SPL에 6 dB를 더한 값과 같아요). 음압 2배를 전력식 3 dB로 계산하지 않아요.",
      basis: "official-stage-audio-3 CORE 1-4 표(전력 10log·진폭 20log, Lp=20log(prms/20μPa), 전력2배 약3.01·음압2배 약6.02, 1Pa 약94dB SPL)",
    },
    {
      id: "sa3-22", area: "계산", points: 4, showWork: true,
      prompt: "피크가 2 V인 이상 정현파가 있습니다. (1) 실효값(RMS)과 (2) 크레스트 팩터를 구하세요. (3) 같은 지점의 최대 허용레벨이 +24 dBu, 운용 기준레벨이 +4 dBu라면 헤드룸은 몇 dB일까요?",
      blanks: [
        { kind: "number", label: "RMS", answer: 1.414, tolerance: 0.01, unit: "V" },
        { kind: "number", label: "크레스트 팩터", answer: 3.01, abs: 0.05, unit: "dB" },
        { kind: "number", label: "헤드룸", answer: 20, abs: 0, unit: "dB" },
      ],
      explanation: "정현파는 RMS = peak/√2 = 2 ÷ 1.414 ≈ 1.414 V. 크레스트 팩터 = 20 log₁₀(peak/RMS) = 20 log₁₀√2 ≈ 3.01 dB. 헤드룸 = 최대 − 운용 = 24 − 4 = 20 dB예요. √2 관계는 정현파에만 쓰고, 음악 신호에 그대로 적용하지 않아요.",
      basis: "official-stage-audio-3 CORE 1-6 표(정현파 RMS=peak/√2, 크레스트=20log(peak/RMS) 피크1 정현파 약3.01dB, 헤드룸=최대−운용, +24/+4dBu→20dB)",
    },
    {
      id: "sa3-23", area: "계산", points: 4, showWork: true,
      prompt: "부피 200 m³인 연습실의 벽 40 m²는 흡음률 0.25, 나머지 60 m²는 흡음률 0.5입니다(같은 대역 기준). 등가흡음면적과 평균 흡음률, Sabine 근사식 잔향시간을 구하세요.",
      blanks: [
        { kind: "number", label: "등가흡음면적 A", answer: 40, abs: 0.1, unit: "m²" },
        { kind: "number", label: "평균 흡음률", answer: 0.4, abs: 0.005 },
        { kind: "number", label: "잔향시간 T", answer: 0.805, tolerance: 0.01, unit: "s" },
      ],
      explanation: "A = ΣSα = 40 × 0.25 + 60 × 0.5 = 10 + 30 = 40 m². 평균 흡음률 = 40 ÷ (40 + 60) = 0.4로, 흡음률의 단순 평균 0.375와 달라요. T ≈ 0.161V/A = 0.161 × 200 ÷ 40 ≈ 0.805 s예요. 0.161은 m³·m² 단위를 전제로 한 근사계수예요.",
      basis: "official-stage-audio-3 CORE 1-10 표·예제(A=ΣSiαi, 40m²α0.25+60m²α0.5→A40m²·ᾱ0.4, 단순평균0.375와 다름) / 1-11 표(Sabine T≈0.161V/A, V m³·A m²)",
    },
    {
      id: "sa3-24", area: "계산", points: 4, showWork: true,
      prompt: "감도가 10 mV/Pa인 마이크에 실효 음압 0.2 Pa가 들어옵니다. 출력 전압(mVrms)과, 이 마이크의 감도를 dBV/Pa로 나타낸 값을 구하세요. (선형·정한 부하 가정)",
      blanks: [
        { kind: "number", label: "출력 전압", answer: 2, abs: 0.01, unit: "mVrms" },
        { kind: "number", label: "감도", answer: -40, abs: 0.1, unit: "dBV/Pa" },
      ],
      explanation: "출력 = 감도 × 음압 = 10 mV/Pa × 0.2 Pa = 2 mVrms. 감도 10 mV/Pa = 0.01 V/Pa이므로 20 log₁₀(0.01 ÷ 1 V) = −40 dBV/Pa예요. 감도 시험의 기준 음압 1 Pa는 약 94 dB SPL이에요.",
      basis: "official-stage-audio-3 CORE 1-17 표·예제(감도10mV/Pa·입력0.2Pa→출력2mVrms·−40dBV/Pa, 1Pa 약94dB SPL)",
    },
    {
      id: "sa3-25", area: "계산", points: 4, showWork: true,
      prompt: "보컬과 마이크 거리가 0.3 m입니다. (1) 3:1 배치 지침에 따른 다른 마이크와의 최소 간격을 구하고, (2) 같은 음원에서 두 마이크까지의 경로 차가 0.68 m일 때 도착 시간 차를 구하세요. (음속 340 m/s)",
      blanks: [
        { kind: "number", label: "마이크 간 최소 거리", answer: 0.9, abs: 0.01, unit: "m" },
        { kind: "number", label: "도착 시간 차", answer: 2, abs: 0.02, unit: "ms" },
      ],
      explanation: "3:1 지침은 마이크 간 거리를 음원-마이크 거리의 3배 이상으로 두는 것이라 0.3 × 3 = 0.9 m 이상이에요. 도착 차는 0.68 ÷ 340 = 0.002 s = 2 ms예요. 3:1은 간섭을 줄이는 지침이지 모든 배치의 보증이 아니고, 장치 처리 지연은 따로 더해요.",
      basis: "official-stage-audio-3 CORE 1-18 표·예제(3:1 지침 마이크간≥3배, 0.2m→0.6m, 경로차0.34m·c340→1ms, 보증 아님·처리지연 별도)",
    },
    {
      id: "sa3-26", area: "계산", points: 4, showWork: true,
      prompt: "MS 방식에서 Mid 신호가 0.8, Side 신호가 0.2입니다(이상 행렬·같은 스케일). 디코딩한 L·R 값과, L과 R을 모노로 합친 값을 구하세요.",
      blanks: [
        { kind: "number", label: "L", answer: 1.0, abs: 0.005 },
        { kind: "number", label: "R", answer: 0.6, abs: 0.005 },
        { kind: "number", label: "L+R", answer: 1.6, abs: 0.005 },
      ],
      explanation: "L = M + S = 0.8 + 0.2 = 1.0, R = M − S = 0.8 − 0.2 = 0.6이에요. 모노로 합치면 L + R = 2M = 1.6이 되어 Side 성분은 이상적으로 상쇄돼요. Side의 극성·게인·채널 대응이 틀리면 좌우가 바뀌거나 폭이 달라져요.",
      basis: "official-stage-audio-3 CORE 1-19 표·예제(MS L=M+S·R=M−S, M1·S0.3→L1.3·R0.7, L+R=2M, Side 극성·게인 확인)",
    },
    {
      id: "sa3-27", area: "계산", points: 4, showWork: true,
      prompt: "컴프레서의 Threshold가 −20 dB, Ratio가 3:1입니다. 입력이 −8 dB일 때 정적 출력과 게인 감소량을 구하세요. (hard knee, 메이크업 0, 같은 기준)",
      blanks: [
        { kind: "number", label: "출력", answer: -16, abs: 0.05, unit: "dB" },
        { kind: "number", label: "게인 감소", answer: 8, abs: 0.05, unit: "dB" },
      ],
      explanation: "출력 = T + (입력 − T)/R = −20 + (−8 + 20) ÷ 3 = −20 + 4 = −16 dB. 게인 감소는 입력 −8과 출력 −16의 차인 8 dB예요. Ratio는 기준 위 증가량의 관계라서 전체 신호를 1/3로 만든다는 뜻이 아니고, 기준 아래 입력에는 이 식을 쓰지 않아요.",
      basis: "official-stage-audio-3 CORE 1-24 표·예제(출력=T+(입력−T)/R, T−24·입력−8·4:1→−20·감소12, 기준 아래에 무조건 적용 안 함)",
    },
    {
      id: "sa3-28", area: "계산", points: 3, showWork: true,
      prompt: "곡의 빠르기가 120 BPM(4분음표 기준)입니다. 딜레이 시간을 박자에 맞추려 할 때 4분음표·8분음표·점8분음표의 길이를 ms로 구하세요.",
      blanks: [
        { kind: "number", label: "4분음표", answer: 500, abs: 0.5, unit: "ms" },
        { kind: "number", label: "8분음표", answer: 250, abs: 0.5, unit: "ms" },
        { kind: "number", label: "점8분음표", answer: 375, abs: 0.5, unit: "ms" },
      ],
      explanation: "4분음표 = 60000 ÷ 120 = 500 ms, 8분음표는 그 절반인 250 ms, 점8분음표는 8분음표의 1.5배인 375 ms예요. 기준 음표가 무엇인지 먼저 확인해요.",
      basis: "official-stage-audio-3 CORE 1-25 예제(60000/BPM, 100BPM 4분음표600ms·8분300·점8분450) / 1-49(기준 음표 명시 후 BPM 환산)",
    },
    {
      id: "sa3-29", area: "계산", points: 4, showWork: true,
      prompt: "표본화 주파수 48 kHz로 녹음합니다. (1) 나이퀴스트 경계 주파수와 (2) 입력 대역 제한 없이 30 kHz 순음을 표본화했을 때 첫 대역으로 접혀 보이는 주파수를 구하세요. (이상 계산)",
      blanks: [
        { kind: "number", label: "나이퀴스트 경계", answer: 24, abs: 0.01, unit: "kHz" },
        { kind: "number", label: "접힌 주파수", answer: 18, abs: 0.01, unit: "kHz" },
      ],
      explanation: "나이퀴스트 경계는 fs/2 = 48 ÷ 2 = 24 kHz예요. 30 kHz는 경계를 넘으므로 fs와의 차 48 − 30 = 18 kHz로 접혀요(앨리어싱). 이미 접힌 성분은 원래 고주파와 구분하기 어려워서 ADC 앞에서 대역을 제한해야 해요.",
      basis: "official-stage-audio-3 CORE 1-27 표·예제(나이퀴스트=fs/2, fs48kHz·28kHz→20kHz, 50kHz→2kHz, 변환 전 대역 제한)",
    },
    {
      id: "sa3-30", area: "계산", points: 4, showWork: true,
      prompt: "48 kHz·24비트(packed, 채널당 3바이트)·2채널 PCM으로 60초를 녹음합니다. 초당 바이트 수와 원시 데이터 크기(MB, 1 MB = 10⁶ B, 헤더 제외)를 구하세요.",
      blanks: [
        { kind: "number", label: "바이트율", answer: 288000, tolerance: 0.001, unit: "B/s" },
        { kind: "number", label: "크기", answer: 17.28, tolerance: 0.005, unit: "MB" },
      ],
      explanation: "비트율 = 48000 × 24 × 2 = 2,304,000 bit/s, 바이트로 ÷8 하면 288,000 B/s예요. 60초면 288,000 × 60 = 17,280,000 B = 17.28 MB예요. MiB(2²⁰ B)와 MB(10⁶ B)를 구분하고, 압축·헤더는 따로예요.",
      basis: "official-stage-audio-3 CORE 1-28 표·예제(PCM 비트율=fs×채널×저장비트, 48kHz·packed24bit·2ch→288000B/s, 1MB=10^6B·1MiB=2^20B, 헤더 제외)",
    },
    {
      id: "sa3-31", area: "계산", points: 4, showWork: true,
      prompt: "감도 90 dB(1 W/1 m)인 스피커에 10 W를 넣었습니다. 이상 모델에서 1 m 음압레벨과, 자유음장 원거리 점음원 조건에서 2 m 떨어진 곳의 음압레벨을 구하세요.",
      blanks: [
        { kind: "number", label: "1 m", answer: 100, abs: 0.1, unit: "dB SPL" },
        { kind: "number", label: "2 m", answer: 93.98, abs: 0.1, unit: "dB SPL" },
      ],
      explanation: "레벨 = 감도 + 10 log₁₀P = 90 + 10 log₁₀10 = 100 dB SPL(1 m). 거리 2배는 20 log₁₀2 ≈ 6.02 dB 감소라 약 93.98 dB SPL이에요. 열 압축·리미터·환경은 빠진 이상값이라 실제 최대 SPL 보증이 아니에요.",
      basis: "official-stage-audio-3 CORE 1-32 표·예제(감도93dB@1W/1m·10W→103dB, 거리2배→약96.98dB, 열압축·제한 제외) / 1-3 거리 2배 약−6.02dB",
    },
    {
      id: "sa3-32", area: "전기", points: 4, showWork: true,
      prompt: "R = 6 Ω, XL = 8 Ω, XC = 0 Ω인 직렬 회로에 20 Vrms 정현파를 걸었습니다. 임피던스 크기, 역률, 전류, 피상전력, 유효전력을 구하세요.",
      blanks: [
        { kind: "number", label: "|Z|", answer: 10, abs: 0.05, unit: "Ω" },
        { kind: "number", label: "역률", answer: 0.6, abs: 0.005 },
        { kind: "number", label: "전류", answer: 2, abs: 0.01, unit: "Arms" },
        { kind: "number", label: "피상전력", answer: 40, abs: 0.1, unit: "VA" },
        { kind: "number", label: "유효전력", answer: 24, abs: 0.1, unit: "W" },
      ],
      explanation: "|Z| = √(6² + 8²) = 10 Ω, 역률 = R/|Z| = 0.6이에요. I = 20 ÷ 10 = 2 Arms, S = 20 × 2 = 40 VA, P = S × 역률 = 24 W예요. VA를 그대로 W로 읽지 않아요.",
      basis: "official-stage-audio-3 CORE 1-15 표·예제(|Z|=√[R²+(XL−XC)²], R6·XL8→10Ω·역률0.6, 20Vrms→2Arms·40VA·24W)",
    },
    {
      id: "sa3-33", area: "결선", points: 2,
      prompt: "채널 하나를 무대 모니터(AUX)와 리버브로 보냅니다. 운용에 유리한 전송 지점을 각각 고르세요.",
      blanks: [
        { kind: "choice", label: "모니터 AUX", options: ["pre-fader", "post-fader"], answer: [0] },
        { kind: "choice", label: "리버브 send", options: ["pre-fader", "post-fader"], answer: [1] },
      ],
      explanation: "모니터는 객석 페이더를 움직여도 출연자 믹스가 흔들리지 않도록 페이더 앞(pre-fader)에서 보내는 것이 유리할 수 있어요. 리버브는 페이더 뒤(post-fader)에서 보내야 원음과 효과 양의 관계가 유지돼요. 다만 뮤트·EQ·DCA 연동은 제품 설정마다 달라 실제 탭을 확인해요.",
      basis: "official-stage-audio-3 CORE 1-22 표(독립 모니터 믹스 pre 유리, 리버브 send post로 원음·효과 관계 유지, 뮤트·EQ·DCA 연동 별도)",
    },
    {
      id: "sa3-34", area: "전기", points: 2,
      prompt: "화재의 종류를 나타내는 기호와 화재 대상을 짝지으세요.",
      blanks: [
        { kind: "choice", label: "A", options: ["일반화재", "유류화재", "전기화재", "주방화재", "금속화재"], answer: [0] },
        { kind: "choice", label: "B", options: ["일반화재", "유류화재", "전기화재", "주방화재", "금속화재"], answer: [1] },
        { kind: "choice", label: "C", options: ["일반화재", "유류화재", "전기화재", "주방화재", "금속화재"], answer: [2] },
        { kind: "choice", label: "K", options: ["일반화재", "유류화재", "전기화재", "주방화재", "금속화재"], answer: [3] },
      ],
      explanation: "A 일반, B 유류, C 전기, K 주방, D 금속화재예요. 화재 종류에 적응하는 소화기를 쓰고, 모든 가연물에 같은 소화 수단을 강제하지 않아요. 급박한 위험이면 정상 운용보다 중지·대피·보고가 먼저예요.",
      basis: "official-stage-audio-3 CORE 1-41 예제표(A·B·C 일반·유류·전기, K·D 주방·금속, 국내 기술기준의 분류·소화기 적응성)",
    },
  ],
};
