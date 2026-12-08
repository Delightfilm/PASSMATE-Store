import type { WrittenSet } from "../written-types";

/**
 * 초음파비파괴검사기능사 실기 판독 연습 (과목: 초음파비파괴검사 실무, 작업형 40분)
 * 근거 원고: passmate-store-pdf/_production/jobs/dw/draft (CORE·SHEET, 사실 검수 완료본)과 공개 실기 문제의 요구사항·기록 규칙.
 * 공개 문제 문구·KS 규격 본문·기출 문항을 옮기지 않았다. 수치는 모두 연습용 가정이며 판정 기준표 값은 넣지 않았다.
 * 화면·단면 그림은 PASSMATE가 직접 그린 SVG이고, 모든 위치는 아래 도우미 함수가 문제의 수치로부터 계산해 그린다.
 */

const FONT = `font-family="Malgun Gothic, Noto Sans KR, sans-serif"`;
const NAVY = "#1e3a5f";
const BLUE = "#2563eb";
const LIGHT = "#dbeafe";
const GRAY = "#94a3b8";
const PALE = "#e2e8f0";

const r1 = (n: number) => Math.round(n * 10) / 10;

/** 탐상기 화면의 그래프 영역. range = 가로 전체가 나타내는 거리(mm) */
type Box = { x: number; y: number; w: number; h: number; range: number };
const px = (b: Box, mm: number) => r1(b.x + (mm / b.range) * b.w);
const py = (b: Box, pct: number) => r1(b.y + b.h - (pct / 100) * b.h);

const open = () =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400" ${FONT}>\n<rect width="640" height="400" fill="#ffffff"/>\n`;

/** 화면 테두리·격자·눈금·가로축 숫자 */
function screen(
  b: Box,
  o: { major: number; minor: number; unit: string; yLabels?: boolean; yMinor?: number; frame?: [number, number, number, number] },
) {
  const base = b.y + b.h;
  const [fx, fy, fw, fh] = o.frame ?? [b.x - 40, b.y - 22, b.w + 70, b.h + 64];
  let s = `<rect x="${fx}" y="${fy}" width="${fw}" height="${fh}" rx="14" fill="#f8fafc" stroke="${NAVY}" stroke-width="2"/>\n`;
  s += `<rect class="plot" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>\n`;
  for (let v = o.major; v < b.range; v += o.major) s += `<line x1="${px(b, v)}" y1="${b.y}" x2="${px(b, v)}" y2="${base}" stroke="${PALE}" stroke-width="1"/>\n`;
  for (let p = 10; p < 100; p += 10) s += `<line x1="${b.x}" y1="${py(b, p)}" x2="${b.x + b.w}" y2="${py(b, p)}" stroke="${PALE}" stroke-width="1"/>\n`;
  for (let v = 0; v <= b.range + 1e-9; v += o.minor) {
    const isMajor = Math.abs(v / o.major - Math.round(v / o.major)) < 1e-6;
    s += `<line x1="${px(b, v)}" y1="${base}" x2="${px(b, v)}" y2="${base - (isMajor ? 9 : 5)}" stroke="${NAVY}" stroke-width="1.2"/>\n`;
  }
  for (let v = 0; v <= b.range + 1e-9; v += o.major) s += `<text class="xl" x="${px(b, v)}" y="${base + 17}" font-size="13" text-anchor="middle" fill="${NAVY}">${r1(v)}</text>\n`;
  s += `<text x="${b.x + b.w}" y="${base + 34}" font-size="12" text-anchor="end" fill="${NAVY}">${o.unit}</text>\n`;
  if (o.yLabels) {
    for (let p = 0; p <= 100; p += 20) s += `<text class="yl" x="${b.x - 8}" y="${py(b, p) + 4}" font-size="12" text-anchor="end" fill="${NAVY}">${p}</text>\n`;
    s += `<text x="${b.x - 8}" y="${b.y - 8}" font-size="12" text-anchor="end" fill="${NAVY}">%</text>\n`;
  }
  if (o.yMinor) for (let p = 0; p <= 100; p += o.yMinor) s += `<line x1="${b.x}" y1="${py(b, p)}" x2="${b.x + (p % 10 === 0 ? 9 : 5)}" y2="${py(b, p)}" stroke="${NAVY}" stroke-width="1.2"/>\n`;
  return s;
}

/** 기준선(시간축 트레이스) */
const trace = (b: Box) => `<line x1="${b.x}" y1="${b.y + b.h}" x2="${b.x + b.w}" y2="${b.y + b.h}" stroke="${BLUE}" stroke-width="2"/>\n`;

/** 에코: edge = 상승점(왼쪽 기슭)이 mm 위치, peak = 봉우리가 mm 위치 */
function echo(b: Box, mm: number, pct: number, mode: "edge" | "peak" = "edge") {
  const base = b.y + b.h;
  const top = py(b, pct);
  const x0 = mode === "edge" ? px(b, mm) : r1(px(b, mm) - 4);
  return `<path class="echo" d="M${x0} ${base} L${r1(x0 + 4)} ${top} L${r1(x0 + 7)} ${r1(base - (base - top) * 0.3)} L${r1(x0 + 10)} ${base}" fill="none" stroke="${BLUE}" stroke-width="2.5" stroke-linejoin="round"/>\n`;
}

/** 송신 펄스(화면 왼쪽 끝) */
const pulse = (b: Box) =>
  `<path d="M${b.x + 1} ${b.y + b.h} L${b.x + 1} ${b.y + 4} L${b.x + 4} ${b.y + 20} L${b.x + 6} ${b.y + 8} L${b.x + 9} ${b.y + b.h - 40} L${b.x + 12} ${b.y + b.h}" fill="none" stroke="${BLUE}" stroke-width="2.5" stroke-linejoin="round"/>\n`;

/* ---------------- ut-01 영점이 어긋난 측정범위 ---------------- */
const B01: Box = { x: 80, y: 50, w: 500, h: 250, range: 100 };
const SCENE_RANGE =
  open() +
  screen(B01, { major: 10, minor: 2, unit: "거리 (mm)" }) +
  trace(B01) +
  pulse(B01) +
  echo(B01, 22, 90) +
  echo(B01, 42, 68) +
  echo(B01, 62, 50) +
  echo(B01, 82, 36) +
  `<text x="44" y="20" font-size="14" font-weight="700" fill="${NAVY}">수직탐상 화면</text>\n</svg>`;

/* ---------------- ut-02 스텝웨지 한 계단 ---------------- */
const B02: Box = { x: 80, y: 160, w: 500, h: 170, range: 50 };
const STEPS = [8, 12, 16, 20, 24]; // 그림용 계단 두께(mm), 2.6 px/mm
const stepWedge = () => {
  const base = 130; // 스텝웨지 바닥면(평평한 면)
  let s = "";
  STEPS.forEach((t, i) => {
    const x = 150 + i * 70;
    s += `<rect x="${x}" y="${r1(base - t * 2.6)}" width="70" height="${r1(t * 2.6)}" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>\n`;
  });
  // 탐촉자: 세 번째 계단 윗면에 댄다
  const top3 = r1(base - STEPS[2] * 2.6);
  s += `<rect x="295" y="${r1(top3 - 22)}" width="40" height="22" rx="5" fill="${BLUE}" stroke="${NAVY}" stroke-width="2"/>\n`;
  s += `<path d="M315 ${r1(top3 - 22)} C 315 ${r1(top3 - 40)}, 360 ${r1(top3 - 36)}, 380 ${r1(top3 - 46)}" stroke="${NAVY}" stroke-width="2" fill="none"/>\n`;
  s += `<line x1="315" y1="${top3}" x2="315" y2="${base}" stroke="${BLUE}" stroke-width="2" stroke-dasharray="5 4"/>\n`;
  s += `<text x="40" y="34" font-size="14" font-weight="700" fill="${NAVY}">스텝웨지</text>\n`;
  return s;
};
const SCENE_STEP =
  open() +
  stepWedge() +
  screen(B02, { major: 5, minor: 1, unit: "거리 (mm)", frame: [40, 146, 570, 236] }) +
  trace(B02) +
  pulse(B02) +
  echo(B02, 16, 85) +
  echo(B02, 32, 58) +
  echo(B02, 48, 38) +
  `</svg>`;

/* ---------------- ut-04 경사각 탐촉자 단면 ---------------- */
const tag = (n: string, x: number, y: number, tx: number, ty: number) =>
  `<line x1="${x}" y1="${y}" x2="${tx}" y2="${ty}" stroke="${NAVY}" stroke-width="1.5"/>\n<circle cx="${tx}" cy="${ty}" r="4" fill="${NAVY}"/>\n<circle cx="${x}" cy="${y}" r="15" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>\n<text x="${x}" y="${y + 6}" font-size="17" font-weight="700" text-anchor="middle" fill="${NAVY}">${n}</text>\n`;
const SCENE_PROBE =
  open() +
  `<rect x="40" y="250" width="560" height="130" fill="#f1f5f9" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<path d="M350 25 C 360 8, 420 6, 470 14" stroke="${NAVY}" stroke-width="5" fill="none" stroke-linecap="round"/>\n` +
  `<rect x="330" y="25" width="40" height="22" rx="4" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<rect x="150" y="45" width="280" height="205" rx="10" fill="#ffffff" stroke="${NAVY}" stroke-width="2.5"/>\n` +
  `<polygon points="160,250 420,250 420,95 300,95 160,200" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<polygon points="270.4,107.2 200,160 176,128 246.4,75.2" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<polygon points="275.2,113.6 204.8,166.4 200,160 270.4,107.2" fill="${BLUE}" stroke="${NAVY}" stroke-width="1.5"/>\n` +
  `<polyline points="262,98 300,62 345,47" fill="none" stroke="${NAVY}" stroke-width="1.5"/>\n` +
  `<line x1="240" y1="140" x2="322.5" y2="250" stroke="${BLUE}" stroke-width="2" stroke-dasharray="6 4"/>\n` +
  `<line x1="322.5" y1="250" x2="487" y2="345" stroke="${BLUE}" stroke-width="2.5" stroke-dasharray="6 4"/>\n` +
  tag("①", 90, 175, 204, 163) +
  tag("②", 90, 90, 214, 112) +
  tag("③", 540, 150, 395, 190) +
  tag("④", 210, 330, 322, 252) +
  `<text x="590" y="372" font-size="13" text-anchor="end" fill="${NAVY}">시험체</text>\n</svg>`;

/* ---------------- ut-05 원호면 시험편과 입사점 ---------------- */
// 본 그림 1.3 px/mm, 원호 중심 O(300,190), R = 100 mm = 130 px. 확대 그림 8 px/mm, 앞면 x=520
const O5 = { x: 300, y: 190 };
const SCENE_ARC =
  open() +
  `<path d="M40 ${O5.y} L430 ${O5.y} A130 130 0 0 1 300 ${O5.y + 130} L40 ${O5.y + 130} Z" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<line x1="300" y1="${O5.y}" x2="300" y2="${O5.y + 10}" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<text x="300" y="${O5.y + 26}" font-size="14" font-weight="700" text-anchor="middle" fill="${NAVY}">O</text>\n` +
  `<line x1="300" y1="${O5.y}" x2="${r1(300 + 130 * Math.cos(Math.PI / 4))}" y2="${r1(O5.y + 130 * Math.sin(Math.PI / 4))}" stroke="${GRAY}" stroke-width="1.5"/>\n` +
  `<text x="${r1(300 + 75 * Math.cos(Math.PI / 4)) - 4}" y="${r1(O5.y + 75 * Math.sin(Math.PI / 4)) + 18}" font-size="14" fill="${NAVY}">R</text>\n` +
  // 탐촉자(앞면 = 300 + 12×1.3, 길이 40 mm)
  `<rect x="${r1(300 + 12 * 1.3 - 40 * 1.3)}" y="${O5.y - 26}" width="${r1(40 * 1.3)}" height="26" rx="4" fill="${BLUE}" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<path d="M${r1(300 + 12 * 1.3 - 40 * 1.3) + 6} ${O5.y - 26} C 250 ${O5.y - 40}, 210 ${O5.y - 20}, 150 ${O5.y - 34}" stroke="${NAVY}" stroke-width="2.5" fill="none"/>\n` +
  `<line x1="300" y1="${O5.y}" x2="${r1(300 + 130 * Math.sin((60 * Math.PI) / 180))}" y2="${r1(O5.y + 130 * Math.cos((60 * Math.PI) / 180))}" stroke="${BLUE}" stroke-width="2" stroke-dasharray="6 4"/>\n` +
  // 확대 그림
  `<rect x="180" y="14" width="400" height="128" rx="10" fill="#f8fafc" stroke="${GRAY}" stroke-width="1.5" stroke-dasharray="5 4"/>\n` +
  `<line x1="${r1(300 + 12 * 1.3 - 40 * 1.3)}" y1="${O5.y - 26}" x2="180" y2="142" stroke="${GRAY}" stroke-width="1" stroke-dasharray="4 4"/>\n` +
  `<line x1="${r1(300 + 12 * 1.3)}" y1="${O5.y - 26}" x2="580" y2="142" stroke="${GRAY}" stroke-width="1" stroke-dasharray="4 4"/>\n` +
  `<rect x="200" y="96" width="370" height="34" fill="${PALE}" stroke="none"/>\n` +
  `<line x1="200" y1="96" x2="570" y2="96" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<rect x="200" y="38" width="320" height="58" rx="5" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>\n` +
  Array.from({ length: 41 }, (_, mm) => {
    const x = 520 - 8 * mm;
    const len = mm % 5 === 0 ? 16 : 8;
    let t = `<line x1="${x}" y1="96" x2="${x}" y2="${96 - len}" stroke="${NAVY}" stroke-width="1.3"/>\n`;
    if (mm % 5 === 0 && mm > 0 && mm < 40) t += `<text class="xl" x="${x}" y="70" font-size="12" text-anchor="middle" fill="${NAVY}">${mm}</text>\n`;
    return t;
  }).join("") +
  `<polygon class="omark" points="${520 - 8 * 12},97 ${520 - 8 * 12 - 6},110 ${520 - 8 * 12 + 6},110" fill="${NAVY}"/>\n` +
  `<text x="${520 - 8 * 12}" y="127" font-size="14" font-weight="700" text-anchor="middle" fill="${NAVY}">O</text>\n` +
  `<text x="528" y="58" font-size="12" fill="${NAVY}">앞면 0</text>\n` +
  `<text x="196" y="32" font-size="12" fill="${NAVY}">탐촉자 옆면 눈금 확대 (mm)</text>\n</svg>`;

/* ---------------- ut-06 구멍으로 굴절각 측정 ---------------- */
// 3 px/mm, 탐상면 y=120, 구멍 중심 (520, 210) = 깊이 30 mm, 입사점 x = 520 − 52×3 = 364
const S6 = 3;
const H6 = { x: 520, y: 120 + 30 * S6 };
const IP6 = 520 - 52 * S6;
const SCENE_HOLE =
  open() +
  `<rect x="30" y="120" width="580" height="220" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<line class="beam" x1="${IP6}" y1="120" x2="${H6.x}" y2="${H6.y}" stroke="${BLUE}" stroke-width="2" stroke-dasharray="6 4"/>\n` +
  `<circle class="hole" cx="${H6.x}" cy="${H6.y}" r="7" fill="#ffffff" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<line x1="${H6.x}" y1="120" x2="${H6.x}" y2="${H6.y - 9}" stroke="${GRAY}" stroke-width="1.5" stroke-dasharray="4 4"/>\n` +
  `<line x1="575" y1="120" x2="575" y2="${H6.y}" stroke="${NAVY}" stroke-width="1.5"/>\n` +
  `<line x1="568" y1="${H6.y}" x2="582" y2="${H6.y}" stroke="${NAVY}" stroke-width="1.5"/>\n` +
  `<line x1="568" y1="120" x2="582" y2="120" stroke="${NAVY}" stroke-width="1.5"/>\n` +
  `<text x="582" y="${(120 + H6.y) / 2 + 5}" font-size="13" fill="${NAVY}">30.0</text>\n` +
  Array.from({ length: 36 }, (_, i) => {
    const mm = i * 2;
    const x = H6.x - mm * S6;
    const major = mm % 10 === 0;
    let t = `<line x1="${x}" y1="120" x2="${x}" y2="${120 + (major ? 14 : 7)}" stroke="${NAVY}" stroke-width="1.3"/>\n`;
    if (major) t += `<text class="xl" x="${x}" y="150" font-size="12" text-anchor="middle" fill="${NAVY}">${mm}</text>\n`;
    return t;
  }).join("") +
  `<text x="40" y="170" font-size="12" fill="${NAVY}">옆면 눈금 (mm)</text>\n` +
  // 탐촉자: 앞면 = 입사점 + 12 mm
  `<rect x="${IP6 + 12 * S6 - 40 * S6}" y="84" width="${40 * S6}" height="36" rx="5" fill="${BLUE}" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<path d="M${IP6 + 12 * S6 - 40 * S6 + 8} 84 C 250 60, 180 70, 120 56" stroke="${NAVY}" stroke-width="2.5" fill="none"/>\n` +
  `<polygon class="ip" points="${IP6},119 ${IP6 - 7},106 ${IP6 + 7},106" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>\n</svg>`;

/* ---------------- ut-07 경사각 화면과 판 단면 ---------------- */
const B07: Box = { x: 80, y: 150, w: 500, h: 170, range: 100 };
const T7 = { s: 3, top: 40, ip: 100 };
const ang7 = (70 * Math.PI) / 180;
const SCENE_ANGLE =
  open() +
  `<rect x="40" y="${T7.top}" width="560" height="${20 * T7.s}" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<rect x="${T7.ip - 46}" y="${T7.top - 22}" width="58" height="22" rx="4" fill="${BLUE}" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<line x1="${T7.ip}" y1="${T7.top}" x2="${r1(T7.ip + 50 * Math.sin(ang7) * T7.s)}" y2="${r1(T7.top + 50 * Math.cos(ang7) * T7.s)}" stroke="${BLUE}" stroke-width="2" stroke-dasharray="6 4"/>\n` +
  `<ellipse cx="${r1(T7.ip + 50 * Math.sin(ang7) * T7.s)}" cy="${r1(T7.top + 50 * Math.cos(ang7) * T7.s)}" rx="8" ry="3" fill="${NAVY}"/>\n` +
  `<text x="590" y="${T7.top + 20 * T7.s + 18}" font-size="12" text-anchor="end" fill="${NAVY}">강판 단면 (화면과 같은 축척)</text>\n` +
  screen(B07, { major: 10, minor: 2, unit: "빔 노정 (mm)", frame: [40, 130, 570, 250] }) +
  trace(B07) +
  `<path d="M${B07.x} ${B07.y + B07.h} l6 -6 l4 6 l5 -4 l4 4" fill="none" stroke="${BLUE}" stroke-width="2"/>\n` +
  echo(B07, 50, 72) +
  `</svg>`;

/* ---------------- ut-08 뒷면 반사 후 결함 위치 ---------------- */
// 6 px/mm, 입사점 x=80, 탐상면 y=150, 판 두께 20 mm (뒷면 y=270)
const S8 = 6;
const P8 = { ip: 80, top: 150 };
const cand8: [number, number][] = [
  [21.7, 12.5],
  [34.6, 4.0],
  [47.6, 12.5],
  [60.6, 5.0],
];
const c8 = (y: number, d: number) => ({ x: r1(P8.ip + y * S8), y: r1(P8.top + d * S8) });
const SCENE_SKIP =
  open() +
  `<rect x="30" y="${P8.top}" width="580" height="${20 * S8}" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<rect x="34" y="${P8.top - 30}" width="60" height="30" rx="5" fill="${BLUE}" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<path d="M70 ${P8.top - 30} C 70 ${P8.top - 55}, 110 ${P8.top - 65}, 150 ${P8.top - 88}" stroke="${NAVY}" stroke-width="2.5" fill="none"/>\n` +
  `<polygon class="ip" points="${P8.ip},${P8.top - 1} ${P8.ip - 6},${P8.top - 12} ${P8.ip + 6},${P8.top - 12}" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>\n` +
  `<path d="M100 ${P8.top - 18} l24 0 l-6 -5 m6 5 l-6 5" stroke="${NAVY}" stroke-width="2" fill="none"/>\n` +
  Array.from({ length: 43 }, (_, i) => {
    const mm = i * 2;
    const x = P8.ip + mm * S8;
    if (x > 606) return "";
    const major = mm % 10 === 0;
    let t = `<line x1="${x}" y1="${P8.top + 20 * S8}" x2="${x}" y2="${P8.top + 20 * S8 + (major ? 12 : 6)}" stroke="${NAVY}" stroke-width="1.3"/>\n`;
    if (major) t += `<text class="xl" x="${x}" y="${P8.top + 20 * S8 + 28}" font-size="12" text-anchor="middle" fill="${NAVY}">${mm}</text>\n`;
    return t;
  }).join("") +
  `<text x="600" y="${P8.top + 20 * S8 + 48}" font-size="12" text-anchor="end" fill="${NAVY}">입사점에서 잰 표면 거리 (mm)</text>\n` +
  [0, 5, 10, 15, 20]
    .map((d) => `<line x1="30" y1="${P8.top + d * S8}" x2="${d % 10 === 0 ? 18 : 23}" y2="${P8.top + d * S8}" stroke="${NAVY}" stroke-width="1.3"/>\n` + (d % 10 === 0 ? `<text class="dl" x="14" y="${P8.top + d * S8 + 4}" font-size="12" text-anchor="end" fill="${NAVY}">${d}</text>\n` : ""))
    .join("") +
  `<text x="14" y="${P8.top - 40}" font-size="12" fill="${NAVY}">깊이</text>\n` +
  cand8.map(([y, d]) => { const c = c8(y, d); return `<circle class="cand" cx="${c.x}" cy="${c.y}" r="6" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>\n`; }).join("") +
  `<text x="40" y="40" font-size="14" font-weight="700" fill="${NAVY}">강판 단면과 반사체 후보</text>\n</svg>`;

/* ---------------- ut-09·10 DAC ---------------- */
const B09: Box = { x: 90, y: 40, w: 480, h: 280, range: 100 };
const DAC_OK: [number, number][] = [
  [20, 80],
  [40, 62],
  [60, 46],
  [80, 34],
];
const DAC_DRAWN: [number, number][] = [
  [20, 80],
  [40, 62],
  [60, 56],
  [80, 34],
];
const dacLine = (b: Box, pts: [number, number][], dash: boolean) =>
  `<polyline class="dac" points="${pts.map(([w, h]) => `${px(b, w)},${py(b, h)}`).join(" ")}" fill="none" stroke="${NAVY}" stroke-width="2"${dash ? ` stroke-dasharray="6 4"` : ""}/>\n` +
  pts.map(([w, h]) => `<circle class="dacpt" cx="${px(b, w)}" cy="${py(b, h)}" r="5" fill="${NAVY}"/>\n`).join("");
const SCENE_DAC_PLOT =
  open() +
  screen(B09, { major: 10, minor: 2, unit: "빔 노정 (mm)", yLabels: true, yMinor: 2, frame: [36, 16, 570, 370] }) +
  dacLine(B09, DAC_DRAWN, true) +
  `<text x="${B09.x + B09.w - 6}" y="${B09.y + 18}" font-size="13" text-anchor="end" fill="${NAVY}">OHP 필름</text>\n</svg>`;
const B10: Box = B09;
const SCENE_DAC_ECHO =
  open() +
  screen(B10, { major: 10, minor: 2, unit: "빔 노정 (mm)", yLabels: true, yMinor: 2, frame: [36, 16, 570, 370] }) +
  trace(B10) +
  dacLine(B10, DAC_OK, false) +
  echo(B10, 60, 60, "peak") +
  `</svg>`;

/* ---------------- ut-11 지시 길이 ---------------- */
// 그래프·판 그림 모두 x = 80 + 5×(탐촉자 위치 mm)
const B11: Box = { x: 80, y: 180, w: 500, h: 160, range: 100 };
const eh = (p: number) => (p <= 46 ? 85 * Math.exp(-(((p - 46) / 16.474) ** 2)) : 85 * Math.exp(-(((p - 46) / 21.965) ** 2)));
const SCENE_LENGTH =
  open() +
  `<rect x="60" y="30" width="540" height="100" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<rect x="60" y="56" width="540" height="26" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>\n` +
  Array.from({ length: 27 }, (_, i) => `<path d="M${70 + i * 20} 58 q8 11 0 22" stroke="${NAVY}" stroke-width="1" fill="none"/>\n`).join("") +
  `<rect x="${px(B11, 46) - 16}" y="98" width="32" height="24" rx="4" fill="${BLUE}" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<line x1="${px(B11, 46)}" y1="98" x2="${px(B11, 46)}" y2="84" stroke="${BLUE}" stroke-width="2" stroke-dasharray="4 3"/>\n` +
  `<path d="M${px(B11, 46) + 26} 110 l40 0 l-7 -6 m7 6 l-7 6" stroke="${NAVY}" stroke-width="2" fill="none"/>\n` +
  `<text x="${px(B11, 46) + 72}" y="115" font-size="12" fill="${NAVY}">주사 방향</text>\n` +
  `<text x="70" y="50" font-size="12" fill="${NAVY}">용접부</text>\n` +
  screen(B11, { major: 10, minor: 2, unit: "탐촉자 위치 (mm)", yLabels: true, frame: [36, 150, 570, 238] }) +
  `<line class="level" x1="${B11.x}" y1="${py(B11, 50)}" x2="${B11.x + B11.w}" y2="${py(B11, 50)}" stroke="${NAVY}" stroke-width="2" stroke-dasharray="7 5"/>\n` +
  `<polyline class="curve" points="${Array.from({ length: 101 }, (_, p) => `${px(B11, p)},${py(B11, Math.max(eh(p), 3))}`).join(" ")}" fill="none" stroke="${BLUE}" stroke-width="2.5"/>\n</svg>`;

/* ---------------- ut-12 작업 수칙 ---------------- */
const SCENE_WORK =
  open() +
  `<rect x="14" y="14" width="612" height="372" rx="16" fill="#f8fafc" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<rect x="16" y="330" width="608" height="54" fill="${PALE}"/>\n` +
  // 작업대
  `<rect x="40" y="250" width="560" height="14" rx="3" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<rect x="60" y="264" width="12" height="66" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>\n` +
  `<rect x="568" y="264" width="12" height="66" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>\n` +
  // 탐상기 본체(끌려오는 모습)
  `<rect x="120" y="178" width="120" height="72" rx="8" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<rect x="132" y="188" width="72" height="46" rx="3" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>\n` +
  `<path d="M136 226 L150 226 L154 198 L158 226 L176 226 L180 212 L184 226 L200 226" stroke="${BLUE}" stroke-width="2" fill="none"/>\n` +
  `<circle cx="222" cy="196" r="6" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>\n<circle cx="222" cy="220" r="6" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>\n` +
  `<path d="M96 196 h16 M90 212 h22 M98 228 h14" stroke="${GRAY}" stroke-width="2.5" stroke-linecap="round"/>\n` +
  // 팽팽한 케이블과 손
  `<line x1="240" y1="208" x2="352" y2="186" stroke="${NAVY}" stroke-width="4" stroke-linecap="round"/>\n` +
  // 사람
  `<circle cx="402" cy="96" r="22" fill="#f2c9a0" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<rect x="378" y="122" width="48" height="128" rx="14" fill="${BLUE}" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<path d="M384 140 L360 180" stroke="${BLUE}" stroke-width="12" stroke-linecap="round"/>\n` +
  `<circle cx="356" cy="185" r="8" fill="#f2c9a0" stroke="${NAVY}" stroke-width="1.5"/>\n` +
  `<path d="M420 142 L466 206" stroke="${BLUE}" stroke-width="12" stroke-linecap="round"/>\n` +
  `<circle cx="470" cy="212" r="8" fill="#f2c9a0" stroke="${NAVY}" stroke-width="1.5"/>\n` +
  // 답지와 연필
  `<rect x="440" y="222" width="110" height="26" rx="2" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>\n` +
  `<line x1="450" y1="231" x2="520" y2="231" stroke="${GRAY}" stroke-width="1.5"/>\n<line x1="450" y1="240" x2="500" y2="240" stroke="${GRAY}" stroke-width="1.5"/>\n` +
  `<g transform="rotate(-50 474 214)"><rect x="474" y="208" width="44" height="9" fill="#f59e0b" stroke="${NAVY}" stroke-width="1.5"/><rect x="518" y="208" width="8" height="9" fill="#f9a8d4" stroke="${NAVY}" stroke-width="1.5"/><polygon points="474,208 464,212.5 474,217" fill="#f2c9a0" stroke="${NAVY}" stroke-width="1.5"/></g>\n` +
  // 시험편과 지급 재료(올바른 물품)
  `<rect x="262" y="222" width="92" height="28" fill="${PALE}" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<rect x="560" y="206" width="22" height="44" rx="6" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>\n<rect x="566" y="196" width="10" height="11" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>\n` +
  `<path d="M58 250 q10 -16 22 -6 q10 -14 24 0 z" fill="#ffffff" stroke="${NAVY}" stroke-width="1.5"/>\n` +
  // 물 양동이 속 탐촉자와 케이블 연결부
  `<path d="M150 296 L162 372 L238 372 L250 296 Z" fill="${GRAY}" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<path d="M196 300 C 190 262, 236 262, 228 298" stroke="${NAVY}" stroke-width="3" fill="none"/>\n` +
  `<path d="M184 300 C 168 268, 150 276, 166 298" stroke="${NAVY}" stroke-width="3" fill="none"/>\n` +
  `<ellipse cx="200" cy="296" rx="50" ry="9" fill="${LIGHT}" stroke="${NAVY}" stroke-width="2"/>\n` +
  `<rect x="186" y="290" width="22" height="16" rx="3" fill="${BLUE}" stroke="${NAVY}" stroke-width="1.5"/>\n` +
  `<rect x="221" y="291" width="16" height="12" rx="2" fill="${GRAY}" stroke="${NAVY}" stroke-width="1.5"/>\n` +
  `<path d="M160 297 q6 -4 12 0 M240 299 q6 -4 12 0" stroke="${NAVY}" stroke-width="1.5" fill="none"/>\n` +
  `</svg>`;

export const utCraftsmanSet: WrittenSet = {
  slug: "초음파비파괴검사기능사",
  subject: "초음파비파괴검사 실무",
  timeLimitSeconds: 2400,
  parts: [{ id: "work", name: "작업형", seconds: 2400, points: 100 }],
  items: [
    {
      id: "ut-01",
      part: "work",
      area: "수직탐상 측정범위 조정",
      points: 4,
      prompt:
        "두께 20.0 mm인 시험편에 수직 탐촉자를 대고 측정범위를 0~100 mm(가로 1칸 = 10 mm, 작은 눈금 = 2 mm)로 맞추려는 중의 화면이다. 에코의 위치는 기준선에서 솟아오르는 왼쪽 기슭(상승점)으로 읽는다. (1) 첫 번째와 두 번째 뒷면 에코 사이의 간격을 읽으시오. (2) 음속(측정범위) 조정과 영점(지연) 조정 가운데 이 화면에서 다시 해야 할 조정을 쓰시오. (3) 이 상태 그대로 깊이를 측정하면 실제보다 몇 mm 크게 기록되는지 쓰시오.",
      scene: {
        svg: SCENE_RANGE,
        alt: "수직탐상 화면. 왼쪽 끝에 송신 펄스가 있고 오른쪽으로 갈수록 낮아지는 에코 4개가 일정한 간격으로 나타나 있다. 가로축은 0부터 100 mm까지 눈금이 있다.",
        caption: "장면: 측정범위 조정 화면",
      },
      blanks: [
        { kind: "number", label: "(1) 에코 간격", answer: 20, abs: 0.5, unit: "mm" },
        { kind: "text", label: "(2) 다시 할 조정", accept: ["영점조정", "영점", "영점보정", "영점지연조정", "지연조정", "지연보정", "제로조정", "제로점조정", "zero조정", "딜레이조정", "delay조정", "탐촉자지연조정", "프로브지연조정"] },
        { kind: "number", label: "(3) 크게 기록되는 양", answer: 2, abs: 0.5, unit: "mm" },
      ],
      explanation:
        "뒷면 에코가 22·42·62·82 mm에서 솟아오르므로 간격은 모두 20 mm로 시험편 두께와 같다. 간격이 맞으면 시간을 거리로 바꾸는 음속(측정범위) 설정은 맞다. 대신 모든 에코가 같은 양인 2 mm만큼 오른쪽으로 밀려 있으므로 검사체 밖의 지연이 남아 있는 것이고, 영점(지연)을 조정해 첫 번째 뒷면 에코를 20 mm에 맞춘다. 고치지 않으면 모든 깊이가 2 mm씩 크게 기록된다. 음속이 틀린 경우에는 에코 간격 자체가 두께와 달라지고 오차가 거리에 비례해 커진다.",
      basis: "CORE 1-32 측정범위 조정(음속·영점·지연, 범위 조정과 교정 구별, 알려진 두 경로); CORE 1-48 남은 지연 → 두께가 크게 표시(가정 2 µs → +5 mm), 음속 오류는 비례 오차; CORE 1-47 연속 뒷면 에코 간격 = 한 번 더 왕복; 공개 문제 요구사항1 스텝웨지 수직탐상 깊이 측정",
    },
    {
      id: "ut-02",
      part: "work",
      area: "수직탐상 깊이 측정",
      points: 4,
      prompt:
        "스텝웨지의 한 계단에 수직 탐촉자를 대고 얻은 화면이다. 영점과 음속은 맞춰 두었고 측정범위는 0~50 mm(가로 1칸 = 5 mm, 작은 눈금 = 1 mm)이며, 에코 위치는 상승점으로 읽는다. (1) 이 계단의 두께를 읽어야 하는 에코를 화면에서 찾아 표시하시오. (2) 이 계단의 두께를 답안 기록 방식(소수 둘째 자리에서 반올림해 첫째 자리까지)으로 쓰시오.",
      scene: {
        svg: SCENE_STEP,
        alt: "위쪽에 높이가 다른 다섯 계단의 스텝웨지가 있고 가운데 계단 아래에 탐촉자가 대어져 있다. 아래쪽 화면에는 왼쪽 끝 송신 펄스와 점점 낮아지는 에코 3개가 있고 가로축은 0부터 50 mm까지 눈금이 있다.",
        caption: "장면: 스텝웨지 계단 두께 측정",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 두께를 읽을 에코",
          count: 1,
          spots: [{ id: "b1", name: "첫 번째 뒷면 에코(B1)", x: 247, y: 256, r: 30 }],
        },
        { kind: "number", label: "(2) 계단 두께", answer: 16.0, abs: 0.5, unit: "mm" },
      ],
      explanation:
        "왼쪽 끝의 큰 신호는 송신 펄스이고, 그다음 처음 나타나는 에코가 첫 번째 뒷면 에코(B1)다. B1은 3칸과 작은 눈금 1개, 곧 16 mm에서 솟아오르므로 두께는 16.0 mm로 적는다. 32 mm와 48 mm의 에코는 같은 두께를 두 번·세 번 왕복한 다중 반사이므로 간격이 16 mm로 일정한지 확인하는 데 쓴다. 다중 반사 에코의 위치를 두께로 적지 않는다. 답안 표의 길이·깊이는 소수 둘째 자리에서 반올림해 첫째 자리까지 쓴다.",
      basis: "CORE 1-47 첫 뒷면 에코·연속 뒷면 에코 간격 = 추가 왕복, 에코 선택 먼저 확인; CORE 1-10 반사법 편도 = 두께; 공개 문제 유의사항2 길이·깊이 기록 규칙",
    },
    {
      id: "ut-03",
      part: "work",
      area: "수직탐상 깊이 측정",
      points: 4,
      prompt:
        "두께를 아는 두 계단으로 시간축을 확인한 뒤 다른 계단을 측정했다. 표의 시간은 송신부터 첫 번째 뒷면 에코까지의 측정 시간이며, 두 측정의 지연과 음속은 같다고 본다. (1) 재료의 음속(mm/µs, 소수 둘째 자리까지), (2) 측정 시간에 포함된 지연(µs, 소수 둘째 자리까지), (3) 측정 계단의 두께(mm, 소수 둘째 자리에서 반올림해 첫째 자리까지)를 구하시오.",
      table: {
        caption: "수직탐상 시간 측정값 (연습용 가정)",
        head: ["계단", "두께", "첫 번째 뒷면 에코까지 시간"],
        rows: [
          ["기준 계단 1", "10.0 mm", "4.60 µs"],
          ["기준 계단 2", "30.0 mm", "11.38 µs"],
          ["측정 계단", "?", "8.30 µs"],
        ],
      },
      blanks: [
        { kind: "number", label: "(1) 음속", answer: 5.9, tolerance: 0.005, unit: "mm/µs" },
        { kind: "number", label: "(2) 지연", answer: 1.21, abs: 0.01, unit: "µs" },
        { kind: "number", label: "(3) 측정 계단 두께", answer: 20.9, abs: 0.05, unit: "mm" },
      ],
      showWork: true,
      explanation:
        "두께 차 20.0 mm를 한 번 더 왕복하는 데 11.38 − 4.60 = 6.78 µs가 걸렸으므로 음속 c = 2 × 20.0 ÷ 6.78 = 5.90 mm/µs이다. 두께 10.0 mm의 재료 왕복 시간은 2 × 10.0 ÷ 5.90 = 3.39 µs이므로 지연은 4.60 − 3.39 = 1.21 µs이다. 측정 계단의 재료 시간은 8.30 − 1.21 = 7.09 µs이고 두께는 5.90 × 7.09 ÷ 2 = 20.91 mm이므로 20.9 mm로 적는다. 지연을 빼지 않고 8.30 µs를 그대로 쓰면 약 24.5 mm로 크게 계산된다.",
      basis: "CORE 1-32 알려진 두 경로로 음속·오프셋 구하기(가정 25·50 mm, 12·22 µs → c=5, 오프셋 2 µs); CORE 1-47 d=cΔt/2·지연 보정; CORE 1-10 s=ct/2; 공개 문제 요구사항1",
    },
    {
      id: "ut-04",
      part: "work",
      area: "탐촉자와 장비",
      points: 3,
      prompt:
        "경사각 탐촉자의 내부를 단면으로 나타낸 그림이다. 파란 점선은 초음파가 지나는 경로다. ①~④의 이름을 쓰시오.",
      scene: {
        svg: SCENE_PROBE,
        alt: "시험체 위에 놓인 경사각 탐촉자의 단면. 위쪽에 케이블 연결부가 있고, 비스듬한 면에 붙은 얇은 판 ①, 그 뒤의 덩어리 ②, 탐촉자 아래쪽 큰 부분 ③이 있으며 점선 경로가 시험체 표면과 만나는 점이 ④로 표시되어 있다.",
        caption: "장면: 경사각 탐촉자 단면",
      },
      blanks: [
        { kind: "text", label: "① (얇은 판)", accept: ["압전소자", "진동자", "압전진동자", "압전체", "압전결정", "압전판", "트랜스듀서소자", "소자"] },
        { kind: "text", label: "② (① 뒤의 덩어리)", accept: ["후면재", "흡음재", "댐퍼", "댐핑재", "배킹재", "백킹재", "backing", "후면흡음재", "제동재"] },
        { kind: "text", label: "③ (아래쪽 큰 부분)", accept: ["쐐기", "웨지", "wedge", "쐐기재", "아크릴쐐기", "음향쐐기"] },
        { kind: "text", label: "④ (경로가 시험체 표면과 만나는 점)", accept: ["입사점", "빔입사점", "음향입사점", "입사위치", "출사점", "빔출사점"] },
      ],
      explanation:
        "①은 전기 자극을 초음파로, 돌아온 초음파를 전기 신호로 바꾸는 압전 소자(진동자)다. ②는 소자 뒤에서 잔류 진동을 줄여 펄스를 짧게 하는 후면재다. ③은 초음파를 비스듬히 입사시켜 시험체 안에서 정해진 굴절각이 되도록 하는 쐐기이며, 시간 경로에도 영향을 준다. ④는 빔 중심선이 시험체로 들어가는 입사점으로, 굴절각·빔 노정·결함 위치를 계산하는 기준점이다. 쐐기가 닳으면 입사점과 굴절각이 달라질 수 있어 확인이 필요하다.",
      basis: "CORE 1-33 탐촉자 구성(압전 소자·후면재·접촉면·쐐기·지연선); CORE 1-34 경사각 탐촉자 쐐기·굴절각; CORE 1-37·1-45 입사점·굴절각 확인, 쐐기 마모",
    },
    {
      id: "ut-05",
      part: "work",
      area: "경사각탐상 준비",
      points: 3,
      prompt:
        "반지름 R = 100 mm인 원호면을 가진 시험편이다. 원호의 중심 O는 탐상면 위에 표시되어 있다. 경사각 탐촉자를 앞뒤로 움직여 원호면 에코가 가장 높아지는 위치에 놓았고, 위쪽은 그때 탐촉자 옆면의 눈금(앞면 = 0, 작은 눈금 = 1 mm)을 확대한 그림이다. (1) 원호면 에코가 가장 높을 때 입사점과 일치하는 점은 무엇인지 쓰시오. (2) 탐촉자 앞면에서 입사점까지의 거리를 읽으시오. (3) 이때 원호면 에코가 나타나는 빔 노정을 쓰시오.",
      scene: {
        svg: SCENE_ARC,
        alt: "오른쪽 끝이 원호로 된 시험편 위에 탐촉자가 놓여 있고 탐상면에 원호 중심 O가 표시되어 있다. 위쪽 확대 그림에는 탐촉자 옆면 눈금과 그 아래 탐상면의 O 표시가 보인다.",
        caption: "장면: 입사점 측정",
      },
      blanks: [
        { kind: "text", label: "(1) 입사점과 일치하는 점", accept: ["O", "O점", "원호중심", "원호의중심", "중심", "중심점", "중심O", "원의중심", "곡률중심"] },
        { kind: "number", label: "(2) 앞면~입사점 거리", answer: 12.0, abs: 0.5, unit: "mm" },
        { kind: "number", label: "(3) 원호면 에코의 빔 노정", answer: 100, abs: 0, unit: "mm" },
      ],
      explanation:
        "원호면은 어느 점에서나 법선이 원호의 중심을 지난다. 반사면에 수직으로 들어간 빔이 같은 길로 되돌아와 에코가 가장 높아지므로, 탐상면에서 출발한 빔이 원호에 수직이 되려면 입사점이 중심 O와 겹쳐야 한다. 확대 그림에서 O 표시는 눈금 10에서 작은 눈금 2개를 더 간 12 mm에 있으므로 입사점은 앞면에서 12.0 mm다. 이때 입사점에서 원호면까지의 거리는 굴절각과 관계없이 반지름과 같아 빔 노정은 100 mm이며, 시간축 확인에도 쓸 수 있다. 실제 답지에는 입사점을 단위와 함께 적는다.",
      basis: "CORE 1-12 같은 모드 정반사·수직 입사 시 원래 경로로 복귀(법선 기준); CORE 1-36·1-37 IIW형·소형 경사각 시험편으로 입사점·굴절각·거리 확인, 공칭값과 실제 확인 구별; 원의 법선이 중심을 지나는 기하; 공개 문제 유의사항3 입사점 단위 포함",
    },
    {
      id: "ut-06",
      part: "work",
      area: "경사각탐상 준비",
      points: 4,
      prompt:
        "입사점을 확인한 경사각 탐촉자로 중심 깊이 30.0 mm인 구멍의 에코가 가장 높아지는 위치를 찾았다. ▼는 입사점이고, 시험편 옆면 눈금은 구멍 중심을 지나는 수직선이 0이며 작은 눈금은 2 mm다. (1) 입사점에서 구멍 중심 수직선까지의 수평 거리를 읽으시오. (2) 굴절각을 소수 첫째 자리까지 구하시오. (3) 입사점에서 구멍 중심까지의 빔 노정을 소수 첫째 자리까지 구하시오.",
      scene: {
        svg: SCENE_HOLE,
        alt: "시험편 단면에 작은 원형 구멍이 있고 오른쪽에 깊이 치수 30.0이 적혀 있다. 탐상면 위의 탐촉자 아래에 입사점 표시가 있고, 점선이 입사점에서 구멍으로 이어진다. 시험편 위쪽 가장자리에 눈금이 있다.",
        caption: "장면: 굴절각 측정",
      },
      blanks: [
        { kind: "number", label: "(1) 수평 거리", answer: 52.0, abs: 1, unit: "mm" },
        { kind: "number", label: "(2) 굴절각", answer: 60.0, abs: 0.5, unit: "°" },
        { kind: "number", label: "(3) 빔 노정", answer: 60.0, abs: 0.5, unit: "mm" },
      ],
      showWork: true,
      explanation:
        "입사점 표시는 눈금 50에서 작은 눈금 하나 더 간 52 mm에 있다. 에코가 가장 높을 때 빔 중심선은 구멍 중심을 향하므로 굴절각(법선 기준) θ는 tanθ = 수평 거리 ÷ 깊이 = 52.0 ÷ 30.0에서 θ = 60.0°이다. 빔 노정은 √(52.0² + 30.0²) = 60.0 mm이고, 깊이 = 빔 노정 × cosθ = 60.0 × 0.5 = 30.0 mm로 다시 확인된다. 굴절각은 입사점을 기준으로 재므로 입사점을 먼저 구해야 하며, 공칭 각도가 아니라 이렇게 확인한 값을 쓴다. 답지에는 단위(°)를 함께 적는다.",
      basis: "CORE 1-46·1-61 깊이 = s·cosθ, 표면 투영 = s·sinθ(법선 기준); CORE 1-37·1-45 입사점·굴절각 확인, 공칭각과 실제값 구별; CORE 1-13 각도는 법선 기준; 직각삼각형 기하; 공개 문제 유의사항3 굴절각 단위 포함",
    },
    {
      id: "ut-07",
      part: "work",
      area: "경사각탐상 위치 계산",
      points: 4,
      prompt:
        "굴절각 70.0°인 탐촉자로 두께 20.0 mm 강판을 탐상해 아래 화면의 에코를 얻었다. 측정범위는 빔 노정 0~100 mm(가로 1칸 = 10 mm, 작은 눈금 = 2 mm)이고 영점은 입사점에 맞췄으며, 에코 위치는 상승점으로 읽는다. (1) 빔 노정을 읽고, 뒷면 반사 전의 첫 경로인지 확인한 뒤 (2) 결함 깊이와 (3) 입사점에서 결함까지의 표면 거리를 소수 첫째 자리까지 구하시오.",
      scene: {
        svg: SCENE_ANGLE,
        alt: "위쪽은 강판 단면 위의 탐촉자와 비스듬한 점선 빔이 판 안의 작은 반사체에 닿는 그림이다. 아래쪽 화면에는 가로축 0부터 100 mm 사이에 에코 하나가 있다.",
        caption: "장면: 경사각탐상 결함 에코",
      },
      blanks: [
        { kind: "number", label: "(1) 빔 노정", answer: 50.0, abs: 0.5, unit: "mm" },
        { kind: "number", label: "(2) 결함 깊이", answer: 17.1, abs: 0.1, unit: "mm" },
        { kind: "number", label: "(3) 표면 거리", answer: 47.0, abs: 0.1, unit: "mm" },
      ],
      showWork: true,
      explanation:
        "에코는 큰 눈금 5, 곧 빔 노정 50.0 mm에서 솟아오른다. 뒷면까지의 첫 경로는 20.0 ÷ cos70° = 58.5 mm이므로 50.0 mm는 뒷면 반사 전이다. 깊이 = 50.0 × cos70° = 17.10 mm → 17.1 mm, 표면 거리 = 50.0 × sin70° = 46.98 mm → 47.0 mm이다. 굴절각이 클수록 같은 빔 노정에서 깊이는 얕고 표면 거리는 길어진다. 빔 노정·깊이·표면 거리는 서로 다른 값이므로 답안 칸을 구별해 적는다.",
      basis: "CORE 1-46 첫 경로 깊이 s·cosθ·표면 투영 s·sinθ(가정 50 mm·60°); CORE 1-50 뒷면까지 첫 음로 t/cosθ; CORE 1-61·1-63 음로·깊이·투영 구별; 공개 문제 요구사항2 경사각탐상, 유의사항2 기록 규칙",
    },
    {
      id: "ut-08",
      part: "work",
      area: "경사각탐상 위치 계산",
      points: 4,
      prompt:
        "굴절각 60.0°인 탐촉자로 두께 20.0 mm 강판을 탐상했더니 빔 노정 55.0 mm에서 결함 에코가 나타났다. 단면도의 가로 눈금은 입사점(▼)에서 잰 표면 거리(작은 눈금 = 2 mm), 왼쪽 눈금은 깊이(mm)다. (1) 결함의 깊이와 (2) 입사점에서 결함까지의 표면 거리를 소수 첫째 자리까지 구하고, (3) 단면도의 반사체 후보 가운데 이 에코를 낸 것을 찾아 표시하시오.",
      scene: {
        svg: SCENE_SKIP,
        alt: "두께가 일정한 강판 단면의 왼쪽 위에 탐촉자와 입사점 표시가 있고, 판 안에 작은 원 모양의 반사체 후보 4개가 서로 다른 위치와 깊이에 있다. 아래쪽에 표면 거리 눈금, 왼쪽에 깊이 눈금이 있다.",
        caption: "장면: 뒷면 반사 후 결함 위치",
      },
      blanks: [
        { kind: "number", label: "(1) 결함 깊이", answer: 12.5, abs: 0.1, unit: "mm" },
        { kind: "number", label: "(2) 표면 거리", answer: 47.6, abs: 0.1, unit: "mm" },
        {
          kind: "spot",
          label: "(3) 에코를 낸 반사체",
          count: 1,
          spots: [{ id: "f", name: "표면 거리 47.6 mm·깊이 12.5 mm의 반사체", x: 366, y: 225, r: 30 }],
        },
      ],
      showWork: true,
      explanation:
        "뒷면까지의 첫 경로는 20.0 ÷ cos60° = 40.0 mm이므로 55.0 mm는 뒷면에서 한 번 반사한 뒤의 경로다. 경로를 펼친 수직 성분은 55.0 × cos60° = 27.5 mm로 두께를 넘으므로, 실제 깊이는 2 × 20.0 − 27.5 = 12.5 mm이다. 표면 거리는 반사와 관계없이 55.0 × sin60° = 47.63 mm → 47.6 mm이다. 따라서 표면 거리 약 48 mm, 깊이 12.5 mm의 반사체가 답이다. 같은 깊이 12.5 mm라도 첫 경로 위의 반사체는 표면 거리 약 22 mm에 있고 빔 노정 25 mm에서 에코를 낸다.",
      basis: "CORE 1-63 평행판 반사 후 깊이 = 2t − 펼친 수직 성분(가정 t=20·50 mm·60° → 15 mm), 표면 투영 s·sinθ; CORE 1-50 뒷면까지 첫 음로 t/cosθ, 반사 횟수 고려; CORE 1-46 반사 후 첫 경로 식 그대로 적용 금지",
    },
    {
      id: "ut-09",
      part: "work",
      area: "DAC 작성",
      points: 4,
      prompt:
        "기준 구멍의 최대 에코를 빔 노정별로 측정해 OHP 필름에 점을 찍고 이었다. 아래 표의 측정값과 화면을 비교하여 (1) 잘못 찍힌 점을 찾아 표시하고, (2) 그 빔 노정에서 바르게 찍어야 할 높이를 쓰고, (3) 이처럼 거리별 기준 에코높이를 이은 곡선의 이름을 쓰시오.",
      table: {
        caption: "기준 구멍 최대 에코높이 측정값 (연습용 가정)",
        head: ["빔 노정 (mm)", "20", "40", "60", "80"],
        rows: [["최대 에코높이 (%)", "80", "62", "46", "34"]],
      },
      scene: {
        svg: SCENE_DAC_PLOT,
        alt: "가로축이 빔 노정 0~100 mm, 세로축이 에코높이 0~100%인 격자 위에 점 4개가 찍혀 있고 점선으로 이어져 있다.",
        caption: "장면: OHP 필름에 찍은 DAC 점",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 잘못 찍힌 점",
          count: 1,
          spots: [{ id: "p60", name: "빔 노정 60 mm에 56%로 찍힌 점", x: 378, y: 163, r: 30 }],
        },
        { kind: "number", label: "(2) 바른 높이", answer: 46, abs: 1, unit: "%" },
        { kind: "text", label: "(3) 곡선의 이름", accept: ["DAC", "DAC곡선", "DAC선", "거리진폭특성곡선", "거리진폭보정곡선", "거리진폭곡선", "거리진폭특성", "distanceamplitudecorrection", "distanceamplitudecurve", "distanceamplitudecorrectioncurve"] },
      ],
      explanation:
        "빔 노정 20·40·80 mm의 점은 80·62·34%로 표와 같지만 60 mm의 점은 56%에 찍혀 측정값 46%보다 한 칸(10%) 높다. 이 점을 46%로 고쳐야 곡선이 거리에 따라 고르게 낮아진다. 같은 크기의 기준 반사체라도 거리가 멀어지면 빔 확산·감쇠로 에코가 낮아지므로, 거리별 기준 높이를 이은 DAC(거리 진폭 특성) 곡선을 만들어 결함 에코를 같은 거리의 기준과 비교한다. 점을 찍을 때는 같은 기준 감도에서 각 반사체의 최대 에코를 읽는다.",
      basis: "CORE 1-60 DAC = 거리별 기준 에코높이 곡선, TVG 구별; CORE 1-36·1-56 같은 반사체·다른 음로 = 거리별 응답 비교; CORE 1-21 원거리음장 거리에 따른 음압 감소; 공개 문제 지급재료 OHP 필름(DAC 작성용)",
    },
    {
      id: "ut-10",
      part: "work",
      area: "DAC와 에코높이",
      points: 4,
      prompt:
        "앞 문항 표의 측정값(빔 노정 20·40·60·80 mm)으로 DAC 곡선(실선)을 그린 화면에서, 같은 기준 감도로 탐상하다가 빔 노정 60 mm에 결함 에코가 나타났다. 세로축 작은 눈금은 2%다. (1) 그 빔 노정의 DAC 높이와 (2) 결함 에코의 높이를 읽고, (3) 결함 에코가 DAC보다 몇 dB 높은지 소수 첫째 자리까지 구하시오.",
      scene: {
        svg: SCENE_DAC_ECHO,
        alt: "가로축이 빔 노정 0~100 mm, 세로축이 에코높이 0~100%인 화면에 점 4개를 이은 실선 곡선이 오른쪽으로 갈수록 낮아지고, 곡선 근처에 결함 에코 하나가 솟아 있다.",
        caption: "장면: DAC와 결함 에코",
      },
      blanks: [
        { kind: "number", label: "(1) DAC 높이", answer: 46, abs: 1, unit: "%" },
        { kind: "number", label: "(2) 결함 에코 높이", answer: 60, abs: 1, unit: "%" },
        { kind: "number", label: "(3) DAC 대비", answer: 2.3, abs: 0.2, unit: "dB 높음" },
      ],
      showWork: true,
      explanation:
        "빔 노정 60 mm의 DAC 점은 40%에서 작은 눈금 3개 위인 46%이고, 결함 에코의 봉우리는 60% 선에 닿는다. 같은 감도에서 진폭비를 dB로 바꾸면 20 × log(60 ÷ 46) = 2.31 dB이므로 DAC보다 약 2.3 dB 높다. 진폭 비교에는 20log를 쓰며, 두 높이가 같은 이득·선형 범위에서 읽은 값이어야 한다. 탐색 때 이득을 올렸다면 기준 감도로 되돌려 비교한다. 에코높이 구분과 합격 여부는 적용 절차의 기준선에 따라 따로 판정한다.",
      basis: "CORE 1-23 진폭비 dB = 20log10(A2/A1); CORE 1-60 DAC 비교; CORE 1-45 기준 감도·주사 이득 구별; CORE 1-67 판정은 적용 기준으로; 공개 문제 유의사항3 탐상감도 단위 포함",
    },
    {
      id: "ut-11",
      part: "work",
      area: "지시 길이와 기록",
      points: 4,
      prompt:
        "탐촉자를 용접선 방향으로 옮기며 에코높이를 기록한 그래프다. 위 그림과 그래프의 가로 위치는 같고, 가로 작은 눈금은 2 mm, 점선은 절차에서 정한 평가 수준이다. (1) 에코가 평가 수준 이상이 되기 시작하는 탐촉자 위치, (2) 평가 수준 아래로 내려가는 위치, (3) 지시 길이를 쓰고, (4) 이 지시 길이를 실제 결함 길이와 같다고 단정할 수 없는 이유를 쓰시오.",
      scene: {
        svg: SCENE_LENGTH,
        alt: "위쪽은 용접부가 가로로 지나는 판과 그 아래 탐촉자, 오른쪽을 가리키는 주사 방향 화살표 그림이다. 아래쪽 그래프는 탐촉자 위치에 따른 에코높이 곡선이 가운데에서 솟았다가 내려오고, 가로 점선이 곡선과 두 곳에서 만난다.",
        caption: "장면: 지시 길이 측정",
      },
      blanks: [
        { kind: "number", label: "(1) 시작 위치", answer: 34, abs: 1, unit: "mm" },
        { kind: "number", label: "(2) 끝 위치", answer: 62, abs: 1, unit: "mm" },
        { kind: "number", label: "(3) 지시 길이", answer: 28.0, abs: 1, unit: "mm" },
        { kind: "self", label: "(4) 단정할 수 없는 이유", model: "지시 길이는 정한 평가 수준과 주사로 얻은 범위여서 빔의 폭, 반사면의 방향·거칠기, 검출 문턱과 거리 보정의 영향을 함께 받기 때문이다" },
      ],
      explanation:
        "곡선이 점선과 처음 만나는 곳은 눈금 30에서 작은 눈금 2개 간 34 mm, 다시 내려와 만나는 곳은 60에서 1개 간 62 mm다. 지시 길이는 62 − 34 = 28 mm이므로 28.0 mm로 적는다. 이 값은 정한 평가 수준과 주사 방법으로 얻은 지시 구간이다. 빔에는 폭이 있어 결함 끝을 지나서도 에코가 남을 수 있고, 반사면의 방향·거칠기와 검출 문턱도 범위에 영향을 주므로 실제 균열 길이와 같다고 단정하지 않는다. 위치 기준·주사 방향·사용한 수준을 함께 기록한다.",
      basis: "CORE 1-43 주사 위치 4→12 mm 지시 구간 8 mm, 실제 균열 길이 보장 아님; CORE 1-62 지시 구간(가정 9→21 mm)과 실물 치수 구별, 빔·방향·문턱 영향; CORE 1-51 용접선 방향 이동은 길이 방향 조사; 공개 문제 유의사항2 길이 기록 규칙",
    },
    {
      id: "ut-12",
      part: "work",
      area: "작업 수칙",
      points: 4,
      prompt:
        "초음파탐상 작업과 답안 작성 장면이다. (1) 장비 취급과 답안 작성에서 잘못된 행동 3가지를 찾아 표시하시오. (2) 탐촉자와 시험편 사이의 공기층을 줄여 초음파가 잘 전달되도록 바르는 재료를 쓰시오.",
      scene: {
        svg: SCENE_WORK,
        alt: "작업대 위에 탐상기 본체, 시험편, 병, 걸레가 있다. 한 사람이 케이블을 손으로 잡고 있고 다른 손으로 답지에 필기구를 대고 있다. 작업대 아래에는 물이 담긴 양동이가 있고 그 안에 케이블이 이어진 물체가 들어 있다.",
        caption: "장면: 탐상 작업과 답안 작성",
      },
      blanks: [
        {
          kind: "spot",
          label: "(1) 잘못된 행동 3가지",
          count: 3,
          spots: [
            { id: "cable", name: "케이블을 잡아당겨 탐상기 본체를 끎", x: 300, y: 196, r: 40 },
            { id: "pencil", name: "답지에 연필로 기록", x: 488, y: 222, r: 34 },
            { id: "bucket", name: "일반 탐촉자와 케이블 연결부를 물에 담가 세척", x: 202, y: 300, r: 40 },
          ],
        },
        { kind: "text", label: "(2) 바르는 재료", accept: ["접촉매질", "접촉매체", "커플런트", "couplant", "초음파접촉매질", "탐상용접촉매질", "접촉제"] },
      ],
      explanation:
        "케이블로 탐상기나 탐촉자를 끌면 연결부와 피복이 손상되어 신호가 달라질 수 있으므로 본체를 직접 들어 옮긴다. 일반 접촉용 탐촉자와 연결부를 물에 담그지 않으며 제품에 허용된 방법으로 닦는다. 답안은 검은색 필기구로만 작성해야 하고 연필·유색 필기구·지워지는 펜으로 쓴 답안은 채점되지 않는다. 탐촉자와 시험편 사이에는 접촉매질을 발라 공기층을 줄인다. 작업이 끝나면 장비와 시험편을 닦고 녹 방지 처리를 해 청결하게 둔다.",
      basis: "CORE 1-30 케이블로 끌지 않음·연결부 손상, 모든 기기를 물에 담그지 않음·제품별 허용 청소; CORE 1-39 접촉매질은 공기층을 줄여 전달; 공개 문제 유의사항4 검은색 필기구만·연필류 0점, 유의사항6 장비·시험편 후처리, 지급재료 접촉매질·방청유·면걸레",
    },
    {
      id: "ut-13",
      part: "work",
      area: "수직탐상 측정범위 조정",
      points: 3,
      prompt:
        "실제 두께 25.0 mm, 실제 종파 음속 5.9 mm/µs인 시험편(연습용 가정)을 수직탐상하는데 탐상기의 음속이 6.5 mm/µs로 잘못 설정되어 있고 영점(지연)은 맞다. (1) 화면에 표시되는 두께를 소수 둘째 자리까지 구하시오. (2) 표시값은 실제보다 몇 % 큰지 소수 첫째 자리까지 구하시오. (3) 이때 다시 맞춰야 하는 조정을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 표시 두께", answer: 27.54, abs: 0.05, unit: "mm" },
        { kind: "number", label: "(2) 오차", answer: 10.2, abs: 0.2, unit: "%" },
        { kind: "text", label: "(3) 다시 할 조정", accept: ["음속조정", "음속", "음속보정", "음속설정", "측정범위조정", "범위조정", "음속측정범위조정", "재료음속조정"] },
      ],
      showWork: true,
      explanation:
        "왕복 시간은 2 × 25.0 ÷ 5.9 = 8.47 µs로 정해져 있다. 탐상기는 이 시간을 설정 음속 6.5 mm/µs로 거리로 바꾸므로 표시 두께 = 6.5 × 8.47 ÷ 2 = 25.0 × 6.5 ÷ 5.9 = 27.54 mm이다. 오차 비율은 6.5 ÷ 5.9 − 1 = 0.102, 곧 약 10.2%이다. 음속 오류는 거리에 비례하는 오차라서 연속 뒷면 에코 간격도 두께보다 같은 비율로 커지며, 영점이 아니라 음속(측정범위)을 알려진 두께로 다시 맞춘다. 지연이 남은 경우는 모든 에코가 같은 양만큼 밀리는 일정 오차라는 점과 구별한다.",
      basis: "dw CORE 1-48 음속 불일치(가정 실제 c=5·설정 6 → 24 mm, +20%), 남은 지연과 구별; CORE 1-32 음속·영점 조정 구별; CORE 1-10 s=ct/2",
    },
    {
      id: "ut-14",
      part: "work",
      area: "수직탐상 깊이 측정",
      points: 3,
      prompt:
        "음속은 5.9 mm/µs로 바르게 설정했지만 영점 조정을 하지 않아 검사체 밖의 지연 0.50 µs가 측정 시간에 남아 있다(연습용 가정). 실제 두께 30.0 mm인 부분을 측정했다. (1) 남은 지연 때문에 더해지는 두께(mm, 소수 셋째 자리까지)와 (2) 화면에 표시되는 두께(소수 둘째 자리에서 반올림해 첫째 자리까지)를 구하시오. (3) 이 오차가 두께 10 mm인 부분에서도 같은 크기인지, 두께에 비례해 커지는지 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 더해지는 두께", answer: 1.475, abs: 0.01, unit: "mm" },
        { kind: "number", label: "(2) 표시 두께", answer: 31.5, abs: 0.05, unit: "mm" },
        { kind: "choice", label: "(3) 10 mm 부분의 오차", options: ["같은 크기(일정한 양)", "두께에 비례해 작아짐", "오차가 없어짐"], answer: [0] },
      ],
      showWork: true,
      explanation:
        "남은 지연 0.50 µs도 왕복 시간으로 읽혀 거리로 바뀌므로 더해지는 두께는 5.9 × 0.50 ÷ 2 = 1.475 mm이다. 표시 두께는 30.0 + 1.475 = 31.475 mm이고 기록 규칙에 따라 31.5 mm로 적는다. 지연은 두께와 관계없이 같은 시간이 더해지는 것이라 10 mm인 부분에서도 약 1.5 mm가 똑같이 더해진다. 그래서 첫 번째 뒷면 에코는 밀려도 연속 뒷면 에코 사이 간격은 그대로이며, 영점(지연)을 알려진 두께로 맞춰 없앤다.",
      basis: "dw CORE 1-48 남은 지연 → 두께 크게 표시(가정 검사체 8 µs+지연 2 µs, c=5 → 25 mm, +5 mm), 음속 오류와 구별; CORE 1-47 연속 뒷면 에코 간격; CORE 1-32 영점·지연 조정; 공개 문제 유의사항2 기록 규칙",
    },
    {
      id: "ut-15",
      part: "work",
      area: "수직탐상 깊이 측정",
      points: 3,
      prompt:
        "수침법으로 물 경로 15.0 mm를 거쳐 두께 30.0 mm인 강판에 수직으로 입사시켰다. 물의 음속 1.5 mm/µs, 강판의 종파 음속 5.9 mm/µs로 가정하고 전자적 지연은 이미 보정했다. (1) 물 경로의 왕복 시간, (2) 강판 안의 왕복 시간(소수 둘째 자리까지), (3) 송신부터 강판 뒷면 에코까지의 전체 시간(소수 둘째 자리까지)을 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 물 왕복 시간", answer: 20.0, abs: 0.05, unit: "µs" },
        { kind: "number", label: "(2) 강판 왕복 시간", answer: 10.17, abs: 0.02, unit: "µs" },
        { kind: "number", label: "(3) 전체 시간", answer: 30.17, abs: 0.03, unit: "µs" },
      ],
      showWork: true,
      explanation:
        "물 왕복 시간 = 2 × 15.0 ÷ 1.5 = 20.0 µs, 강판 왕복 시간 = 2 × 30.0 ÷ 5.9 = 10.17 µs이고 전체는 30.17 µs이다. 전체 시간을 강판 음속 하나로 바꾸면 5.9 × 30.17 ÷ 2 = 89.0 mm라는 틀린 깊이가 나온다. 수침법에서는 물과 검사체의 시간을 매질별 음속으로 나누어 계산하고, 깊이는 검사체 앞면(경계면) 에코부터 잰 시간으로 구한다. 물 경로 중의 기포나 면의 기울기도 응답을 바꾸므로 결합 상태를 먼저 확인한다.",
      basis: "dw CORE 1-39 수침법 시간 경로(가정 물 10 mm·c=1.5 → 13.33 µs, 검사체 20 mm·c=5 → 8 µs, 합 21.33 µs), 검사체 음속 하나로 환산 금지, 기포·기울기; CORE 1-10 왕복 시간",
    },
    {
      id: "ut-16",
      part: "work",
      area: "수직탐상 깊이 측정",
      points: 3,
      prompt:
        "평행한 두 면을 가진 판의 기본 두께 공진(두께 = 반파장)을 이용하는 공진법의 기초 모델이다. 판의 음속을 6.0 mm/µs로 가정한다. (1) 두께 4.0 mm인 판의 기본 두께 공진 주파수를 구하시오. (2) 같은 음속에서 기본 두께 공진 주파수가 1.5 MHz로 측정되었다면 두께는 얼마인지 구하시오. (3) 펄스 반사법·투과법·공진법 가운데 반대편에서 받은 신호의 양을 비교하는 방법을 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 공진 주파수", answer: 0.75, abs: 0.01, unit: "MHz" },
        { kind: "number", label: "(2) 두께", answer: 2.0, abs: 0.05, unit: "mm" },
        { kind: "text", label: "(3) 방법", accept: ["투과법", "투과", "펄스투과법", "투과방식"] },
      ],
      showWork: true,
      explanation:
        "기본 두께 공진에서는 d = λ/2 = c/(2f)이다. (1) f = c ÷ (2d) = 6.0 ÷ 8.0 = 0.75 MHz, (2) d = 6.0 ÷ (2 × 1.5) = 2.0 mm이다. MHz와 mm/µs는 서로 맞는 단위라 바로 나눌 수 있다. 고차 공진은 두께에 반파장이 여러 개 들어가므로 어떤 모드인지 확인해야 하고, 공진 주파수를 펄스의 왕복 시간과 같은 값으로 취급하지 않는다. 투과법은 반대편 등에서 받은 신호를 비교하며, 수신량 감소는 정렬·접촉 이상에서도 생긴다.",
      basis: "dw CORE 1-38 공진법 기본 두께 공진 d=λ/2=c/(2f)(가정 c=6·f=1.5 → 2 mm), 고차 모드 구별, 투과법 수신량·정렬; CORE 1-9 단위 대응",
    },
    {
      id: "ut-17",
      part: "work",
      area: "탐촉자와 장비",
      points: 3,
      prompt:
        "음속 5.9 mm/µs인 재료(연습용 가정)에서 공칭 주파수 5 MHz 탐촉자를 쓴다. (1) 파장(소수 둘째 자리까지)과 (2) 주기를 구하시오. (3) 같은 재료에서 2 MHz 탐촉자로 바꿀 때의 파장(소수 둘째 자리까지)을 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 5 MHz 파장", answer: 1.18, abs: 0.01, unit: "mm" },
        { kind: "number", label: "(2) 주기", answer: 0.2, abs: 0.005, unit: "µs" },
        { kind: "number", label: "(3) 2 MHz 파장", answer: 2.95, abs: 0.01, unit: "mm" },
      ],
      showWork: true,
      explanation:
        "c = fλ이므로 λ = c ÷ f = 5.9 ÷ 5 = 1.18 mm이고 주기 T = 1 ÷ f = 0.2 µs이다(1 MHz = 1/µs). 같은 음속에서 2 MHz로 바꾸면 λ = 5.9 ÷ 2 = 2.95 mm로 길어진다. 주파수를 바꿔도 음속은 재료와 모드가 정하므로 그대로다. 높은 주파수는 작은 반사체와 가까운 신호 구별에 도움이 될 수 있지만 산란·흡수가 큰 재료에서는 신호가 약해질 수 있어, 높을수록 좋다고 정하지 않는다.",
      basis: "dw CORE 1-9 c=fλ, T=1/f, 1 MHz=1/µs(가정 c=5·f=2.5 → λ=2 mm, T=0.4 µs); CORE 1-35 주파수·파장·분해능·감쇠(가정 c=6, 3 MHz → 2 mm)",
    },
    {
      id: "ut-18",
      part: "work",
      area: "탐촉자와 장비",
      points: 3,
      prompt:
        "유효 지름 10 mm인 무집속 원형 소자, 주파수 5 MHz, 음속 5.9 mm/µs(연습용 가정)의 수직 탐촉자다. 근사식 N ≈ D²f/(4c)를 쓴다. (1) 근거리음장 길이를 소수 첫째 자리까지 구하시오. (2) 같은 주파수·음속에서 유효 지름을 20 mm로 바꾸면 근거리음장 길이는 몇 배가 되는지 쓰시오. (3) 근거리음장에 대한 설명으로 옳은 것을 고르시오.",
      blanks: [
        { kind: "number", label: "(1) 근거리음장 길이", answer: 21.2, abs: 0.1, unit: "mm" },
        { kind: "number", label: "(2) 지름 20 mm일 때", answer: 4, abs: 0, unit: "배" },
        {
          kind: "choice",
          label: "(3) 옳은 설명",
          options: [
            "여러 파의 간섭으로 축 위 음압이 최대·최소를 반복하는 영역이다",
            "근거리음장 길이를 지나면 더 이상 에코를 검출할 수 없다",
            "근거리음장은 송신 펄스 때문에 신호를 볼 수 없는 불감대와 같은 뜻이다",
          ],
          answer: [0],
        },
      ],
      showWork: true,
      explanation:
        "N ≈ D²f/(4c) = 10² × 5 ÷ (4 × 5.9) = 500 ÷ 23.6 = 21.19 mm → 21.2 mm이다. N은 지름의 제곱에 비례하므로 지름을 두 배로 하면 약 4배(84.7 mm)가 된다. 근거리음장은 간섭으로 음압이 오르내리는 영역이라 진폭 평가가 간섭의 영향을 받을 수 있다. N은 최대 검출 깊이가 아니며, 송신·잔류 진동 때문에 표면 가까운 신호를 구별하기 어려운 근표면 불감대와도 다른 개념이다. 이 식은 균질 매질의 무집속 원형 소자 근사이며 탐촉자 외함 지름이 아니라 유효 소자 지름을 쓴다.",
      basis: "dw CORE 1-20 근거리음장 간섭, N≈D²/(4λ)=D²f/(4c)(가정 D=10·c=4·f=2 → 12.5 mm), D 두 배 → 네 배, 불감대와 구별; CORE 1-21 N은 최대 검출 깊이 아님",
    },
    {
      id: "ut-19",
      part: "work",
      area: "탐촉자와 장비",
      points: 3,
      prompt:
        "평면 원형 소자의 −6 dB 펄스반사 기준 빔 퍼짐 근사식 sinβ ≈ 0.514λ/D(β는 한쪽 반각)를 쓴다. 파장 1.18 mm, 유효 지름 10 mm로 가정한다. (1) 반각 β와 (2) 전체 퍼짐각을 소수 첫째 자리까지 구하시오. (3) 같은 재료에서 빔 퍼짐을 줄이는 탐촉자 조건 2가지를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 반각", answer: 3.5, abs: 0.1, unit: "°" },
        { kind: "number", label: "(2) 전체 퍼짐각", answer: 7.0, abs: 0.1, unit: "°" },
        {
          kind: "list",
          label: "(3) 퍼짐을 줄이는 조건 2가지",
          count: 2,
          options: [
            ["소자 지름을 크게", "지름을 크게", "진동자 지름을 크게", "유효지름을 크게", "큰 소자", "직경을 크게", "소자 직경을 크게"],
            ["주파수를 높게", "주파수를 높인다", "높은 주파수", "고주파수", "파장을 짧게", "주파수 증가"],
          ],
        },
      ],
      showWork: true,
      explanation:
        "sinβ ≈ 0.514 × 1.18 ÷ 10 = 0.0607이므로 β ≈ 3.48° → 3.5°이고, 전체각은 2β ≈ 6.95° → 7.0°이다. 반각과 전체각을 혼동하지 않는다. λ/D가 작을수록 퍼짐이 줄어들므로 같은 재료(같은 음속)에서는 소자 지름을 키우거나 주파수를 높여 파장을 줄이면 된다. 다만 주파수를 높이면 재료 감쇠·산란의 영향이 커질 수 있고, 퍼짐각 값은 −6 dB·첫 영점 같은 기준에 따라 다르므로 같은 기준끼리만 비교한다.",
      basis: "dw CORE 1-22 sinβ≈0.514λ/D(−6 dB 펄스반사, 반각), 전체각 2β(가정 λ=1·D=10 → 2.95°·5.89°), λ/D 작을수록 퍼짐 감소, 기준 차이; CORE 1-35 주파수 상승의 감쇠 영향",
    },
    {
      id: "ut-20",
      part: "work",
      area: "탐촉자와 장비",
      points: 3,
      prompt:
        "이진동자 탐촉자에 대한 문항이다. (1) 일반적인 이진동자 탐촉자의 케이스 안에 있는 구성 요소 3가지를 쓰시오. (2) 얇은 검사체에서 이진동자 탐촉자로 잰 시간-두께 관계가 단순 수직 직선 모델과 달라질 수 있는 이유와, 이를 확인하는 방법을 쓰시오.",
      blanks: [
        {
          kind: "list",
          label: "(1) 구성 요소 3가지",
          count: 3,
          options: [
            ["송신 소자", "송신용 소자", "송신 진동자", "송신자", "송신용 진동자"],
            ["수신 소자", "수신용 소자", "수신 진동자", "수신자", "수신용 진동자"],
            ["음향 분리벽", "분리벽", "차음벽", "음향격벽", "격벽", "차음판"],
          ],
        },
        { kind: "self", label: "(2) 이유와 확인 방법", model: "송신 소자와 수신 소자가 따로 있어 음로가 V자 모양이므로 얕은 영역에서 경로와 두께가 비례하지 않을 수 있다. 알려진 두께의 기준체로 측정해 장비의 보정 기능과 함께 확인한다" },
      ],
      explanation:
        "이진동자 탐촉자는 같은 케이스 안에 송신 소자와 수신 소자를 따로 두고 그 사이에 음향 분리벽을 둔다. 두 음로가 비스듬히 만나는 V형 음로라서 얇은 검사체에서는 시간과 두께의 관계가 단순한 수직 왕복 모델과 다를 수 있다. 그래서 알려진 두께의 기준체로 확인하고 장비의 적용 기능을 함께 본다. 소자가 두 개라는 것만으로 위상배열의 전자 주사 기능을 뜻하지 않는다.",
      basis: "dw CORE 1-34 이진동자: 별도 송신·수신 소자와 음향 분리벽, V형 음로의 비선형 영향, 알려진 두께 기준체 확인, 위상배열과 구별",
    },
    {
      id: "ut-21",
      part: "work",
      area: "경사각탐상 준비",
      points: 3,
      prompt:
        "쐐기의 종파 음속 2.7 mm/µs, 시험체의 종파 음속 5.9 mm/µs, 횡파 음속 3.2 mm/µs로 가정한다(연습용 가정, 등방성 시험체, 평면 경계). 각도는 모두 법선 기준이다. (1) 제1임계각과 (2) 제2임계각을 소수 첫째 자리까지 구하시오. (3) 입사각이 두 임계각 사이일 때 시험체 안으로 전파하는 벌크파의 종류를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 제1임계각", answer: 27.2, abs: 0.1, unit: "°" },
        { kind: "number", label: "(2) 제2임계각", answer: 57.5, abs: 0.1, unit: "°" },
        { kind: "text", label: "(3) 전파하는 파", accept: ["횡파", "굴절횡파", "횡파만", "전단파", "S파", "shearwave", "횡파굴절"] },
      ],
      showWork: true,
      explanation:
        "임계각은 해당 굴절 모드의 굴절각이 90°가 되는 입사각이다. 제1임계각은 sinα = 2.7 ÷ 5.9 = 0.458에서 α ≈ 27.2°(굴절 종파 90°), 제2임계각은 sinα = 2.7 ÷ 3.2 = 0.844에서 α ≈ 57.5°(굴절 횡파 90°)이다. 두 임계각 사이에서는 굴절 종파의 계산값 sinβ가 1을 넘어 시험체 안으로 전파하는 종파가 없고 횡파만 전파한다. 이 순서는 시험체 종파 > 횡파 > 쐐기 종파 음속인 조건에서만 성립하며, 실제 탐촉자 설정값을 제시한 것이 아니다.",
      basis: "dw CORE 1-14 제1임계각 sinαc1=c1L/c2L·제2임계각 sinαc2=c1L/c2T(가정 2·6·4 → 19.47°·30°), 두 임계각 사이 벌크 종파 없음, 음속 순서 조건; CORE 1-13 스넬의 관계",
    },
    {
      id: "ut-22",
      part: "work",
      area: "경사각탐상 준비",
      points: 3,
      prompt:
        "앞 문항과 같은 음속(쐐기 종파 2.7 mm/µs, 시험체 종파 5.9 mm/µs·횡파 3.2 mm/µs, 연습용 가정)에서 시험체 안 횡파 굴절각이 60.0°가 되게 하려 한다. (1) 필요한 쐐기 입사각을 소수 첫째 자리까지 구하시오. (2) 이 입사각에서 굴절 종파의 sinβ 계산값을 소수 둘째 자리까지 구하고, (3) 그 의미를 쓰시오.",
      blanks: [
        { kind: "number", label: "(1) 입사각", answer: 46.9, abs: 0.1, unit: "°" },
        { kind: "number", label: "(2) 굴절 종파 sinβ", answer: 1.6, abs: 0.01 },
        { kind: "self", label: "(3) 의미", model: "계산값이 1보다 크므로 시험체 안으로 전파하는 굴절 종파의 실수 굴절각이 없다. 입사각이 제1·제2임계각 사이여서 횡파만 전파한다" },
      ],
      showWork: true,
      explanation:
        "스넬의 관계 sinα/c1 = sinβ/c2에 입사 종파 음속과 굴절 횡파 음속을 넣으면 sinα = (2.7 ÷ 3.2) × sin60° = 0.844 × 0.866 = 0.731, α ≈ 46.9°이다. 같은 입사각에서 굴절 종파는 sinβ = (5.9 ÷ 2.7) × 0.731 = 1.60으로 1보다 커서 전파하는 종파가 없다. 입사각 46.9°는 제1임계각(약 27.2°)과 제2임계각(약 57.5°) 사이다. 쐐기각과 굴절각은 서로 다른 값이고, 실제 굴절각은 시험편으로 확인한 값을 쓴다.",
      basis: "dw CORE 1-13 sinα/c1=sinβ/c2, 모드별 음속, sinβ>1이면 실수 굴절각 없음(가정 α=10°, 2·6·4 → 31.40°·20.32°); CORE 1-14 두 임계각 사이(가정 α=25° → βT≈57.70°, sinβL≈1.268); CORE 1-34 쐐기각≠굴절각",
    },
    {
      id: "ut-23",
      part: "work",
      area: "경사각탐상 위치 계산",
      points: 3,
      prompt:
        "두께 25.0 mm인 평행한 강판을 굴절각 70.0°(법선 기준) 탐촉자로 탐상한다. (1) 입사점에서 뒷면까지 첫 경로의 빔 노정, (2) 그 경로의 표면 투영 거리, (3) 뒷면에서 한 번 반사한 빔이 다시 탐상면에 도달할 때까지의 표면 이동 거리를 소수 첫째 자리까지 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 뒷면까지 빔 노정", answer: 73.1, abs: 0.1, unit: "mm" },
        { kind: "number", label: "(2) 표면 투영", answer: 68.7, abs: 0.1, unit: "mm" },
        { kind: "number", label: "(3) 탐상면 도달 표면 이동", answer: 137.4, abs: 0.1, unit: "mm" },
      ],
      showWork: true,
      explanation:
        "뒷면까지 첫 경로는 t ÷ cosθ = 25.0 ÷ cos70° = 73.10 mm → 73.1 mm이고, 그 표면 투영은 t × tanθ = 25.0 × tan70° = 68.69 mm → 68.7 mm이다. 뒷면 반사 후 다시 탐상면에 도달하면 두 경로의 투영을 합해 2 × 68.69 = 137.37 mm → 137.4 mm를 이동한다. 이 값은 표면 이동 거리이지 깊이가 아니다. 결함 에코의 빔 노정이 73.1 mm보다 작으면 첫 경로, 크면 반사 후 경로로 보고 위치를 계산한다. 평행평면 모델이므로 곡면·단차에는 그대로 옮기지 않는다.",
      basis: "dw CORE 1-50 뒷면까지 첫 음로 t/cosθ, 표면 투영 t·tanθ, 반사 후 상면 도달 2t·tanθ(가정 20 mm·60° → 40·34.64·69.28 mm), 깊이와 구별; CORE 1-63 반사 구간 판단",
    },
    {
      id: "ut-24",
      part: "work",
      area: "경사각탐상 위치 계산",
      points: 3,
      prompt:
        "굴절각 60.0°인 탐촉자로 두께 30.0 mm 강판을 탐상했더니 빔 노정 90.0 mm에서 결함 에코가 나타났다(영점은 입사점에 맞춤). (1) 뒷면까지 첫 경로의 빔 노정을 구해 이 에코가 뒷면 반사 전인지 후인지 쓰고, (2) 결함 깊이와 (3) 입사점에서 결함까지의 표면 거리를 소수 첫째 자리까지 구하시오.",
      blanks: [
        { kind: "choice", label: "(1) 경로 구간", options: ["뒷면 반사 전(첫 경로)", "뒷면에서 한 번 반사한 뒤"], answer: [1] },
        { kind: "number", label: "(2) 결함 깊이", answer: 15.0, abs: 0.1, unit: "mm" },
        { kind: "number", label: "(3) 표면 거리", answer: 77.9, abs: 0.1, unit: "mm" },
      ],
      showWork: true,
      explanation:
        "뒷면까지 첫 경로는 30.0 ÷ cos60° = 60.0 mm이므로 90.0 mm는 뒷면에서 한 번 반사한 뒤의 경로다. 펼친 경로의 수직 성분은 90.0 × cos60° = 45.0 mm로 두께를 넘으므로 실제 깊이 = 2 × 30.0 − 45.0 = 15.0 mm이다. 표면 거리는 반사와 관계없이 90.0 × sin60° = 77.94 mm → 77.9 mm이다. 첫 경로의 깊이식 s·cosθ = 45.0 mm를 그대로 쓰면 판 두께보다 깊은 불가능한 값이 나오므로, 반사 횟수부터 확인한다.",
      basis: "dw CORE 1-63 평행판 반사 후 깊이 = 2t − 펼친 수직 성분(가정 t=20·50 mm·60° → 15 mm), 표면 투영 s·sinθ; CORE 1-50 뒷면까지 첫 음로 t/cosθ; CORE 1-46 첫 경로 식 그대로 적용 금지",
    },
    {
      id: "ut-25",
      part: "work",
      area: "DAC와 에코높이",
      points: 3,
      prompt:
        "선형 범위 안에서 에코높이와 이득의 관계를 계산한다(연습용 가정). (1) 화면높이 25%인 에코를 80%로 올리려면 이득을 몇 dB 올려야 하는지 소수 첫째 자리까지 구하시오. (2) 화면높이 40%인 에코에 이득 6 dB를 더하면 몇 %가 되는지 소수 첫째 자리까지 구하시오. (3) 화면높이 80%인 에코에 감쇠량 6 dB를 더하면 몇 %가 되는지 소수 첫째 자리까지 구하시오.",
      blanks: [
        { kind: "number", label: "(1) 올릴 이득", answer: 10.1, abs: 0.1, unit: "dB" },
        { kind: "number", label: "(2) 이득 6 dB 후 높이", answer: 79.8, abs: 0.2, unit: "%" },
        { kind: "number", label: "(3) 감쇠 6 dB 후 높이", answer: 40.1, abs: 0.2, unit: "%" },
      ],
      showWork: true,
      explanation:
        "진폭비는 20log로 계산한다. (1) 20 × log(80 ÷ 25) = 20 × log3.2 = 10.10 dB이다. (2) 40 × 10^(6/20) = 40 × 1.995 = 79.8%이다. (3) 80 × 10^(−6/20) = 40.1%이다. 6 dB는 거의 두 배·절반이지만 정확히 두 배는 약 6.02 dB이다. 이득을 올려 높아진 것은 표시 크기가 커진 것이지 반사체가 커진 것이 아니며, 화면 위가 잘린 포화 상태에서는 이런 비례 계산이 성립하지 않으므로 화면 안의 선형 범위에서 비교한다.",
      basis: "dw CORE 1-23 진폭비 dB=20log10, 이득 G의 진폭비 10^(G/20), 40→80 약 +6.02 dB; CORE 1-24 감쇠 6 dB 추가(80 → 약 40.09), 이득 12 dB(20 → 약 79.62), 포화·선형 범위",
    },
    {
      id: "ut-26",
      part: "work",
      area: "DAC 작성",
      points: 3,
      prompt:
        "거리에 따른 에코높이 변화를 다루는 방법에 대한 문항이다. (1) 거리별 기준 반사체의 에코높이를 화면에 곡선으로 그려 비교하는 방법, (2) 시간(빔 노정)에 따라 이득을 바꾸어 표시하는 방법, (3) 거리·이득·크기의 관계를 써서 에코를 등가 원형 반사체 크기와 비교하는 방법의 이름을 각각 쓰시오. (4) 화면높이가 같은 두 에코가 서로 다른 거리에서 나타났을 때 두 반사체가 같은 크기라고 할 수 없는 이유를 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 곡선 비교", accept: ["DAC", "DAC곡선", "거리진폭특성곡선", "거리진폭보정곡선", "거리진폭곡선", "거리진폭특성"] },
        { kind: "text", label: "(2) 시간별 이득", accept: ["TVG", "시간가변이득", "시간보정이득", "시간변화이득", "TCG", "timevariedgain", "시간가변증폭"] },
        { kind: "text", label: "(3) 등가 크기 비교", accept: ["DGS", "AVG", "DGS선도", "DGS곡선", "AVG선도", "DGS법", "AVG법", "거리이득크기", "거리이득크기선도"] },
        { kind: "self", label: "(4) 같은 크기라고 할 수 없는 이유", model: "같은 반사체라도 거리가 멀어지면 빔 확산과 감쇠로 에코가 낮아지므로, 같은 높이라도 거리가 다르면 기준 곡선에 대한 위치가 달라 등가 크기가 다르다" },
      ],
      explanation:
        "DAC는 거리별 기준 에코높이를 곡선으로 이어 비교하고, TVG는 시간에 따라 이득을 바꾸어 같은 반사체가 거리와 관계없이 비슷한 높이로 보이게 한다. TVG에서는 화면의 이득 숫자 하나가 보여도 실제 이득이 시간에 따라 다르므로 설정을 기록한다. DGS(AVG)는 거리·이득·크기 관계로 등가 원형 반사체 크기와 비교하며, 탐촉자·재료·기준 조건이 맞아야 한다. 같은 높이라도 거리가 다르면 기준 응답이 달라 크기가 같다고 할 수 없고, 등가 크기도 실제 불연속 치수와는 다르다.",
      basis: "dw CORE 1-60 DAC = 거리별 기준 진폭 곡선, TVG = 시간별 이득 변화, 설정 기록; CORE 1-26 DGS=AVG 거리·이득·크기, 같은 높이·다른 거리, 곡선 조건; CORE 1-27 등가 반사체와 실제 불연속; CORE 1-21 거리 효과",
    },
    {
      id: "ut-27",
      part: "work",
      area: "탐촉자와 장비",
      points: 3,
      prompt:
        "탐상기의 표시 방식과 게이트에 대한 문항이다. (1) 한 파형의 진폭과 시간(거리)을 보여 주는 표시, (2) 주사 위치와 깊이(두께)의 관계를 단면처럼 보여 주는 표시, (3) 검사체 평면 위치에 대한 게이트 안 신호(진폭·깊이 등)를 지도처럼 보여 주는 표시의 이름을 쓰시오. (4) 게이트 경보가 울리지 않았다는 사실만으로 검사체 전체에 불연속이 없다고 할 수 없는 이유를 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 진폭·시간", accept: ["A스캔", "A주사", "Ascan", "A스코프", "A표시", "A-스캔"] },
        { kind: "text", label: "(2) 위치·깊이 단면", accept: ["B스캔", "B주사", "Bscan", "B스코프", "B표시", "B-스캔"] },
        { kind: "text", label: "(3) 평면 지도", accept: ["C스캔", "C주사", "Cscan", "C스코프", "C표시", "C-스캔"] },
        { kind: "self", label: "(4) 이유", model: "게이트는 파형의 정해진 시간 구간만 평가하므로 게이트 밖의 신호는 측정값과 경보에 포함되지 않는다. 게이트 범위·문턱과 실제 조사 범위를 함께 확인해야 한다" },
      ],
      explanation:
        "A스캔은 진폭 대 시간(보정 거리)으로 한 파형의 에코높이와 위치를 보여 주고, B스캔은 주사 위치와 깊이의 관계를, C스캔은 평면 위치에 대한 게이트 안 신호를 지도처럼 보여 준다. C스캔의 색이 진폭인지 깊이인지 표시 척도를 확인하며, 방사선 영상과 같은 원리로 보지 않는다. 게이트는 평가할 시간 구간을 고르는 기능이라 구간 밖의 신호는 경보에 들어가지 않고, 게이트를 옮겼다고 반사체가 움직인 것도 아니다.",
      basis: "dw CORE 1-29 A·B·C스캔 정의, 게이트 = 평가 시간 구간, 게이트 밖 신호 미포함·경보 없음 ≠ 무결함; CORE 1-60 게이트·표시 억제 영역",
    },
    {
      id: "ut-28",
      part: "work",
      area: "지시 길이와 기록",
      points: 3,
      prompt:
        "초음파탐상 결과를 기록할 때 나중에 같은 신호를 다시 해석할 수 있도록 남겨야 하는 항목을 4가지 쓰시오. (대상 식별, 검사 조건, 지시 정보, 판정과 제한 가운데 서로 다른 묶음에서 고른다)",
      blanks: [
        {
          kind: "list",
          label: "기록 항목 4가지",
          count: 4,
          options: [
            ["검사 대상 식별", "대상 식별", "부품번호", "부품 식별", "용접부 번호", "검사 대상", "검사 위치와 범위", "대상 번호"],
            ["검사 조건", "장비와 탐촉자", "탐촉자", "사용 장비", "장비 식별", "기준시험편", "기준체", "설정값", "음속 영점 이득", "탐상 감도", "검사 절차"],
            ["지시 위치", "지시 정보", "지시의 위치", "좌표", "빔 노정", "음로", "에코높이", "최대 응답", "지시 길이"],
            ["판정 결과", "판정", "판정 근거", "평가 결과"],
            ["미조사 영역", "검사 제한", "검사하지 못한 영역", "제한 사항", "검사 불가 영역", "불감대"],
          ],
        },
      ],
      explanation:
        "기록은 대상 식별(부품·용접부 번호와 검사 범위), 검사 조건(장비·탐촉자·기준체 식별, 음속·영점·이득·게이트와 절차), 지시 정보(좌표 기준·주사 방향·빔 노정·최대 응답·치수와 측정 방법), 판정과 제한(판정 근거, 검사하지 못한 영역·불감대)을 서로 연결해 남긴다. 검사 당시 설정을 알아야 높이와 위치를 다시 해석할 수 있다. 무지시 결과는 검사한 범위에서만 의미가 있으므로 미조사 영역을 하나의 합격 표시로 합치지 않는다.",
      basis: "dw CORE 1-65 대상 식별·검사 조건·지시 정보·해석·판정·제한, 설정 기록, 미조사 영역 구별; CORE 1-49 주사 범위 기록",
    },
    {
      id: "ut-29",
      part: "work",
      area: "지시 길이와 기록",
      points: 3,
      prompt:
        "단차가 있는 단조 축을 끝면에서 수직탐상했더니, 탐촉자를 어디에 두어도 단차까지의 거리와 같은 빔 노정에서 일정한 에코가 나타났다. (1) 이 에코의 가장 먼저 의심할 원인을 쓰시오. (2) 단차 뒤쪽처럼 빔이 닿기 어려운 영역을 보완하는 방법을 쓰시오. (3) 지시·불연속·불합격 결함의 뜻을 구별해 쓰시오.",
      blanks: [
        { kind: "text", label: "(1) 의심할 원인", accept: ["형상에코", "형상반사", "단차에코", "단차반사", "형상에의한에코", "형상지시", "단차에의한형상에코", "모양에코"] },
        { kind: "self", label: "(2) 보완 방법", model: "반대쪽 끝면이나 측면 등 다른 접근면·방향에서 추가로 조사하고, 그래도 닿지 않는 영역은 검사 제한으로 기록한다" },
        { kind: "self", label: "(3) 세 용어의 구별", model: "지시는 검사에서 확인한 반응이고, 불연속은 재료의 연속성이 끊긴 물리적 상태이며, 불합격 결함은 적용 기준에서 허용하지 않는 불연속이다" },
      ],
      explanation:
        "축의 단차·끝면·측벽은 도면상 알려진 거리에서 형상 에코를 만들 수 있으므로, 위치가 일정하고 도면 경로와 맞는 에코를 곧바로 내부 균열로 정하지 않는다. 단차 때문에 빔이 닿기 어려운 음향 가림 영역은 반대 끝면·다른 면에서 조사해 보완하지만 그것으로 모든 사각 영역이 없어지지는 않으므로 실제 조사 범위를 기록한다. 지시는 반응, 불연속은 원인이 되는 물리 상태, 불합격 여부는 적용 기준으로 평가한다.",
      basis: "dw CORE 1-53 단차·끝면 형상 에코, 음향 가림 영역, 양 끝 조사도 사각 완전 제거 아님, 조사 위치·제한 기록; CORE 1-66 지시·불연속·불합격 결함 구별, 형상 응답; CORE 1-2",
    },
    {
      id: "ut-30",
      part: "work",
      area: "작업 수칙",
      points: 3,
      prompt:
        "탐상 도중 탐촉자 케이블을 다른 것으로 바꾸었다. 동료가 \"저장해 둔 설정을 불러왔으니 교정은 그대로다\"라고 말했다. (1) 이 판단이 잘못된 이유를 쓰시오. (2) 케이블을 바꾼 뒤 다시 확인해야 할 것을 3가지 쓰시오.",
      blanks: [
        { kind: "self", label: "(1) 잘못된 이유", model: "탐촉자·케이블·쐐기가 바뀌면 지연과 신호 크기가 달라질 수 있어, 저장 설정을 불러오는 것은 이전 조건을 재현하는 준비일 뿐 실제 기준 신호로 확인한 것이 아니다" },
        {
          kind: "list",
          label: "(2) 다시 확인할 것 3가지",
          count: 3,
          options: [
            ["영점", "영점조정", "지연", "영점 확인", "지연 확인", "제로점"],
            ["음속", "측정범위", "음속 확인", "시간축", "거리 교정", "거리축"],
            ["기준 감도", "탐상 감도", "감도", "기준감도 설정", "기준 에코높이", "이득"],
            ["입사점", "굴절각", "입사점과 굴절각"],
          ],
        },
      ],
      explanation:
        "저장 설정을 불러오는 것은 이전 조건을 재현하는 준비이고, 실제 기준 응답을 확인하는 일을 대신하지 않는다. 케이블·탐촉자·쐐기를 바꾸면 지연·신호·경로가 달라질 수 있으므로 알려진 음로로 영점과 음속(측정범위)을 다시 확인하고, 기준 반사체로 기준 감도를 다시 맞춘다. 경사각 탐촉자라면 입사점과 굴절각도 확인한다. 확인 결과와 변경 내용, 기준을 벗어난 경우의 조치와 영향받은 검사 범위를 기록한다.",
      basis: "dw CORE 1-57 저장 설정 호출 ≠ 실제 기준 응답 확인, 탐촉자·케이블·쐐기 변경 시 지연·신호 변화, 음속·영점·기준 감도 확인과 기록; CORE 1-32; CORE 1-37 입사점·굴절각 확인",
    },
  ],
};
