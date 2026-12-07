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
      points: 9,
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
      points: 9,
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
      points: 8,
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
      points: 8,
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
      points: 8,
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
      points: 9,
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
      points: 8,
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
      points: 9,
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
      points: 8,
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
      points: 8,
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
      points: 8,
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
      points: 8,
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
  ],
};
