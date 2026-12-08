import type { WrittenSet } from "../written-types";

/**
 * 방사선비파괴검사기능사 실기 답안 연습 (과목: 방사선비파괴검사 실무, 작업형 100점)
 * 근거: Q-Net 공개 실기문제(방사선투과작업: 투과사진 10매 판독 10분 + 촬영 계획서 작성·X선 촬영 20분, 시험시간 30분)
 *       와 PASSMATE 사실 검수 원고 passmate-store-pdf/_production/jobs/en/draft (CORE·SHEET).
 * 공개문제의 문장과 KS 규격의 표·판정값을 옮기지 않았다. 원고에 없는 규격 분류·점수·허용값은 쓰지 않고,
 * 계산은 원고의 정의식(Ug = f·b/a, a = L − b, 역자승, D = log10(I0/I), ΔD/Dref, d/T×100, ΔlogE)으로만 만들었다.
 * 장면은 PASSMATE가 직접 그린 연습용 SVG이며 그림의 위치·눈금은 문제의 수치에서 계산했다.
 */

const FONT = `font-family="Malgun Gothic, Noto Sans KR, sans-serif"`;
const NAVY = "#1e3a5f";
const BASE = "#94a3b8"; // 필름: 모재 부분(농도 높음)
const WELD = "#cbd5e1"; // 필름: 덧살이 있는 용접부(농도 낮음)

const r2 = (v: number) => Math.round(v * 100) / 100;

/** 용접부 비드 물결 무늬(옅은 선) */
function ripples(x0: number, x1: number, yTop: number, yBot: number): string {
  let s = "";
  for (let x = x0 + 14; x < x1 - 10; x += 28) {
    s += `<path d="M${x} ${yTop + 6} Q${x + 9} ${(yTop + yBot) / 2} ${x} ${yBot - 6}" stroke="#dde5ee" stroke-width="1.5" fill="none"/>`;
  }
  return s;
}

/** 관찰기 위의 맞대기 용접부 투과사진(필름 x 40~600, y 72~308, 용접부 y 160~220, 중심선 y 190) */
function filmScene(title: string, body: string, legend = true): string {
  const leg = legend
    ? `<rect x="40" y="340" width="22" height="16" rx="3" fill="${NAVY}"/>
<text x="70" y="353" font-size="14" fill="${NAVY}">진함 = 농도 높음</text>
<rect x="220" y="340" width="22" height="16" rx="3" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>
<text x="250" y="353" font-size="14" fill="${NAVY}">옅음 = 농도 낮음</text>
<text x="40" y="380" font-size="13" fill="#475569">가운데 옅은 띠: 용접부 · 위아래: 모재</text>`
    : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<text x="24" y="36" font-size="18" font-weight="700" fill="${NAVY}">${title}</text>
<rect x="24" y="56" width="592" height="268" rx="14" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>
<rect x="40" y="72" width="560" height="236" rx="6" fill="${BASE}"/>
<rect x="40" y="160" width="560" height="60" fill="${WELD}"/>
${ripples(40, 600, 160, 220)}
${body}
${leg}
</svg>`;
}

const label = (x: number, y: number, t: string) =>
  `<rect x="${x}" y="${y}" width="28" height="24" rx="5" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/><text x="${x + 14}" y="${y + 17}" font-size="15" font-weight="700" fill="${NAVY}" text-anchor="middle">${t}</text>`;

/** rt-01 둥근 지시 2개 + 길쭉한 지시 1개 */
const SCENE_PORE = filmScene(
  "투과사진 1",
  `<circle cx="196" cy="182" r="7" fill="${NAVY}"/>
<circle cx="452" cy="200" r="9" fill="${NAVY}"/>
<path d="M300 199 C 312 194, 326 197, 338 195 C 348 194, 356 198, 358 201 C 352 205, 338 204, 324 206 C 312 207, 302 205, 300 199 Z" fill="${NAVY}"/>`,
);

/** rt-02 중심선의 직선 지시 A, 용접부 가장자리(융합 경계)의 직선 지시 B */
const SCENE_LINES = filmScene(
  "투과사진 2",
  `<line x1="120" y1="190" x2="300" y2="190" stroke="${NAVY}" stroke-width="3" stroke-linecap="round"/>
<line x1="360" y1="163" x2="520" y2="163" stroke="${NAVY}" stroke-width="3" stroke-linecap="round"/>
${label(84, 178, "A")}
${label(530, 151, "B")}`,
);

/** rt-03 들쭉날쭉한 가는 선 지시 + 둥근 지시 */
const SCENE_CRACK = filmScene(
  "투과사진 3",
  `<polyline points="282,184 290,180 298,187 307,183 315,192 324,188 333,196 342,193 351,200 360,197" stroke="${NAVY}" stroke-width="2" fill="none" stroke-linejoin="round"/>
<polyline points="315,192 319,201" stroke="${NAVY}" stroke-width="1.5" fill="none"/>
<circle cx="510" cy="186" r="7" fill="${NAVY}"/>`,
);

/** rt-04 불규칙하게 길쭉한 진한 지시 A, 둥글고 옅은(밝은) 지시 B */
const SCENE_INCL = filmScene(
  "투과사진 4",
  `<path d="M160 200 C 172 193, 190 197, 204 194 C 218 192, 236 196, 250 199 C 244 204, 226 207, 210 205 C 192 204, 174 207, 160 200 Z" fill="${NAVY}"/>
<circle cx="430" cy="183" r="8" fill="#ffffff"/>
${label(124, 188, "A")}
${label(448, 171, "B")}`,
);

/** rt-05 선형 투과도계 확대: 선지름(그림 값) 0.40 / 0.32 / 0.25는 끝까지 보이고, 0.20은 끊어져 일부만, 0.16은 보이지 않음 */
const IQI_X = [150, 245, 340, 435, 530];
const IQI_D = ["0.40", "0.32", "0.25", "0.20", "0.16"];
const IQI_W = [8, 6.4, 5, 4, 3.2];
const SCENE_IQI = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<text x="24" y="36" font-size="18" font-weight="700" fill="${NAVY}">투과도계 부분 확대</text>
<rect x="44" y="56" width="552" height="262" rx="14" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>
<rect x="60" y="72" width="520" height="230" rx="6" fill="${BASE}"/>
<rect x="60" y="150" width="520" height="80" fill="${WELD}"/>
${[0, 1, 2].map((i) => `<line x1="${IQI_X[i]}" y1="92" x2="${IQI_X[i]}" y2="284" stroke="#ffffff" stroke-width="${IQI_W[i]}" stroke-linecap="round"/>`).join("\n")}
<line x1="${IQI_X[3]}" y1="96" x2="${IQI_X[3]}" y2="112" stroke="#e2e8f0" stroke-width="${IQI_W[3]}" stroke-linecap="round"/>
<line x1="${IQI_X[3]}" y1="126" x2="${IQI_X[3]}" y2="138" stroke="#e2e8f0" stroke-width="${IQI_W[3]}" stroke-linecap="round"/>
<line x1="${IQI_X[3]}" y1="250" x2="${IQI_X[3]}" y2="260" stroke="#e2e8f0" stroke-width="${IQI_W[3]}" stroke-linecap="round"/>
${IQI_X.map((x, i) => `<text x="${x}" y="342" font-size="16" font-weight="700" fill="${NAVY}" text-anchor="middle">${IQI_D[i]}</text>`).join("\n")}
<text x="320" y="374" font-size="14" fill="#475569" text-anchor="middle">숫자: 각 선의 지름(mm) · 가운데 옅은 띠: 용접부</text>
</svg>`;

/** rt-06 계조계가 찍힌 투과사진과 농도계 측정점 ①(계조계 옆 모재) 2.05, ②(계조계) 1.80 */
const SCENE_DENS = filmScene(
  "농도계 측정값",
  `<rect x="430" y="236" width="60" height="60" rx="2" fill="${WELD}" stroke="#e2e8f0" stroke-width="1.5"/>
<circle cx="460" cy="266" r="6" fill="none" stroke="${NAVY}" stroke-width="2.5"/>
<circle cx="560" cy="266" r="6" fill="none" stroke="${NAVY}" stroke-width="2.5"/>
<line x1="460" y1="272" x2="460" y2="334" stroke="${NAVY}" stroke-width="1.5"/>
<line x1="560" y1="272" x2="560" y2="334" stroke="${NAVY}" stroke-width="1.5"/>
<rect x="414" y="334" width="92" height="30" rx="8" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<text x="460" y="355" font-size="16" font-weight="700" fill="${NAVY}" text-anchor="middle">② 1.80</text>
<rect x="514" y="334" width="92" height="30" rx="8" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
<text x="560" y="355" font-size="16" font-weight="700" fill="${NAVY}" text-anchor="middle">① 2.05</text>
<text x="40" y="355" font-size="14" fill="#475569">오른쪽 아래 사각형: 계조계의 상</text>`,
  false,
);

/** rt-07 연습용 노출도표: x = 90 + 12.5·t(mm), y = 340 − 140·log10(E[mA·min]) */
const CX = (t: number) => 90 + 12.5 * t;
const CY = (e: number) => 340 - 140 * Math.log10(e);
/** 각 관전압 선: log10 E = 1 + (t − t10)/s  (t10 = 노출량 10 mA·min이 되는 두께) */
const KV_LINES = [
  { kv: 150, t10: 10, s: 16 },
  { kv: 200, t10: 16, s: 20 },
  { kv: 250, t10: 24, s: 24 },
];
const kvE = (l: { t10: number; s: number }, t: number) => Math.pow(10, 1 + (t - l.t10) / l.s);
function kvSeg(l: { t10: number; s: number }) {
  const t0 = 0;
  const tMax = Math.min(40, l.t10 + l.s); // E = 100 또는 t = 40에서 끝
  return { x1: r2(CX(t0)), y1: r2(CY(kvE(l, t0))), x2: r2(CX(tMax)), y2: r2(CY(kvE(l, tMax))) };
}
const E_MAJOR = [1, 2, 5, 10, 20, 50, 100];
const E_MINOR = [3, 4, 6, 7, 8, 9, 30, 40, 60, 70, 80, 90];
const SCENE_CHART = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<text x="24" y="28" font-size="17" font-weight="700" fill="${NAVY}">노출도표 (연습용)</text>
<text x="200" y="28" font-size="13" fill="#475569">재료: 강 · 선원-필름 거리 700 mm · 필름 농도 2.0</text>
<rect x="${CX(0)}" y="${CY(100)}" width="${CX(40) - CX(0)}" height="${CY(1) - CY(100)}" fill="#f8fafc" stroke="${NAVY}" stroke-width="2"/>
${Array.from({ length: 21 }, (_, i) => i * 2)
  .filter((t) => t > 0 && t < 40)
  .map((t) => `<line x1="${CX(t)}" y1="${CY(100)}" x2="${CX(t)}" y2="${CY(1)}" stroke="${t % 10 === 0 ? "#94a3b8" : "#e2e8f0"}" stroke-width="1"/>`)
  .join("\n")}
${E_MINOR.map((e) => `<line x1="${CX(0)}" y1="${r2(CY(e))}" x2="${CX(40)}" y2="${r2(CY(e))}" stroke="#e2e8f0" stroke-width="1"/>`).join("\n")}
${E_MAJOR.filter((e) => e > 1 && e < 100).map((e) => `<line x1="${CX(0)}" y1="${r2(CY(e))}" x2="${CX(40)}" y2="${r2(CY(e))}" stroke="#94a3b8" stroke-width="1"/>`).join("\n")}
${E_MAJOR.map((e) => `<text x="${CX(0) - 8}" y="${r2(CY(e)) + 5}" font-size="13" fill="${NAVY}" text-anchor="end">${e}</text>`).join("\n")}
${[0, 10, 20, 30, 40].map((t) => `<text x="${CX(t)}" y="${CY(1) + 18}" font-size="13" fill="${NAVY}" text-anchor="middle">${t}</text>`).join("\n")}
${KV_LINES.map((l) => {
  const s = kvSeg(l);
  return `<line x1="${s.x1}" y1="${s.y1}" x2="${s.x2}" y2="${s.y2}" stroke="#2563eb" stroke-width="2.5"/>`;
}).join("\n")}
<rect x="${CX(23) - 30}" y="${r2(CY(kvE(KV_LINES[0], 23))) - 11}" width="56" height="20" rx="4" fill="#ffffff"/>
<text x="${CX(23) - 2}" y="${r2(CY(kvE(KV_LINES[0], 23))) + 4}" font-size="13" font-weight="700" fill="#2563eb" text-anchor="middle">150 kV</text>
<rect x="${CX(31) - 30}" y="${r2(CY(kvE(KV_LINES[1], 31))) - 11}" width="56" height="20" rx="4" fill="#ffffff"/>
<text x="${CX(31) - 2}" y="${r2(CY(kvE(KV_LINES[1], 31))) + 4}" font-size="13" font-weight="700" fill="#2563eb" text-anchor="middle">200 kV</text>
<rect x="${CX(36) - 30}" y="${r2(CY(kvE(KV_LINES[2], 36))) - 11}" width="56" height="20" rx="4" fill="#ffffff"/>
<text x="${CX(36) - 2}" y="${r2(CY(kvE(KV_LINES[2], 36))) + 4}" font-size="13" font-weight="700" fill="#2563eb" text-anchor="middle">250 kV</text>
<text x="${(CX(0) + CX(40)) / 2}" y="392" font-size="14" fill="${NAVY}" text-anchor="middle">강 두께 (mm) · 가는 세로줄 2 mm 간격</text>
<text x="30" y="200" font-size="14" fill="${NAVY}" text-anchor="middle" transform="rotate(-90 30 200)">노출량 (mA·min)</text>
</svg>`;

/** rt-08 거리 보정: 선원 x = 70, 0.6 px/mm → 600 mm는 x = 430, 800 mm는 x = 550 */
const SX = 70;
const PXMM = 0.6;
const F600 = SX + 600 * PXMM;
const F800 = SX + 800 * PXMM;
const SCENE_DIST = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<text x="24" y="36" font-size="18" font-weight="700" fill="${NAVY}">선원-필름 거리 변경</text>
<rect x="22" y="160" width="54" height="80" rx="10" fill="#e2e8f0" stroke="${NAVY}" stroke-width="2"/>
<text x="49" y="258" font-size="13" fill="${NAVY}" text-anchor="middle">X선관</text>
<polygon points="${SX},200 ${F800},112 ${F800},288" fill="#dbeafe" opacity="0.7"/>
<line x1="${SX}" y1="200" x2="${F800}" y2="112" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="6 5"/>
<line x1="${SX}" y1="200" x2="${F800}" y2="288" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="6 5"/>
<circle cx="${SX}" cy="200" r="5" fill="#2563eb"/>
<rect x="${F600 - 26}" y="166" width="26" height="68" rx="3" fill="${WELD}" stroke="${NAVY}" stroke-width="2"/>
<rect x="${F600}" y="140" width="7" height="120" rx="2" fill="${NAVY}"/>
<text x="${F600 + 4}" y="130" font-size="13" fill="${NAVY}" text-anchor="middle">지정 위치</text>
<rect x="${F800}" y="112" width="7" height="176" rx="2" fill="none" stroke="${NAVY}" stroke-width="2" stroke-dasharray="6 4"/>
<text x="${F800 + 4}" y="102" font-size="13" fill="${NAVY}" text-anchor="middle">도표 기준</text>
<line x1="${SX}" y1="312" x2="${F600}" y2="312" stroke="${NAVY}" stroke-width="2"/>
<line x1="${SX}" y1="304" x2="${SX}" y2="320" stroke="${NAVY}" stroke-width="2"/>
<line x1="${F600}" y1="304" x2="${F600}" y2="320" stroke="${NAVY}" stroke-width="2"/>
<rect x="${(SX + F600) / 2 - 44}" y="300" width="88" height="22" fill="#ffffff"/>
<text x="${(SX + F600) / 2}" y="317" font-size="15" font-weight="700" fill="${NAVY}" text-anchor="middle">600 mm</text>
<line x1="${SX}" y1="352" x2="${F800}" y2="352" stroke="${NAVY}" stroke-width="2"/>
<line x1="${SX}" y1="344" x2="${SX}" y2="360" stroke="${NAVY}" stroke-width="2"/>
<line x1="${F800}" y1="344" x2="${F800}" y2="360" stroke="${NAVY}" stroke-width="2"/>
<rect x="${(SX + F800) / 2 - 44}" y="340" width="88" height="22" fill="#ffffff"/>
<text x="${(SX + F800) / 2}" y="357" font-size="15" font-weight="700" fill="${NAVY}" text-anchor="middle">800 mm</text>
</svg>`;

/** rt-09 기하학적 불선명도: 초점 양 끝(302,70)·(338,70)에서 시험체 윗면 모서리(320,250)를 지나 필름면(y 300)에 닿는 선 */
const SCENE_UG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<text x="24" y="36" font-size="18" font-weight="700" fill="${NAVY}">촬영 기하</text>
<rect x="266" y="26" width="108" height="44" rx="10" fill="#e2e8f0" stroke="${NAVY}" stroke-width="2"/>
<rect x="302" y="62" width="36" height="8" fill="#2563eb"/>
<line x1="302" y1="70" x2="325" y2="300" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 4"/>
<line x1="338" y1="70" x2="315" y2="300" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5 4"/>
<rect x="180" y="250" width="140" height="50" fill="${WELD}" stroke="${NAVY}" stroke-width="2"/>
<rect x="320" y="250" width="140" height="50" fill="#e2e8f0" stroke="${NAVY}" stroke-width="2"/>
<rect x="160" y="300" width="320" height="10" fill="${NAVY}"/>
<text x="490" y="310" font-size="14" fill="${NAVY}">필름</text>
<text x="390" y="282" font-size="14" fill="${NAVY}" text-anchor="middle">시험체</text>
<line x1="315" y1="324" x2="325" y2="324" stroke="#dc2626" stroke-width="3"/>
<line x1="315" y1="316" x2="315" y2="330" stroke="#dc2626" stroke-width="2"/>
<line x1="325" y1="316" x2="325" y2="330" stroke="#dc2626" stroke-width="2"/>
<text x="320" y="350" font-size="15" font-weight="700" fill="#dc2626" text-anchor="middle">Ug</text>
<text x="390" y="64" font-size="15" font-weight="700" fill="${NAVY}">f (초점 크기)</text>
<line x1="540" y1="70" x2="540" y2="300" stroke="${NAVY}" stroke-width="2"/>
<line x1="532" y1="70" x2="548" y2="70" stroke="${NAVY}" stroke-width="2"/>
<line x1="532" y1="300" x2="548" y2="300" stroke="${NAVY}" stroke-width="2"/>
<rect x="527" y="172" width="26" height="24" fill="#ffffff"/>
<text x="540" y="190" font-size="16" font-weight="700" fill="${NAVY}" text-anchor="middle">L</text>
<line x1="500" y1="250" x2="500" y2="300" stroke="${NAVY}" stroke-width="2"/>
<line x1="492" y1="250" x2="508" y2="250" stroke="${NAVY}" stroke-width="2"/>
<rect x="487" y="264" width="26" height="22" fill="#ffffff"/>
<text x="500" y="281" font-size="16" font-weight="700" fill="${NAVY}" text-anchor="middle">b</text>
<line x1="130" y1="70" x2="130" y2="250" stroke="${NAVY}" stroke-width="2"/>
<line x1="122" y1="70" x2="138" y2="70" stroke="${NAVY}" stroke-width="2"/>
<line x1="122" y1="250" x2="138" y2="250" stroke="${NAVY}" stroke-width="2"/>
<rect x="117" y="148" width="26" height="24" fill="#ffffff"/>
<text x="130" y="166" font-size="16" font-weight="700" fill="${NAVY}" text-anchor="middle">a</text>
<text x="24" y="384" font-size="13" fill="#475569">거리 비율은 줄여 그렸다. 시험체는 필름에 밀착</text>
</svg>`;

/** rt-10 연습용 필름 특성곡선: x = 100 + 400·(logE − 1.0), y = 340 − 90·D. 직선부 D = 1.0 + 2.5·(logE − 1.3) (1.3~1.9) */
const KX = (l: number) => 100 + 400 * (l - 1.0);
const KY = (d: number) => 340 - 90 * d;
function curveD(l: number): number {
  if (l < 1.3) return 0.2 + (2.5 / 1.28) * Math.pow(l - 0.66, 2); // 발끝부: 1.3에서 D 1.0·기울기 2.5로 이어짐
  if (l <= 1.9) return 1.0 + 2.5 * (l - 1.3);
  const v = l - 1.9;
  return 2.5 + 2.5 * v - 4 * v * v; // 어깨부
}
const CURVE_PTS = Array.from({ length: 61 }, (_, i) => 1.0 + i * 0.02)
  .map((l) => `${r2(KX(l))},${r2(KY(curveD(l)))}`)
  .join(" ");
const SCENE_CURVE = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<text x="24" y="30" font-size="17" font-weight="700" fill="${NAVY}">필름 특성곡선 (연습용)</text>
<rect x="${KX(1.0)}" y="${KY(3.0)}" width="${KX(2.2) - KX(1.0)}" height="${KY(0) - KY(3.0)}" fill="#f8fafc" stroke="${NAVY}" stroke-width="2"/>
${Array.from({ length: 11 }, (_, i) => 1.1 + i * 0.1).map((l) => `<line x1="${r2(KX(l))}" y1="${KY(3.0)}" x2="${r2(KX(l))}" y2="${KY(0)}" stroke="#e2e8f0" stroke-width="1"/>`).join("\n")}
${[0.5, 1.0, 1.5, 2.0, 2.5].map((d) => `<line x1="${KX(1.0)}" y1="${KY(d)}" x2="${KX(2.2)}" y2="${KY(d)}" stroke="#cbd5e1" stroke-width="1"/>`).join("\n")}
${[0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0].map((d) => `<text x="${KX(1.0) - 8}" y="${KY(d) + 5}" font-size="13" fill="${NAVY}" text-anchor="end">${d.toFixed(1)}</text>`).join("\n")}
${[1.0, 1.2, 1.4, 1.6, 1.8, 2.0, 2.2].map((l) => `<text x="${r2(KX(l))}" y="${KY(0) + 18}" font-size="13" fill="${NAVY}" text-anchor="middle">${l.toFixed(1)}</text>`).join("\n")}
<polyline points="${CURVE_PTS}" fill="none" stroke="#2563eb" stroke-width="3" stroke-linejoin="round"/>
<text x="${(KX(1.0) + KX(2.2)) / 2}" y="388" font-size="14" fill="${NAVY}" text-anchor="middle">상대 노출량의 로그 (log E) · 세로줄 0.1 간격</text>
<text x="40" y="205" font-size="14" fill="${NAVY}" text-anchor="middle" transform="rotate(-90 40 205)">필름 농도 D</text>
</svg>`;

/** rt-11 촬영 배치(위에서 본 모습): ① 용접부를 가로지른 선형 상질 확인 재료, ② 모재 위 작은 판, ③ 납 표시 */
const SCENE_LAYOUT = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<text x="24" y="34" font-size="18" font-weight="700" fill="${NAVY}">촬영 배치 (위에서 본 모습)</text>
<rect x="70" y="100" width="500" height="220" rx="8" fill="#dbeafe" stroke="${NAVY}" stroke-width="2"/>
<rect x="100" y="130" width="440" height="160" fill="#e2e8f0" stroke="${NAVY}" stroke-width="2"/>
<rect x="100" y="192" width="440" height="36" fill="${BASE}"/>
${ripples(100, 540, 192, 228)}
<rect x="382" y="164" width="36" height="92" rx="3" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>
${[0, 1, 2, 3, 4].map((i) => `<line x1="${389 + i * 5.5}" y1="170" x2="${389 + i * 5.5}" y2="250" stroke="${NAVY}" stroke-width="${2.2 - i * 0.35}"/>`).join("\n")}
<rect x="210" y="244" width="34" height="34" rx="2" fill="${WELD}" stroke="${NAVY}" stroke-width="2"/>
${[0, 1, 2, 3].map((i) => `<rect x="${122 + i * 20}" y="142" width="16" height="20" rx="3" fill="${NAVY}"/>`).join("\n")}
<line x1="400" y1="84" x2="400" y2="164" stroke="${NAVY}" stroke-width="1.5"/>
<circle cx="400" cy="70" r="15" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/><text x="400" y="76" font-size="16" font-weight="700" fill="${NAVY}" text-anchor="middle">1</text>
<line x1="227" y1="278" x2="227" y2="334" stroke="${NAVY}" stroke-width="1.5"/>
<circle cx="227" cy="350" r="15" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/><text x="227" y="356" font-size="16" font-weight="700" fill="${NAVY}" text-anchor="middle">2</text>
<line x1="160" y1="84" x2="160" y2="142" stroke="${NAVY}" stroke-width="1.5"/>
<circle cx="160" cy="70" r="15" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/><text x="160" y="76" font-size="16" font-weight="700" fill="${NAVY}" text-anchor="middle">3</text>
<text x="580" y="214" font-size="13" fill="${NAVY}">용접부</text>
<text x="452" y="342" font-size="13" fill="#475569">파란 판: 필름 카세트</text>
</svg>`;

/** rt-12 X선 조사 중인 시험실(왼쪽)과 조작실(오른쪽) */
const SCENE_SAFETY = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>
<rect width="640" height="400" fill="#ffffff"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc"/>
<rect x="16" y="330" width="608" height="54" fill="#e2e8f0"/>
<line x1="16" y1="330" x2="624" y2="330" stroke="#94a3b8" stroke-width="2"/>
<rect x="14" y="14" width="612" height="372" rx="16" fill="none" stroke="${NAVY}" stroke-width="2"/>
<text x="34" y="46" font-size="17" font-weight="700" fill="${NAVY}">시험실</text>
<text x="500" y="46" font-size="17" font-weight="700" fill="${NAVY}">조작실</text>
<rect x="392" y="16" width="34" height="176" fill="#94a3b8" stroke="${NAVY}" stroke-width="2"/>
<rect x="392" y="192" width="34" height="138" fill="none" stroke="${NAVY}" stroke-width="2" stroke-dasharray="6 4"/>
<polygon points="426,192 462,206 462,322 426,330" fill="#e2e8f0" stroke="${NAVY}" stroke-width="2"/>
<circle cx="452" cy="266" r="3.5" fill="${NAVY}"/>
<text x="409" y="124" font-size="13" fill="${NAVY}" text-anchor="middle" transform="rotate(-90 409 124)">차폐벽</text>
<circle cx="452" cy="170" r="9" fill="#dc2626"/>
<line x1="452" y1="152" x2="452" y2="146" stroke="#dc2626" stroke-width="2"/>
<line x1="466" y1="160" x2="472" y2="156" stroke="#dc2626" stroke-width="2"/>
<line x1="438" y1="160" x2="432" y2="156" stroke="#dc2626" stroke-width="2"/>
<text x="468" y="176" font-size="13" font-weight="700" fill="#dc2626">조사 중</text>
<rect x="112" y="118" width="8" height="212" fill="${NAVY}"/>
<rect x="116" y="118" width="70" height="8" fill="${NAVY}"/>
<rect x="170" y="96" width="70" height="44" rx="10" fill="#e2e8f0" stroke="${NAVY}" stroke-width="2"/>
<polygon points="205,140 160,312 252,312" fill="#dbeafe" opacity="0.8"/>
<line x1="205" y1="140" x2="160" y2="312" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="6 5"/>
<line x1="205" y1="140" x2="252" y2="312" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="6 5"/>
<rect x="154" y="312" width="104" height="12" fill="${WELD}" stroke="${NAVY}" stroke-width="2"/>
<rect x="150" y="324" width="112" height="6" fill="${NAVY}"/>
<rect x="294" y="270" width="12" height="60" rx="5" fill="${NAVY}"/>
<rect x="310" y="270" width="12" height="60" rx="5" fill="${NAVY}"/>
<rect x="288" y="206" width="40" height="70" rx="10" fill="#2563eb" stroke="${NAVY}" stroke-width="2"/>
<circle cx="308" cy="188" r="16" fill="#f2c9a0" stroke="${NAVY}" stroke-width="2"/>
<path d="M290 222 L268 254" stroke="#2563eb" stroke-width="9" stroke-linecap="round"/>
<circle cx="266" cy="257" r="6" fill="#f2c9a0" stroke="${NAVY}" stroke-width="1.5"/>
<rect x="560" y="246" width="54" height="84" rx="6" fill="#e2e8f0" stroke="${NAVY}" stroke-width="2"/>
<rect x="568" y="256" width="38" height="22" rx="3" fill="#dbeafe" stroke="${NAVY}" stroke-width="1.5"/>
<circle cx="578" cy="296" r="5" fill="${NAVY}"/><circle cx="596" cy="296" r="5" fill="#2563eb"/>
<rect x="508" y="270" width="12" height="60" rx="5" fill="${NAVY}"/>
<rect x="524" y="270" width="12" height="60" rx="5" fill="${NAVY}"/>
<rect x="502" y="206" width="40" height="70" rx="10" fill="#2563eb" stroke="${NAVY}" stroke-width="2"/>
<rect x="512" y="218" width="10" height="13" rx="2" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>
<circle cx="522" cy="188" r="16" fill="#f2c9a0" stroke="${NAVY}" stroke-width="2"/>
<path d="M540 224 L562 262" stroke="#2563eb" stroke-width="9" stroke-linecap="round"/>
</svg>`;

export const rtCraftsmanSet: WrittenSet = {
  slug: "방사선비파괴검사기능사",
  subject: "방사선비파괴검사 실무",
  timeLimitSeconds: 1800,
  parts: [{ id: "work", name: "작업형", seconds: 1800, points: 100 }],
  items: [
    // ───────────── 투과사진 판독 ─────────────
    {
      id: "rt-01",
      part: "work",
      area: "투과사진 판독",
      points: 4,
      prompt:
        "맞대기 용접부를 찍은 투과사진을 관찰기에 올려 놓았다. (1) 용접 금속 안의 빈 공간(가스)에 의한 것으로 보이는 지시 2개를 찾아 표시하시오. (2) 이러한 지시를 나타내는 불연속의 이름을 쓰시오. (3) 이 지시 부분을 지나 필름에 닿은 방사선의 양은 주변 용접부보다 많은지 적은지 쓰시오.",
      scene: {
        svg: SCENE_PORE,
        alt: "관찰기 위의 투과사진. 가로로 옅은 용접부 띠가 있고, 그 안에 작고 둥근 진한 점 두 개와 가로로 길쭉하고 모양이 고르지 않은 진한 지시 하나가 있다.",
        caption: "장면: 투과사진 판독 ①",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 빈 공간에 의한 지시 2개",
          count: 2,
          spots: [
            { id: "p1", name: "왼쪽 위의 둥근 진한 점", x: 196, y: 182, r: 32 },
            { id: "p2", name: "오른쪽의 둥근 진한 점", x: 452, y: 200, r: 32 },
          ],
        },
        {
          kind: "text",
          label: "(2) 불연속의 이름",
          accept: ["기공", "블로홀", "기공(블로홀)", "블로홀(기공)", "가스기공", "포로시티", "porosity", "blowhole", "pore", "gaspore"],
        },
        {
          kind: "text",
          label: "(3) 주변보다 (많다 / 적다)",
          accept: ["많다", "더많다", "많음", "많이", "더많이", "많다(농도가높다)"],
        },
      ],
      explanation:
        "기공은 용접 금속 안에 가스가 갇혀 생긴 빈 공간이다. 빈 공간만큼 방사선이 지나는 금속 두께가 줄어 감쇠가 작아지므로 더 많은 방사선이 필름에 닿고, 현상하면 주변보다 농도가 높은(진한) 둥근 점으로 나타나기 쉽다. 가운데의 길쭉하고 모양이 고르지 않은 지시는 둥근 점과 형태가 달라 같은 종류로 묶지 않는다. 다만 둥근 지시 하나의 모양만으로 원인을 확정하지 않고 크기·분포·위치를 함께 기록한다.",
      basis:
        "CORE 1-51 결함의 식별(기공=빈 공간, 둥근 지시 하나만으로 확정하지 않음), 1-72 용접부 결함의 분류(기공: 가스 등에 관련된 빈 공간), 1-20 투과영상 형성·1-18 감쇠(경로 두께 감소→투과 증가), 1-30 농도 정의. 공개문제 요구사항 1) 투과사진 판독",
    },
    {
      id: "rt-02",
      part: "work",
      area: "투과사진 판독",
      points: 3,
      prompt:
        "맞대기 용접부 투과사진에 곧은 선 모양의 진한 지시 A와 B가 있다. A는 용접부 폭의 한가운데(루트 중심선)를 따라 나타나고, B는 용접부 가장자리(모재와 용접 금속의 경계)를 따라 나타난다. 지시의 위치로 판단할 때 A와 B에 해당하는 불연속의 이름을 각각 쓰시오.",
      scene: {
        svg: SCENE_LINES,
        alt: "관찰기 위의 투과사진. 옅은 용접부 띠 안에 A로 표시한 곧은 진한 선이 띠의 한가운데에, B로 표시한 곧은 진한 선이 띠의 위쪽 가장자리에 있다.",
        caption: "장면: 투과사진 판독 ②",
      },
      blanks: [
        {
          kind: "text",
          label: "A (루트 중심선)",
          accept: ["용입불완전", "용입불량", "용입부족", "불완전용입", "용입불완전(용입불량)", "incompletepenetration", "lackofpenetration", "IP"],
        },
        {
          kind: "text",
          label: "B (용접부 가장자리)",
          accept: ["융합불완전", "융합불량", "융착불량", "불완전융합", "융합불완전(융합불량)", "lackoffusion", "incompletefusion", "LF"],
        },
      ],
      explanation:
        "용입 불완전은 요구된 접합 깊이(루트)까지 용접 금속이 형성되지 않은 상태라서, 맞대기 이음의 루트가 놓인 용접부 중심선을 따라 곧은 선 모양으로 나타나기 쉽다. 융합 불완전은 모재(홈 면)나 층 사이가 충분히 결합하지 않은 상태라서 모재와 용접 금속의 경계를 따라 나타나기 쉽다. 두 용어는 같은 뜻이 아니므로 지시의 위치를 용접부 형상과 대응시켜 구별하고, 촬영 방향에 따른 겹침도 함께 고려한다.",
      basis:
        "CORE 1-72 융합·용입 불완전(서로 다른 접합 상태, 위치 구별), 1-51(위치를 용접부 형상과 대응), 1-100 용접 불완전부 표(융합 불완전=모재·층간 결합 부족, 용입 불완전=요구 깊이 미형성). 공개문제 요구사항 1)",
    },
    {
      id: "rt-03",
      part: "work",
      area: "투과사진 판독",
      points: 4,
      prompt:
        "투과사진에 가늘고 들쭉날쭉한 선 모양의 지시와 작고 둥근 지시가 보인다. (1) 재료가 갈라져 생긴 것으로 보이는 지시를 찾아 표시하시오. (2) 이 불연속의 이름을 쓰시오.",
      scene: {
        svg: SCENE_CRACK,
        alt: "관찰기 위의 투과사진. 옅은 용접부 띠 안 왼쪽 가운데에 가늘고 지그재그로 꺾인 진한 선이 있고, 오른쪽에 작고 둥근 진한 점이 하나 있다.",
        caption: "장면: 투과사진 판독 ③",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 갈라진 것으로 보이는 지시",
          count: 1,
          spots: [{ id: "c1", name: "가늘고 들쭉날쭉한 선 지시", x: 321, y: 190, r: 44 }],
        },
        {
          kind: "text",
          label: "(2) 불연속의 이름",
          accept: ["균열", "갈라짐", "크랙", "crack", "터짐", "균열(갈라짐)"],
        },
      ],
      explanation:
        "균열은 재료의 연속성이 갈라진 불연속으로, 틈이 좁고 방향성이 커서 투과사진에서는 가늘고 꺾인 선이나 갈라진 가지 모양으로 보이기 쉽다. 둥근 점은 빈 공간 쪽 지시로 따로 기록한다. 균열처럼 좁은 면상 불연속은 방사선이 틈의 방향과 어긋나면 감쇠 차이가 작아 잘 보이지 않을 수 있으므로, 사진에 보이지 않았다는 사실만으로 균열이 없다고 단정하지 않는다.",
      basis:
        "CORE 1-51 균열(좁은 틈과 방향에 따른 검출 제한, 관찰되지 않았다고 부재 단정 금지), 1-72 균열, 1-39·1-65 투영 방향과 면상 불연속. 공개문제 요구사항 1)",
    },
    {
      id: "rt-04",
      part: "work",
      area: "투과사진 판독",
      points: 3,
      prompt:
        "투과사진에 두 지시가 있다. A는 길쭉하고 윤곽이 고르지 않은 진한 지시이고, B는 주변 용접부보다 옅은(농도가 낮은) 둥근 지시이다. (1) A처럼 용접 금속 안에 슬래그 등 다른 물질이 섞여 들어간 불연속의 이름을 쓰시오. (2) B 부분에 있는 물질이 방사선을 감쇠시키는 정도는 주변 금속보다 큰지 작은지 쓰시오.",
      scene: {
        svg: SCENE_INCL,
        alt: "관찰기 위의 투과사진. 옅은 용접부 띠 안에 A로 표시한 길쭉하고 불규칙한 진한 지시와, B로 표시한 작고 둥근 흰 지시가 있다.",
        caption: "장면: 투과사진 판독 ④",
      },
      blanks: [
        {
          kind: "text",
          label: "(1) A 불연속의 이름",
          accept: ["개재물", "슬래그혼입", "슬래그개재물", "슬래그섞임", "슬래그", "개재물(슬래그)", "슬래그혼입(개재물)", "slaginclusion", "inclusion"],
        },
        {
          kind: "text",
          label: "(2) B 물질의 감쇠는 주변보다 (크다 / 작다)",
          accept: ["크다", "더크다", "큼", "크게", "많다", "더많다"],
        },
      ],
      explanation:
        "개재물은 모재·용접 금속과 다른 물질(슬래그 등)이 포함된 상태이다. 슬래그처럼 주변 금속보다 방사선을 덜 감쇠시키는 물질이면 A처럼 진하고 모양이 고르지 않은 지시가 되기 쉽다. 반대로 B처럼 주변보다 옅게(농도가 낮게) 보이면 그 부분을 지난 방사선이 적었다는 뜻이므로, 주변 금속보다 감쇠가 큰 물질이 들어 있다고 판단한다. 이처럼 개재물은 물질에 따라 농도 방향이 달라지므로 모든 개재물이 진하게 나타난다고 보지 않는다.",
      basis:
        "CORE 1-51 개재물(물질과 주변부의 감쇠 차이, 모든 지시가 같은 농도 방향은 아님), 1-72 개재물(슬래그 등 다른 물질), 1-18 감쇠·1-30 농도(투과 적음→농도 낮음). 공개문제 요구사항 1)",
    },
    {
      id: "rt-05",
      part: "work",
      area: "투과사진 판독",
      points: 4,
      prompt:
        "선형 투과도계 부분을 확대한 그림이다. 각 선 아래 숫자는 그 선의 지름(mm)이다. 이 연습에서는 선의 전체 길이가 끊기지 않고 보이는 선만 식별된 것으로 본다. 시험부 두께 T는 12.5 mm이다. (1) 식별 최소 선지름을 쓰시오. (2) 식별 최소 선지름 d를 이용해 d/T×100 (%)을 구하시오(소수 첫째 자리까지). (3) 공개문제의 유의사항에서 맞대기 시험편은 투과도계 범위를 A급으로 하는데, 시험편이 필렛(T형)이면 투과사진의 상질을 무슨 급으로 하는지 쓰시오.",
      scene: {
        svg: SCENE_IQI,
        alt: "확대한 투과사진 위에 세로선 다섯 개 자리가 있다. 아래에 0.40, 0.32, 0.25, 0.20, 0.16이라는 지름 숫자가 적혀 있다. 왼쪽 세 선은 위에서 아래까지 이어져 보이고, 네 번째 선은 일부 조각만 보이며, 다섯 번째 선은 보이지 않는다.",
        caption: "장면: 투과도계 판독",
      },
      blanks: [
        { kind: "number", label: "(1) 식별 최소 선지름", answer: 0.25, abs: 0, unit: "mm" },
        { kind: "number", label: "(2) d/T×100", answer: 2.0, abs: 0.05, unit: "%" },
        { kind: "text", label: "(3) 필렛(T형) 시험편의 상질", accept: ["F급", "F", "F등급", "F급상질"] },
      ],
      showWork: true,
      explanation:
        "식별 최소 선지름은 정한 식별 조건을 만족한 선 가운데 지름이 가장 작은 선의 실제 지름이다. 0.40, 0.32, 0.25 mm 선은 끝까지 이어져 보이지만 0.20 mm 선은 조각만 보여 조건을 만족하지 않으므로 답은 0.25 mm이다. d/T×100 = 0.25 ÷ 12.5 × 100 = 2.0 %이다. 이 값은 정의된 치수비일 뿐 실제 결함의 최소 검출 크기가 아니다. 공개문제는 맞대기 시험편을 A급, 필렛(T형) 시험편을 F급으로 정한다.",
      basis:
        "CORE 1-69 식별 최소 선지름(식별 조건을 충족한 가장 가는 선의 실제 지름, 선 번호·사진상 폭과 구별), 1-35 d/T×100 정의와 0.20/20=1% 예(실제 결함 크기 아님). 공개문제 유의사항 1) 투과도계 범위 A급, 필렛(T형) F급. 선지름 숫자와 '끊김 없이 보이는 선' 판독 규칙은 이 연습의 주어진 조건(규격 표 아님)",
    },
    {
      id: "rt-06",
      part: "work",
      area: "투과사진 판독",
      points: 4,
      prompt:
        "현상한 투과사진을 농도계로 측정했다. ①은 계조계 바로 옆 모재 부위(기준 부위), ②는 계조계 상 부위이며 측정값은 그림과 같다. 이 연습에서 계조계 값은 R = ΔD / Dref (ΔD = ① − ②, Dref = ①)로 정의한다. (1) 농도 차이 ΔD를 구하시오. (2) 계조계 값 R을 구하시오(소수 넷째 자리에서 반올림하여 셋째 자리까지). (3) 공개문제가 정한 관찰부 농도 2.0인 필름에서 관찰기 빛의 몇 %가 필름을 통과하는지 구하시오.",
      scene: {
        svg: SCENE_DENS,
        alt: "관찰기 위의 투과사진 오른쪽 아래 모재 부분에 사각형 계조계의 상이 있다. 계조계 위 측정점 ②의 값은 1.80, 그 오른쪽 모재 측정점 ①의 값은 2.05로 적혀 있다.",
        caption: "장면: 농도·계조계 값 확인",
      },
      blanks: [
        { kind: "number", label: "(1) ΔD", answer: 0.25, abs: 0.001 },
        { kind: "number", label: "(2) 계조계 값 R", answer: 0.122, abs: 0.001 },
        { kind: "number", label: "(3) 통과하는 빛", answer: 1, abs: 0, unit: "%" },
      ],
      showWork: true,
      explanation:
        "ΔD = 2.05 − 1.80 = 0.25이다. 정의에 따라 R = 0.25 ÷ 2.05 = 0.1219… ≈ 0.122이다. 분모를 다른 부위의 농도로 바꾸면 다른 값이 되므로 측정 부위와 정의를 함께 기록한다. 필름 농도는 D = log₁₀(I₀/I)이므로 D = 2.0이면 I₀/I = 10² = 100, 곧 입사한 관찰광의 1 %만 통과한다. 농도계는 필름의 광학 농도를 재는 기기이고 계조계는 사진에 농도 차이 정보를 만드는 참조물이므로 서로 구별한다.",
      basis:
        "CORE 1-71 계조계의 값(R=ΔD/Dref 정의, 0.20/2.00=0.10 예, 분모 정의 확인), 1-30·1-70 D=log10(I0/I)(입사 100·투과 1이면 D=2), 1-36 계조계와 농도계 구별. 공개문제 유의사항 1) 필름 관찰부 농도 2.0. 측정값 2.05·1.80은 연습용 가정값",
    },

    // ───────────── 촬영 계획·촬영 ─────────────
    {
      id: "rt-07",
      part: "work",
      area: "촬영 계획·촬영",
      points: 4,
      prompt:
        "X선 투과사진 촬영 계획서를 작성한다. 감독위원이 지정한 값은 시험체 두께 8 mm, 등가계수 2.0, 선원-필름 거리 700 mm이고 관전압은 200 kV, 관전류는 5 mA로 한다. 이 연습에서 등가계수는 시험체 두께를 강 두께로 바꾸는 배수(강 환산 두께 = 시험체 두께 × 등가계수)로 정의한다. 연습용 노출도표는 강, 선원-필름 거리 700 mm, 농도 2.0 기준이다. (1) 강 환산 두께를 구하시오. (2) 노출도표의 200 kV 선에서 그 두께의 노출량을 읽으시오. (3) 노출시간(분)을 구하시오.",
      scene: {
        svg: SCENE_CHART,
        alt: "가로축은 강 두께 0~40 mm, 세로축은 노출량 1~100 mA·min의 로그 눈금인 연습용 노출도표. 150 kV, 200 kV, 250 kV의 오른쪽 위로 올라가는 직선 세 개가 있다.",
        caption: "장면: 노출도표 읽기",
      },
      blanks: [
        { kind: "number", label: "(1) 강 환산 두께", answer: 16, abs: 0, unit: "mm" },
        { kind: "number", label: "(2) 노출량", answer: 10, abs: 0.5, unit: "mA·min" },
        { kind: "number", label: "(3) 노출시간", answer: 2.0, abs: 0.1, unit: "분" },
      ],
      showWork: true,
      explanation:
        "강 환산 두께 = 8 mm × 2.0 = 16 mm이다. 가로축 16 mm(가는 세로줄)에서 200 kV 직선과 만나는 점을 왼쪽으로 읽으면 노출량은 10 mA·min이다. 노출량은 관전류 × 시간이므로 시간 = 10 ÷ 5 = 2.0분이다. 지정 거리 700 mm가 도표 기준과 같으므로 거리 보정은 필요 없다. 노출도표는 작성 조건(재료·거리·필름·농도)이 같을 때만 그대로 쓰며, 다른 장치·필름의 도표 값을 옮겨 쓰지 않는다.",
      basis:
        "공개문제 유의사항 1) 등가계수로 노출시간 산정, 2) 선원-필름 거리·등가계수·두께는 감독위원 지정값. CORE 1-40 노출도표(축·단위·로그 눈금·기준 조건 먼저 읽기), 1-41 상대 입력 ∝ 전류×시간. 등가계수 정의식은 프롬프트에 명시한 연습 정의, 도표는 PASSMATE 가상 자료",
    },
    {
      id: "rt-08",
      part: "work",
      area: "촬영 계획·촬영",
      points: 4,
      prompt:
        "노출도표는 선원-필름 거리 800 mm 기준이고, 그 도표에서 읽은 노출량은 16 mA·min이다. 감독위원이 선원-필름 거리를 600 mm로 지정했고 관전류는 3 mA로 한다. 관전압·필름·현상 조건은 도표와 같고 X선 출력은 관전류에 비례한다고 가정한다. 거리 역자승 관계로 (1) 600 mm에서 필요한 노출량과 (2) 노출시간(분)을 구하시오.",
      scene: {
        svg: SCENE_DIST,
        alt: "왼쪽 X선관에서 오른쪽으로 퍼지는 빔. 시험체 뒤에 실선 필름(지정 위치)이 있고 그보다 먼 곳에 점선 필름(도표 기준)이 있다. 아래에 600 mm와 800 mm 치수가 적혀 있다.",
        caption: "장면: 거리 변경에 따른 노출 보정",
      },
      blanks: [
        { kind: "number", label: "(1) 필요한 노출량", answer: 9.0, abs: 0.05, unit: "mA·min" },
        { kind: "number", label: "(2) 노출시간", answer: 3.0, abs: 0.05, unit: "분" },
      ],
      showWork: true,
      explanation:
        "같은 필름 입력(같은 농도)을 유지하려면 노출량은 거리의 제곱에 비례해야 한다. E₂ = E₁ × (r₂/r₁)² = 16 × (600/800)² = 16 × 0.5625 = 9.0 mA·min이다. 시간 = 9.0 ÷ 3 = 3.0분이다. 거리비는 선원에서 필름까지의 거리로 만들며 두 위치 사이 간격(200 mm)을 쓰지 않는다. 전압을 바꾸면 스펙트럼이 달라지므로 이 비례식을 쓸 수 없다.",
      basis:
        "CORE 1-41 같은 입력 가정 t₂/t₁=(i₁/i₂)(r₂/r₁)², 1-42 거리 원점은 선원·이동 간격 사용 금지, 1-13·1-14 역자승. 그림 좌표: 선원 x=70, 0.6 px/mm → 600 mm x=430, 800 mm x=550",
    },
    {
      id: "rt-09",
      part: "work",
      area: "촬영 계획·촬영",
      points: 4,
      prompt:
        "초점 크기 f = 3.0 mm인 X선관으로 두께 25 mm인 시험체를 필름에 밀착해 촬영한다. 선원-필름 거리 L은 600 mm이다. 시험체의 선원 쪽 면을 관심 평면으로 보고 b = 25 mm로 할 때, (1) 선원에서 관심 평면까지의 거리 a와 (2) 기하학적 불선명도 Ug를 구하시오(Ug는 소수 셋째 자리에서 반올림하여 둘째 자리까지).",
      scene: {
        svg: SCENE_UG,
        alt: "위쪽 X선관의 초점 f에서 나온 두 점선이 시험체 윗면 모서리를 지나 아래 필름에 닿으며 그 사이 폭 Ug를 만든다. 오른쪽에 선원-필름 거리 L, 시험체 두께 b, 왼쪽에 선원-시험체 윗면 거리 a의 치수선이 있다.",
        caption: "장면: 기하학적 불선명도",
      },
      blanks: [
        { kind: "number", label: "(1) a", answer: 575, abs: 0, unit: "mm" },
        { kind: "number", label: "(2) Ug", answer: 0.13, abs: 0.005, unit: "mm" },
      ],
      showWork: true,
      explanation:
        "선원-필름 거리 L이 주어졌으므로 관심 평면까지의 거리는 a = L − b = 600 − 25 = 575 mm이다. 기하학적 불선명도는 Ug = f × b / a = 3.0 × 25 ÷ 575 = 0.1304… ≈ 0.13 mm이다. 분모에 전체 거리 600을 그대로 넣으면 거리 정의가 바뀐 계산이 된다. 같은 b에서 a를 크게 하거나 초점이 작은 장치를 쓰면 Ug가 줄어든다. Ug는 기하 모형의 경계 퍼짐이며 전체 영상 품질이나 합격 여부를 대신하지 않는다.",
      basis:
        "CORE 1-37 Ug=f×b/a(a: 선원→관심 평면, b: 관심 평면→검출면), 1-38 L 주어지면 a=L−b, 전체 거리를 분모에 넣지 않음, 예시 f=2·b=30·a=600→0.10. 그림의 초점 양끝(302,70)(338,70)→모서리(320,250)→필름 y300에서 x=325·315",
    },
    {
      id: "rt-10",
      part: "work",
      area: "촬영 계획·촬영",
      points: 4,
      prompt:
        "노출시간 2분으로 시험 촬영한 필름의 관찰부 농도가 1.5였다. 관찰부 농도를 2.0으로 맞추려 한다. 필름·현상 조건과 관전압은 바꾸지 않고 시간만 늘린다. 그림의 연습용 특성곡선을 이용해 (1) 농도 1.5와 2.0 사이의 log E 차이를 읽고 (2) 새 노출시간(분)을 구하시오(소수 셋째 자리에서 반올림하여 둘째 자리까지).",
      scene: {
        svg: SCENE_CURVE,
        alt: "가로축은 상대 노출량의 로그 1.0~2.2, 세로축은 필름 농도 0~3.0인 연습용 특성곡선. 아래쪽은 완만하게 휘어 올라가고 가운데는 곧게 오르며 위쪽은 다시 완만해진다.",
        caption: "장면: 특성곡선으로 노출 보정",
      },
      blanks: [
        { kind: "number", label: "(1) log E 차이", answer: 0.2, abs: 0.01 },
        { kind: "number", label: "(2) 새 노출시간", answer: 3.17, abs: 0.03, unit: "분" },
      ],
      showWork: true,
      explanation:
        "곡선에서 농도 1.5는 log E = 1.5, 농도 2.0은 log E = 1.7에 해당하므로 차이는 0.2이다. 로그의 차이 0.2는 노출 비율 10^0.2 = 1.585배를 뜻한다. 다른 조건이 같으면 노출은 시간에 비례하므로 새 시간 = 2 × 1.585 = 3.17분이다. 농도 차이 0.5를 log E 차이 0.2로 나눈 이 구간의 기울기는 2.5이다. 가로축이 로그 눈금이므로 차이를 그대로 시간에 더하지 않는다.",
      basis:
        "CORE 1-30 특성곡선(가로축 로그 노출, 평균 기울기 (2.0−1.0)/(0.8−0.4)=2.5 예), 1-31 ΔD/ΔlogE·로그 차이는 노출비의 로그, 1-41 상대 입력 ∝ 시간. 곡선 직선부 D=1.0+2.5(logE−1.3)은 PASSMATE 가상 곡선. 공개문제 유의사항 1) 관찰부 농도 2.0",
    },
    {
      id: "rt-11",
      part: "work",
      area: "촬영 계획·촬영",
      points: 4,
      prompt:
        "카세트 위에 맞대기 시험편을 놓고 촬영 준비를 마친 모습이다. (1) 용접부를 가로질러 놓은, 가는 선들이 들어 있는 1번 재료의 이름을 쓰시오. (2) 모재 위에 놓은 작은 판 2번의 이름을 쓰시오. (3) 3번은 납 글자로 만든 식별 표시이다. 공개문제가 투과사진 식별을 위해 포함하도록 예로 든 내용 2가지를 쓰시오.",
      scene: {
        svg: SCENE_LAYOUT,
        alt: "위에서 본 필름 카세트 위에 맞대기 시험편이 있다. 1번은 용접부를 가로지르는 직사각형 안에 굵기가 다른 선이 들어 있고, 2번은 용접부 아래 모재 위의 작은 정사각형 판, 3번은 시험편 왼쪽 위에 줄지어 놓은 작은 사각형들이다.",
        caption: "장면: 촬영 배치 확인",
      },
      blanks: [
        { kind: "text", label: "(1) 1번", accept: ["투과도계", "선형투과도계", "IQI", "투과도계(IQI)", "선형IQI", "와이어형투과도계"] },
        { kind: "text", label: "(2) 2번", accept: ["계조계", "계조계(스텝웨지)"] },
        {
          kind: "list",
          label: "(3) 식별 표시에 넣는 내용 2가지",
          count: 2,
          options: [
            ["촬영일자", "촬영일", "촬영날짜", "촬영년월일", "날짜", "일자"],
            ["비번호", "수험자비번호"],
          ],
        },
      ],
      explanation:
        "투과도계는 알려진 지름의 선이 사진에서 식별되는지로 상질을 확인하는 재료이고, 계조계는 알려진 두께 차이로 농도 차이 정보를 만드는 참조물이다. 두 재료의 배치는 공개문제가 정한 규격에 따른다. 납 글자 식별 표시는 사진과 시험체·부위를 연결하는 정보이며, 공개문제는 촬영일자와 비번호 등을 포함하도록 하고 현상 뒤 비번호가 식별되지 않으면 촬영작업을 0점으로 처리한다. 표시가 관심 부위를 가리지 않게 놓는다.",
      basis:
        "CORE 1-34 투과도계(알려진 참조 지시), 1-36 계조계(알려진 두께 차이의 참조물), 1-32·1-53 식별 표시와 대상 대응. 공개문제 유의사항 1) 납글자·투과도계·계조계 배치는 규격에 따름, 3) 촬영일자·비번호 등 식별 내용, 8) 비번호 미식별 시 촬영작업 0점",
    },

    // ───────────── 방사선 안전 ─────────────
    {
      id: "rt-12",
      part: "work",
      area: "방사선 안전",
      points: 4,
      prompt:
        "차폐벽 너머 조작실에서 X선을 조사하고 있는 장면이다. (1) 피폭 위험이 있는 잘못된 곳 2군데를 찾아 표시하시오. (2) 조사가 끝난 뒤 시험실에 들어가기 전에 공간의 선량률을 확인하는 휴대용 측정기의 이름을 쓰시오. (3) 외부 피폭을 줄이는 방호의 3원칙을 쓰시오.",
      scene: {
        svg: SCENE_SAFETY,
        alt: "왼쪽 시험실에서 X선관이 바닥의 시험체를 향해 빔을 내보내고 있고, 시험체 오른쪽 가까이에 한 사람이 손을 뻗고 서 있다. 가운데 차폐벽 아래쪽의 출입문은 바깥쪽으로 젖혀져 있고 그 위에 '조사 중' 등이 켜져 있다. 오른쪽 조작실에는 가슴에 작은 배지를 단 사람이 조작반 앞에 서 있다.",
        caption: "장면: 조사 중 방사선 안전",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 잘못된 곳 2군데",
          count: 2,
          spots: [
            { id: "s1", name: "조사 중인 시험실 안 시험체 옆에 서 있는 사람", x: 304, y: 240, r: 44 },
            { id: "s2", name: "조사 중에 열려 있는 출입문", x: 444, y: 264, r: 38 },
          ],
        },
        {
          kind: "text",
          label: "(2) 선량률 측정기",
          accept: ["서베이미터", "서베이메타", "서베이메터", "surveymeter", "방사선서베이미터", "휴대용선량률계", "선량률계", "공간선량률계"],
        },
        {
          kind: "list",
          label: "(3) 외부 피폭 방호 3원칙",
          count: 3,
          options: [
            ["시간", "시간단축", "시간을줄인다", "피폭시간단축", "짧은시간"],
            ["거리", "거리확보", "거리를둔다", "멀리", "거리를멀리"],
            ["차폐", "차폐체", "차폐물", "차폐한다"],
          ],
        },
      ],
      explanation:
        "조사 중인 시험실 안 시험체 가까이에 사람이 있으면 직접선과 산란선에 노출된다. 출입문이 열린 채 조사하면 차폐가 끊기고 출입 관리가 되지 않는다. 조사 뒤에는 서베이미터로 선량률을 확인하고 들어가며, 공개문제도 필름배지 착용과 서베이미터 측정을 요구하고 후방산란 방어 부주의 등 안전수칙 위반을 실격으로 한다. 외부 피폭은 노출 시간을 줄이고, 선원과 거리를 두고, 차폐체로 막는 세 원칙을 함께 적용한다.",
      basis:
        "CORE 1-55 시간·거리·차폐(직접선·산란선), 1-57 관리구역(출입관리), 1-60 작업장 측정기·개인선량계 구별, 1-63 방사선 측정기. 공개문제 유의사항 5) 필름배지 착용·서베이미터 선량 측정, 9) 다) 후방산란 방어 부주의 등 안전수칙 위반 실격",
    },
    {
      id: "rt-13",
      part: "work",
      area: "촬영 계획·촬영",
      points: 3,
      prompt:
        "점선원으로 볼 수 있는 선원에서 600 mm 떨어진 지점의 상대 강도를 81로 둔다. 방출 조건은 같고 경로의 감쇠·산란은 무시한다(연습용 가정). (1) 선원에서 900 mm인 지점의 상대 강도를 구하시오. (2) 상대 강도를 600 mm 지점의 4분의 1로 만들려면 선원에서 몇 mm 떨어져야 하는지 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 900 mm의 상대 강도", answer: 36, abs: 0.5 },
        { kind: "number", label: "(2) 4분의 1이 되는 거리", answer: 1200, abs: 5, unit: "mm" },
      ],
      showWork: true,
      explanation:
        "역자승 관계에서 I₂ = I₁ × (r₁/r₂)² = 81 × (600/900)² = 81 × 4/9 = 36이다. 거리의 원점은 선원이므로 두 지점 사이 간격 300 mm를 쓰지 않는다. 거리 역산은 r₂/r₁ = √(I₁/I₂) = √4 = 2이므로 1200 mm이다. 강도를 4분의 1로 줄이는 데 거리를 4배로 늘릴 필요는 없다. 이 값은 모형의 상대 비교이며 실제 작업장의 선량은 산란·차폐를 포함해 측정으로 확인한다.",
      basis: "en CORE 1-13 역자승 모형·거리 원점은 선원, 1-14 I₂=I₁(r₁/r₂)²(가정 36×(2/3)²=16), 거리 역산 √(I₁/I₂), 상대값은 실제 선량 아님",
    },
    {
      id: "rt-14",
      part: "work",
      area: "촬영 계획·촬영",
      points: 3,
      prompt:
        "선원-필름 거리 600 mm에서 두께 25 mm인 시험체를 필름에 밀착해 촬영한다. 시험체의 선원 쪽 면을 관심 평면으로 본다(b = 25 mm). 평행 평면의 단순 투영 모형으로 (1) 확대율 M을 소수 셋째 자리까지 구하고, (2) 관심 평면에 있는 실제 길이 10.0 mm인 지시가 필름에 찍히는 길이를 소수 둘째 자리까지 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 확대율", answer: 1.043, abs: 0.002 },
        { kind: "number", label: "(2) 필름상 길이", answer: 10.43, abs: 0.02, unit: "mm" },
      ],
      showWork: true,
      explanation:
        "선원에서 관심 평면까지 a = 600 − 25 = 575 mm, 관심 평면에서 필름까지 b = 25 mm이다. 확대율 M = (a + b)/a = 600 ÷ 575 = 1.043이고 필름상 길이는 10.0 × 1.043 = 10.43 mm이다. 필름에서 잰 길이가 실물보다 조금 길게 나오는 이유다. 확대는 치수의 관계이고 경계가 퍼지는 기하학적 불선명도(Ug = f × b/a)와는 다른 정보이므로, 확대가 크다고 영상이 더 선명해진다고 보지 않는다.",
      basis: "en CORE 1-37 확대율 M=(a+b)/a, a=선원→관심 평면, b=관심 평면→검출면, 확대와 불선명도 구별; 1-38 L 주어지면 a=L−b",
    },
    {
      id: "rt-15",
      part: "work",
      area: "촬영 계획·촬영",
      points: 3,
      prompt:
        "기하학적 불선명도 Ug = f × b/a를 줄이려 한다. (1) 다른 조건을 고정할 때 Ug를 줄이는 배치·장치 조건 3가지를 쓰시오. (2) Ug를 충분히 작게 했다면 영상의 흐림 문제가 모두 해결되는지 이유와 함께 쓰시오.",
      blanks: [
        {
          kind: "list",
          label: "(1) Ug를 줄이는 조건 3가지",
          count: 3,
          options: [
            ["초점을 작게", "초점 크기를 작게", "유효 선원 크기를 작게", "선원 크기를 작게", "작은 초점", "소초점"],
            ["선원과 시험체 거리를 크게", "a를 크게", "선원 거리를 크게", "선원-시험체 거리를 늘림", "선원 필름 거리를 크게", "촬영거리를 크게"],
            ["시험체와 필름 거리를 작게", "b를 작게", "필름을 밀착", "필름을 시험체에 밀착", "시험체 필름 간격을 줄임"],
          ],
        },
        { kind: "self", label: "(2) 해결 여부와 이유", model: "모두 해결되지는 않는다. Ug는 선원 크기와 배치에 따른 기하학적 경계 퍼짐일 뿐이고, 필름·증감지 같은 기록계와 움직임 등도 흐림에 영향을 준다" },
      ],
      explanation:
        "Ug = f × b/a이므로 유효 선원(초점) 크기 f를 작게, 선원에서 관심 평면까지의 거리 a를 크게, 관심 평면에서 필름까지의 거리 b를 작게(밀착) 하면 줄어든다. 비교할 때는 어느 거리를 고정했는지 함께 적는다. Ug는 기하 모형의 경계 퍼짐이며, 실제 영상에는 검출계·필름·증감지·움직임 같은 다른 요인도 작용하므로 Ug가 작다는 것만으로 전체 영상의 선명도나 결함 식별성이 확정되지는 않는다.",
      basis: "en CORE 1-37 Ug=f×b/a, b 고정 a 증가 → 감소, a 고정 b·f 증가 → 증가, 기하 흐림과 기록계 흐림 구별",
    },
    {
      id: "rt-16",
      part: "work",
      area: "투과사진 판독",
      points: 3,
      prompt:
        "필름 농도는 D = log10(I₀/I)로 정의한다(I₀: 필름에 들어가는 관찰광, I: 필름을 통과한 빛). (1) 투과광이 입사광의 1/100인 부위의 농도, (2) 1/50인 부위의 농도(소수 둘째 자리까지)를 구하시오. (3) 농도 2.5인 부위는 입사광의 몇 %가 통과하는지 소수 둘째 자리까지 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 1/100 부위 농도", answer: 2.0, abs: 0.01 },
        { kind: "number", label: "(2) 1/50 부위 농도", answer: 1.7, abs: 0.01 },
        { kind: "number", label: "(3) 농도 2.5의 투과율", answer: 0.32, abs: 0.01, unit: "%" },
      ],
      showWork: true,
      explanation:
        "D = log10(100) = 2.0, D = log10(50) = 1.70이다. 농도 2.5이면 I/I₀ = 10^(−2.5) = 0.00316, 곧 약 0.32%만 통과한다. 농도가 1 오를 때마다 통과하는 빛이 10분의 1로 줄어드는 로그량이므로, 농도가 높은 사진은 같은 관찰기에서 눈에 오는 빛이 매우 적어 더 밝은 관찰 조건이 필요하다. 필름 농도는 빛의 투과 특성이며 방사선 입력이나 화면 밝기와 같은 척도가 아니다.",
      basis: "en CORE 1-30·1-70 D=log10(I₀/I)(입사 100·투과 1이면 D=2); CORE 1-49 농도가 높으면 같은 입사광에서 투과광 감소, 관찰기 밝기와 구별",
    },
    {
      id: "rt-17",
      part: "work",
      area: "투과사진 판독",
      points: 3,
      prompt:
        "관찰기에 투과사진을 올려 판독한다. (1) 관찰 중 미세한 농도 차이의 식별을 방해하는 요인 3가지를 쓰시오. (2) 관찰기를 아주 밝게 하면 촬영 때 기록되지 않은 정보도 보이게 되는지 쓰시오.",
      blanks: [
        {
          kind: "list",
          label: "(1) 방해 요인 3가지",
          count: 3,
          options: [
            ["주변광", "주변의 빛", "실내 조명", "주변 밝기"],
            ["필름 표면 반사", "표면 반사", "반사광", "반사"],
            ["관찰기 밝기 불균일", "밝기 불균일", "관찰기 불균일", "조명 불균일"],
            ["관찰기 화면 오염", "화면 오염", "관찰기 오염", "관찰창 오염"],
            ["사진 주변으로 새는 강한 빛", "눈부심", "사진 주변의 직접광", "가리지 않은 관찰창 빛"],
          ],
        },
        { kind: "choice", label: "(2) 기록되지 않은 정보", options: ["보이게 된다", "보이지 않는다(관찰 조건으로 소실된 정보를 복구할 수 없다)"], answer: [1] },
      ],
      explanation:
        "주변광과 필름 표면의 반사, 사진 주변에서 바로 들어오는 강한 빛(눈부심)은 미세한 차이의 식별을 방해한다. 관찰기 화면의 오염이나 밝기 불균일은 사진의 농도 차이와 혼동될 수 있고 과도한 열은 필름에 영향을 줄 수 있다. 좋은 관찰 조건은 기록된 정보를 읽기 쉽게 할 뿐이며, 촬영·처리에서 기록되지 않은 정보를 되살리지 못한다. 관찰 조건이 적합해도 농도·상질·식별 정보가 부적합한 사진일 수 있다.",
      basis: "en CORE 1-49 관찰기 상태(불균일·오염·열), 주변광·표면 반사·눈부심, 관찰기만으로 소실 정보 복구 불가, 관찰 가능성과 기록 적합성 구별",
    },
    {
      id: "rt-18",
      part: "work",
      area: "촬영 계획·촬영",
      points: 3,
      prompt:
        "좁은 단색 빔, 일정한 선감쇠계수 μ = 0.50 cm⁻¹(연습용 가정)인 재료에 상대 입사량 100이 들어간다. I = I₀exp(−μx)로 (1) 두께 20 mm를 통과한 뒤와 (2) 두께 40 mm를 통과한 뒤의 상대 투과량을 소수 첫째 자리까지 구하시오. (3) 두께를 두 배로 했을 때 투과량이 절반이 되지 않는 이유를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 20 mm 통과 후", answer: 36.8, abs: 0.1 },
        { kind: "number", label: "(2) 40 mm 통과 후", answer: 13.5, abs: 0.1 },
        { kind: "self", label: "(3) 이유", model: "지수 감소이므로 같은 두께가 더해질 때마다 남은 빔의 일정 비율이 줄어든다. 처음 양에서 매번 같은 양을 빼는 직선 감소가 아니다" },
      ],
      showWork: true,
      explanation:
        "μ가 cm⁻¹이므로 두께를 cm로 바꿔 μx를 무차원으로 만든다. 20 mm = 2 cm에서 μx = 1이므로 I = 100 × e⁻¹ = 36.8, 40 mm = 4 cm에서 μx = 2이므로 I = 100 × e⁻² = 13.5이다. 두께를 더할 때마다 남은 빔의 같은 비율이 줄어드는 지수 감소라서 두께 두 배는 투과량 '절반'이 아니라 36.8%의 다시 36.8%가 된다. 20을 그대로 넣어 e⁻¹⁰으로 계산하면 단위가 맞지 않는다. 연속 에너지 빔이나 산란선을 받아들이는 조건에서는 이 단순식이 그대로 맞지 않는다.",
      basis: "en CORE 1-18 I=I₀exp(−μx), μx 무차원·단위 맞춤(가정 100·0.20 cm⁻¹·5 cm → 36.8, 10 cm → 13.5), 지수 감소 ≠ 직선 감소, 단색·좁은 빔 조건; CORE 1-44 선계수 단위",
    },
    {
      id: "rt-19",
      part: "work",
      area: "촬영 계획·촬영",
      points: 3,
      prompt:
        "필름 위치에서 같은 단위로 평가한 일차(원래 빔) 성분 P = 80, 산란 성분 S = 120이다(연습용 가정). (1) 산란 대 일차 비 S/P와 (2) 전체 입력 중 산란이 차지하는 비율 S/(P+S)(%)를 구하시오. (3) 필름 농도를 일차 성분과 산란 성분의 농도로 나누어 더할 수 있는지 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) S/P", answer: 1.5, abs: 0.01 },
        { kind: "number", label: "(2) S/(P+S)", answer: 60, abs: 0.5, unit: "%" },
        { kind: "choice", label: "(3) 농도의 분해", options: ["더할 수 있다", "더할 수 없다(농도는 로그로 정의한 기록량)"], answer: [1] },
      ],
      showWork: true,
      explanation:
        "S/P = 120 ÷ 80 = 1.5로 1을 넘을 수도 있다. 전체 중 산란 비율은 분모가 P + S = 200이므로 120 ÷ 200 = 0.60, 곧 60%이다. 같은 관계는 R/(1 + R) = 1.5 ÷ 2.5 = 0.6으로도 확인된다. 두 비율은 분모가 달라 같은 숫자가 아니므로 어떤 정의인지 먼저 확인한다. 필름 농도는 관찰광의 로그 비로 정의한 기록량이라 선형 입력 성분처럼 P와 S로 나누어 더하지 않는다.",
      basis: "en CORE 1-45 S/P와 S/(P+S) 분모 구별, F=R/(1+R)(가정 P=100·S=50 → 0.50·33.3%), 필름 농도를 선형 성분처럼 분해 금지",
    },
    {
      id: "rt-20",
      part: "work",
      area: "방사선 안전",
      points: 3,
      prompt:
        "외부 공급이 없고 딸핵종의 방사능을 합산하지 않는 가상의 단일 핵종 선원이다. 처음 방사능을 상대값 100으로 둔다. (1) 반감기의 3배 시간이 지난 뒤의 상대 방사능을 구하시오. (2) 상대 방사능이 6.25가 되려면 반감기의 몇 배 시간이 필요한지 쓰시오. (3) \"반감기마다 처음 양의 절반(50)씩 줄어 두 반감기 뒤에는 0이 된다\"는 설명이 틀린 이유를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 3반감기 뒤", answer: 12.5, abs: 0.05 },
        { kind: "number", label: "(2) 필요한 반감기 수", answer: 4, abs: 0, unit: "배" },
        { kind: "self", label: "(3) 틀린 이유", model: "반감기마다 처음 양이 아니라 그때 남은 양의 절반이 줄어든다. 두 반감기 뒤에는 처음의 4분의 1이 남고, 지수 감소이므로 유한한 반감기 뒤에 정확히 0이 되지 않는다" },
      ],
      showWork: true,
      explanation:
        "단순 붕괴식 A/A₀ = (1/2)^(t/T)에서 t = 3T이면 100 × (1/2)³ = 12.5이다. 6.25 ÷ 100 = 1/16 = (1/2)⁴이므로 반감기의 4배가 필요하다. 반감기마다 남은 양의 절반이 줄므로 100 → 50 → 25 → 12.5로 줄고, 처음 양의 절반을 매번 빼지 않는다. 이 계산은 감소 비율의 산술 예이며 실제 선원의 선정이나 작업량을 정하는 값이 아니다.",
      basis: "en CORE 1-12 A/A₀=2^(−t/T), 반감기마다 남은 양의 절반, 두 반감기 뒤 4분의 1(가정 100 → 25), 유한 반감기 뒤 0 아님, 단일 핵종·외부 공급 없음 조건",
    },
    {
      id: "rt-21",
      part: "work",
      area: "방사선 안전",
      points: 3,
      prompt:
        "선량률이 일정하게 0.020 mSv/h인 위치에서 1.5시간 작업한다(연습용 가정). (1) 이 위치에서의 누적선량을 구하시오. (2) 점선원으로 볼 수 있고 산란·차폐 변화가 없다고 가정할 때, 선원까지의 거리를 두 배로 하면 선량률은 얼마가 되는지 구하시오. (3) 외부 피폭을 줄이는 방호의 3원칙을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 누적선량", answer: 0.03, abs: 0.001, unit: "mSv" },
        { kind: "number", label: "(2) 두 배 거리의 선량률", answer: 0.005, abs: 0.0002, unit: "mSv/h" },
        {
          kind: "list",
          label: "(3) 방호 3원칙",
          count: 3,
          options: [
            ["시간", "시간 단축", "작업시간 단축", "피폭시간 단축", "시간을 줄인다"],
            ["거리", "거리 확보", "거리를 둔다", "거리 증가", "거리를 멀리"],
            ["차폐", "차폐체", "차폐 설치", "차폐물"],
          ],
        },
      ],
      showWork: true,
      explanation:
        "선량률이 일정하면 누적선량 = 선량률 × 시간 = 0.020 × 1.5 = 0.030 mSv이다. 역자승 모형에서 거리를 두 배로 하면 선량률은 (1/2)² = 1/4이 되어 0.005 mSv/h이다. 외부 피폭은 시간(노출 시간 단축)·거리(선원에서 멀리)·차폐(경로에 재료)로 줄인다. 실제 작업장은 산란선과 선량률의 변화가 있으므로 이 산술값이 아니라 측정으로 확인하며, 선량(mSv)과 선량률(mSv/h)을 구별해 적는다.",
      basis: "en CORE 1-55 시간·거리·차폐, 일정 선량률 × 시간 = 누적선량, 실제장 산란; CORE 1-13·1-14 역자승(거리 두 배 → 4분의 1); CORE 1-58 선량과 선량률 구별",
    },
    {
      id: "rt-22",
      part: "work",
      area: "방사선 안전",
      points: 3,
      prompt:
        "방사선 관련 양의 SI 단위를 쓰시오. (1) 방사능(초당 핵변환 수), (2) 흡수선량(단위 질량당 전달된 에너지), (3) 등가선량·유효선량, (4) 조사선량(광자가 공기에 만든 전하량/공기 질량).",
      blanks: [
        { kind: "text", label: "(1) 방사능", accept: ["Bq", "베크렐", "becquerel"] },
        { kind: "text", label: "(2) 흡수선량", accept: ["Gy", "그레이", "gray", "J/kg"] },
        { kind: "text", label: "(3) 등가·유효선량", accept: ["Sv", "시버트", "sievert"] },
        { kind: "text", label: "(4) 조사선량", accept: ["C/kg", "쿨롬/킬로그램", "쿨롬퍼킬로그램", "쿨롱/킬로그램", "C·kg⁻¹"] },
      ],
      explanation:
        "방사능의 단위 Bq는 초당 한 번의 핵변환이고, 흡수선량의 단위 Gy는 1 J/kg이다. 등가선량은 조직 흡수선량에 방사선 가중계수를, 유효선량은 조직 등가선량에 조직 가중계수를 곱해 더한 방호 평가량으로 둘 다 Sv를 쓴다. 조사선량은 광자가 공기에 만든 전하를 공기 질량으로 나눈 C/kg이다. 분모가 같은 질량이라도 C/kg와 J/kg는 다른 양이며, 같은 방사능(Bq)이 모든 위치에서 같은 흡수선량을 만드는 것도 아니다.",
      basis: "en CORE 1-58 Bq·C/kg·Gy(=J/kg), Bq↔Gy, C/kg↔J/kg 구별; CORE 1-59 HT=ΣwR·DT,R, E=ΣwT·HT, 단위 Sv, Gy↔Sv 구별",
    },
    {
      id: "rt-23",
      part: "work",
      area: "방사선 안전",
      points: 3,
      prompt:
        "현행 원자력안전법 시행령 별표의 방사선작업종사자 선량한도다. (1) 유효선량한도: 연간 □ mSv를 넘지 않는 범위에서 5년간 □ mSv, (2) 수정체 등가선량한도: 연간 □ mSv, (3) 손·발·피부 등가선량한도: 연간 □ mSv. 빈칸의 값을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 유효선량 연간", answer: 50, abs: 0, unit: "mSv" },
        { kind: "number", label: "(1) 유효선량 5년간", answer: 100, abs: 0, unit: "mSv" },
        { kind: "number", label: "(2) 수정체 연간", answer: 150, abs: 0, unit: "mSv" },
        { kind: "number", label: "(3) 손·발·피부 연간", answer: 500, abs: 0, unit: "mSv" },
      ],
      explanation:
        "방사선작업종사자의 유효선량한도는 연간 50 mSv를 넘지 않는 범위에서 5년간 100 mSv이므로 두 조건을 함께 지켜야 한다. 수정체(연간 150 mSv)와 손·발·피부(연간 500 mSv)는 등가선량한도로, 유효선량한도에 더해 쓰는 별도 허용량이 아니다. 연간은 1월 1일부터 12월 31일까지다. 수시출입자 등 다른 구분(연간 6 mSv)이나 그 밖의 사람(연간 1 mSv)과도 구별한다. 한도 이하라고 해서 무해함이 보증되는 것은 아니며 피폭을 합리적으로 낮게 유지한다.",
      basis: "en CORE 1-62 원자력안전법 시행령 별표(원고 사실 검수: 현행 본문·별표1 확인) 작업종사자 유효 연50·5년100, 수정체 150, 손·발·피부 500, 제2호 6·제3호 1, 연간 기간 정의",
    },
    {
      id: "rt-24",
      part: "work",
      area: "방사선 안전",
      points: 3,
      prompt:
        "방사선 측정기에 대한 설명이다. 옳은 것을 모두 고르시오.",
      blanks: [
        {
          kind: "choice",
          label: "옳은 설명 (여러 개)",
          multi: true,
          options: [
            "작업장 측정기는 특정 위치의 방사선 수준을, 개인선량계는 한 사람의 일정 기간 외부 피폭을 평가하는 데 쓴다",
            "경보가 울리지 않았다면 방사선이 없다는 뜻이다",
            "계수율은 검출된 신호의 빈도이므로 효율·에너지 응답을 모르면 선량률과 같은 값으로 읽지 않는다",
            "개인선량계를 차고 있으면 작업장 선량률 측정은 하지 않아도 된다",
          ],
          answer: [0, 2],
        },
      ],
      explanation:
        "작업장 측정기는 위치의 방사선장을, 개인선량계는 개인의 기간 피폭을 평가하므로 한쪽이 다른 쪽을 대신하지 않는다. 경보는 설정 조건에 이르렀다는 경고일 뿐이라 경보가 없다고 방사선이 없는 것은 아니며, 측정 범위·상태·응답 제한을 함께 본다. 계수율과 선량률은 다른 양이라 검출 효율과 에너지 응답 없이 같은 값으로 읽지 않는다.",
      basis: "en CORE 1-60 작업장 측정기·개인선량계·경보·계수율↔선량률 구별, 경보 없음 ≠ 방사선 없음",
    },
    {
      id: "rt-25",
      part: "work",
      area: "투과사진 판독",
      points: 3,
      prompt:
        "노출한 필름의 사진처리 단계다. (1) 잠상을 눈에 보이는 은 영상으로 바꾸는 단계, (2) 현상 작용을 멈추는 단계, (3) 은 영상이 되지 않고 남은 할로겐화은을 제거하는 단계, (4) 필름에 남은 처리 성분을 씻어 내는 단계의 이름을 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 은 영상 형성", accept: ["현상", "현상처리"] },
        { kind: "text", label: "(2) 현상 정지", accept: ["정지", "정지처리", "중간정지"] },
        { kind: "text", label: "(3) 남은 할로겐화은 제거", accept: ["정착", "정착처리"] },
        { kind: "text", label: "(4) 처리 성분 제거", accept: ["수세", "수세처리", "물세척", "세척"] },
      ],
      explanation:
        "현상은 잠상에 대응하는 할로겐화은을 금속 은 영상으로 바꾸고, 정지는 현상 작용을 멈추며, 정착은 환원되지 않고 남은 할로겐화은을 제거한다. 수세로 처리 잔류물을 씻어 낸 뒤 건조한다. 정착이 잠상을 만든다는 설명은 틀리다. 수세가 부족하면 시간이 지나 변색이 생길 수 있고, 겉이 말랐다고 잔류물이 없는 것은 아니다. 처리 얼룩은 시험체 지시와 혼동될 수 있으므로 형상과 대응하는지 나누어 해석한다.",
      basis: "en CORE 1-47 현상·정지·정착·수세·건조의 기능, 정착이 잠상 형성 아님, 수세 부족 변색, 처리 얼룩과 시험체 지시 구별",
    },
    {
      id: "rt-26",
      part: "work",
      area: "촬영 계획·촬영",
      points: 3,
      prompt:
        "필름과 함께 카세트에 넣는 증감지에 대한 문항이다. (1) 금속 증감지가 필름 감광에 기여하는 매개체, (2) 형광 증감지가 필름 감광에 기여하는 매개체를 쓰시오. (3) 증감지에 대한 설명으로 옳은 것을 고르시오.",
      blanks: [
        { kind: "text", label: "(1) 금속 증감지", accept: ["이차전자", "2차전자", "전자", "이차전자방출"] },
        { kind: "text", label: "(2) 형광 증감지", accept: ["빛", "형광", "가시광", "형광빛", "형광체의빛", "발광"] },
        {
          kind: "choice",
          label: "(3) 옳은 설명",
          options: [
            "증감 효과가 크면 영상의 선명도도 반드시 좋아진다",
            "증감지는 작업자를 위한 방사선 차폐를 대신할 수 있다",
            "증감지와 필름 사이가 들뜨거나 증감지 표면에 이물이 있으면 기록에 영향을 줄 수 있다",
          ],
          answer: [2],
        },
      ],
      explanation:
        "금속 증감지는 방사선과 금속의 상호작용으로 나온 이차 전자가, 형광 증감지는 형광체가 낸 빛이 필름을 감광시킨다. 형광 증감지는 형광체의 빛과 필름 감도가 맞아야 한다. 반응이 커지는 것과 경계가 퍼지는 것은 따로 평가하므로 증감이 크다고 선명도가 좋아진다고 보지 않는다. 증감지는 기록계의 구성품이지 작업 구역 방호 차폐가 아니며, 들뜸·손상·이물은 기록계에서 생긴 흔적을 만들 수 있다.",
      basis: "en CORE 1-29 금속 증감지 이차 전자·형광 증감지 빛, 반응 증가와 선명도 구별, 증감≠방호 차폐, 접촉·표면 상태 영향",
    },
    {
      id: "rt-27",
      part: "work",
      area: "투과사진 판독",
      points: 3,
      prompt:
        "투과사진에 시험체의 형상이나 용접부 위치와 관계없는 흔적이 보인다. 시험체 내부가 아니라 필름(기록계)의 취급·처리 과정에서 생길 수 있는 원인을 3가지 쓰시오.",
      blanks: [
        {
          kind: "list",
          label: "기록계 원인 3가지",
          count: 3,
          options: [
            ["압력", "눌림", "압흔", "필름 눌림"],
            ["긁힘", "스크래치", "흠집"],
            ["굽힘", "꺾임", "필름 꺾임", "구김"],
            ["빛 감광", "빛샘", "빛에 의한 감광", "원하지 않은 감광", "광선 노출"],
            ["처리 얼룩", "현상 얼룩", "얼룩", "수세 얼룩"],
            ["증감지 이물", "증감지 손상", "증감지 들뜸", "이물"],
          ],
        },
      ],
      explanation:
        "필름은 압력·긁힘·굽힘·마찰 같은 기계적 영향, 빛 등에 의한 원하지 않은 감광, 처리 얼룩, 증감지·카세트의 이물이나 들뜸 때문에 시험체와 무관한 흔적을 가질 수 있다. 이런 흔적은 내부 지시와 혼동될 수 있으므로 시험체 형상과 대응하는지, 취급·처리 이력과 맞는지를 나누어 해석한다. 모양 하나만으로 원인을 확정하지 않으며, 미사용 필름이라고 포그나 손상이 없다고 단정하지도 않는다.",
      basis: "en CORE 1-46 압력·긁힘·굽힘·마찰, 원하지 않은 감광, 접촉·청결, 필름 흔적과 내부 지시 구별; CORE 1-47 처리 얼룩; CORE 1-29 증감지 들뜸·이물",
    },
    {
      id: "rt-28",
      part: "work",
      area: "촬영 계획·촬영",
      points: 3,
      prompt:
        "X선 장비의 관전압(kV)과 관전류(mA)에 대한 설명이다. 옳은 것을 모두 고르시오.",
      blanks: [
        {
          kind: "choice",
          label: "옳은 설명 (여러 개)",
          multi: true,
          options: [
            "관전압은 전자의 가속 전위차로, 발생하는 광자 에너지 분포(스펙트럼)와 관계가 있다",
            "관전류는 단위 시간에 이동하는 전하량으로, 다른 조건이 같을 때 발생량과 관계가 있다",
            "관전압을 바꾸어도 관전류 비율만으로 노출시간을 그대로 환산할 수 있다",
            "kV는 광자 한 개의 에너지 단위인 keV와 같은 단위이다",
          ],
          answer: [0, 1],
        },
      ],
      explanation:
        "관전압은 음극과 양극 사이의 전위차로 전자의 가속 에너지와 광자 스펙트럼에 관계하고, 관전류는 전하 이동률로 다른 조건이 같을 때 발생량에 관계한다. 관전압이 바뀌면 스펙트럼이 달라지므로 전류·시간·거리의 비례식만으로 노출을 환산하지 않는다. kV는 전압 단위이고 keV는 에너지 단위이며, 제동복사 빔에는 여러 에너지의 광자가 섞여 있어 관전압에 대응하는 값은 최대 에너지일 뿐이다.",
      basis: "en CORE 1-23 관전압=가속 전위차·스펙트럼, 관전류=전하 이동률·발생량, kV↔keV, 최대·평균 에너지 구별; CORE 1-41 전압 변화는 전류비로 대체 불가",
    },
    {
      id: "rt-29",
      part: "work",
      area: "투과사진 판독",
      points: 3,
      prompt:
        "한 방향에서 촬영한 맞대기 용접부 투과사진에 지시가 보이지 않았다. (1) 이 사실만으로 용접부에 균열이 없다고 할 수 없는 이유를 쓰시오. (2) 필름에 찍힌 범위 전체를 유효한 시험부로 볼 수 없는 이유를 쓰시오.",
      blanks: [
        { kind: "self", label: "(1) 균열이 없다고 할 수 없는 이유", model: "균열은 좁고 방향성이 큰 불연속이라 빔 방향과의 관계에 따라 빔 경로의 감쇠 차이가 작아 보이지 않을 수 있다. 한 방향 사진의 무지시는 다른 방향의 불연속까지 보증하지 않는다" },
        { kind: "self", label: "(2) 유효 시험부가 아닌 이유", model: "유효 길이는 농도·상질 등 정해진 영상 조건을 만족하는 범위이며, 위치에 따라 투과 두께·흐림·대비가 달라지므로 영상에 들어왔다는 사실만으로 유효한 검사로 인정하지 않는다" },
      ],
      explanation:
        "균열처럼 좁고 방향성이 큰 불연속은 방사선 경로가 만드는 감쇠 차이의 영향을 크게 받으므로, 관찰되지 않았다는 것만으로 존재하지 않는다고 단정하지 않는다. 한 방향의 무지시가 모든 방향을 보증하지도 않는다. 필름에 찍힌 길이와 유효 길이는 다르다. 위치에 따라 통과 경로·흐림·대비 조건이 달라지므로 중앙의 한 참조 결과를 전 영역으로 확대하지 않고, 정해진 조건을 만족한 범위만 유효한 시험부로 본다.",
      basis: "en CORE 1-51 균열: 좁은 틈·방향에 따른 검출 제한, 미관찰 ≠ 부재; CORE 1-39 조사 방향·통과 경로·유효 길이 vs 찍힌 길이, 영역별 품질, 방향 변화와 결함 부재",
    },
    {
      id: "rt-30",
      part: "work",
      area: "투과사진 판독",
      points: 3,
      prompt:
        "주강품 투과사진의 지시를 원인에 따라 분류한다. (1) 응고 중 체적이 줄어드는데 용탕이 보충되지 못해 생긴 빈 부분, (2) 응고 부근 또는 이후의 응력과 관련해 갈라진 불연속(균열과 함께 분류되는 것), (3) 용탕의 흐름이 충분히 결합하지 못해 생긴 접합 불완전의 이름을 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 응고 수축", accept: ["수축공", "수축공극", "수축관련공극", "수축결함", "수축", "수축캐비티", "수축공동"] },
        { kind: "text", label: "(2) 응력 관련 갈라짐", accept: ["고온찢김", "열간균열", "핫티어", "hottear", "고온균열", "고온찢어짐"] },
        { kind: "text", label: "(3) 흐름 접합 불완전", accept: ["콜드셧", "coldshut", "탕경", "용탕흐름접합불완전", "접합불완전", "흐름접합불완전"] },
      ],
      explanation:
        "주강품에서 응고·수축과 보충의 관계로 생긴 빈 부분은 수축 관련 공극으로, 가스에 관련된 기공과 원인이 다르다. 응고 부근이나 이후의 응력과 관련된 갈라짐은 균열·고온 찢김으로, 용탕 흐름이 충분히 결합하지 못한 것은 콜드 셧 같은 접합 불완전으로 분류한다. 다만 모양 하나만으로 발생 원인을 확정하지 않으며, 용접부의 분류 번호와 기준을 주강품에 그대로 옮기지 않는다.",
      basis: "en CORE 1-73 주강품 결함: 가스 기공·수축 관련 공극·개재물·균열·고온 찢김·용탕 흐름 접합 불완전(콜드 셧), 가스↔수축 구별, 용접부 분류 전용 금지",
    },
  ],
};
