import type { WrittenSet } from "../written-types";

/**
 * 무대기계 1급 실기 연습 (과목: 무대기계 Ⅰ·Ⅱ·Ⅲ, 약 120분, 100점 만점 60점 이상)
 * 근거: 국립극장 2026년도 실기 출제기준(무대기계: 무대장치와 소통·무대기술공학·평면장치·무대장치 연결·
 *       로프와 와이어로프·상부/하부무대 전환장치·무대전기)과 2026년 실기 공지 장비(위험성 평가서·토크렌치·
 *       컨트롤 판넬의 점검 및 구성요소 등), passmate-store-pdf/_production/jobs/official-stage-machinery-1/draft
 *       원고(사실 검수 완료본)와 하위 급수 원고.
 * 1급은 하중 계획·구동 선정·간섭 검토·제어 판단과 위험성평가·전환 계획(스스로 채점하는 서술형)을 묻도록
 * 구성했다. 실제 문항 형식은 공개되지 않아 출제기준만을 바탕으로 만들었고, 장면은 모두 PASSMATE가 직접 그린 SVG다.
 * 공중 연기(플라잉) 장치의 운용 절차·추 적재 순서·허용 편차 같은 수치는 원고에 없어 만들지 않았다.
 */

const FONT = `font-family="Malgun Gothic, Noto Sans KR, sans-serif"`;
const OPEN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>`;
const BG = `<rect width="640" height="400" fill="#ffffff"/><rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>`;
const NAVY = "#1e3a5f";
const BLUE = "#2563eb";
const LB = "#dbeafe";
const G1 = "#94a3b8";
const G2 = "#e2e8f0";
const AMB = "#f59e0b";
const f = (n: number) => n.toFixed(1);
const rad = (deg: number) => (deg * Math.PI) / 180;

const title = (t: string) => `<text x="34" y="46" font-size="18" font-weight="700" fill="${NAVY}">${t}</text>`;
function badge(x: number, y: number, t: string) {
  return `<circle cx="${x}" cy="${y}" r="15" fill="${NAVY}"/><text x="${x}" y="${y + 6}" font-size="16" font-weight="700" fill="#ffffff" text-anchor="middle">${t}</text>`;
}
function rope(d: string, w = 9) {
  return `<path d="${d}" fill="none" stroke="${NAVY}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${G1}" stroke-width="${w - 4}" stroke-linecap="round" stroke-linejoin="round"/>`;
}
const label = (x: number, y: number, t: string, size = 14, anchor = "middle") =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${NAVY}" text-anchor="${anchor}">${t}</text>`;

/* ───────────── 03 비대칭 두 다리 슬링 ───────────── */
const SL_W = 3000;
const SL_H = 1.5; // 훅 높이(m)
const SL_A = 60; // 왼쪽 다리 수평각
const SL_B = 45; // 오른쪽 다리 수평각
const SL_PX = 100; // 1 m = 100 px
const SCENE_SLING = (() => {
  const hx = 300;
  const hy = 110;
  const y = hy + SL_H * SL_PX;
  const ax = hx - (SL_H / Math.tan(rad(SL_A))) * SL_PX;
  const bx = hx + (SL_H / Math.tan(rad(SL_B))) * SL_PX;
  let s = `${OPEN}${BG}${title("무게중심이 치우친 장치 들기")}`;
  s += `<path d="M${hx} ${hy - 4} L${hx} ${hy - 40}" stroke="${NAVY}" stroke-width="6"/><path d="M${hx - 14} ${hy - 8} Q${hx - 14} ${hy + 12} ${hx} ${hy + 12} Q${hx + 16} ${hy + 12} ${hx + 16} ${hy - 4}" fill="none" stroke="${NAVY}" stroke-width="6"/>`;
  s += rope(`M${f(ax)} ${y} L${hx} ${hy + 8} L${f(bx)} ${y}`, 8);
  s += `<rect x="170" y="${y}" width="330" height="64" rx="6" fill="${LB}" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<text x="420" y="${y + 40}" font-size="17" font-weight="700" fill="${NAVY}" text-anchor="middle">W = ${SL_W} N</text>`;
  s += `<circle cx="${f(ax)}" cy="${y}" r="6" fill="${NAVY}"/><circle cx="${f(bx)}" cy="${y}" r="6" fill="${NAVY}"/>`;
  // 무게중심 표시 (훅 바로 아래)
  s += `<line x1="${hx}" y1="${hy + 14}" x2="${hx}" y2="${y + 32}" stroke="${G1}" stroke-width="1.5" stroke-dasharray="5 4"/>`;
  s += `<circle cx="${hx}" cy="${y + 32}" r="9" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/><path d="M${hx} ${y + 23} A9 9 0 0 1 ${hx + 9} ${y + 32} L${hx} ${y + 32} Z" fill="${NAVY}"/><path d="M${hx} ${y + 41} A9 9 0 0 1 ${hx - 9} ${y + 32} L${hx} ${y + 32} Z" fill="${NAVY}"/>`;
  s += label(hx - 14, y + 56, "무게중심", 12, "end");
  // 각도
  const r = 42;
  s += `<line x1="${f(ax)}" y1="${y}" x2="${f(ax + 80)}" y2="${y}" stroke="${G1}" stroke-width="2" stroke-dasharray="6 4"/>`;
  s += `<path d="M${f(ax + r)} ${y} A ${r} ${r} 0 0 0 ${f(ax + r * Math.cos(rad(SL_A)))} ${f(y - r * Math.sin(rad(SL_A)))}" fill="none" stroke="${BLUE}" stroke-width="2.5"/><text x="${f(ax + 46)}" y="${y - 12}" font-size="16" font-weight="700" fill="${BLUE}">${SL_A}°</text>`;
  s += `<line x1="${f(bx)}" y1="${y}" x2="${f(bx - 80)}" y2="${y}" stroke="${G1}" stroke-width="2" stroke-dasharray="6 4"/>`;
  s += `<path d="M${f(bx - r)} ${y} A ${r} ${r} 0 0 1 ${f(bx - r * Math.cos(rad(SL_B)))} ${f(y - r * Math.sin(rad(SL_B)))}" fill="none" stroke="${BLUE}" stroke-width="2.5"/><text x="${f(bx - 74)}" y="${y - 12}" font-size="16" font-weight="700" fill="${BLUE}">${SL_B}°</text>`;
  // 높이 치수
  s += `<line x1="540" y1="${hy + 8}" x2="540" y2="${y}" stroke="${NAVY}" stroke-width="1.5"/><line x1="530" y1="${hy + 8}" x2="550" y2="${hy + 8}" stroke="${NAVY}" stroke-width="1.5"/><line x1="530" y1="${y}" x2="550" y2="${y}" stroke="${NAVY}" stroke-width="1.5"/>`;
  s += `<line x1="${hx + 18}" y1="${hy + 8}" x2="528" y2="${hy + 8}" stroke="${G1}" stroke-width="1" stroke-dasharray="3 3"/>`;
  s += label(558, (hy + y) / 2 + 5, `${SL_H} m`, 15, "start");
  s += label(470, 70, "훅 아래 두 다리가 한 점에서 만남", 13);
  return `${s}</svg>`;
})();

/* ───────────── 07 회전무대 간섭 (평면) ───────────── */
const RV_PX = 20; // 1 m = 20 px
const RV_R = 7.0;
const RV_SET = 7.8;
const RV_WAGON = 8.0;
const SCENE_REVOLVE = (() => {
  const cx = 210;
  const cy = 215;
  let s = `${OPEN}${BG}${title("회전무대와 왜건 (평면도, 1 m = 20 px)")}`;
  s += `<circle cx="${cx}" cy="${cy}" r="${RV_R * RV_PX}" fill="${G2}" stroke="${NAVY}" stroke-width="2.5"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${RV_SET * RV_PX}" fill="none" stroke="${BLUE}" stroke-width="1.8" stroke-dasharray="7 5"/>`;
  // 세트: 바깥 모서리 하나가 원판 밖으로 나옴 (모서리 반지름 = 7.8 m)
  const a = rad(30);
  const ox = cx + RV_SET * RV_PX * Math.cos(a);
  const oy = cy - RV_SET * RV_PX * Math.sin(a);
  s += `<rect x="${f(ox - 60)}" y="${f(oy)}" width="60" height="50" fill="${LB}" stroke="${NAVY}" stroke-width="2"/>`;
  s += label(ox - 30, oy + 30, "세트", 13);
  // 왜건: 회전 중심에서 가장 가까운 면까지 8.0 m
  const wx = cx + RV_WAGON * RV_PX;
  s += `<rect x="${wx}" y="150" width="150" height="130" rx="4" fill="#ffffff" stroke="${NAVY}" stroke-width="2.5"/>`;
  s += label(wx + 75, 220, "왜건(정지)", 14);
  // 치수
  s += `<circle cx="${cx}" cy="${cy}" r="4" fill="${NAVY}"/>`;
  s += `<line x1="${cx}" y1="${cy}" x2="${cx}" y2="${cy + RV_R * RV_PX}" stroke="${NAVY}" stroke-width="1.5"/>` + label(cx + 8, cy + 90, `R ${RV_R.toFixed(1)} m`, 14, "start");
  s += `<line x1="${cx}" y1="${cy}" x2="${f(ox)}" y2="${f(oy)}" stroke="${BLUE}" stroke-width="1.5"/>` + `<text x="${f(cx + 22)}" y="${f(cy - 44)}" font-size="14" fill="${BLUE}" text-anchor="end">${RV_SET.toFixed(1)} m</text>`;
  s += `<line x1="${cx}" y1="${cy + 4}" x2="${wx}" y2="${cy + 4}" stroke="${NAVY}" stroke-width="1.2" stroke-dasharray="4 3"/>` + label((cx + wx) / 2, cy + 24, `${RV_WAGON.toFixed(1)} m`, 14);
  s += label(470, 330, "점선 원: 세트 바깥 모서리가 그리는 원", 12);
  return `${s}</svg>`;
})();

/* ───────────── 08 두 호이스트 동기 ───────────── */
const SCENE_SYNC = (() => {
  let s = `${OPEN}${BG}${title("두 점 호이스트로 든 플랫폼 (기울기 과장)")}`;
  s += `<rect x="60" y="62" width="520" height="12" fill="${G1}" stroke="${NAVY}" stroke-width="1.5"/>`;
  s += `<rect x="128" y="74" width="44" height="40" rx="4" fill="${G2}" stroke="${NAVY}" stroke-width="2"/><rect x="468" y="74" width="44" height="40" rx="4" fill="${G2}" stroke="${NAVY}" stroke-width="2"/>`;
  s += badge(150, 94, "A") + badge(490, 94, "B");
  s += `<line x1="150" y1="114" x2="150" y2="220" stroke="${NAVY}" stroke-width="3"/><line x1="490" y1="114" x2="490" y2="232" stroke="${NAVY}" stroke-width="3"/>`;
  s += `<path d="M140 220 L500 232 L500 246 L140 234 Z" fill="${LB}" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<rect x="190" y="180" width="60" height="42" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5" stroke-dasharray="4 3"/>` + label(220, 206, "장치", 13);
  s += `<line x1="150" y1="250" x2="150" y2="330" stroke="${G1}" stroke-width="1" stroke-dasharray="3 3"/><line x1="490" y1="260" x2="490" y2="330" stroke="${G1}" stroke-width="1" stroke-dasharray="3 3"/>`;
  s += `<line x1="150" y1="320" x2="490" y2="320" stroke="${NAVY}" stroke-width="1.5"/>` + label(320, 314, "4.000 m", 14);
  s += label(140, 270, "A 높이 2.000 m", 13, "end") + label(500, 282, "B 높이 1.992 m", 13, "start");
  return `${s}</svg>`;
})();

/* ───────────── 12 동시 작업 장면 (단면) ───────────── */
const SCENE_RISK = (() => {
  let s = `${OPEN}${BG}${title("전환 리허설 중 무대 단면")}`;
  // 무대 바닥과 리프트 개구부
  s += `<line x1="30" y1="318" x2="110" y2="318" stroke="${NAVY}" stroke-width="3"/><line x1="230" y1="318" x2="612" y2="318" stroke="${NAVY}" stroke-width="3"/>`;
  s += `<line x1="110" y1="318" x2="110" y2="378" stroke="${NAVY}" stroke-width="2"/><line x1="230" y1="318" x2="230" y2="378" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<rect x="112" y="360" width="116" height="12" fill="${G1}" stroke="${NAVY}" stroke-width="1.5"/>` + label(170, 352, "내려간 리프트", 12);
  s += badge(170, 296, "A");
  // 상부 배튼과 장치 하강
  s += `<rect x="60" y="62" width="540" height="8" fill="${G1}" stroke="${NAVY}" stroke-width="1.5"/>`;
  s += `<line x1="300" y1="70" x2="300" y2="128" stroke="${NAVY}" stroke-width="2"/><line x1="440" y1="70" x2="440" y2="128" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<rect x="280" y="128" width="180" height="8" rx="4" fill="${G1}" stroke="${NAVY}" stroke-width="2"/><rect x="300" y="136" width="140" height="64" fill="${LB}" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<path d="M482 130 L482 186" stroke="${BLUE}" stroke-width="3"/><path d="M474 178 L482 194 L490 178 Z" fill="${BLUE}"/>` + label(510, 150, "하강 중", 13);
  s += badge(270, 110, "B");
  // 아래 작업자(사다리 위)
  s += `<line x1="352" y1="318" x2="362" y2="240" stroke="${NAVY}" stroke-width="2.5"/><line x1="392" y1="318" x2="382" y2="240" stroke="${NAVY}" stroke-width="2.5"/>`;
  for (let k = 0; k < 4; k++) s += `<line x1="${355 + k * 2}" y1="${300 - k * 18}" x2="${389 - k * 2}" y2="${300 - k * 18}" stroke="${NAVY}" stroke-width="2"/>`;
  s += `<circle cx="372" cy="212" r="9" fill="${AMB}" stroke="${NAVY}" stroke-width="2"/><line x1="372" y1="221" x2="372" y2="240" stroke="${NAVY}" stroke-width="3"/><line x1="372" y1="226" x2="386" y2="214" stroke="${NAVY}" stroke-width="2.5"/>`;
  s += badge(330, 236, "C");
  // 왜건 이동
  s += `<rect x="470" y="262" width="120" height="48" rx="4" fill="#ffffff" stroke="${NAVY}" stroke-width="2.5"/><circle cx="492" cy="312" r="6" fill="${NAVY}"/><circle cx="568" cy="312" r="6" fill="${NAVY}"/>`;
  s += `<path d="M462 286 L414 286" stroke="${BLUE}" stroke-width="3"/><path d="M420 278 L404 286 L420 294 Z" fill="${BLUE}"/>` + label(530, 291, "왜건", 13);
  s += badge(600, 240, "D");
  // 통로를 걷는 출연자
  s += `<circle cx="258" cy="276" r="8" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/><line x1="258" y1="284" x2="258" y2="302" stroke="${NAVY}" stroke-width="3"/><line x1="258" y1="302" x2="250" y2="317" stroke="${NAVY}" stroke-width="2.5"/><line x1="258" y1="302" x2="266" y2="317" stroke="${NAVY}" stroke-width="2.5"/>`;
  s += `<path d="M244 268 L228 268" stroke="${G1}" stroke-width="2"/><path d="M232 263 L222 268 L232 273 Z" fill="${G1}"/>`;
  return `${s}</svg>`;
})();

const DEVICES_ORDER_TABLE = {
  caption: "전환 큐 (리허설 기준)",
  head: ["장치", "현재 → 목표", "조건"],
  rows: [
    ["L1 리프트", "무대면 −1.5 m → 0 m", "개구부가 왜건 경로 위에 있음"],
    ["W 왜건(모터 구동)", "무대우 날개 → 무대 중앙", "경로가 L1 위를 지남, 출연자 2명 탑승"],
    ["B5 배튼", "높이 8.0 m → 3.0 m", "매단 장치가 왜건 위 세트와 맞물림"],
  ],
};

export const stageMachinery1Set: WrittenSet = {
  slug: "무대기계-1급",
  subject: "무대기계 Ⅰ·Ⅱ·Ⅲ",
  timeLimitSeconds: 7200,
  items: [
    {
      id: "sm1-01", area: "하중 계획", points: 3, showWork: true,
      prompt: "질량 300 kg 리프트 플랫폼에 450 kg을 실었습니다(g = 9.81 m/s², 위 방향 +, 강체 단일 지지 모델). ① 정지 상태의 지지력, ② 위로 0.6 m/s²로 가속하며 올라갈 때의 지지력을 kN으로 구하세요. ③ 아래 네 상태 가운데 지지력이 ②와 같은 것을 모두 고르세요.",
      blanks: [
        { kind: "number", label: "① 정지 지지력", answer: 7.3575, tolerance: 0.005, unit: "kN" },
        { kind: "number", label: "② 상승 가속 지지력", answer: 7.8075, tolerance: 0.005, unit: "kN" },
        {
          kind: "choice", label: "③ ②와 같은 상태", multi: true,
          options: ["0.6 m/s²로 가속하며 상승", "0.6 m/s²로 감속하며 상승", "0.6 m/s²로 가속하며 하강", "0.6 m/s²로 감속하며 하강"],
          answer: [0, 3],
        },
      ],
      explanation: "총질량 750 kg, 정지 지지력 mg = 7357.5 N ≈ 7.36 kN이에요. 위로 가속하면 m(g + a) = 750 × 10.41 = 7807.5 N ≈ 7.81 kN이에요. 부호를 정하는 것은 이동 방향이 아니라 가속도 방향이라서, 내려가며 감속하는 경우도 가속도가 위쪽이어서 같은 값이 나와요. 이 값은 일정 가속 예제일 뿐 충격·진동·제동을 포함한 최대 하중이나 장치 정격의 근거가 아니에요.",
      basis: "official-stage-machinery-1 CORE 1-53 예제(200+300 kg, 4.905 kN, a 0.5→5.155 kN, 상승 감속 4.655 / 하강 감속 5.155 kN), 가속도 방향이 부호 결정",
    },
    {
      id: "sm1-02", area: "하중 계획", points: 3, showWork: true,
      prompt: "길이 8 m 배튼을 양 끝 두 점으로 지지하는 모델로 걸기 계획을 세웁니다. 배튼과 막의 무게가 100 N/m로 고르게 걸리고, 왼쪽 끝에서 2 m에 900 N 조명 장치를 답니다. 600 N 장치를 하나 더 달아 두 반력을 같게 하려면 왼쪽 끝에서 몇 m에 달아야 하나요? 그때 반력은 각각 얼마인가요?",
      blanks: [
        { kind: "number", label: "600 N 위치", answer: 7, abs: 0.01, unit: "m" },
        { kind: "number", label: "각 반력", answer: 1150, abs: 1, unit: "N" },
      ],
      explanation: "총하중 800 + 900 + 600 = 2300 N이므로 같은 반력은 1150 N씩이에요. 왼쪽 기준 모멘트: 1150 × 8 = 800 × 4 + 900 × 2 + 600x → 9200 = 5000 + 600x → x = 7 m예요. 실제 여러 리프트라인으로 매단 배튼은 줄 길이·강성·연속성에 따라 분담이 달라서, 두 지점 모델로 맞춘 결과를 줄별 하중 승인으로 쓰지 않고 배튼·연결부·블록·구조의 정격을 따로 확인해요.",
      basis: "official-stage-machinery-1 CORE 1-31 두 수직지지 단순보, ΣF=0·ΣM=0 예제(4 m, q 100, P 600@1 m→650/350 N), 다중 지지 등분 금지 / 1-5 분포하중 합력·중앙",
    },
    {
      id: "sm1-03", area: "하중 계획", points: 4, showWork: true,
      prompt: "무게중심이 한쪽으로 치우친 W = 3000 N 장치를 두 다리 슬링으로 듭니다. 왼쪽 다리는 수평과 60°, 오른쪽 다리는 45°이고 훅은 고리보다 1.5 m 높습니다. 왼쪽·오른쪽 다리 장력과, 왼쪽 고리에서 무게중심까지의 수평 거리를 구하세요. (정적 모델, 슬링 자중 제외)",
      scene: {
        svg: SCENE_SLING,
        alt: "상자 위 두 고리에서 슬링 다리가 훅으로 모인다. 왼쪽 다리는 수평과 60°, 오른쪽 다리는 45°로 표시되어 있고, 훅 바로 아래 상자에 무게중심 기호가 있다. 훅과 고리의 높이 차가 1.5 m로 표시되고 상자에 W = 3000 N이 적혀 있다",
        caption: "장면: 비대칭 두 다리 슬링",
      },
      blanks: [
        { kind: "number", label: "왼쪽(60°) 장력", answer: 2196.15, tolerance: 0.005, unit: "N" },
        { kind: "number", label: "오른쪽(45°) 장력", answer: 1552.91, tolerance: 0.005, unit: "N" },
        { kind: "number", label: "무게중심 수평 거리", answer: 0.866, abs: 0.005, unit: "m" },
      ],
      explanation: "수평 평형 TA cos60° = TB cos45°, 수직 평형 TA sin60° + TB sin45° = 3000이에요. 풀면 TB ≈ 1552.9 N, TA ≈ 2196.2 N으로 가파른 쪽 다리가 더 많이 받아요. 두 다리가 만나는 훅 아래에 무게중심이 오므로 수평 거리는 1.5 ÷ tan60° ≈ 0.866 m예요. 대칭 공식 W/(2 sinθ)를 쓰면 틀려요. 다리마다 각도와 수직 분담으로 따로 계산하고, 슬링·연결구의 사용하중은 걸기 방식·각도 조건과 함께 확인해요.",
      basis: "official-stage-machinery-1 CORE 1-27 '편심과 다리별 분담: 각 다리의 자체 각도와 수직 분담으로 계산', 수평 성분 T cosθ / 1-2 벡터 합성과 분해 / 1-3 평형",
    },
    {
      id: "sm1-04", area: "하중 계획", points: 3, showWork: true,
      prompt: "① 아버에 이동 도르래가 있는 복식(2:1) 계통에서 공연 중 배튼 쪽 장치가 60 kg 늘어납니다. 정적 균형을 위해 아버 쪽 총질량은 얼마나 늘려야 하나요? ② 별도의 단식(1:1) 계통에서 배튼 쪽 260 kg, 아버 쪽 240 kg일 때 배튼을 0.25 m/s²로 가속하며 올리는 데 필요한 배튼 쪽 환산 힘(마찰 저항 40 N, g = 9.81)과 ③ 같은 계통을 일정 속도로 올릴 때의 환산 힘을 구하세요.",
      blanks: [
        { kind: "number", label: "① 아버 증가", answer: 120, abs: 0, unit: "kg" },
        { kind: "number", label: "② 가속 상승 힘", answer: 361.2, abs: 0.5, unit: "N" },
        { kind: "number", label: "③ 정속 상승 힘", answer: 236.2, abs: 0.5, unit: "N" },
      ],
      explanation: "복식(2:1)은 아버 쪽 총무게가 배튼 쪽의 2배여야 하므로 60 kg 증가에 120 kg을 늘려요. 단식 이동 모델은 F = (mB − mA)g + (mB + mA)a + f예요. ② 20 × 9.81 + 500 × 0.25 + 40 = 196.2 + 125 + 40 = 361.2 N, ③ a = 0이면 196.2 + 40 = 236.2 N이에요. 중력은 질량 차, 관성은 질량 합으로 들어가요. 이 학습 모델은 회전 관성·줄 무게 변화·급정지 충격을 뺀 것이라 모터·브레이크 선정값이 아니에요.",
      basis: "official-stage-machinery-1 CORE 1-30 A=2B, 배튼측 40 kg 증가→80 kg 예제 / 1-32 F=(mB−mA)g+(mB+mA)a+f, 예제(220/200 kg, a 0.2, f 30→310.2 N)",
    },
    {
      id: "sm1-05", area: "하중 계획", points: 4, showWork: true,
      prompt: "드럼식 윈치를 검토합니다. 로프 한 가닥의 장력 5000 N, 현재 층의 유효 감김지름 0.25 m, 목표 로프 속력 0.5 m/s, 감속기 효율 0.85, 모터 정격 회전수 1740 rpm입니다. 드럼 회전수, 드럼 토크, 필요한 모터 축 출력, 필요한 감속비를 구하세요. (정속·미끄럼 없는 모델)",
      blanks: [
        { kind: "number", label: "드럼 회전수", answer: 38.197, tolerance: 0.005, unit: "rpm" },
        { kind: "number", label: "드럼 토크", answer: 625, abs: 0.5, unit: "N·m" },
        { kind: "number", label: "모터 축 출력", answer: 2941.18, tolerance: 0.005, unit: "W" },
        { kind: "number", label: "감속비", answer: 45.55, tolerance: 0.005, unit: "" },
      ],
      explanation: "n = 60v ÷ (πD) = 30 ÷ (π × 0.25) ≈ 38.2 rpm, 드럼 토크 = F × D ÷ 2 = 5000 × 0.125 = 625 N·m예요. 드럼 출력 Fv = 2500 W를 효율로 나누면 모터 축 출력 ≈ 2941 W, 감속비 = 1740 ÷ 38.2 ≈ 45.6이에요. 층이 바뀌면 유효지름이 달라져 속력·견인력이 바뀌고, 가속·제동·운전 주기·열 조건은 이 정속 계산에 없어서 실제 모터·브레이크 선정은 제품 조건으로 따로 검토해요.",
      basis: "official-stage-machinery-1 CORE 1-29 v=πDeff n/60, T=F Deff/2, Pout=Fv, Pin=Pout/η, 모터rpm과 드럼rpm 구별 / 1-22 감속비",
    },
    {
      id: "sm1-06", area: "하중 계획", points: 3, showWork: true,
      prompt: "총질량 3000 kg(g = 9.81)인 플랫폼을 피스톤 지름 160 mm 유압 실린더 하나로 밀어 올립니다(로드 쪽 배압·마찰 제외). ① 필요한 게이지 압력(MPa), ② 0.05 m/s로 올리는 데 필요한 유량(L/min), ③ 그때의 유압 동력(W)을 구하세요.",
      blanks: [
        { kind: "number", label: "① 압력", answer: 1.4637, tolerance: 0.005, unit: "MPa" },
        { kind: "number", label: "② 유량", answer: 60.32, tolerance: 0.005, unit: "L/min" },
        { kind: "number", label: "③ 유압 동력", answer: 1471.5, tolerance: 0.005, unit: "W" },
      ],
      explanation: "A = π × 0.16² ÷ 4 ≈ 0.02011 m², F = 3000 × 9.81 = 29 430 N, p = F ÷ A ≈ 1.464 MPa예요. Q = A × v ≈ 0.001005 m³/s = 60.3 L/min(1 m³/s = 60 000 L/min)이에요. 동력 p × Q = F × v = 1471.5 W예요. 배압·마찰·가속을 넣으면 압력은 더 필요하고, 펌프·배관 손실 때문에 전기 입력은 더 커요. 이 계산으로 실린더 좌굴이나 고정부 강도를 판단하지 않아요.",
      basis: "official-stage-machinery-1 CORE 1-34 A₁=πD²/4, v=Q/A, P=ΔpQ, 기계 출력 Fv, L/min 환산 예제 / 1-33 p=F/A",
    },
    {
      id: "sm1-07", area: "전환 장치·제어", points: 4, showWork: true,
      prompt: "반지름 7.0 m 회전무대 위 세트의 바깥 모서리가 회전 중심에서 7.8 m 떨어져 원판 밖으로 나와 있습니다. 옆에 세워 둔 왜건의 가장 가까운 면은 회전 중심에서 8.0 m입니다. ① 회전 중 세트와 왜건의 최소 간격, ② 1.5 rpm일 때 세트 모서리의 선속도, ③ 1.5 rpm으로 120° 회전하는 시간(가감속 제외)을 구하고, ④ 간섭 검토에 쓸 반지름을 고르세요.",
      scene: {
        svg: SCENE_REVOLVE,
        alt: "평면도에 반지름 7.0 m 회전무대 원판이 있고, 그 위 오른쪽 위에 놓인 세트의 한 모서리가 원판 밖으로 나와 있다. 그 모서리가 그리는 원이 7.8 m 점선 원으로 그려져 있고, 오른쪽에 정지한 왜건의 가까운 면까지 회전 중심에서 8.0 m로 표시되어 있다",
        caption: "장면: 회전무대 평면",
      },
      blanks: [
        { kind: "number", label: "① 최소 간격", answer: 0.2, abs: 0.005, unit: "m" },
        { kind: "number", label: "② 모서리 선속도", answer: 1.2252, tolerance: 0.01, unit: "m/s" },
        { kind: "number", label: "③ 120° 시간", answer: 13.33, abs: 0.05, unit: "s" },
        { kind: "choice", label: "④ 간섭 검토 반지름", options: ["원판 반지름 7.0 m", "세트 바깥 모서리가 그리는 7.8 m", "세트 중심까지의 거리"], answer: [1] },
      ],
      explanation: "회전하면 세트 모서리가 7.8 m 원을 훑으므로 간격은 8.0 − 7.8 = 0.2 m예요. 원판 가장자리(7.0 m)만 보면 1.0 m로 잘못 판단해요. 선속도 v = 2πrn ÷ 60 = 2π × 7.8 × 1.5 ÷ 60 ≈ 1.23 m/s, 120°는 1/3바퀴라 (1/3) ÷ 1.5 rpm = 0.222분 ≈ 13.3초예요. 목표점만이 아니라 이동 중 장치 전체가 차지하는 영역으로 간섭을 검토하고, 0.2 m가 충분한지는 장치의 정지 성능·허용 조건으로 따로 판단해요.",
      basis: "official-stage-machinery-1 CORE 1-52 목표점과 이동 영역, '회전무대의 돌출 세트는 원판 가장자리보다 넓은 영역을 훑음', 간격 예제 / 3급 CORE 1-27 원주 속력",
    },
    {
      id: "sm1-08", area: "전환 장치·제어", points: 3, showWork: true,
      prompt: "두 점 호이스트 A·B(간격 4.000 m)로 플랫폼을 동기 운전합니다. 같은 좌표 기준에서 A는 2.000 m, B는 1.992 m입니다. ① 높이 차(mm), ② 기울기 각도(°)를 구하세요. ③ 12 kN 하중이 A에서 1.5 m 위치에 있을 때 두 지점 단순 지지 모델의 A 반력은? ④ 두 축 위치가 완전히 같아지면 두 호이스트의 하중도 같아지나요?",
      scene: {
        svg: SCENE_SYNC,
        alt: "천장 보에 달린 호이스트 A와 B가 4.000 m 떨어져 플랫폼을 들고 있다. A 높이는 2.000 m, B 높이는 1.992 m로 표시되어 있고 플랫폼은 B 쪽이 약간 낮게 과장되어 그려져 있다. 플랫폼 위 왼쪽에 장치가 놓여 있다",
        caption: "장면: 두 점 동기 운전",
      },
      blanks: [
        { kind: "number", label: "① 높이 차", answer: 8, abs: 0.05, unit: "mm" },
        { kind: "number", label: "② 기울기", answer: 0.1146, abs: 0.002, unit: "°" },
        { kind: "number", label: "③ A 반력", answer: 7.5, abs: 0.01, unit: "kN" },
        { kind: "choice", label: "④ 하중도 같아지나", options: ["예, 위치가 같으면 하중도 같다", "아니요, 하중 분담은 무게중심·강성·지지 상태에 따라 따로 정해진다"], answer: [1] },
      ],
      explanation: "2.000 − 1.992 = 0.008 m = 8 mm, tanθ = 0.008 ÷ 4 = 0.002 → θ ≈ 0.115°예요. 단순 지지에서 A 반력 = 12 × (4 − 1.5) ÷ 4 = 7.5 kN, B는 4.5 kN이에요. 위치 동기와 하중 분담은 다른 판단이라 위치가 같아도 무게중심이 치우치면 하중은 달라요. 이 계산값은 허용 편차가 아니며, 위치 오차와 하중은 장치별 허용 조건과 하중 검출로 따로 확인해요.",
      basis: "official-stage-machinery-1 CORE 1-51 위치 차·기울기 예제(2.000/1.995 m, 간격 2 m→5 mm, 0.143°), 반력 예제(4 m, 10 kN@1 m→7.5/2.5 kN), 위치 동기≠하중 분담",
    },
    {
      id: "sm1-09", area: "전환 장치·제어", points: 3,
      prompt: "무대기계 운전 허용 논리와 PLC 처리에 관한 설명입니다. 옳은 것을 모두 고르세요.",
      blanks: [{
        kind: "choice", label: "옳은 것", multi: true,
        options: [
          "운전 허용 = 비상정지 정상 AND 이동 구역 확인 AND 리미트 미도달이면, 셋 중 하나라도 거짓일 때 운전이 허용되지 않는다",
          "A OR B는 둘 중 정확히 하나만 참일 때만 참이다",
          "입력을 10 ms마다 읽는 PLC는 그 사이에 들어온 4 ms 펄스를 놓칠 수 있다",
          "일반 PLC 논리로 인터록을 짜면 요구 안전성능이 자동으로 확보된다",
          "출력 명령이 나갔다는 것과 장치가 목표에 도착했다는 것은 다른 사실이다",
        ],
        answer: [0, 2, 4],
      }],
      explanation: "AND는 모든 조건이 참일 때만 참이라서 하나라도 빠지면 운전이 막혀요. OR는 하나 이상 참이면 참이에요(둘 다 참이어도 참). 전형적인 스캔은 입력 확인→논리→출력 순서라 표본 사이의 짧은 펄스는 놓칠 수 있어 래치·고속 입력 같은 기능을 따로 확인해요. 일반 논리식은 안전 기능의 검증을 대신하지 않고, 명령과 완료는 실제 위치·상태로 구분해 확인해요.",
      basis: "official-stage-machinery-1 CORE 1-42 PLC·시퀀스·인터록 / official-stage-machinery-3 CORE 1-35 AND·OR, 20 ms 표본·5 ms 펄스 누락 예제 / official-stage-machinery-2 CORE 1-42 명령≠완료",
    },
    {
      id: "sm1-10", area: "전환 장치·제어", points: 3, showWork: true,
      prompt: "평형 3상 무대기계 전원에서 선간전압 380 V, 선전류 15 A, 역률 0.85로 측정했습니다. ① 유효전력, ② 피상전력, ③ 모터 효율이 0.9일 때 축 출력을 구하고, ④ 분전반 배선에서 중성선과 보호도체의 색(한국전기설비규정)을 고르세요.",
      blanks: [
        { kind: "number", label: "① 유효전력", answer: 8391.79, tolerance: 0.005, unit: "W" },
        { kind: "number", label: "② 피상전력", answer: 9872.69, tolerance: 0.005, unit: "VA" },
        { kind: "number", label: "③ 축 출력", answer: 7552.61, tolerance: 0.005, unit: "W" },
        { kind: "choice", label: "④ 중성선(N)", options: ["갈색", "흑색", "회색", "청색", "녹색-노란색"], answer: [3] },
        { kind: "choice", label: "④ 보호도체(PE)", options: ["갈색", "흑색", "회색", "청색", "녹색-노란색"], answer: [4] },
      ],
      explanation: "P = √3 × 380 × 15 × 0.85 ≈ 8392 W, S = √3 × 380 × 15 ≈ 9873 VA예요. 축 출력은 전기 입력 × 효율 = 8392 × 0.9 ≈ 7553 W예요. 역률(P/S)과 효율(출력/입력)은 다른 비라서 역률을 효율처럼 한 번 더 곱하지 않아요. 선간값으로 구한 3상 전력에 3을 또 곱하지도 않아요. KEC 전선 식별은 L1 갈색, L2 흑색, L3 회색, N 청색, PE 녹색-노란색이에요.",
      basis: "official-stage-machinery-1 CORE 1-38 P=√3VLILcosφ, S=√3VLIL, 역률과 효율 구별, 예제(400 V·10 A·0.8→5.543 kW, η 0.9→4.988 kW) / 한국전기설비규정 121.2 전선 식별",
    },
    {
      id: "sm1-11", area: "전환 장치·제어", points: 3,
      prompt: "무대기계 컨트롤 판넬을 정기 점검합니다. 아래 작업을 올바른 순서대로 기호로 쓰세요. (예: ABCDE)\nA. 복구 후 무부하로 기동·정지·비상정지·리미트 동작을 확인한다\nB. 주 전원을 차단하고 잠금장치와 표지를 단다\nC. 검전기로 충전 여부를 확인하고 잔류 에너지를 처리한다\nD. 단자 조임, 배선 손상, 접촉기·EOCR 상태와 설정값을 점검한다\nE. 점검 결과·이상·조치를 기록하고 관계자에게 알린다",
      blanks: [{ kind: "text", label: "순서", accept: ["BCDAE", "B→C→D→A→E", "B⇒C⇒D⇒A⇒E", "B➝C➝D➝A➝E", "B➔C➔D➔A➔E"] }],
      explanation: "먼저 전원을 차단하고 다른 사람이 다시 넣지 못하게 잠금·표지를 해요(B). 차단만 믿지 말고 검전으로 충전 여부를 확인하고 잔류 에너지를 처리해요(C). 그다음 단자·배선·부품을 점검하고(D), 복구 뒤 무부하로 기능을 확인한 다음(A) 결과와 조치를 기록·공유해요(E). 무부하 동작 확인이 하중 조건·제동 적합성까지 확인한 것은 아니에요. 버튼 OFF나 STO는 물리적 격리를 대신하지 않아요.",
      basis: "official-stage-machinery-1 CORE 1-63 정전 작업의 전로 차단·오조작 방지·충전 여부·잔류 에너지 확인, 버튼 OFF·STO≠격리 / 1-54 무부하 기능 확인·시험 기록 / 3급 CORE 1-43 잠금·표지 / 2026 공지 장비(컨트롤 판넬 점검)",
    },
    {
      id: "sm1-12", area: "안전·전환 계획", points: 6,
      prompt: "전환 리허설 중인 무대 단면입니다. A~D 상황을 보고 위험성평가서를 작성합니다. ① 위험 감소 대책의 우선순위를 고르고, ② 주요 위험요인 3가지 이상에 대해 위험요인 → 가능성×중대성 판단(설명용 1~4점 척도) → 대책 → 잔여 위험 확인을 서술하세요.",
      scene: {
        svg: SCENE_RISK,
        alt: "무대 단면 그림. A는 앞쪽 리프트가 내려가 무대 바닥에 개구부가 열려 있고 그 옆 통로를 출연자가 걸어간다. B는 상부 배튼에 매단 장치가 하강 중이다. C는 그 아래에서 작업자가 사다리 위에 올라가 있다. D는 오른쪽에서 왜건이 작업자 쪽으로 이동하고 있다",
        caption: "장면: 동시 작업",
      },
      blanks: [
        {
          kind: "choice", label: "① 대책 우선순위",
          options: ["제거·대체 → 공학적 대책 → 관리적 대책 → 보호구", "보호구 → 관리적 대책 → 공학적 대책 → 제거·대체", "관리적 대책 → 보호구 → 제거·대체 → 공학적 대책"],
          answer: [0],
        },
        {
          kind: "self", label: "② 위험성평가",
          model: "1) B·C 하강하는 배튼 장치 아래 사다리 작업자: 낙하·충돌·끼임. 가능성 3×중대성 4=12. 대책: 작업 순서를 나눠 배튼 이동 중 하부 작업 금지(제거), 하강 구역 출입 통제와 감시자 배치·무대감독 신호(관리), 안전모(보호구). 대책 뒤 1×4=4로 판단하되 실제 통제가 이행되는지 현장에서 확인. 2) A 내려간 리프트 개구부 옆 통로: 출연자 추락. 3×4=12. 대책: 리프트를 무대면에 둔 뒤 통행(제거), 개구부 난간·덮개·이탈 방지(공학), 표시·조명·동선 안내(관리). 3) D 이동하는 왜건과 사다리·사람: 충돌·끼임. 3×3=9. 대책: 왜건 경로 비우기와 사람 확인 후 GO, 이동 구역 표시·감시자, 경로 인터록이나 저속 운전 검토. 공통: 작업자 참여로 평가, 결과 기록·공유, 동시 작업·경로·인원이 바뀌면 다시 평가, 급박한 위험이면 즉시 중지·대피 후 보고. 점수는 설명용 척도이며 법정 기준이 아님",
        },
      ],
      explanation: "위험요인은 사고 기록이 아니라 현재 작업의 관계에서 찾아요. 상부 하강과 하부 작업, 개구부와 통로, 이동 왜건과 사람처럼 동시 작업이 겹치는 곳이 핵심이에요. 대책은 근원 대책부터 공학적·관리적 대책, 마지막에 보호구 순서로 검토하고, 실행한 뒤 남은 위험을 현장에서 확인해요. 점수를 낮춰 적는 것만으로 위험이 줄지 않으며, 점수 척도는 사업장이 정한 설명용 기준이에요.",
      basis: "2026 공지 장비(위험성 평가서, 1급) / official-stage-machinery-1 CORE 1-62 위험요인·참여·대책 우선순위·잔여 위험·급박한 위험, 가상 3×4=12→1×4=4 예제(법정 기준 아님), 상부 매달기와 하부 작업 / 1-63 개구부·낙하 구역",
    },
    {
      id: "sm1-13", area: "안전·전환 계획", points: 5,
      prompt: "아래 전환 큐를 실행하려 합니다. 장치 이동 순서와 각 단계에서 확인할 사항(완료 확인·사람·간섭·신호·이상 시 대응)을 포함해 전환 운전 계획을 서술하세요.",
      table: DEVICES_ORDER_TABLE,
      blanks: [{
        kind: "self", label: "전환 계획",
        model: "순서: L1 리프트를 무대면(0 m)까지 올림 → 개구부가 닫힌 것을 실제 위치로 확인한 뒤 W 왜건을 무대 중앙으로 이동 → 왜건 정지·위치 확인 후 B5 배튼을 3.0 m까지 하강. 확인: ① 실행 전 큐의 목표 위치·속도와 현재 위치, 각 장치의 이동 영역(L1 개구부·왜건 경로·배튼 아래)에 사람·장치가 없는지 확인. ② L1이 무대면에 도착하지 않으면 왜건이 출발하지 못하도록 인터록 또는 운영 절차로 막음. ③ 왜건 탑승 출연자의 자세·위치 준비 확인, 배튼 하강 중 아래 출입 금지. ④ 무대감독의 스탠바이·GO 신호와 각 운전자의 완료 보고를 정해 두고, 화면 표시가 아니라 실제 위치로 완료를 확인. ⑤ 비상정지 위치와 담당, 이상 시 정지 후 현재 위치·사람 상태 공유, 원인 확인 전 재개하지 않음(복귀≠재시작). ⑥ 리허설로 시간·간섭을 확인하고 변경 사항은 큐와 기록에 반영",
      }],
      explanation: "왜건 경로가 리프트 위를 지나므로 리프트가 먼저 무대면에 도착해야 하고, 배튼 장치는 왜건 위 세트와 맞물리므로 왜건 정지 뒤에 내려야 해요. 각 단계는 명령이 아니라 실제 완료로 넘어가고, 이동 영역의 사람과 다른 장치를 확인해요. GO는 지령일 뿐이라 신호·완료 보고 체계와 이상 시 정지·재개 판단을 미리 정해 두고, 리허설에서 바뀐 것은 큐와 기록에 반영해요.",
      basis: "official-stage-machinery-1 CORE 1-56 큐의 준비·실행·완료, 공동 작업·신호, 여러 축 동시 실행의 간섭 / 1-52 이동 영역·승강과 수평 이동의 새 간섭 / 1-46 복귀와 재시작 / 출제기준 6·7 상부·하부무대 전환",
    },
    {
      id: "sm1-14", area: "안전·전환 계획", points: 3, showWork: true,
      prompt: "1:100으로 그린 평면도를 80% 크기로 줄여 출력했습니다. ① 출력물의 실제 축척은 1:몇인가요? ② 그 출력물에서 64 mm로 잰 길이의 실제 길이는? ③ 지정한 위치를 잘라 높이와 내부 관계를 보여 주는 도면의 이름을 고르세요.",
      blanks: [
        { kind: "number", label: "① 축척 1:", answer: 125, abs: 0, unit: "" },
        { kind: "number", label: "② 실제 길이", answer: 8, abs: 0.01, unit: "m" },
        { kind: "choice", label: "③ 도면", options: ["평면도", "입면도", "단면도"], answer: [2] },
      ],
      explanation: "80%로 줄이면 1:100 ÷ 0.8 = 1:125가 돼요. 64 mm × 125 = 8000 mm = 8 m예요. 축소 출력이나 이미지 크기를 바꾼 뒤에는 원래 축척을 그대로 쓰지 않고, 가능하면 표기 치수를 우선해요. 단면도는 절단선과 보는 방향을 함께 읽어요.",
      basis: "official-stage-machinery-3 CORE 1-47 축소 출력 유효축척 예제(1:100을 80%→1:125), 평면·입면·단면 / official-stage-machinery-1 CORE 1-67 도면·축척",
    },
    {
      id: "sm1-15", area: "하중 계획", points: 4, showWork: true,
      prompt: "폭 50 mm·높이 100 mm 직사각형 단면 부재(높이가 굽힘축에 수직, E = 200 000 N/mm², 선형탄성·자중 제외)를 검토합니다. ① 단면계수 Z, ② 굽힘모멘트 1.5 kN·m일 때 최대 굽힘응력, ③ 길이 3000 mm 단순보 중앙에 2000 N이 걸릴 때 중앙 처짐, ④ 같은 P·L·EI를 자유단 하중 외팔보로 바꿨을 때 자유단 처짐을 구하세요.",
      blanks: [
        { kind: "number", label: "① Z", answer: 83333.3, tolerance: 0.005, unit: "mm³" },
        { kind: "number", label: "② 최대 응력", answer: 18, abs: 0.05, unit: "MPa" },
        { kind: "number", label: "③ 단순보 중앙 처짐", answer: 1.35, abs: 0.01, unit: "mm" },
        { kind: "number", label: "④ 외팔보 자유단 처짐", answer: 21.6, abs: 0.05, unit: "mm" },
      ],
      explanation: "I = bh³ ÷ 12 ≈ 4 166 666.7 mm⁴, Z = bh² ÷ 6 ≈ 83 333.3 mm³예요. σ = M ÷ Z = 1 500 000 ÷ 83 333.3 = 18 MPa예요. 단순보 δ = PL³ ÷ (48EI) = 2000 × 3000³ ÷ (48 × 200 000 × 4 166 666.7) = 1.35 mm, 외팔보 δ = PL³ ÷ (3EI)로 16배인 21.6 mm예요. 지지·하중 배치가 바뀌면 식이 바뀌고, 응력과 처짐을 각각 검토해야 하며 단면을 90° 돌리면 I·Z도 달라져요. 이 값은 학습 모델이라 허용치가 아니에요.",
      basis: "official-stage-machinery-1 CORE 1-9 I=bh³/12, Z=bh²/6, σ=M/Z, δ=PL³/48EI·PL³/3EI, 예제(40×80 단면, 0.8 kN·m→18.75 MPa, 단순보 0.488 mm·외팔보 7.813 mm)",
    },
    {
      id: "sm1-16", area: "하중 계획", points: 3, showWork: true,
      prompt: "곧고 균일한 탄성 장주(E = 200 GPa, 약축 I = 2 × 10⁻⁷ m⁴, A = 8 × 10⁻⁴ m², 길이 3 m, 중심 압축)를 이상 모델로 검토합니다. ① 단면2차반경(mm), ② 한끝 고정·다른 끝 자유일 때 오일러 임계하중, ③ 양끝 핀일 때 오일러 임계하중을 구하세요.",
      blanks: [
        { kind: "number", label: "① 단면2차반경", answer: 15.81, abs: 0.02, unit: "mm" },
        { kind: "number", label: "② 고정-자유 Pcr", answer: 10.97, tolerance: 0.005, unit: "kN" },
        { kind: "number", label: "③ 양끝 핀 Pcr", answer: 43.86, tolerance: 0.005, unit: "kN" },
      ],
      explanation: "i = √(I/A) = √(2.5 × 10⁻⁴) ≈ 0.01581 m = 15.81 mm예요. 고정-자유는 K = 2라 Le = 6 m, Pcr = π²EI ÷ Le² = π² × 200×10⁹ × 2×10⁻⁷ ÷ 36 ≈ 10.97 kN이에요. 양끝 핀은 K = 1, Le = 3 m라 유효길이가 절반이 되어 4배인 43.86 kN이에요. 같은 부재도 끝단 구속과 약축에 따라 좌굴 특성이 달라요. 오일러 값은 이상 모델의 임계값이며 초기 휨·편심·항복을 반영한 허용하중이 아니에요.",
      basis: "official-stage-machinery-1 CORE 1-11 i=√(I/A), Le=KL(핀-핀 1, 고정-자유 2), Pcr=π²EI/Le², 예제(I 10⁻⁷·Le 2 m→49.348 kN, Le 2배→1/4), 허용하중 아님",
    },
    {
      id: "sm1-17", area: "하중 계획", points: 4, showWork: true,
      prompt: "반복 하중을 받는 부재의 응력 이력입니다. ① σmax = 90 MPa, σmin = 30 MPa일 때 평균응력, ② 응력진폭, ③ 응력비 R을 구하세요. ④ 공칭응력 35 MPa, 주어진 응력집중계수 Kt = 2.4일 때 국부 탄성 최대응력, ⑤ 마이너 모델에서 n1/N1 = 0.25, n2/N2 = 0.35일 때 손상합 D를 구하세요.",
      blanks: [
        { kind: "number", label: "① 평균응력", answer: 60, abs: 0.05, unit: "MPa" },
        { kind: "number", label: "② 응력진폭", answer: 30, abs: 0.05, unit: "MPa" },
        { kind: "number", label: "③ R", answer: 0.333, abs: 0.002, unit: "" },
        { kind: "number", label: "④ 국부 최대응력", answer: 84, abs: 0.1, unit: "MPa" },
        { kind: "number", label: "⑤ 손상합 D", answer: 0.6, abs: 0.005, unit: "" },
      ],
      explanation: "σm = (90 + 30) ÷ 2 = 60 MPa, σa = (90 − 30) ÷ 2 = 30 MPa로 진폭은 범위의 절반이에요. R = 30 ÷ 90 ≈ 0.333이고 완전 교번이면 −1이에요. 국부 최대응력 = Kt × 공칭 = 2.4 × 35 = 84 MPa예요. D = 0.25 + 0.35 = 0.6이지만 남은 사용시간이 40%라는 뜻은 아니에요. 피로 수명은 산포가 있고 재료·표면·환경에 따라 달라서 이 계산을 잔여 수명 보증으로 쓰지 않아요.",
      basis: "official-stage-machinery-1 CORE 1-13 σm·σa·R, Kt=국부/공칭, Miner D=Σni/Ni, 예제(80/20→50·30·0.25, ±60→R −1, 40×2→80, 0.2+0.3=0.5 잔여시간 아님)",
    },
    {
      id: "sm1-18", area: "하중 계획", points: 3, showWork: true,
      prompt: "선형·1자유도·감쇠 없는 질량-스프링 모델에서 m = 10 kg, k = 3610 N/m입니다. ① 고유각진동수, ② 고유진동수, ③ 주기, ④ 진폭 0.01 m일 때 가속도 진폭을 구하고, ⑤ 강성은 그대로 두고 질량을 4배로 하면 고유진동수가 어떻게 되는지 고르세요.",
      blanks: [
        { kind: "number", label: "① ωn", answer: 19, abs: 0.02, unit: "rad/s" },
        { kind: "number", label: "② fn", answer: 3.024, tolerance: 0.005, unit: "Hz" },
        { kind: "number", label: "③ 주기", answer: 0.3307, tolerance: 0.005, unit: "s" },
        { kind: "number", label: "④ 가속도 진폭", answer: 3.61, abs: 0.01, unit: "m/s²" },
        { kind: "choice", label: "⑤ 질량 4배", options: ["2배", "1/2", "1/4", "변하지 않음"], answer: [1] },
      ],
      explanation: "ωn = √(k/m) = √361 = 19 rad/s, fn = ωn ÷ 2π ≈ 3.024 Hz, T = 1 ÷ fn ≈ 0.331 s예요. 가속도 진폭 = Aωn² = 0.01 × 361 = 3.61 m/s²예요. fn은 √(1/m)에 비례하므로 질량 4배면 1/2이에요. 실제 구조는 여러 모드·감쇠를 가지므로 이 값을 장치의 운전 허용 영역으로 정하지 않아요. 공진은 감쇠와 가진 크기까지 함께 봐요.",
      basis: "official-stage-machinery-1 CORE 1-16 ωn=√(k/m), fn=ωn/2π, a=Aω², 질량 4배→1/2, 예제(4 kg·400 N/m→10 rad/s·1.592 Hz, 0.020 m→2 m/s²)",
    },
    {
      id: "sm1-19", area: "하중 계획", points: 3, showWork: true,
      prompt: "피치 2 mm인 세줄 나사입니다. ① 리드, ② 상대적으로 15회전할 때 축방향 이동량, ③ 90 rpm일 때 축방향 속력을 구하세요. ④ 단순 모델 T ≈ KdF에서 체결 토크 30 N·m, 공칭지름 0.016 m, 가정 계수 K = 0.20일 때 축력을 구하세요.",
      blanks: [
        { kind: "number", label: "① 리드", answer: 6, abs: 0.01, unit: "mm" },
        { kind: "number", label: "② 이동량", answer: 90, abs: 0.1, unit: "mm" },
        { kind: "number", label: "③ 축방향 속력", answer: 9, abs: 0.01, unit: "mm/s" },
        { kind: "number", label: "④ 축력", answer: 9375, abs: 5, unit: "N" },
      ],
      explanation: "리드 = 줄 수 × 피치 = 3 × 2 = 6 mm/rev예요. 이동량 = 6 × 15 = 90 mm, 속력 = Ln ÷ 60 = 6 × 90 ÷ 60 = 9 mm/s예요. 축력 F = T ÷ (Kd) = 30 ÷ (0.2 × 0.016) = 9375 N이에요. K는 나사면·좌면 마찰과 윤활에 따라 달라지는 가정 계수라 같은 토크라도 마찰 조건이 바뀌면 축력이 달라지고, 예제값은 현장 체결 기준이 아니에요. 너트가 돌지 않아도 침하·이완으로 축력이 줄 수 있어요.",
      basis: "official-stage-machinery-1 CORE 1-17 L=s p, 이동=L×회전수, 속력=Ln/60, T≈KdF, 예제(1.5 mm 두줄→3 mm, 20회전→60 mm, 120 rpm→6 mm/s, 20 N·m·0.012·0.20→8333.3 N)",
    },
    {
      id: "sm1-20", area: "하중 계획", points: 3,
      prompt: "와이어로프 교체 후보를 검토합니다. 옳은 설명을 모두 고르세요.",
      blanks: [{
        kind: "choice", label: "옳은 것", multi: true,
        options: [
          "같은 지름이면 6×19 계열과 6×36 계열을 대체품으로 그대로 승인할 수 있다",
          "같은 로프 크기에서 가는 소선이 많으면 일반적으로 굽힘피로에 유리하지만 굵은 소선의 마모 특성과 함께 비교한다",
          "오른 보통꼬임과 오른 랭꼬임은 로프 전체 꼬임 방향은 같고 소선 꼬임 관계가 다르다",
          "윤활과 외관 정리로 손상된 로프의 원래 강도가 복원된다",
          "사용 후 지름 감소는 초기 실측 기록과 지정 측정 조건으로 비교한다",
        ],
        answer: [1, 2, 4],
      }],
      explanation: "소선 구성은 굽힘피로와 마모 특성이 서로 다르므로 같은 지름이라는 이유만으로 대체를 승인하지 않아요. 보통꼬임은 소선과 스트랜드 꼬임이 반대, 랭꼬임은 같은 방향이고 오른·왼꼬임은 별도 방향 정보예요. 공칭 지름과 실측 지름은 늘 같지 않아 초기 실측 기록과 비교해요. 단선·마모·부식·변형은 각각 확인하고 교체 기준은 적용 규격·제품 조건으로 정해요.",
      basis: "official-stage-machinery-1 CORE 1-25 소선 크기와 굽힘·마모, 보통/랭꼬임과 오른/왼꼬임 분리, 공칭·실측 지름(초기 실측 비교), 6×19·6×36 대체 승인 금지, 윤활로 강도 복원 아님",
    },
    {
      id: "sm1-21", area: "전환 장치·제어", points: 3, showWork: true,
      prompt: "제동을 검토합니다(가정값의 학습 모델). ① 마찰계수 0.35, 법선력 1200 N, 유효반지름 0.12 m인 단일 마찰면 토크, ② 질량관성 0.08 kg·m²가 25 rad/s로 도는 회전 운동에너지, ③ 그 에너지를 정지각 10 rad 동안 모두 소산할 때 평균 저항 토크, ④ 같은 에너지를 0.5 s에 처리할 때 평균 일률을 구하세요.",
      blanks: [
        { kind: "number", label: "① 마찰 토크", answer: 50.4, abs: 0.05, unit: "N·m" },
        { kind: "number", label: "② 운동에너지", answer: 25, abs: 0.05, unit: "J" },
        { kind: "number", label: "③ 평균 토크", answer: 2.5, abs: 0.01, unit: "N·m" },
        { kind: "number", label: "④ 평균 일률", answer: 50, abs: 0.1, unit: "W" },
      ],
      explanation: "T = μNr = 0.35 × 1200 × 0.12 = 50.4 N·m예요. Ek = Iω² ÷ 2 = 0.08 × 625 ÷ 2 = 25 J, 평균 토크 = 일 ÷ 회전각(rad) = 2.5 N·m, 일률 = 25 ÷ 0.5 = 50 W예요. 회전각은 rad로 넣고 반지름 자리에 지름을 넣지 않아요. 정지 유지 능력과 반복 운동에너지 처리 능력은 다르며, 회생·전기 감속을 정지 유지 브레이크와 같게 보지 않아요. 실제 제동 일·정격은 제품 조건으로 확인해요.",
      basis: "official-stage-machinery-1 CORE 1-23 T=μNr_eff, Ek=Iω²/2, 평균 토크=일/각, 예제(0.3·1000·0.1→30 N·m, 0.05·20→10 J, 5 rad→2 N·m, 0.5 s→20 W)",
    },
    {
      id: "sm1-22", area: "전환 장치·제어", points: 3, showWork: true,
      prompt: "유압 회로입니다. ① 1회전당 배제용적 16 cm³, 1500 rpm, 체적효율 0.90인 용적식 펌프의 실제 토출량, ② 스로틀 전후 압력차 2 MPa, 통과 유량 12 L/min일 때 손실 동력을 구하고, ③ 각 밸브의 기능을 고르세요.",
      blanks: [
        { kind: "number", label: "① 토출량", answer: 21.6, abs: 0.05, unit: "L/min" },
        { kind: "number", label: "② 손실 동력", answer: 400, abs: 1, unit: "W" },
        { kind: "choice", label: "③ 릴리프 밸브", options: ["지정 방향으로만 통과", "설정 압력 부근에서 유체를 우회해 압력 제한", "유체 에너지 저장", "연결 유로 전환"], answer: [1] },
        { kind: "choice", label: "③ 체크 밸브", options: ["지정 방향으로만 통과", "설정 압력 부근에서 유체를 우회해 압력 제한", "유체 에너지 저장", "연결 유로 전환"], answer: [0] },
        { kind: "choice", label: "③ 축압기", options: ["지정 방향으로만 통과", "설정 압력 부근에서 유체를 우회해 압력 제한", "유체 에너지 저장", "연결 유로 전환"], answer: [2] },
      ],
      explanation: "Q ≈ ηv Vg n = 0.9 × 16 × 1500 = 21 600 cm³/min = 21.6 L/min이에요. 손실 = Δp × Q = 2 × 10⁶ × (12 ÷ 60 000) = 400 W이고 대체로 열이 돼요. 체크는 한 방향 통과, 릴리프는 압력 제한, 축압기는 에너지 저장, 방향 밸브는 유로 전환이에요. 릴리프·축압기를 위치 유지 장치로 보지 않고, 전원을 꺼도 축압기와 갇힌 유체에 에너지가 남을 수 있어요.",
      basis: "official-stage-machinery-1 CORE 1-35 Q≈ηvVg n, 손실 ΔpQ, 체크·릴리프·축압기 기능, 예제(20 cm³×1000×0.9→18 L/min, 1 MPa·10 L/min→166.7 W), 4/3 중립은 기호로 확인",
    },
    {
      id: "sm1-23", area: "전환 장치·제어", points: 3, showWork: true,
      prompt: "인버터로 4극 유도전동기를 구동합니다. ① 기본파 60 Hz일 때 동기속도, ② 30 Hz일 때 동기속도, ③ 학습용 일정 V/f 비가 380 V/60 Hz일 때 30 Hz의 이상 모델 전압을 구하고, ④ 기준 속도의 2배에서 같은 축 출력을 유지한다면 토크가 어떻게 되는지 고르세요.",
      blanks: [
        { kind: "number", label: "① 60 Hz 동기속도", answer: 1800, abs: 0.5, unit: "rpm" },
        { kind: "number", label: "② 30 Hz 동기속도", answer: 900, abs: 0.5, unit: "rpm" },
        { kind: "number", label: "③ 30 Hz 전압", answer: 190, abs: 0.5, unit: "V" },
        { kind: "choice", label: "④ 2배 속도·같은 출력", options: ["2배", "1/2", "같음"], answer: [1] },
      ],
      explanation: "ns = 120f ÷ 극수 = 120 × 60 ÷ 4 = 1800 rpm, 30 Hz면 900 rpm이에요. 실제 회전수는 부하와 슬립 때문에 동기속도보다 낮을 수 있어요. 380 ÷ 60 ≈ 6.33 V/Hz라 30 Hz에서 이상 전압 190 V예요. 같은 출력에서 T = P ÷ ω라 속도 2배면 토크 1/2이에요. 저속에서는 자기 냉각이 약해져 연속 토크가 제한될 수 있고, 드라이브 감속 기능과 기계 브레이크의 위치 유지는 다른 기능이에요.",
      basis: "official-stage-machinery-1 CORE 1-40 4극 50 Hz→1500·25 Hz→750 rpm, 400 V/50 Hz=8 V/Hz→25 Hz 200 V, 2배 속도 같은 출력→토크 1/2, 저속 냉각·감속≠유지 / 1-39 동기속도·슬립",
    },
    {
      id: "sm1-24", area: "전환 장치·제어", points: 3, showWork: true,
      prompt: "증분형 엔코더의 A·B상 원신호가 1회전당 2500주기입니다. ① 4체배 계수 값(count/rev), ② 1 count당 각도, ③ 리드 10 mm/rev 볼스크루에 직접 연결했을 때 1 count당 환산 이동량을 구하고, ④ 옳은 설명을 고르세요.",
      blanks: [
        { kind: "number", label: "① count/rev", answer: 10000, abs: 0, unit: "count" },
        { kind: "number", label: "② 각도", answer: 0.036, abs: 0.0005, unit: "°" },
        { kind: "number", label: "③ 환산 이동량", answer: 0.001, abs: 0.00005, unit: "mm" },
        {
          kind: "choice", label: "④ 옳은 것",
          options: ["표시 간격이 0.001 mm이면 실제 위치 오차도 0.001 mm 이하다", "분해능은 표시 간격이고 기준점·체결·전달 오차까지 확인해야 정확도를 말할 수 있다", "이미 4체배로 표시된 CPR에도 다시 4를 곱한다"],
          answer: [1],
        },
      ],
      explanation: "4체배는 A·B 두 상의 상승·하강 에지를 모두 세서 2500 × 4 = 10 000 count/rev, 360 ÷ 10 000 = 0.036°/count예요. 직접 연결이면 10 ÷ 10 000 = 0.001 mm/count예요. 이는 감속비·백래시·미끄럼·오차가 없는 환산 분해능이라 실제 위치 정확도의 보증이 아니에요. 증분형은 기준점 설정이 필요하고, 일반 리미트·감속 구간·최종 한계 보호는 기능이 서로 달라요.",
      basis: "official-stage-machinery-1 CORE 1-41 4체배(1000주기→4000 count→0.09°), 리드 20 mm·4000 count→0.005 mm, 분해능≠정확도, 이미 4체배 CPR에 다시 곱하지 않음",
    },
    {
      id: "sm1-25", area: "전환 장치·제어", points: 3, showWork: true,
      prompt: "위치 제어의 학습용 이상 병렬 PID입니다(적분 초기값 0, 비포화). 목표 50 mm, 측정 47 mm, 누적 오차 10 mm·s, 오차 변화율 −0.5 mm/s, Kp = 2 %/mm, Ki = 0.4 %/(mm·s), Kd = 2 %·s/mm입니다. ① 현재 오차, ② P·I·D 합을 구하고, ③ 0 → 200 mm 계단 목표에 응답 최고값이 212 mm일 때 오버슈트를 구하세요.",
      blanks: [
        { kind: "number", label: "① 오차", answer: 3, abs: 0.01, unit: "mm" },
        { kind: "number", label: "② PID 합", answer: 9, abs: 0.05, unit: "%" },
        { kind: "number", label: "③ 오버슈트", answer: 6, abs: 0.05, unit: "%" },
      ],
      explanation: "e = r − y = 3 mm예요. P = 2 × 3 = 6%, I = 0.4 × 10 = 4%, D = 2 × (−0.5) = −1%, 합 9%예요. 오버슈트 = (212 − 200) ÷ 200 = 6%예요. 출력이 포화된 동안 적분이 계속 누적되면 복귀가 느려지거나 오버슈트가 커질 수 있어 안티윈드업으로 관리해요. 폐루프라고 늘 정확·안정한 것은 아니며, 학습 계수는 실제 장치 게인 설정값이 아니에요.",
      basis: "official-stage-machinery-1 CORE 1-43 e=r−y, 이상 병렬 PID 예제(e 2·Kp 3→6%, 8 mm·s·0.5→4%, 0.5·1→0.5%, 합 10.5%), 0→100·105 mm→5%, 포화·안티윈드업",
    },
    {
      id: "sm1-26", area: "전환 장치·제어", points: 3, showWork: true,
      prompt: "전기 보호를 점검합니다. ① 단상 회로에서 나가는 전류 16.00 A, 돌아오는 전류 15.97 A일 때 잔류전류(mA)를 구하고, ② 설치점 예상 단락전류 12 kA에 차단 능력 10 kA인 차단기의 수치 비교 결과, ③ 옳은 설명을 고르세요.",
      blanks: [
        { kind: "number", label: "① 잔류전류", answer: 30, abs: 0.5, unit: "mA" },
        { kind: "choice", label: "② 차단 능력 비교", options: ["수치 비교 조건을 충족한다", "차단 능력이 예상 단락전류보다 작아 수치 비교부터 충족하지 못한다"], answer: [1] },
        {
          kind: "choice", label: "③ 옳은 것",
          options: ["모든 누전차단기(RCD)는 과부하·단락도 보호한다", "PE는 정상 부하 전류를 돌려보내는 중성선 역할을 한다", "A로 표시된 정격전류와 kA로 표시된 차단 능력은 다른 정보다"],
          answer: [2],
        },
      ],
      explanation: "잔류전류 = 16.00 − 15.97 = 0.03 A = 30 mA로, 검출 원리의 예제일 뿐 동작 감도·시간의 지정값이 아니에요. 차단 능력 10 kA는 예상 12 kA보다 작아요. 수치를 충족해도 정격전압·보호 협조·전체 적합성은 따로 확인해요. 잔류전류 보호와 과전류 보호는 원리가 달라 겸용 여부를 확인하고, PE는 노출 도전부의 보호 연결과 고장전류 경로, N은 정상 회로의 중성선이에요.",
      basis: "official-stage-machinery-1 CORE 1-45 잔류전류 예제(10.00/9.98 A→20 mA), 정격전류 A·차단 능력 kA(10 kA vs 15 kA), RCD≠과전류 보호, PE와 N 역할",
    },
    {
      id: "sm1-27", area: "안전·전환 계획", points: 3, showWork: true,
      prompt: "구동 고장 기록을 분석합니다. ① 축 출력 11 kW, 효율 0.88인 모터의 전기 입력과 ② 손실 동력, ③ 모터 온도가 35℃에서 59℃로 8분 동안 오를 때 평균 상승률을 구하고, ④ '위치 편차 과대' 경보가 떴을 때 원인을 좁히는 방법을 서술하세요.",
      blanks: [
        { kind: "number", label: "① 전기 입력", answer: 12.5, abs: 0.01, unit: "kW" },
        { kind: "number", label: "② 손실 동력", answer: 1.5, abs: 0.01, unit: "kW" },
        { kind: "number", label: "③ 평균 상승률", answer: 3, abs: 0.01, unit: "℃/min" },
        {
          kind: "self", label: "④ 원인 좁히기",
          model: "운전 명령 전달 → 실행 허용 → 드라이브 출력 → 기계의 실제 움직임 → 센서·통신의 유효성을 서로 다른 사실로 나눠 확인한다. 부하 증가·기계 구속·센서나 통신 이상·출력 한계를 각각 후보로 두고 기록된 경보와 이전 정상 조건(같은 경계)을 대조한다. 경보 한계를 임의로 높이거나 반복 복귀로 넘기지 않고, 정지 중에도 하중·압력·전기 에너지가 남을 수 있음을 고려해 원인을 확인한 뒤 정해진 복귀 조건을 따른다",
        },
      ],
      explanation: "입력 = 11 ÷ 0.88 = 12.5 kW, 손실 = 1.5 kW예요. (59 − 35) ÷ 8 = 3℃/min은 관측 변화율이지 경보 한계·허용 온도가 아니에요. 손실이 같아도 실제 온도는 열 방출·주위 조건·운전 시간에 따라 달라요. 움직이지 않는다고 곧바로 모터 고장으로 단정하지 않고 명령·허용·출력·실제값·센서를 분리해서 봐요.",
      basis: "official-stage-machinery-1 CORE 1-47 명령·허용·출력·실제값 분리, 손실 동력 예제(7.5 kW·0.90→8.333/0.833 kW), 온도 예제(40→55℃ 5 min→3℃/min), 경보 한계 임의 상향·반복 복귀 금지",
    },
    {
      id: "sm1-28", area: "안전·전환 계획", points: 3, showWork: true,
      prompt: "시운전 기능 시험을 기록합니다. ① 기준 거리 2.000 m에서 표시 2.006 m일 때 표시 오차(mm)와 ② 상대오차(%), ③ 반복 측정 2.003·2.006·2.004 m의 범위(mm)를 구하고, ④ 시험 기록에 남겨야 할 항목을 4가지 쓰세요.",
      blanks: [
        { kind: "number", label: "① 표시 오차", answer: 6, abs: 0.05, unit: "mm" },
        { kind: "number", label: "② 상대오차", answer: 0.3, abs: 0.005, unit: "%" },
        { kind: "number", label: "③ 반복 범위", answer: 3, abs: 0.05, unit: "mm" },
        {
          kind: "list", label: "④ 기록 항목", count: 4,
          options: [["대상 식별", "장치 식별", "대상"], ["시험 조건", "조건", "측정 조건"], ["계측", "계측기", "계측값", "측정값"], ["판정 기준", "기준"], ["결과", "시험 결과"], ["이상", "이상 사항"], ["조치", "조치 내용"], ["재확인", "재확인 결과"]],
        },
      ],
      explanation: "2.006 − 2.000 = +6 mm, 6 ÷ 2000 = +0.3%예요. 범위 = 2.006 − 2.003 = 3 mm예요. 반복성(범위)과 정확도(기준과의 차)는 다른 성능이고, 예제 오차를 합격값으로 쓰지 않아요. 합격 표시만 남기면 어떤 조건을 확인했는지 알 수 없으므로 대상·조건·계측·기준·결과·이상·조치·재확인을 연결해요. 무부하 기능 확인은 적재 조건·제동 적합성을 대신하지 않고, 법정 검사·안전진단도 시운전 기록으로 대신할 수 없어요.",
      basis: "official-stage-machinery-1 CORE 1-54 시험 기록(대상 식별·조건·계측·기준·결과·이상·조치·재확인), 예제(1.000/1.004 m→+4 mm·+0.4%, 1.002·1.004·1.003→2 mm), 무부하≠하중 시험",
    },
    {
      id: "sm1-29", area: "안전·전환 계획", points: 3,
      prompt: "무대기계의 공통 목표 위치(원점 기준)를 바꾸고 엔코더를 같은 이름의 부품으로 교체했습니다. 유지관리·변경 관리 관점에서 확인하고 기록할 내용을 서술하세요.",
      blanks: [{
        kind: "self", label: "변경 관리",
        model: "1) 영향 범위: 공통 목표 위치를 참조하는 모든 큐·관련 동작 범위·도면·기록에 영향이 가는지 확인한다. 2) 교체 부품: 같은 이름이라도 장착·정격·검출 특성이 같은지 확인하고 원점·전달비·방향 설정을 다시 확인한다. 3) 동작 복구와 적합성 확인은 별개이므로 변경 후 기능을 다시 시험하고 결과를 남긴다. 4) 변경 이유·대상·검토 결과·재확인 사항을 연결해 기록하고 관계자에게 전달한다. 5) 작업 중에는 전기·중력·압력 에너지를 함께 관리하고 토크 차단(STO)을 물리적 격리나 하중 지지로 보지 않는다. 6) 이후 같은 조건의 관측값 추세를 기록해 성능 저하를 판단한다(세 값만으로 허용치·원인 판정 금지)",
      }],
      explanation: "변경 관리의 핵심은 부품을 바꿨다는 사실이 아니라 그 변경이 닿는 범위를 찾아 다시 확인하고 기록하는 것이에요. 공통 목표 위치는 여러 큐가 참조하므로 하나만 고쳐도 다른 동작이 달라질 수 있어요. 증상과 원인, 교체와 적합성 확인을 분리하고 다른 제품의 교체 주기·폐기 기준을 옮겨 쓰지 않아요.",
      basis: "official-stage-machinery-1 CORE 1-55 변경 관리(공통 목표→참조 큐 영향, 같은 이름 부품≠같은 특성, 동작 복구≠적합성 확인, 변경 이유·대상·재확인 기록), STO≠격리, 추세 예제(2→3→5 mm)",
    },
    {
      id: "sm1-30", area: "전환 장치·제어", points: 3, showWork: true,
      prompt: "승강 무대를 검토합니다(일정 속도 구간, g = 9.81, 마찰·효율·가속 제외). ① 2.4 m를 0.12 m/s로 이동하는 시간, ② 총 이동 질량 800 kg을 0.12 m/s로 올리는 이상 승강 동력을 구하고, ③ 옳은 설명을 모두 고르세요.",
      blanks: [
        { kind: "number", label: "① 이동 시간", answer: 20, abs: 0.05, unit: "s" },
        { kind: "number", label: "② 이상 동력", answer: 941.76, tolerance: 0.005, unit: "W" },
        {
          kind: "choice", label: "③ 옳은 것", multi: true,
          options: [
            "리지드 체인은 전개 구간의 링크가 맞물려 압축력을 전달할 수 있다",
            "라인샤프트 공통 구동이면 모든 줄의 이동량과 장력이 항상 같다",
            "주행 한계 검출·과부하 검출·브레이크 하중 유지는 서로 다른 기능이다",
            "모터 정격만으로 전체 하중·제동·스트로크 적합성이 결정된다",
          ],
          answer: [0, 2],
        },
      ],
      explanation: "t = 2.4 ÷ 0.12 = 20 s(가감속 제외), P = mgv = 800 × 9.81 × 0.12 ≈ 941.8 W예요. 이 정적 동력은 실제 모터 선정값이 아니에요. 리지드 체인은 맞물린 링크로 압축력을 전달하지만 안내·길이·좌굴 조건은 제품별로 확인해요. 공통 구동이어도 드럼 유효 반경·줄 경로·하중 분담에 따라 줄마다 달라질 수 있고, 한계·검출·유지 기능은 각각 따로예요.",
      basis: "official-stage-machinery-1 CORE 1-48 일정 속도 예제(1.5 m·0.1 m/s→15 s), mgv(500 kg·0.1 m/s→490.5 W), 리지드 체인, 라인샤프트, 한계·검출·유지 구별",
    },
  ],
};
