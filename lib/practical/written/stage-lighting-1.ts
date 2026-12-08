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
      id: "sl1-01", area: "디자인·계획", points: 4, showWork: true,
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
      id: "sl1-02", area: "디자인·계획", points: 3, showWork: true,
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
      id: "sl1-03", area: "디자인·계획", points: 4, showWork: true,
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
      id: "sl1-04", area: "전기·부하", points: 4, showWork: true,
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
      id: "sl1-05", area: "전기·부하", points: 3, showWork: true,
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
      id: "sl1-06", area: "전기·부하", points: 3, showWork: true,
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
      id: "sl1-07", area: "전기·부하", points: 3, showWork: true,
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
      id: "sl1-08", area: "제어·시스템", points: 3, showWork: true,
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
      id: "sl1-09", area: "제어·시스템", points: 4,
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
      id: "sl1-10", area: "제어·시스템", points: 3, showWork: true,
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
      id: "sl1-11", area: "제어·시스템", points: 3, showWork: true,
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
      id: "sl1-12", area: "제어·시스템", points: 3, showWork: true,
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
      id: "sl1-13", area: "안전·운영", points: 3,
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
      id: "sl1-14", area: "안전·운영", points: 3, showWork: true,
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
      id: "sl1-15", area: "안전·운영", points: 3,
      prompt: "공동 작업의 위험성평가와 대응입니다. 물음에 맞는 것을 고르세요.",
      blanks: [
        { kind: "choice", label: "가장 먼저 검토할 대책", options: ["보호구 지급", "관리적 대책(작업 절차·교육)", "공학적 대책(방호·차단장치)", "위험 제거·대체"], answer: [3] },
        { kind: "choice", label: "급박한 위험을 발견한 작업자", options: ["맡은 작업을 끝낸 뒤 보고한다", "작업을 중지하고 대피한 뒤 지체 없이 보고한다", "원인을 스스로 판단해 바로 작업을 다시 시작한다"], answer: [1] },
      ],
      explanation: "대책은 위험 제거·대체 → 공학적 대책 → 관리적 대책 → 보호구 순으로 검토해요. 보호구만으로 위험을 없앴다고 보지 않아요. 급박한 위험에서는 중지·대피·보고를 이어서 하고, 재개는 원인·조치·남은 위험을 확인하고 관계자에게 알린 뒤 정해요. 점수가 낮아졌다는 문서만으로 대책이 실제로 이행됐다고 보지 않아요.",
      basis: "official-stage-lighting-1 CORE 1-59 표(대책 우선순위 제거/대체→공학적→관리적→보호구, 급박한 위험 중지·대피·보고, 재개 조건)",
    },
    {
      id: "sl1-16", area: "디자인·계획", points: 3, showWork: true,
      prompt: "평가 방향 광도 3600 cd인 점광원 근사 기구입니다. (1) 6 m 수직 입사 조도, (2) 같은 조건 12 m의 조도, (3) 6 m에서 법선과 광선 사이 각이 60°일 때 조도를 구하세요. (4) 다른 기구가 4 m에서 200 lx일 때 같은 광도·입사각으로 5 m의 조도를 구하세요.",
      blanks: [
        { kind: "number", label: "6 m 수직", answer: 100, abs: 0.5, unit: "lx" },
        { kind: "number", label: "12 m 수직", answer: 25, abs: 0.2, unit: "lx" },
        { kind: "number", label: "6 m, 60°", answer: 50, abs: 0.5, unit: "lx" },
        { kind: "number", label: "5 m", answer: 128, abs: 0.5, unit: "lx" },
      ],
      explanation: "E = I cosθ/r²라 3600 ÷ 6² = 100 lx, 거리 2배인 12 m는 1/4인 25 lx, 60°면 cos60° = 0.5라 50 lx예요. 같은 광도·입사각이면 E₂ = E₁(r₁/r₂)² = 200 × (4/5)² = 128 lx예요. 거리를 바꾸며 기구 출력이나 배광도 바꿨다면 거리 관계만으로 새 조도를 확정하지 않아요.",
      basis: "official-stage-lighting-1 CORE 1-3 예제표(2400cd·4m→150lx, 8m→37.5lx, 60°→75lx, 200lx·3m→5m 72lx, 출력·배광 변경 시 재확인)",
    },
    {
      id: "sl1-17", area: "디자인·계획", points: 4, showWork: true,
      prompt: "이상 원추 모형으로 기구를 고릅니다. (1) 전체각 20° 기구가 광축에 수직인 면까지 12 m일 때 조사 지름, (2) 10 m 거리에서 지름 5 m가 필요할 때 필요한 전체각을 구하세요. (3) 중심 광도가 16000 cd일 때 빔각 경계(50 %)와 필드각 경계(10 %)의 기준 광도를 쓰세요.",
      blanks: [
        { kind: "number", label: "조사 지름", answer: 4.232, tolerance: 0.01, unit: "m" },
        { kind: "number", label: "필요 전체각", answer: 28.07, abs: 0.1, unit: "°" },
        { kind: "number", label: "빔각 경계 광도", answer: 8000, abs: 1, unit: "cd" },
        { kind: "number", label: "필드각 경계 광도", answer: 1600, abs: 1, unit: "cd" },
      ],
      explanation: "D = 2L tan(α/2) = 2 × 12 × tan10° ≈ 4.23 m(반각 10° 사용)예요. 필요 각 α = 2 atan(2.5 ÷ 10) ≈ 28.07°예요. 빔각은 중심 광도의 50 %(8000 cd), 필드각은 10 %(1600 cd)가 되는 경계로, 면 조도값이 아니에요. 필드각 밖에도 꼬리·누광이 있을 수 있어 빛이 반드시 0이라고 하지 않아요.",
      basis: "official-stage-lighting-1 CORE 1-8 예제표(D=2Ltan(α/2) 24°·9m→3.83m, 10m에서 D4m→22.62°, 중심20000cd→50%10000·10%2000cd 기준 광도, 필드각 밖 0 아님)",
    },
    {
      id: "sl1-18", area: "디자인·계획", points: 3, showWork: true,
      prompt: "초점거리 15 cm인 수렴렌즈의 이상 얇은 렌즈 모형(1/f = 1/do + 1/di, m = −di/do)입니다. 물체거리 (1) 45 cm, (2) 5 cm일 때 상거리와 배율을 구하세요.",
      blanks: [
        { kind: "number", label: "(1) 상거리", answer: 22.5, abs: 0.1, unit: "cm" },
        { kind: "number", label: "(1) 배율", answer: -0.5, abs: 0.01 },
        { kind: "number", label: "(2) 상거리", answer: -7.5, abs: 0.1, unit: "cm" },
        { kind: "number", label: "(2) 배율", answer: 1.5, abs: 0.01 },
      ],
      explanation: "(1) 1/di = 1/15 − 1/45 = 2/45 → di = 22.5 cm, m = −22.5/45 = −0.5(도립·축소 실상). (2) 1/di = 1/15 − 1/5 = −2/15 → di = −7.5 cm, m = 7.5/5 = 1.5(정립·확대 허상)예요. 물체가 초점에 있으면 분모가 0이라 유한한 상이 생기지 않아요. 실제 복합렌즈 기구는 설명서의 결상·줌·포커스 기능을 따로 확인해요.",
      basis: "official-stage-lighting-1 CORE 1-7 예제표(f12·do36→di18·m−0.5, do6→di−12·m2, 초점 위치 분모0, 복합렌즈 설명서 우선)",
    },
    {
      id: "sl1-19", area: "디자인·계획", points: 3, showWork: true,
      prompt: "(1) XYZ = (2, 6, 2)인 빛의 색도좌표 x, y를 구하세요. (2) 같은 관찰 조건의 두 빛 A = (3, 3, 4)와 B = (5, 1, 2)를 가산 혼합한 XYZ와 x, y를 구하세요.",
      blanks: [
        { kind: "number", label: "(1) x", answer: 0.2, abs: 0.002 },
        { kind: "number", label: "(1) y", answer: 0.6, abs: 0.002 },
        { kind: "text", label: "(2) 합친 XYZ", accept: ["(8, 4, 6)", "8, 4, 6", "8 4 6"] },
        { kind: "number", label: "(2) x", answer: 0.4444, tolerance: 0.01 },
        { kind: "number", label: "(2) y", answer: 0.2222, tolerance: 0.01 },
      ],
      explanation: "(1) 합 10으로 나눠 x = 0.2, y = 0.6이에요. (2) XYZ를 먼저 더해 (8, 4, 6), 합 18로 다시 정규화하면 x ≈ 0.4444, y ≈ 0.2222예요. 두 빛의 xy를 단순 평균하지 않아요. xy 그림에서 혼합점은 두 점을 잇는 선분 위에 오지만 위치는 XYZ 합의 가중치로 정해지고, DMX 값의 단순 평균이 아니에요.",
      basis: "official-stage-lighting-1 CORE 1-12 예제표(XYZ(4,5,1)→x0.4·y0.5, A(3,2,1)+B(1,4,1)→(4,6,2)·합12 재정규화, 색도 단순 평균 금지, 혼합점은 선분 위·XYZ 가중)",
    },
    {
      id: "sl1-20", area: "디자인·계획", points: 3,
      prompt: "(1) 8시료 개별 연색값이 92, 88, 84, 76, 90, 86, 80, 84인 광원의 단순평균 Ra를 구하세요. (2) 광속 8000 lm, 전력 125 W인 가상 기구의 광효율을 구하세요. (3) TM-30 Rg = 110의 해석을 고르세요.",
      blanks: [
        { kind: "number", label: "Ra", answer: 85, abs: 0.05 },
        { kind: "number", label: "광효율", answer: 64, abs: 0.1, unit: "lm/W" },
        { kind: "choice", label: "Rg = 110", options: ["모든 색의 채도가 10 % 증가", "기준 대비 평균 색역면적비 1.10", "연색 충실도가 10 % 높음"], answer: [1] },
      ],
      explanation: "Ra = 680 ÷ 8 = 85예요. 평균이 같아도 시료별 결과는 다를 수 있어요. 광효율 = 8000 ÷ 125 = 64 lm/W로, 전력 효율 64 %라는 뜻이 아니에요. Rg = 110은 기준 대비 평균 색역면적비 1.10이라 모든 색의 채도가 10 % 늘었다는 뜻이 아니고, 충실도는 Rf로 따로 봐요. CCT가 같아도 스펙트럼·물체색은 다를 수 있어요.",
      basis: "official-stage-lighting-1 CORE 1-13 예제표(Ra 8시료 단순평균 85, Rg=110 평균 색역면적비 1.10·모든 채도 10% 증가 아님, Rf 별도, 같은 CCT라도 스펙트럼 다름) / 1-28 예제표(6000lm·100W→60lm/W, 전력효율 아님)",
    },
    {
      id: "sl1-21", area: "전기·부하", points: 3, showWork: true,
      prompt: "LED 드라이버가 PWM 1000 Hz, 듀티 30 %로 동작합니다(꺼짐 전류 0의 이상 모델). (1) 주기와 (2) 켜짐 시간, (3) 켜짐 전류 1.0 A일 때 평균 전류를 구하세요. (4) 단순 열모델에서 케이스 40 °C, 열량 12 W, Rθjc = 1.5 °C/W일 때 접합온도를 구하세요.",
      blanks: [
        { kind: "number", label: "주기", answer: 1, abs: 0.005, unit: "ms" },
        { kind: "number", label: "켜짐 시간", answer: 0.3, abs: 0.005, unit: "ms" },
        { kind: "number", label: "평균 전류", answer: 0.3, abs: 0.005, unit: "A" },
        { kind: "number", label: "접합온도", answer: 58, abs: 0.5, unit: "°C" },
      ],
      explanation: "T = 1/1000 s = 1 ms, Ton = 0.3 × 1 = 0.3 ms, 평균 전류 = 0.3 × 1.0 = 0.3 A예요. 피크 1.0 A는 그대로 유지되므로 평균만 보고 연속 전류 정격을 승인하지 않아요. Tj = Tc + Q × Rθjc = 40 + 12 × 1.5 = 58 °C(정상상태 가정)예요. PWM 주파수는 빛의 광학 주파수가 아니에요.",
      basis: "official-stage-lighting-1 CORE 1-28 예제표(f2000Hz→T0.5ms, D25%→Ton0.125ms, 0.8A·25%→0.2A·피크 유지, Tj=Tc+Q×Rθjc 45+10×2→65°C, 광학 주파수 아님)",
    },
    {
      id: "sl1-22", area: "전기·부하", points: 3, showWork: true,
      prompt: "(1) 실효값 220 V 정현파의 최대값을 구하세요. (2) R = 40 Ω, XL = 60 Ω, XC = 30 Ω인 직렬 회로에 실효값 100 V 정현파를 걸 때 임피던스 크기, 전류, 위상각을 구하세요.",
      blanks: [
        { kind: "number", label: "최대값", answer: 311.13, tolerance: 0.005, unit: "V" },
        { kind: "number", label: "|Z|", answer: 50, abs: 0.1, unit: "Ω" },
        { kind: "number", label: "전류", answer: 2, abs: 0.01, unit: "Arms" },
        { kind: "number", label: "위상각", answer: 36.87, abs: 0.1, unit: "°" },
      ],
      explanation: "최대값 = √2 × 220 ≈ 311.13 V예요. 순리액턴스 = 60 − 30 = 30 Ω(유도성), |Z| = √(40² + 30²) = 50 Ω, I = 100 ÷ 50 = 2 A, φ = atan(30/40) ≈ 36.87°예요. 한 주기 전압 평균이 0이어도 실효값과 저항의 평균 전력은 0이 아니에요.",
      basis: "official-stage-lighting-1 CORE 1-37 예제표(230V 실효→325.27V, R30·XL50·XC10·100V→|Z|50Ω·2A·53.13°, 평균 0이어도 실효값·전력 0 아님)",
    },
    {
      id: "sl1-23", area: "전기·부하", points: 3, showWork: true,
      prompt: "이상 직류 24 V 전원에 4 Ω 저항이 직렬로 있고, 그 뒤에 8 Ω 두 개가 병렬로 연결돼 있습니다. 전체 합성저항, 전체 전류, 병렬 구간 전압, 병렬 한 가지의 전류를 구하세요.",
      blanks: [
        { kind: "number", label: "합성저항", answer: 8, abs: 0.01, unit: "Ω" },
        { kind: "number", label: "전체 전류", answer: 3, abs: 0.01, unit: "A" },
        { kind: "number", label: "병렬 구간 전압", answer: 12, abs: 0.05, unit: "V" },
        { kind: "number", label: "한 가지 전류", answer: 1.5, abs: 0.01, unit: "A" },
      ],
      explanation: "병렬 8 Ω‖8 Ω = 4 Ω, 직렬 4 Ω을 더해 전체 8 Ω이에요. I = 24 ÷ 8 = 3 A, 직렬 4 Ω에서 12 V가 걸리고 병렬 구간에 남은 12 V가 걸려 가지마다 12 ÷ 8 = 1.5 A예요(합 3 A). 직렬 구간과 병렬 구간을 단계적으로 환원하고, 병렬 합성저항은 가장 작은 가지 저항보다 작아요.",
      basis: "official-stage-lighting-1 CORE 1-40 예제표(24V·6Ω 직렬 뒤 12Ω/12Ω 병렬→12Ω·2A·병렬구간12V·가지1A, 단계적 환원, 병렬 합성<작은 저항)",
    },
    {
      id: "sl1-24", area: "전기·부하", points: 3, showWork: true,
      prompt: "(1) 같은 검출 범위에서 나가는 전류 8.00 A, 돌아오는 전류 7.97 A일 때 단순 잔류 차(mA)를 구하세요. (2) 예상 고장전류 12 kA인 곳에 정격 차단용량 10 kA인 기기를 단독으로 쓸 때, (3) 허용전류 25 A인 회로에 예상 정상부하 18 A·정격 20 A 보호기를 고른 기초 비교의 결과를 고르세요.",
      blanks: [
        { kind: "number", label: "잔류 차", answer: 30, abs: 0.5, unit: "mA" },
        { kind: "choice", label: "차단용량 10 kA", options: ["단독 차단능력 조건 충족", "단독 차단능력 조건 불충족"], answer: [1] },
        { kind: "choice", label: "18 A · 20 A · 25 A", options: ["부하 ≤ 정격 ≤ 허용의 기초 비교 충족", "기초 비교 불충족"], answer: [0] },
      ],
      explanation: "8.00 − 7.97 = 0.03 A = 30 mA예요(법정 감도·동작시간 예제가 아님). 10 kA < 12 kA라 단독 차단능력 조건을 충족하지 못해요. 18 ≤ 20 ≤ 25는 기초 비교를 충족하지만 보호 특성·기동·주위 조건·법적 선정까지 승인한 것은 아니에요.",
      basis: "official-stage-lighting-1 CORE 1-42 예제표(5A·4.98A→20mA, 8kA·6kA 불충족·10kA 충족 조건 하나, 허용20·부하15·정격16 기초비교, 콘솔0≠무전압)",
    },
    {
      id: "sl1-25", area: "제어·시스템", points: 3, showWork: true,
      prompt: "가상의 팬 범위 540°를 코드 양 끝에 선형으로 대응시킵니다. (1) 8bit(0~255)일 때 한 코드 간격, (2) 16bit(0~65535)일 때 한 코드 간격을 구하고, (3) 16bit 대표 조합 coarse = 3, fine = 200의 값 n을 구하세요.",
      blanks: [
        { kind: "number", label: "8bit 간격", answer: 2.118, tolerance: 0.005, unit: "°" },
        { kind: "number", label: "16bit 간격", answer: 0.00824, tolerance: 0.01, unit: "°" },
        { kind: "number", label: "n", answer: 968, abs: 0 },
      ],
      explanation: "코드 사이 간격 수는 255개, 65535개라 540/255 ≈ 2.118°, 540/65535 ≈ 0.00824°예요(코드 수 256·65536과 간격 수를 구분). n = 256 × 3 + 200 = 968이에요. 선형 표현의 예제일 뿐 실제 기구의 기계 정밀도가 아니고, 같은 코드라도 팬 범위·설치 자세가 다르면 무대에서의 방향이 달라져요.",
      basis: "official-stage-lighting-1 CORE 1-33 예제표(0..255→360° 간격 360/255≈1.412°, 0..65535→360/65535, coarse1·fine128→384, 기계 정밀도 아님·설치 자세)",
    },
    {
      id: "sl1-26", area: "제어·시스템", points: 3,
      prompt: "기구 16대를 계획했는데 RDM 목록에 UID가 13개 보입니다. (1) 미확인 대상으로 분리할 수를 쓰세요. (2) 16슬롯 모드 기구의 장치 주소를 RDM으로 201에서 301로 바꿨을 때 새 점유 범위의 마지막 주소를 쓰세요. (3) UID는 다르고 시작주소가 같은 두 기구에 대한 판단을 고르세요.",
      blanks: [
        { kind: "number", label: "미확인 대상", answer: 3, abs: 0, unit: "대" },
        { kind: "number", label: "새 점유 마지막 주소", answer: 316, abs: 0 },
        { kind: "choice", label: "UID 다름·시작주소 같음", options: ["UID가 다르니 DMX 주소 중복도 해소된다", "장치 구분은 되지만 같은 DMX 슬롯을 읽을 수 있다"], answer: [1] },
      ],
      explanation: "16 − 13 = 3대를 미확인으로 분리하되, RDM 미지원·경로·설정을 확인하기 전 고장 3대로 확정하지 않아요. 새 점유는 301~316이라 콘솔에 남은 201~216과 불일치하니 양쪽과 다른 기구 충돌을 대조해요. UID로 장치를 구분해도 DMX 주소 중복은 자동으로 해소되지 않아요.",
      basis: "official-stage-lighting-1 CORE 1-47 예제표(12계획·10UID→차이2 미확인·고장 확정 못함, 20슬롯 101→201→201~220·콘솔 101~120 불일치, UID 다르고 주소 같으면 같은 슬롯)",
    },
    {
      id: "sl1-27", area: "제어·시스템", points: 4, showWork: true,
      prompt: "(1) 틈·겹침 없는 6단계 효과의 각 단계가 0.5 s일 때 한 주기와 주파수, (2) 그 반복에서 위상 90° 차의 시간 차, (3) 25 fps non-drop 타임코드 00:00:30:15의 시간(초)과 0부터 센 frame 번호를 구하세요.",
      blanks: [
        { kind: "number", label: "주기", answer: 3, abs: 0.01, unit: "s" },
        { kind: "number", label: "주파수", answer: 0.333, abs: 0.002, unit: "Hz" },
        { kind: "number", label: "위상 90° 시간 차", answer: 0.75, abs: 0.01, unit: "s" },
        { kind: "number", label: "시간", answer: 30.6, abs: 0.01, unit: "s" },
        { kind: "number", label: "frame 번호", answer: 765, abs: 0 },
      ],
      explanation: "T = 6 × 0.5 = 3 s, f = 1/3 ≈ 0.333 Hz예요. 위상 90°는 3 × 90/360 = 0.75 s의 상대 시간 차로, 기구 팬 각도와 다른 개념이에요. 30 + 15/25 = 30.6 s, frame 번호 = 30 × 25 + 15 = 765예요(1 frame = 40 ms). 단계 페이드·hold·overlap이 있으면 주기를 다시 확인하고, 30 fps·drop frame에는 그대로 쓰지 않아요.",
      basis: "official-stage-lighting-1 CORE 1-52 예제표(4단계×0.5s→T2s·f0.5Hz, 위상45°→0.25s·팬각도와 구별, 25fps 00:00:10:12→10.48s·frame262, 1frame 40ms)",
    },
    {
      id: "sl1-28", area: "제어·시스템", points: 3,
      prompt: "콘솔 출력 모형입니다(다른 override 없음). (1) 동급 활성값 40과 65의 단순 HTP 결과, (2) LTP에서 앞 명령 65 뒤 최근 유효 명령 40의 결과를 쓰세요. (3) 큐1 명령 25, 큐2 새 명령 없음, 큐3 새 명령 60인 tracking 상태에서 큐1을 tracking으로 45로 수정하면 큐2와 큐3은 얼마일까요?",
      blanks: [
        { kind: "number", label: "HTP", answer: 65, abs: 0 },
        { kind: "number", label: "LTP", answer: 40, abs: 0 },
        { kind: "number", label: "큐2", answer: 45, abs: 0 },
        { kind: "number", label: "큐3", answer: 60, abs: 0 },
      ],
      explanation: "HTP는 높은 값 65, LTP는 최근 유효 명령 40이에요. tracking 수정은 다음 새 명령까지 전파되어 큐2는 45, 새 명령이 있는 큐3은 60 그대로예요. 높은 재생 우선순위가 있어도 수동·park·GM·blackout 같은 적용 조건을 함께 확인해요.",
      basis: "official-stage-lighting-1 CORE 1-50 예제표(HTP 35·70→70, LTP 70 뒤 35→35, tracking 20→20→50·큐1 30 수정→큐2 30·큐3 50, 우선순위와 park/GM/blackout 조건)",
    },
    {
      id: "sl1-29", area: "안전·운영", points: 3,
      prompt: "공연법령 기준입니다. (1) 독립 구동 상부 기계 25개·하부 15개인 무대가 설계검토 규모 기준(합계 40개 이상)에 해당하는지, (2) 799석과 800석 공연장의 각 분야 무대예술전문인 최소 등급, (3) 999석과 1,000석 공연장의 안전관리담당자 최소 인원을 쓰세요.",
      blanks: [
        { kind: "choice", label: "상부 25 + 하부 15", options: ["해당한다", "해당하지 않는다"], answer: [0] },
        { kind: "number", label: "799석 전문인", answer: 3, abs: 0, unit: "급 이상" },
        { kind: "number", label: "800석 전문인", answer: 2, abs: 0, unit: "급 이상" },
        { kind: "number", label: "999석 담당자", answer: 1, abs: 0, unit: "명 이상" },
        { kind: "number", label: "1,000석 담당자", answer: 2, abs: 0, unit: "명 이상" },
      ],
      explanation: "25 + 15 = 40개라 설계검토 규모 경계에 해당해요(39개면 미달이지만 다른 검사·작업 안전 의무가 면제되지는 않음). 기준은 독립 구동 기계·기구 수이고 등기구 대수와 달라요. 전문인 배치 대상 공연장에서는 799석 3급 이상, 800석 2급 이상으로 구간이 바뀌고, 안전관리담당자는 999석 1명, 1,000석 2명 이상(각각 총괄 1명 별도)이에요. 실제 적용 전 현행 법령을 확인해요.",
      basis: "official-stage-lighting-1 CORE 1-57 예제표(상부26+하부14=40 해당·26+13=39 미달, 등기구 대수와 다른 기준) / 1-58 예제표(799/800석 전문인 3급/2급, 999/1000석 담당 1/2명·총괄 별도) / 공연법 제12조제1항 단서·시행령 제10조제1항(설계검토 대상: 상부·하부 독립 구동 무대기계·기구 합계 40개 이상), 시행령 제21조제2항·별표 3(전문인 배치: 500~800석 미만 3급 이상, 800~1천석 미만 2급 이상, 1천석 이상 1급), 시행령 제9조의3제1항·별표 1의2(500~1천석 미만 담당 1명, 1천석 이상 담당 2명 이상) — 국가법령정보센터 현행(공연법 법률 제21582호 2026. 10. 29. 시행, 시행령 대통령령 제36615호 2026. 8. 28. 시행) 원문 대조 2026-12-08",
    },
    {
      id: "sl1-30", area: "안전·운영", points: 3, showWork: true,
      prompt: "스트로브 효과를 검토합니다. (1) 점멸 주기 0.25 s의 반복 빈도, (2) 켜진 시간 0.05 s의 듀티, (3) 설명용으로 3 s 동안 반복할 때 완전한 주기 수를 구하고, (4) 이 숫자들로 노출 안전을 판정할 수 있는지 고르세요.",
      blanks: [
        { kind: "number", label: "반복 빈도", answer: 4, abs: 0.01, unit: "Hz" },
        { kind: "number", label: "듀티", answer: 20, abs: 0.1, unit: "%" },
        { kind: "number", label: "완전한 주기 수", answer: 12, abs: 0, unit: "회" },
        { kind: "choice", label: "노출 안전 판정", options: ["판정할 수 있다", "수치 환산일 뿐 노출 안전 판정이 아니다"], answer: [1] },
      ],
      explanation: "빈도 = 1 ÷ 0.25 = 4 Hz, 듀티 = 0.05 ÷ 0.25 = 20 %, 3 s ÷ 0.25 s = 12회예요. 이는 수치 환산이라 노출 안전이나 허용 주파수를 판정하지 않고, 빛의 강도·파형·노출 시간과 관객·공연자 조건을 따로 확인해요. 레이저도 분류·화면 표시가 정상이라는 사실만으로 실제 경로·반사의 안전을 승인하지 않아요.",
      basis: "official-stage-lighting-1 CORE 1-63 예제표(주기0.2s→5Hz, 켜짐0.05s→25%, 2s→10회, 수치 환산≠노출 안전 판정, 레이저 표시 정상≠경로 안전)",
    },
    {
      id: "sl1-31", area: "안전·운영", points: 4, showWork: true,
      prompt: "정적 설명 모형입니다(실제 정격 선정 아님, g = 9.81 m/s²). (1) 기구 15 kg + 부속 5 kg의 정적 중량, (2) 이 하중을 대칭 두 줄로 수평각 30°와 60°에서 들 때 한 줄 장력, (3) 10 kg을 x = 0 m, 30 kg을 x = 4 m에 둘 때 무게중심 위치와 x = 0·4 m 이상 지지의 오른쪽 반력을 구하세요.",
      blanks: [
        { kind: "number", label: "정적 중량", answer: 196.2, abs: 0.1, unit: "N" },
        { kind: "number", label: "수평각 30° 장력", answer: 196.2, abs: 0.2, unit: "N" },
        { kind: "number", label: "수평각 60° 장력", answer: 113.28, tolerance: 0.005, unit: "N" },
        { kind: "number", label: "무게중심", answer: 3, abs: 0.01, unit: "m" },
        { kind: "number", label: "오른쪽 반력", answer: 294.3, abs: 0.3, unit: "N" },
      ],
      explanation: "W = 20 × 9.81 = 196.2 N. 대칭 두 줄 T = W/(2 sinθ)라 30°에서 196.2 N, 60°에서 약 113.28 N으로 각이 커지면 장력이 줄어요. 무게중심 = (10 × 0 + 30 × 4)/40 = 3 m(형상 중앙 2 m와 다름), 전체 392.4 N 중 오른쪽 반력 = 392.4 × 3/4 = 294.3 N(왼쪽 98.1 N)이에요. 실제 WLL 선정·배튼 지지 승인이 아니에요.",
      basis: "official-stage-lighting-1 CORE 1-67 예제표(20kg+5kg→245.25N, 대칭 두 줄 수평각30°→245.25N·60°→141.60N, 20kg@0·30kg@2→CG1.2m·반력196.2/294.3N, 실제 WLL·지지 승인 아님)",
    },
  ],
};
