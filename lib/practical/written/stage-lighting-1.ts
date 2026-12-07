import type { WrittenSet } from "../written-types";

/**
 * 무대조명 1급 실기 연습 (과목: 무대조명 Ⅰ·Ⅱ·Ⅲ, 100점 만점)
 * 근거: 국립극장 2026년도 실기 출제기준(조명디자인·조명장비 운용·조명작업 실행·컨트롤 시스템 운용·조명전기·작업안전),
 *       2026 공지 장비(컨벤셔널·무빙라이트·전원 배전반·전원 커넥터·콘트롤 시스템),
 *       passmate-store-pdf/_production/jobs/official-stage-lighting-1/draft 원고(사실 검수 완료본).
 * 1급 응시 후기는 없어 출제기준과 원고만으로 설계·계획 중심(도면 물량 산출, 단면 조도, 작업 일정과 위험 소통,
 * 상별 부하 배분, 전압강하, 디밍 호환, 유니버스·네트워크·백업 설계, 타임코드, 고장 분리, 정비 계획)으로 만들었다.
 * 서술형(self) 3문항은 모범 답안과 비교해 스스로 채점한다. 장면은 PASSMATE 자체 그림이다.
 */

const FONT = `font-family="Malgun Gothic, Noto Sans KR, sans-serif"`;
const OPEN = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>`;
const BG = `<rect width="640" height="400" fill="#ffffff"/><rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc" stroke="#1e3a5f" stroke-width="2"/>`;
const NAVY = "#1e3a5f";

/* ---------- 도면 기호 ---------- */
type Kind = "P" | "F" | "M";
function prof(x: number, y: number) {
  return `<rect x="${x - 14}" y="${y - 10}" width="28" height="16" rx="3" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/><path d="M${x - 6} ${y + 6} L${x + 6} ${y + 6} L${x + 4} ${y + 14} L${x - 4} ${y + 14} Z" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>`;
}
function fres(x: number, y: number) {
  return `<circle cx="${x}" cy="${y + 1}" r="13" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/><circle cx="${x}" cy="${y + 1}" r="6" fill="#dbeafe" stroke="${NAVY}" stroke-width="1.5"/>`;
}
function mover(x: number, y: number) {
  const pts = Array.from({ length: 6 }, (_, k) => {
    const a = (Math.PI / 3) * k;
    return `${(x + 14 * Math.cos(a)).toFixed(1)},${(y + 1 + 14 * Math.sin(a)).toFixed(1)}`;
  }).join(" ");
  return `<polygon points="${pts}" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/><circle cx="${x}" cy="${y + 1}" r="4" fill="${NAVY}"/>`;
}
const sym = (k: Kind, x: number, y: number) => (k === "P" ? prof(x, y) : k === "F" ? fres(x, y) : mover(x, y));

/* ---------- 01 조명도 물량 (기구 수는 아래 배열에서 센다) ---------- */
const BATTENS: { name: string; y: number; rig: Kind[] }[] = [
  { name: "3rd 전기", y: 96, rig: ["M", "P", "M", "P", "M"] },
  { name: "2nd 전기", y: 168, rig: ["F", "M", "F", "F", "M", "F"] },
  { name: "1st 전기", y: 240, rig: ["P", "F", "P", "M", "M", "P", "F", "P"] },
];
const countKind = (k: Kind) => BATTENS.reduce((n, b) => n + b.rig.filter((x) => x === k).length, 0);
const N_P = countKind("P"), N_F = countKind("F"), N_M = countKind("M");
const W_P = 750, W_F = 1000, W_M = 600;
const TOTAL_KW = (N_P * W_P + N_F * W_F + N_M * W_M) / 1000;
const SCENE_PLOT = `${OPEN}${BG}
<text x="34" y="46" font-size="17" font-weight="700" fill="${NAVY}">조명도(평면) — 전기 배튼 3열</text>
${BATTENS.map((b) => {
  const x0 = 170, x1 = 584, n = b.rig.length;
  return `<text x="34" y="${b.y + 6}" font-size="15" font-weight="700" fill="${NAVY}">${b.name}</text>` +
    `<line x1="140" y1="${b.y}" x2="606" y2="${b.y}" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>` +
    b.rig.map((k, i) => sym(k, x0 + ((x1 - x0) * i) / (n - 1), b.y + 10)).join("");
}).join("")}
<line x1="40" y1="296" x2="606" y2="296" stroke="${NAVY}" stroke-width="3"/>
<text x="606" y="314" font-size="13" fill="#475569" text-anchor="end">프로시니엄 · 객석 쪽 ↓</text>
<rect x="40" y="330" width="560" height="42" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
${prof(80, 348)}<text x="102" y="357" font-size="14" fill="${NAVY}">프로파일</text>
${fres(260, 347)}<text x="282" y="357" font-size="14" fill="${NAVY}">프레넬</text>
${mover(430, 347)}<text x="452" y="357" font-size="14" fill="${NAVY}">무빙라이트</text>
</svg>`;

/* ---------- 02 단면도 (1 m = 36 px, 가로·세로 같은 축척) ---------- */
const M = 36, FLOOR = 340, FX = 130;
const BAT_H = 7.5, FACE_H = 1.5, HORIZ = 6;
const fy = FLOOR - BAT_H * M, ax = FX + HORIZ * M, ay = FLOOR - FACE_H * M;
const SCENE_SECTION = `${OPEN}${BG}
<text x="34" y="46" font-size="17" font-weight="700" fill="${NAVY}">단면도 (가로·세로 같은 축척)</text>
<line x1="40" y1="${FLOOR}" x2="600" y2="${FLOOR}" stroke="${NAVY}" stroke-width="3"/>
<text x="596" y="${FLOOR - 8}" font-size="13" fill="#475569" text-anchor="end">무대 바닥</text>
<circle cx="${FX}" cy="${fy - 8}" r="5" fill="#94a3b8"/><line x1="${FX - 60}" y1="${fy - 8}" x2="${FX + 60}" y2="${fy - 8}" stroke="#94a3b8" stroke-width="5" stroke-linecap="round"/>
<rect x="${FX - 12}" y="${fy - 4}" width="24" height="16" rx="3" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>
<text x="${FX + 66}" y="${fy - 4}" font-size="14" fill="${NAVY}">배튼의 기구</text>
<line x1="${FX}" y1="${fy}" x2="${ax}" y2="${ay}" stroke="#f59e0b" stroke-width="3" stroke-dasharray="8 6"/>
<circle cx="${ax + 8}" cy="${ay}" r="10" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<line x1="${ax + 8}" y1="${ay + 10}" x2="${ax + 8}" y2="${FLOOR - 26}" stroke="${NAVY}" stroke-width="3"/>
<line x1="${ax + 8}" y1="${FLOOR - 26}" x2="${ax - 2}" y2="${FLOOR}" stroke="${NAVY}" stroke-width="3"/><line x1="${ax + 8}" y1="${FLOOR - 26}" x2="${ax + 18}" y2="${FLOOR}" stroke="${NAVY}" stroke-width="3"/>
<line x1="${ax - 2}" y1="${ay - 14}" x2="${ax - 2}" y2="${ay + 14}" stroke="#2563eb" stroke-width="3"/>
<text x="${ax + 26}" y="${ay - 6}" font-size="14" fill="${NAVY}">배우 얼굴(세로면)</text>
<line x1="${FX - 50}" y1="${fy}" x2="${FX - 50}" y2="${FLOOR}" stroke="#475569" stroke-width="1.5"/><line x1="${FX - 56}" y1="${fy}" x2="${FX - 44}" y2="${fy}" stroke="#475569" stroke-width="1.5"/>
<text x="${FX - 58}" y="${(fy + FLOOR) / 2}" font-size="14" font-weight="700" fill="${NAVY}" text-anchor="end">${BAT_H} m</text>
<line x1="${ax + 80}" y1="${ay}" x2="${ax + 80}" y2="${FLOOR}" stroke="#475569" stroke-width="1.5"/><line x1="${ax + 74}" y1="${ay}" x2="${ax + 86}" y2="${ay}" stroke="#475569" stroke-width="1.5"/>
<text x="${ax + 90}" y="${(ay + FLOOR) / 2 + 5}" font-size="14" font-weight="700" fill="${NAVY}">${FACE_H} m</text>
<line x1="${FX}" y1="${FLOOR + 22}" x2="${ax + 8}" y2="${FLOOR + 22}" stroke="#475569" stroke-width="1.5"/><line x1="${FX}" y1="${FLOOR + 16}" x2="${FX}" y2="${FLOOR + 28}" stroke="#475569" stroke-width="1.5"/><line x1="${ax + 8}" y1="${FLOOR + 16}" x2="${ax + 8}" y2="${FLOOR + 28}" stroke="#475569" stroke-width="1.5"/>
<text x="${(FX + ax + 8) / 2}" y="${FLOOR + 40}" font-size="14" font-weight="700" fill="${NAVY}" text-anchor="middle">수평거리 ${HORIZ} m</text>
</svg>`;

/* ---------- 09 네트워크 설계 배치 ---------- */
function box(x: number, y: number, w: number, h: number, lines: string[], fill = "#ffffff") {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${NAVY}" stroke-width="2"/>` +
    lines.map((t, i) => `<text x="${x + w / 2}" y="${y + 24 + i * 20}" font-size="${i === 0 ? 15 : 13}" font-weight="${i === 0 ? 700 : 400}" fill="${NAVY}" text-anchor="middle">${t}</text>`).join("");
}
const SCENE_LAYOUT = `${OPEN}${BG}
<text x="34" y="46" font-size="17" font-weight="700" fill="${NAVY}">조명 제어 배치 (선은 직접 설계)</text>
<rect x="110" y="70" width="420" height="190" rx="6" fill="#ffffff" stroke="#94a3b8" stroke-width="2" stroke-dasharray="7 5"/>
<text x="320" y="92" font-size="13" fill="#475569" text-anchor="middle">무대</text>
${box(250, 104, 140, 58, ["③ 상부 노드", "U5·U6 출력"], "#dbeafe")}
${box(124, 176, 130, 58, ["① 무대 좌 노드", "U1·U2 출력"], "#dbeafe")}
${box(386, 176, 130, 58, ["② 무대 우 노드", "U3·U4 출력"], "#dbeafe")}
<line x1="110" y1="276" x2="530" y2="276" stroke="${NAVY}" stroke-width="3"/>
<text x="530" y="294" font-size="12" fill="#475569" text-anchor="end">프로시니엄</text>
<text x="320" y="312" font-size="13" fill="#475569" text-anchor="middle">객석</text>
${box(200, 322, 240, 52, ["조정실", "메인 콘솔 · 백업 콘솔"])}
</svg>`;

/* ---------- 11 타임코드 시간표 (25 fps non-drop) ---------- */
const S0 = 60, X0 = 110, PXS = 24; // 60 s 위치, 1 s당 px
const sx = (s: number) => X0 + (s - S0) * PXS;
const TC_GO = 62 + 15 / 25;
const tcLabel = (s: number) => `00:01:${String(s - 60).padStart(2, "0")}:00`;
const SCENE_TC = `${OPEN}${BG}
<text x="34" y="46" font-size="17" font-weight="700" fill="${NAVY}">타임코드 이벤트 (25 fps non-drop)</text>
<line x1="${sx(60)}" y1="300" x2="${sx(80)}" y2="300" stroke="${NAVY}" stroke-width="2"/>
${Array.from({ length: 21 }, (_, i) => 60 + i).map((s) => `<line x1="${sx(s)}" y1="${s % 5 === 0 ? 290 : 295}" x2="${sx(s)}" y2="305" stroke="${NAVY}" stroke-width="1.5"/>` + (s % 5 === 0 ? `<text x="${sx(s)}" y="326" font-size="12" fill="${NAVY}" text-anchor="middle">${tcLabel(s)}</text>` : "")).join("")}
<line x1="${sx(TC_GO)}" y1="84" x2="${sx(TC_GO)}" y2="300" stroke="#f59e0b" stroke-width="3"/>
<text x="${sx(TC_GO) + 6}" y="80" font-size="14" font-weight="700" fill="#b45309">Q20 GO · 00:01:02:15</text>
<rect x="${sx(TC_GO)}" y="112" width="${5 * PXS}" height="26" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
<text x="${sx(TC_GO) + 5 * PXS + 8}" y="130" font-size="13" fill="${NAVY}">Q20 모든 변화 완료까지 5 s</text>
<rect x="40" y="170" width="560" height="44" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
<text x="56" y="197" font-size="14" fill="${NAVY}">조건 A: Q20에 follow 8 s  →  Q21 자동 실행 = ?</text>
<rect x="40" y="226" width="560" height="44" rx="8" fill="#ffffff" stroke="#94a3b8" stroke-width="1.5"/>
<text x="56" y="253" font-size="14" fill="${NAVY}">조건 B: Q20에 hang 8 s  →  Q21 자동 실행 = ?</text>
<text x="320" y="356" font-size="13" fill="#475569" text-anchor="middle">시:분:초:프레임</text>
</svg>`;

const TROUBLE = ["전원·분기", "네트워크(IP·유니버스 매핑)", "DMX 선로·종단", "패치·모드", "콘솔 재생 상태"];

export const stageLighting1Set: WrittenSet = {
  slug: "무대조명-1급",
  subject: "무대조명 Ⅰ·Ⅱ·Ⅲ",
  timeLimitSeconds: 7200,
  items: [
    {
      id: "sl1-01", area: "디자인·계획", points: 8, showWork: true,
      prompt: "그림은 조명도(평면)의 전기 배튼 세 열입니다. 기호별 기구 수를 세어 물량표를 만들고, 프로파일 750 W, 프레넬 1 kW, 무빙라이트 정격 입력 600 W(모두 가상 값)로 모든 기구를 동시에 최대로 켤 때의 유효전력 합을 구하세요.",
      scene: {
        svg: SCENE_PLOT,
        alt: "3rd, 2nd, 1st 전기 배튼 세 줄에 프로파일(사각형과 렌즈), 프레넬(이중 원), 무빙라이트(육각형) 기호가 섞여 걸려 있고, 아래쪽에 프로시니엄 선과 기호 범례가 있다",
        caption: "장면: 조명도 물량 산출",
      },
      blanks: [
        { kind: "number", label: "프로파일", answer: N_P, abs: 0, unit: "대" },
        { kind: "number", label: "프레넬", answer: N_F, abs: 0, unit: "대" },
        { kind: "number", label: "무빙라이트", answer: N_M, abs: 0, unit: "대" },
        { kind: "number", label: "유효전력 합", answer: TOTAL_KW, abs: 0.01, unit: "kW" },
      ],
      explanation: "배튼별로 세면 1st는 프로파일 4·프레넬 2·무빙 2, 2nd는 프레넬 4·무빙 2, 3rd는 무빙 3·프로파일 2라 프로파일 6, 프레넬 6, 무빙 7대예요. 전력은 6 × 750 + 6 × 1000 + 7 × 600 = 14 700 W = 14.7 kW예요. 이 값은 '전부 동시 최대'라는 가정의 합이고, 실제 회로 계획은 장면별 동시 사용·기동·상 배분을 따로 봐요. 물량표에는 예비 기구와 케이블·커넥터·부수기재도 도면에서 함께 뽑아요.",
      basis: "official-stage-lighting-1 CORE 1-22 표(평면도 위치·기호/범례) / 1-54 표(유효입력 W합, 동시 부하·실제 회로 확인) / 출제기준 1 조명디자인(조명계획도 분석·물량 산출)",
    },
    {
      id: "sl1-02", area: "디자인·계획", points: 7, showWork: true,
      prompt: "그림의 단면도에서 배튼의 기구가 배우 얼굴을 비춥니다. 기구에서 얼굴까지의 경사거리, 광선이 수평면과 이루는 각을 구하고, 이 방향 광도가 14 400 cd일 때 얼굴(세로면, 법선은 수평으로 기구 쪽을 향함)의 조도를 구하세요. (점광원 모형)",
      scene: {
        svg: SCENE_SECTION,
        alt: "무대 바닥에서 7.5 m 높이의 배튼에 기구가 있고, 수평으로 6 m 떨어진 곳에 바닥에서 1.5 m 높이의 배우 얼굴이 있으며, 기구에서 얼굴까지 점선 광선이 그려져 있다",
        caption: "장면: 단면도",
      },
      blanks: [
        { kind: "number", label: "경사거리", answer: 8.485, tolerance: 0.01, unit: "m" },
        { kind: "number", label: "수평면과 이루는 각", answer: 45, abs: 0.5, unit: "°" },
        { kind: "number", label: "얼굴 조도", answer: 141.42, tolerance: 0.01, unit: "lx" },
      ],
      explanation: "높이 차는 바닥 기준으로 같게 맞춰 7.5 − 1.5 = 6 m, 수평거리 6 m라 경사거리 r = √(6² + 6²) ≈ 8.49 m, 각은 arctan(6/6) = 45°예요. 세로면의 법선이 수평이라 광선과 법선 사이 각도 45°이고, E = I·cosθ/r² = 14 400 × 0.7071 ÷ 72 ≈ 141.4 lx예요. 배튼을 더 높이면 얼굴 쪽 입사각이 커져 cos 값이 줄어요. 높이나 수평거리만 r에 넣지 않아요.",
      basis: "official-stage-lighting-1 CORE 1-22 예제(자체 좌표 광원 z=6 m, 대상 z=1.5 m, 평면거리 4.5 m → 45°, 같은 기준점·단위) / 1-54 표(E=I cosθ/r², θ는 대상면 법선과 광선)",
    },
    {
      id: "sl1-03", area: "디자인·계획", points: 8, showWork: true,
      prompt: "아래 작업 계획에서 B(상부 매달기)와 C(바닥 케이블 포설)는 같은 구역의 위·아래라 동시에 하지 않기로 했습니다. 다른 자원 충돌이 없을 때 반입 시작부터 포커스 완료까지의 최소 시간을 구하고, 무대감독이 일정 단축을 위해 B와 C를 동시에 하자고 요청할 때 어떻게 위험을 설명하고 조정할지 쓰세요.",
      table: {
        caption: "작업 계획",
        head: ["작업", "시간", "시작 조건"],
        rows: [
          ["A 반입·분류", "60분", "첫 작업"],
          ["B 상부 매달기", "120분", "A 뒤"],
          ["C 바닥 케이블 포설", "90분", "A 뒤 (B 구역 바로 아래)"],
          ["D 콘솔 설치·패치 입력", "50분", "A 뒤 (조정실, 독립)"],
          ["E 전원·데이터 점검", "30분", "B·C·D 모두 끝난 뒤"],
          ["F 포커스", "150분", "E 뒤"],
        ],
      },
      blanks: [
        { kind: "number", label: "최소 소요 시간", answer: 450, abs: 0, unit: "분" },
        { kind: "self", label: "위험 설명과 조정안", model: "위험: B를 하는 동안 공구·클램프·부품·기구가 떨어지면 바로 아래에서 케이블을 까는 C 작업자가 맞을 수 있고, 고소작업대·리프트 이동과 바닥 케이블이 서로 걸려요. 안전모만으로는 낙하 위험을 없애지 못해요.\n조정안: ① 시간 분리 — B 동안 C 인원은 D 보조·케이블 사전 준비(길이별 정리·라벨)나 B 구역 밖 포설부터 해요. ② 구역 분리 — 무대기계 담당과 협의해 배튼을 작업 높이로 내려 매다는 방식이 가능하면 높이 위험 자체를 줄여요. ③ 동시 진행이 꼭 필요하면 하부 출입 통제선·낙하 방호·감시자·신호를 정하고 위험성평가에 반영해요.\n소통: 단축 가능 시간(동시 진행 시 360분, 90분 차이)과 남는 위험을 함께 알리고, 결정·담당·조건을 작업 전 회의에서 전달하고 기록해요." },
      ],
      explanation: "A 60분 뒤 B와 C는 순서대로 120 + 90 = 210분, D는 같은 시간에 50분이라 E는 A 뒤 210분에 시작해요. 60 + 210 + 30 + 150 = 450분(7시간 30분)이에요. B·C를 동시에 하면 360분이지만, 상부 작업 아래 사람이 있는 공동 위험이 생겨요. 일정 단축은 위험 대책과 함께 결정하고, 예비 시간을 안전 확인 생략의 근거로 쓰지 않아요.",
      basis: "official-stage-lighting-1 CORE 1-25 표·예제(선후조건, 독립 작업 동시 시 최댓값, 직렬 합, 고소/상부 작업과 통행 무조건 동시 진행 안 함) / 1-59 표(동시 작업 조정, 대책 우선순위) / 1-61 표(낙하·하부 구역)",
    },
    {
      id: "sl1-04", area: "전기·부하", points: 9, showWork: true,
      prompt: "아래 8개 조명 회로를 삼상 4선식(균형 Y, 상전압 230 V)의 세 상에 나눠 연결하려 합니다. 모든 회로가 동시에 전부하(저항성, 역률 1)일 때 세 상을 같게 하는 상당 부하와 그때의 상전류를 구하고, 회로 배분안을 쓰세요.",
      table: {
        caption: "회로별 부하",
        head: ["회로", "C1", "C2", "C3", "C4", "C5", "C6", "C7", "C8"],
        rows: [["부하(kW)", "3.2", "2.4", "2.0", "1.6", "1.6", "1.2", "0.8", "0.4"]],
      },
      blanks: [
        { kind: "number", label: "상당 부하", answer: 4.4, abs: 0.01, unit: "kW" },
        { kind: "number", label: "상전류", answer: 19.13, tolerance: 0.01, unit: "A" },
        { kind: "self", label: "배분안", model: "합계 13.2 kW ÷ 3 = 상당 4.4 kW.\n예) L1: C1 3.2 + C6 1.2 = 4.4 kW / L2: C2 2.4 + C3 2.0 = 4.4 kW / L3: C4 1.6 + C5 1.6 + C7 0.8 + C8 0.4 = 4.4 kW (상마다 4.4 kW면 다른 조합도 정답).\n각 상 19.13 A. 확인: 선간전압 230 × √3 ≈ 398.4 V, √3 × 398.4 × 19.13 ≈ 13.2 kW.\n주의: 실제로는 장면마다 동시에 켜지는 회로가 달라 주요 장면별로도 상 불균형을 보고, LED 전원의 비선형 전류·기동 전류와 중성선 전류, 분기 보호·커넥터 정격을 따로 확인한다." },
      ],
      explanation: "합계 13.2 kW를 셋으로 나누면 상당 4.4 kW예요. 역률 1이라 상전류 = 4400 ÷ 230 ≈ 19.13 A이고, Y 결선에서 선전류도 같아요. 검산은 P = √3·V_L·I_L·cosφ로 해요. 총 W를 3으로 나눈 표만으로 실제 균형이 보장되지는 않아요. 장면별 동시 사용, LED 전원의 고조파로 인한 중성선 전류(보호도체와 다름)를 함께 확인해요.",
      basis: "official-stage-lighting-1 CORE 1-39 표(Y: V_L=√3V_ph·I_L=I_ph, P=√3V_LI_Lcosφ, 부하 배분은 상별 입력·동시운전 확인, 중성선 이상 균형 0·비선형 부하) / 1-54 표(동시 부하·회로 접속 확인)",
    },
    {
      id: "sl1-05", area: "전기·부하", points: 6, showWork: true,
      prompt: "단상 230 V 분기 하나에 LED 무빙라이트 6대(각 정상 입력 250 W, 진역률 0.85)와 텅스텐 프레넬 4대(각 1 kW, 역률 1)를 연결합니다. 유효전력 합, 개별 피상전력의 산술합, LED 1대와 프레넬 1대의 정상 입력 전류를 구하세요.",
      blanks: [
        { kind: "number", label: "유효전력 합", answer: 5500, abs: 1, unit: "W" },
        { kind: "number", label: "피상전력 산술합", answer: 5764.7, tolerance: 0.01, unit: "VA" },
        { kind: "number", label: "LED 1대 전류", answer: 1.279, tolerance: 0.01, unit: "A" },
        { kind: "number", label: "프레넬 1대 전류", answer: 4.348, tolerance: 0.01, unit: "A" },
      ],
      explanation: "유효전력은 6 × 250 + 4 × 1000 = 5500 W예요. LED 1대의 피상전력은 250 ÷ 0.85 ≈ 294.1 VA라 산술합은 6 × 294.1 + 4000 ≈ 5764.7 VA인데, 전류 파형이 다른 부하의 VA를 단순히 더한 값은 회로 전체의 정확한 피상전력과 다를 수 있어요. 전류는 I = P/(V·PF)라 LED 250 ÷ (230 × 0.85) ≈ 1.28 A, 프레넬 1000 ÷ 230 ≈ 4.35 A예요. 돌입 전류와 분기 보호 정격은 따로 확인해요.",
      basis: "official-stage-lighting-1 CORE 1-54 표·예제(W와 VA 합 구별, LED 200 W/PF0.8 예제, I=P/(V·PF)) / 1-38 단상 전력·역률",
    },
    {
      id: "sl1-06", area: "전기·부하", points: 7, showWork: true,
      prompt: "가상 케이블 값 r = 0.8 Ω/km, x = 0.1 Ω/km, 편도 50 m, 선전류 20 A, 지상 역률 cosφ = 0.9로 정상 교류 전압강하 근사값을 단상과 균형 삼상으로 각각 구하세요. 또 제시된 기준 허용전류 40 A에 보정계수 0.87과 0.8을 함께 적용한 값을 구하세요.",
      blanks: [
        { kind: "number", label: "단상 전압강하", answer: 1.527, tolerance: 0.01, unit: "V" },
        { kind: "number", label: "균형 삼상 전압강하", answer: 1.323, tolerance: 0.01, unit: "V" },
        { kind: "number", label: "보정한 허용전류", answer: 27.84, tolerance: 0.01, unit: "A" },
      ],
      explanation: "sinφ = √(1 − 0.81) ≈ 0.436, r·cosφ + x·sinφ = 0.72 + 0.0436 ≈ 0.764 Ω/km예요. 단상은 2·I·L(…) = 2 × 20 × 0.05 × 0.764 ≈ 1.53 V, 균형 삼상은 √3·I·L(…) ≈ 1.32 V예요. L은 편도 길이(km)로 넣어요. 보정은 40 × 0.87 × 0.8 = 27.84 A예요. 계수는 문제에 준 값이고, 실제 표와 보정계수는 재료·절연·온도·포설·집합 조건에 맞는 현행 기준에서 찾아요.",
      basis: "official-stage-lighting-1 CORE 1-41 표(단상 ΔV≈2IL(r cosφ+x sinφ), 균형삼상 √3IL(…), L 편도·r/x 길이당, 보정 예제 32 A×0.8×0.7, 임의 계수를 현행 기준으로 쓰지 않음)",
    },
    {
      id: "sl1-07", area: "전기·부하", points: 6, showWork: true,
      prompt: "이상적인 전방위상 디머에 정현파 230 V, 고정 저항 부하(전부 도통 시 1000 W)를 연결하고 점호각 α = 120°로 했습니다. 전력비 g = 1 − α/π + sin2α/(2π)로 부하 전력과 출력 실효전압을 구하세요. 또 디머 출력의 'Non-Dim' 같은 설정 이름에 대한 옳은 판단을 고르세요.",
      blanks: [
        { kind: "number", label: "부하 전력", answer: 195.5, tolerance: 0.01, unit: "W" },
        { kind: "number", label: "출력 실효전압", answer: 101.7, tolerance: 0.01, unit: "V" },
        { kind: "choice", label: "Non-Dim 설정", options: ["Non-Dim·Always-On 이름이면 모든 제조사에서 릴레이처럼 전원을 그대로 통과시킨다", "같은 이름이라도 실제 전기 기능(전압 조정·스위칭 경로)이 제품마다 다를 수 있어 그 모듈 문서와 기구 요구 조건으로 확인한다", "디머 100 %는 언제나 상시 전원 직결과 같다"], answer: [1] },
      ],
      explanation: "α = 120°(2π/3)이면 g = 1 − 2/3 + sin240°/(2π) ≈ 0.3333 − 0.1378 = 0.1955라 전력은 약 195.5 W예요. 도통 시간비 1/3과 전력비는 달라요. 실효전압은 230 × √0.1955 ≈ 101.7 V예요. 설정 이름은 회사마다 뜻이 달라, 일부 모듈의 Non-Dim에는 전압 조정이 남기도 해요. 데이터 디밍 LED 기구는 문서가 요구하는 전원 조건과 실제 출력 파형을 확인하고 연결해요.",
      basis: "official-stage-lighting-1 CORE 1-43 표·예제(g 식, α=120° 전력비 0.1955, 도통시간비 1/3과 다름, Vrms비=√g) / 1-44 표·예제(Non-Dim/Switched/Always-On 장비별, ETC 일부 Non-Dim 전압조정 남음, 100%≠직결)",
    },
    {
      id: "sl1-08", area: "제어·시스템", points: 7, showWork: true,
      prompt: "무빙라이트 24대(가상 34슬롯 모드)와 LED PAR 48대(가상 8슬롯 모드)를 패치합니다. 한 기구는 두 유니버스에 걸칠 수 없을 때, 필요한 데이터 슬롯 합, 한 유니버스에 넣을 수 있는 무빙라이트 최대 대수, 필요한 최소 유니버스 수를 구하세요.",
      blanks: [
        { kind: "number", label: "슬롯 합", answer: 1200, abs: 0, unit: "슬롯" },
        { kind: "number", label: "유니버스당 무빙 최대", answer: 15, abs: 0, unit: "대" },
        { kind: "number", label: "최소 유니버스 수", answer: 3, abs: 0, unit: "개" },
      ],
      explanation: "슬롯 합은 24 × 34 + 48 × 8 = 816 + 384 = 1200이고, 1200 ÷ 512 ≈ 2.3이라 적어도 3개가 필요해요. 무빙은 512 ÷ 34 ≈ 15.06이라 유니버스당 15대(510슬롯)예요. 예: U1 무빙 15대, U2 무빙 9대(306) + PAR 25대(200) = 506, U3 PAR 23대(184)로 3개에 들어가요. 실제로는 위치·노드 출력별로 묶고, 증설 여유와 모드 변경을 고려해 빈 슬롯을 남기기도 해요.",
      basis: "official-stage-lighting-1 CORE 1-45 표·예제(512 데이터 슬롯, 점유 범위, 24슬롯 21기구 예제, 490 시작 24슬롯은 513으로 수용 불가 → 유니버스 넘김 가정 안 함)",
    },
    {
      id: "sl1-09", area: "제어·시스템", points: 8,
      prompt: "그림처럼 6개 유니버스를 무대 좌·우·상부의 노드 3대로 출력합니다. 메인 콘솔이 멈춰도 공연을 이어 갈 수 있는 sACN 조명 네트워크를 설계해 쓰세요. (구성 장비, IP·유니버스 계획, 이중화와 공유 장애점, 하위 DMX, 확인 시험을 포함)",
      scene: {
        svg: SCENE_LAYOUT,
        alt: "무대 평면 안에 상부 노드(U5·U6), 무대 좌 노드(U1·U2), 무대 우 노드(U3·U4)가 있고, 프로시니엄 너머 객석 뒤 조정실에 메인 콘솔과 백업 콘솔이 있다. 장비 사이 연결선은 그려져 있지 않다",
        caption: "장면: 조명 제어 배치",
      },
      blanks: [{
        kind: "self", label: "네트워크 설계",
        model: "구성: 메인·백업 콘솔 → 관리형 스위치(조정실) → 노드 3대. 조명 전용 서브넷(예 10.101.0.0/24, 다른 망과 VLAN 분리), 콘솔 .10·.11, 노드 .21·.22·.23 고정 IP, 중복 없이 기록.\n유니버스: sACN(UDP 5568) 멀티캐스트 U1~U6 = 239.255.0.1~0.6. 노드①은 U1·U2, ②는 U3·U4, ③은 U5·U6을 물리 DMX 포트에 매핑한 표를 만든다. 스위치는 IGMP snooping과 querier를 한 곳에서 켜고 동작을 확인한다.\n이중화: 백업 콘솔은 같은 소프트웨어 버전·기구 라이브러리·쇼 파일로 동기화하고, 6개 유니버스 출력을 모두 지원하는지와 자동 전환 조건을 확인한다. 스위치·전원이 공유 장애점이므로 콘솔·스위치에 UPS, 예비 스위치·케이블과 수동 전환 절차를 준비한다.\n하위 DMX: 노드 포트마다 데이지 체인, 끝에 종단, 분기는 활성 분배기.\n확인: 메인 정지 → 백업 출력 유지 → 복귀까지 장면이 유지되는지, 노드별 유니버스 수신과 기구 응답을 시험하고 IP·매핑·결과를 기록한다.",
      }],
      explanation: "핵심은 ① 주소 계획(IP·멀티캐스트 그룹·노드 포트 매핑)을 분리해 기록하고, ② 콘솔 이중화와 망·전원의 공유 장애점을 따로 보고, ③ 실제 전환 시험으로 확인하는 거예요. 제어기가 두 대여도 스위치 한 대를 함께 쓰면 그 스위치 고장에 둘 다 끊겨요. ping이 된다고 유니버스가 전달된다는 뜻은 아니고, 웹 화면 접속과 sACN 그룹 수신도 따로 확인해요.",
      basis: "official-stage-lighting-1 CORE 1-48 표(sACN UDP 5568, 239.255.hi.lo, 유니버스↔물리 출력 매핑) / 1-49 표(서브넷·VLAN·IGMP snooping·querier, ping≠조명 데이터) / 1-53 표(Primary/Backup 역할, 일치 조건, 출력 범위, 공유 장애, 시험·기록) / 1-46 표(데이지 체인·종단·활성 분배)",
    },
    {
      id: "sl1-10", area: "제어·시스템", points: 6, showWork: true,
      prompt: "네트워크 설정표를 점검합니다. sACN 유니버스 770의 대표 IPv4 멀티캐스트 그룹, Art-Net의 UDP 포트 0x1936의 10진수, /26 서브넷의 일반 호스트 수, 10.20.30.130/26이 속한 네트워크 주소를 쓰세요.",
      blanks: [
        { kind: "text", label: "유니버스 770 그룹", accept: ["239.255.3.2"] },
        { kind: "number", label: "0x1936 (10진수)", answer: 6454, abs: 0 },
        { kind: "number", label: "/26 일반 호스트 수", answer: 62, abs: 0, unit: "개" },
        { kind: "text", label: "10.20.30.130/26의 네트워크", accept: ["10.20.30.128", "10.20.30.128/26"] },
      ],
      explanation: "770 = 3 × 256 + 2라 그룹은 239.255.3.2예요. 0x1936 = 1 × 4096 + 9 × 256 + 3 × 16 + 6 = 6454이고, sACN은 5568을 써요. 포트 번호는 유니버스나 물리 출력 번호가 아니에요. /26은 주소 64개에서 네트워크·브로드캐스트를 뺀 62개가 일반 호스트이고, .130은 .128~.191 범위라 네트워크 주소가 10.20.30.128이에요.",
      basis: "official-stage-lighting-1 CORE 1-48 표·예제(Art-Net 0x1936=6454, sACN 5568, 유니버스 257 → 239.255.1.1) / 1-49 표·예제(/26 mask 255.255.255.192, 64주소·일반 62host, 네트워크 판별)",
    },
    {
      id: "sl1-11", area: "제어·시스템", points: 7, showWork: true,
      prompt: "그림의 타임코드(25 fps non-drop)로 Q20을 실행합니다. Q20 GO 시각을 초로 바꾸고, 같은 시각의 프레임 번호(00:00:00:00 = 0번)를 구하세요. 또 Eos 계열 정의(follow는 큐 실행 기준, hang은 큐 완료 기준)로 조건 A와 B에서 Q21이 자동 실행되는 타임코드 위치를 초로 구하세요.",
      scene: {
        svg: SCENE_TC,
        alt: "타임코드 눈금 위에 Q20 GO 시각 00:01:02:15가 표시되고, Q20이 5초 동안 완료되는 막대가 있다. 아래에 조건 A follow 8초, 조건 B hang 8초 상자가 있고 Q21 실행 시각은 물음표로 되어 있다",
        caption: "장면: 타임코드 이벤트",
      },
      blanks: [
        { kind: "number", label: "Q20 GO (초)", answer: 62.6, abs: 0.01, unit: "s" },
        { kind: "number", label: "프레임 번호", answer: 1565, abs: 0 },
        { kind: "number", label: "조건 A의 Q21", answer: 70.6, abs: 0.01, unit: "s" },
        { kind: "number", label: "조건 B의 Q21", answer: 75.6, abs: 0.01, unit: "s" },
      ],
      explanation: "00:01:02:15는 62초 + 15프레임이고, 25 fps에서 1프레임은 40 ms라 62 + 15/25 = 62.6 s, 프레임 번호는 62 × 25 + 15 = 1565예요. follow는 GO부터 세서 62.6 + 8 = 70.6 s, hang은 완료(62.6 + 5 = 67.6 s)부터 세서 75.6 s예요. 같은 8 s라도 기준이 달라 5 s 차이가 나요. 프레임 수를 소수 초로 바로 읽지 않고, 30 fps·drop-frame은 규칙이 달라요.",
      basis: "official-stage-lighting-1 CORE 1-52 표·예제(25 fps non-drop 00:00:10:12 → 10.48 s·frame 262, 1 frame 40 ms) / 1-51 표·예제(Eos follow 시작 기준·hang 완료 기준, 완료 5 s + follow 8 → 8 s, hang 8 → 13 s)",
    },
    {
      id: "sl1-12", area: "제어·시스템", points: 6, showWork: true,
      prompt: "공연에 8개 유니버스가 필요한데 백업 콘솔은 동시에 6개 유니버스까지만 출력합니다. 메인이 멈췄을 때 출력하지 못하는 유니버스 수와 데이터 슬롯 수를 구하고, 메인·백업 콘솔이 스위치 한 대를 함께 쓰는 구성에 대한 옳은 판단을 고르세요.",
      blanks: [
        { kind: "number", label: "부족한 유니버스", answer: 2, abs: 0, unit: "개" },
        { kind: "number", label: "부족한 슬롯", answer: 1024, abs: 0, unit: "슬롯" },
        { kind: "choice", label: "스위치 공유", options: ["콘솔이 두 대라 네트워크 장애에도 출력이 이어진다", "공유 스위치가 고장 나면 두 콘솔 출력이 함께 끊길 수 있어 망 이중화나 대체 절차를 따로 검토한다", "백업에서 쇼 파일이 열리면 전체 출력 대체가 확인된 것이다"], answer: [1] },
      ],
      explanation: "8 − 6 = 2개 유니버스, 2 × 512 = 1024 슬롯이 백업 전환 때 빠져요. 어떤 유니버스(보통 핵심 장면의 기구)를 백업이 맡을지 정하거나 출력 범위가 맞는 장비를 준비해요. 콘솔 이중화는 제어기만의 대비라 스위치·전원·게이트웨이 같은 공유 장애점은 따로 봐요. 쇼 파일이 열린다는 것과 실제 출력이 대체된다는 것은 다르니 전환 시험으로 확인하고 기록해요.",
      basis: "official-stage-lighting-1 CORE 1-53 표·예제(필요 8유니버스 4096슬롯, 백업 6유니버스 → 부족 2/1024, 스위치 공유 장애, 쇼파일 열림≠전체 대체)",
    },
    {
      id: "sl1-13", area: "안전·운영", points: 6,
      prompt: "공연 전 점검에서 생긴 증상입니다. 각 증상에서 가장 먼저 확인할 경계를 고르세요.",
      blanks: [
        { kind: "choice", label: "노드 하나의 유니버스 3 기구만 전부 무응답, 노드 ping은 되고 노드 화면에 유니버스 3 수신 표시가 없음", options: TROUBLE, answer: [1] },
        { kind: "choice", label: "RDM 목록에 기구가 보이고 주소도 맞는데, 색을 바꾸면 팬이 움직임", options: TROUBLE, answer: [3] },
        { kind: "choice", label: "같은 체인의 뒤쪽 기구들만 불규칙하게 깜박이고, 체인 끝에 종단이 없음", options: TROUBLE, answer: [2] },
        { kind: "choice", label: "큐를 바꿔도 한 채널의 출력값이 그대로이고 그 채널에 park 표시가 있음", options: TROUBLE, answer: [4] },
      ],
      explanation: "증상의 범위로 경계를 좁혀요. 노드는 살아 있는데 한 유니버스 수신이 없으면 프로토콜·그룹·유니버스 매핑 쪽이에요. 주소는 맞는데 엉뚱한 속성이 움직이면 기구 모드와 콘솔 프로파일이 다른 거예요. 체인 뒤쪽만 불안정하면 선로·종단·분배를, 출력값이 고정되고 park가 보이면 콘솔 재생 상태를 봐요. 한 번에 하나만 바꾸고 결과를 기록해요.",
      basis: "official-stage-lighting-1 CORE 1-55 표(증상 범위→네트워크·DMX·패치·재생 경계, 한 변경과 결과) / 1-53 예제(ping 성공·일부 유니버스 무응답) / 1-45 표(모드 불일치) / 1-46 표(종단) / 1-50 표(park 등 재생 상태)",
    },
    {
      id: "sl1-14", area: "안전·운영", points: 5, showWork: true,
      prompt: "정비 기록을 검토합니다. 같은 기구를 같은 거리·각도·출력·측정기로 잰 조도가 640 lx에서 512 lx로 바뀌었고, 누적 사용 시간은 2310 h에서 2485 h가 됐습니다. 현재 조도의 비율과 두 점검 사이 사용 시간을 구하고, 옳은 판단을 고르세요.",
      blanks: [
        { kind: "number", label: "현재/이전 조도 비율", answer: 80, abs: 0.1, unit: "%" },
        { kind: "number", label: "점검 사이 사용 시간", answer: 175, abs: 0, unit: "h" },
        { kind: "choice", label: "판단", options: ["광량 감소의 원인은 렌즈 오염으로 확정된다", "오염·LED 성능 변화·출력 설정·측정 조건 등을 구별해 확인하고 조치와 결과를 기록한다", "175 h를 모든 기구의 공통 청소 주기로 정한다"], answer: [1] },
      ],
      explanation: "512 ÷ 640 = 0.8이라 80 %(20 % 감소), 사용 시간은 2485 − 2310 = 175 h예요. 조도가 줄어든 까닭은 렌즈·보호창 오염, LED 노화, 출력 설정, 측정 오차 등 여러 가지라 하나로 단정하지 않아요. 청소 주기는 분진·연무·열 같은 사용 환경과 제조사 문서로 기구별로 정하고, 전원 분리·냉각·허용된 약품 등 설명서 범위 안에서 정비해요.",
      basis: "official-stage-lighting-1 CORE 1-56 표·예제(조도 500→425 lx 85%, 누적 1240→1395 h 155 h, 원인 단정 금지, 환경·기종별 주기)",
    },
    {
      id: "sl1-15", area: "안전·운영", points: 4,
      prompt: "공동 작업의 위험성평가와 대응입니다. 물음에 맞는 것을 고르세요.",
      blanks: [
        { kind: "choice", label: "가장 먼저 검토할 대책", options: ["보호구 지급", "관리적 대책(작업 절차·교육)", "공학적 대책(방호·차단장치)", "위험 제거·대체"], answer: [3] },
        { kind: "choice", label: "급박한 위험을 발견한 작업자", options: ["맡은 작업을 끝낸 뒤 보고한다", "작업을 중지하고 대피한 뒤 지체 없이 보고한다", "원인을 스스로 판단해 바로 작업을 다시 시작한다"], answer: [1] },
      ],
      explanation: "대책은 위험 제거·대체 → 공학적 대책 → 관리적 대책 → 보호구 순으로 검토해요. 보호구만으로 위험을 없앴다고 보지 않아요. 급박한 위험에서는 중지·대피·보고를 이어서 하고, 재개는 원인·조치·남은 위험을 확인하고 관계자에게 알린 뒤 정해요. 점수가 낮아졌다는 문서만으로 대책이 실제로 이행됐다고 보지 않아요.",
      basis: "official-stage-lighting-1 CORE 1-59 표(대책 우선순위 제거/대체→공학적→관리적→보호구, 급박한 위험 중지·대피·보고, 재개 조건)",
    },
  ],
};
