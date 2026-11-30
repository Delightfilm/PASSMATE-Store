/**
 * 지게차운전기능사 실기 코스 (Q-Net 공개문제 2025-12-22 도면 기준).
 * 도면의 모든 치수는 차폭 D(좌우 최외측 타이어 바깥 사이 거리)의 배수다. 좌표는 m, x 동쪽, y 북쪽.
 * 원점은 주차선(왼쪽)과 기준 사각형 아래 변이 만나는 점이다. 도면에 없는 값(D, 드럼통·파렛트 크기)은 ASSUMED에 모았다.
 */
export const D = 1.2; // 가정: 2.5톤급 지게차의 타이어 바깥 폭
export const LINE_HALF = 0.025; // 가정: 코스선 폭 5cm, 좌표는 선 중심

export const COURSE = {
  baseW: 12 * D, // 4.0D + 2.0D + 3.0D + 3.0D
  baseH: 2.4 * D,
  auxLineX: 4 * D, // 주차보조선
  startLineX: 6 * D, // 출발선/도착선
  loadLineX: 12 * D, // 화물적재선 (기준 사각형 오른쪽 변)
  cx: 9 * D, // 원형 코스 중심 (두 3.0D 치수의 경계)
  cy: 2.4 * D + 9.4 * D,
  rOuter: 9.4 * D,
  rInner: 7.2 * D,
  roadHalf: 1.1 * D, // 십자 통로·작업구역② 폭 2.2D
  openingHalf: 1.3 * D, // 코스 접선부 2.6D
  unloadLineY: 23.4 * D, // 화물하차선
};
const C = COURSE;
/** 후진선: 세로 통로와 안쪽 원(R7.2D)이 만나는 높이 */
export const REVERSE_LINE_Y = C.cy + Math.sqrt(C.rInner ** 2 - C.roadHalf ** 2);
export const REVERSE_LINE_HALF = 0.05; // 가정: 굵은 선 10cm

export const VEHICLE = {
  wheelbase: 1.6,
  frontTire: { lat: D / 2 - 0.1, len: 0.6, wid: 0.2 },
  rearTire: { lat: 0.42, len: 0.48, wid: 0.16 },
  bodyRear: -2.15, // 앞축 기준 차체 뒤끝
  bodyFront: 0.42,
  bodyHalf: 0.55,
  a: 0.5, // 도면의 a: 차축 중심 ~ 포크 안쪽
  forkLen: 1.07,
  forkHalfWid: 0.06,
  forkLat: 0.3,
  forkThick: 0.04,
  maxSteer: 1.2,
  maxLift: 2.0,
  tiltForward: (6 * Math.PI) / 180,
  tiltBack: (-8 * Math.PI) / 180,
};

export const PALLET = { half: 0.55, height: 0.14, deck: 0.03, pocketTop: 0.12, pocketIn: 0.17, pocketOut: 0.43 };
export const DRUM = { x: C.loadLineX + 0.45, y: C.baseH / 2, r: 0.29, top: 0.88 }; // 도면: 적재선 밖, 위 변에서 1.2D
export const STD_PALLET = { x: C.cx, y: C.unloadLineY + VEHICLE.a / 2 + 0.55, half: 0.55, top: 0.15 }; // 도면: 하차선에서 a/2

export const ASSUMED = [
  `차폭 D = ${D} m (도면은 D의 배수만 표시)`,
  "드럼통 지름 0.58 m · 높이 0.88 m, 파렛트 1.1 m 정사각형",
  "차축~포크 거리 a = 0.5 m, 포크 길이 1.07 m, 축간거리 1.6 m",
  "코스선 폭 5 cm, 후진선 폭 10 cm",
];

export type Vec = { x: number; y: number };

function rectSdf(p: Vec, x0: number, x1: number, y0: number, y1: number) {
  return Math.min(p.x - x0, x1 - p.x, p.y - y0, y1 - p.y);
}

/** 주행 가능한 코스 안쪽이면 양수(가장 가까운 코스 경계선까지 거리), 밖이면 음수 */
export function courseSdf(p: Vec) {
  const r = Math.hypot(p.x - C.cx, p.y - C.cy);
  const base = rectSdf(p, 0, C.baseW, 0, C.baseH);
  const ring = Math.min(r - C.rInner, C.rOuter - r);
  const hroad = Math.min(rectSdf(p, C.cx - C.rOuter - 1, C.cx + C.rOuter + 1, C.cy - C.roadHalf, C.cy + C.roadHalf), C.rOuter - r);
  const vroad = rectSdf(p, C.cx - C.roadHalf, C.cx + C.roadHalf, 1, C.unloadLineY);
  // 아래 접선부는 2.6D로 넓게 열린다 (도면 상세도). 위 접선부는 작업구역② 폭 2.2D 그대로 단순화했다.
  const lowFillet = rectSdf(p, C.cx - C.openingHalf, C.cx + C.openingHalf, 2, C.baseH + 0.12);
  return Math.max(base, ring, hroad, vroad, lowFillet);
}

/** 화면에 그릴 코스 경계선 (판정에 쓰는 courseSdf 와 같은 모양) */
export function courseOutline(): Vec[][] {
  const lines: Vec[][] = [];
  const arcPts = (r: number, from: number, to: number, n = 72) => Array.from({ length: n + 1 }, (_, i) => { const t = ((from + ((to - from) * i) / n) * Math.PI) / 180; return { x: C.cx + r * Math.cos(t), y: C.cy + r * Math.sin(t) }; });
  const lowA = (Math.asin(C.openingHalf / C.rOuter) * 180) / Math.PI;
  const topA = (Math.asin(C.roadHalf / C.rOuter) * 180) / Math.PI;
  const lowY = C.cy - Math.sqrt(C.rOuter ** 2 - C.openingHalf ** 2);
  const topY = C.cy + Math.sqrt(C.rOuter ** 2 - C.roadHalf ** 2);
  // 기준 사각형 (위 변은 접선부를 비운다)
  lines.push([{ x: C.cx - C.openingHalf, y: lowY }, { x: C.cx - C.openingHalf, y: C.baseH }, { x: 0, y: C.baseH }, { x: 0, y: 0 }, { x: C.baseW, y: 0 }, { x: C.baseW, y: C.baseH }, { x: C.cx + C.openingHalf, y: C.baseH }, { x: C.cx + C.openingHalf, y: lowY }]);
  // 바깥 원 동쪽·서쪽과 작업구역②
  lines.push(arcPts(C.rOuter, 270 + lowA, 450 - topA));
  lines.push(arcPts(C.rOuter, 90 + topA, 270 - lowA));
  lines.push([{ x: C.cx - C.roadHalf, y: topY }, { x: C.cx - C.roadHalf, y: C.unloadLineY }, { x: C.cx + C.roadHalf, y: C.unloadLineY }, { x: C.cx + C.roadHalf, y: topY }]);
  // 안쪽 섬 네 개
  const a0 = (Math.asin(C.roadHalf / C.rInner) * 180) / Math.PI;
  for (const [sx, sy, from] of [[1, 1, 0], [-1, 1, 90], [-1, -1, 180], [1, -1, 270]] as const) {
    const corner = { x: C.cx + sx * C.roadHalf, y: C.cy + sy * C.roadHalf };
    lines.push([corner, ...arcPts(C.rInner, from + a0, from + 90 - a0, 48), corner]);
  }
  return lines;
}

/** 안쪽 섬(녹지) 다각형 */
export function islandPolygons(): Vec[][] { return courseOutline().slice(4); }

export type Region = "base" | "stub" | "center" | "roadN" | "roadS" | "roadE" | "roadW" | "ringN" | "ringS" | "ringE" | "ringW" | "ringNE" | "ringNW" | "ringSW" | "ringSE" | "off";

export function regionOf(p: Vec): Region {
  if (p.y < C.baseH) return "base";
  const dx = p.x - C.cx, dy = p.y - C.cy, r = Math.hypot(dx, dy);
  if (p.y > C.cy + C.rOuter - 0.1 && Math.abs(dx) <= C.openingHalf + 0.3) return "stub";
  if (r >= C.rInner - 0.15) {
    if (r > C.rOuter + 0.5) return "off";
    const deg = ((Math.atan2(dy, dx) * 180) / Math.PI + 360) % 360;
    const near = (target: number) => Math.min(Math.abs(deg - target), 360 - Math.abs(deg - target)) < 8;
    if (near(0)) return "ringE";
    if (near(90)) return "ringN";
    if (near(180)) return "ringW";
    if (near(270)) return "ringS";
    return deg < 90 ? "ringNE" : deg < 180 ? "ringNW" : deg < 270 ? "ringSW" : "ringSE";
  }
  const inH = Math.abs(dy) <= C.roadHalf + 0.15, inV = Math.abs(dx) <= C.roadHalf + 0.15;
  if (inH && inV) return "center";
  if (inH) return dx > 0 ? "roadE" : "roadW";
  if (inV) return dy > 0 ? "roadN" : "roadS";
  return "off";
}

export const inZone1 = (p: Vec) => p.x >= C.startLineX && p.x <= C.baseW && p.y >= 0 && p.y <= C.baseH;
export const inZone2 = (p: Vec) => Math.abs(p.x - C.cx) <= C.roadHalf && p.y >= REVERSE_LINE_Y && p.y <= C.unloadLineY;
/** 주차선~출발선 사이 (주차구역 + 보조선 앞 공간) */
export const inStartArea = (p: Vec) => p.x >= 0 && p.x < C.startLineX && p.y >= 0 && p.y <= C.baseH;

/** 화면용 참고 경로 (도면의 전진·후진 화살표를 단순화) */
function arc(cx: number, cy: number, r: number, from: number, to: number, steps = 18): Vec[] {
  return Array.from({ length: steps + 1 }, (_, i) => { const t = ((from + ((to - from) * i) / steps) * Math.PI) / 180; return { x: cx + r * Math.cos(t), y: cy + r * Math.sin(t) }; });
}
const mid = (C.rInner + C.rOuter) / 2;
/** 통로에서 원형 코스로 들어갈 때 모서리를 둥글게 도는 구간 (안쪽 섬 모서리를 피해 일찍 꺾는다) */
function around(cx: number, cy: number, r: number, from: number, to: number) { return arc(cx, cy, r, from, to, 8); }
const F = 1.7; // 꺾는 반지름 (m)
export const ROUTE_FORWARD: Vec[] = [
  { x: 9.6, y: C.baseH / 2 }, { x: C.cx - 0.3, y: 2.3 }, { x: C.cx, y: 4.2 },
  ...around(C.cx + F, C.cy - F, F, 180, 90), // 중앙에서 오른쪽으로
  ...around(C.cx + C.rInner - 0.3, C.cy + F, F, -90, 0), // 동쪽 통로 → 원형 코스
  ...arc(C.cx, C.cy, mid, 12, 78, 14),
  ...around(C.cx + F, C.cy + mid - 0.1 + F, F, -90, -180), // 원형 위쪽에서 오른쪽으로 꺾어 작업구역②
  { x: C.cx, y: C.unloadLineY - 1.2 },
];
export const ROUTE_REVERSE: Vec[] = [
  { x: C.cx, y: C.unloadLineY - 1.2 }, { x: C.cx, y: C.cy + 2.2 },
  ...around(C.cx - F, C.cy + F, F, 0, -90), // 중앙에서 왼쪽으로
  ...around(C.cx - C.rInner + 0.3, C.cy - F, F, 90, 180), // 서쪽 통로 → 원형 코스
  ...arc(C.cx, C.cy, mid, 192, 258, 12).slice(1), { x: C.cx - 0.8, y: 3.8 }, { x: C.cx - 0.5, y: 2.7 }, { x: C.cx - 0.8, y: 1.6 }, { x: C.cx - 1.8, y: 1.2 }, { x: 8.6, y: 1.25 }, // 도면처럼 접선부 왼쪽으로 내려와 작업구역①
];
