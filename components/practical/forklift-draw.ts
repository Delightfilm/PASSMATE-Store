/** 지게차 시뮬레이션 2D 그리기 (캔버스). 엔진 상태를 읽기만 한다. */
import {
  COURSE as C, DRUM, PALLET, REVERSE_LINE_HALF, REVERSE_LINE_Y, ROUTE_FORWARD, ROUTE_REVERSE, STD_PALLET, VEHICLE as V,
  courseOutline, courseSdf, islandPolygons, type Vec,
} from "@/lib/practical/forklift-course";
import { carriedPose, forkLowest, tirePoints, type SimState } from "@/lib/practical/forklift-sim";

export const WORLD = { x0: -0.9, x1: C.cx + C.rOuter + 0.9, y0: -0.9, y1: STD_PALLET.y + STD_PALLET.half + 0.8 };

export type View = { scale: number; ox: number; oy: number; x0: number; y1: number };
export function fitView(w: number, h: number, pad = 6): View {
  const scale = Math.min((w - pad * 2) / (WORLD.x1 - WORLD.x0), (h - pad * 2) / (WORLD.y1 - WORLD.y0));
  const ox = (w - (WORLD.x1 - WORLD.x0) * scale) / 2, oy = (h - (WORLD.y1 - WORLD.y0) * scale) / 2;
  return { scale, ox, oy, x0: WORLD.x0, y1: WORLD.y1 };
}
export function focusView(w: number, h: number, center: Vec, metersAcross: number): View {
  const scale = Math.min(w, h) / metersAcross;
  return { scale, ox: w / 2, oy: h / 2, x0: center.x, y1: center.y };
}
const sx = (v: View, x: number) => v.ox + (x - v.x0) * v.scale;
const sy = (v: View, y: number) => v.oy + (v.y1 - y) * v.scale;

const COLORS = {
  ground: "#e9efe6", road: "#f7f7f5", island: "#d8e8d2", line: "#1f2937", inner: "#6b7280",
  zone: "rgba(29,78,216,0.07)", zoneLabel: "#1d4ed8", reverseLine: "#b45309",
  body: "#1d4ed8", bodyDark: "#1e3a8a", tire: "#111827", tireWarn: "#d97706", tireHit: "#dc2626",
  fork: "#4b5563", forkGround: "#dc2626", pallet: "#b7793f", palletDark: "#8a5a2b", cargo: "#e0a458",
  drum: "#374151", drumTop: "#6b7280", std: "#a3a3a3", route: "rgba(29,78,216,0.55)", routeBack: "rgba(180,83,9,0.6)",
  trail: "rgba(17,24,39,0.25)", fault: "#dc2626",
};

function poly(ctx: CanvasRenderingContext2D, v: View, pts: Vec[], close = true) {
  ctx.beginPath();
  pts.forEach((p, i) => (i ? ctx.lineTo(sx(v, p.x), sy(v, p.y)) : ctx.moveTo(sx(v, p.x), sy(v, p.y))));
  if (close) ctx.closePath();
}
function rect(cx: number, cy: number, ang: number, halfLen: number, halfWid: number, offAlong = 0): Vec[] {
  const ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux;
  return [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => ({ x: cx + ux * (a * halfLen + offAlong) + nx * b * halfWid, y: cy + uy * (a * halfLen + offAlong) + ny * b * halfWid }));
}
function circle(cx: number, cy: number, r: number, n = 64): Vec[] {
  return Array.from({ length: n }, (_, i) => ({ x: cx + r * Math.cos((i / n) * Math.PI * 2), y: cy + r * Math.sin((i / n) * Math.PI * 2) }));
}
function label(ctx: CanvasRenderingContext2D, v: View, text: string, x: number, y: number, color: string, size: number, align: CanvasTextAlign = "center") {
  ctx.fillStyle = color; ctx.font = `700 ${size}px Pretendard, system-ui, sans-serif`; ctx.textAlign = align; ctx.textBaseline = "middle";
  ctx.fillText(text, sx(v, x), sy(v, y));
}

const outline = courseOutline();
const islands = islandPolygons();

function drawCourse(ctx: CanvasRenderingContext2D, v: View, detail: boolean) {
  const lw = Math.max(1.4, 0.05 * v.scale);
  ctx.fillStyle = COLORS.road;
  poly(ctx, v, circle(C.cx, C.cy, C.rOuter, 120)); ctx.fill();
  poly(ctx, v, [{ x: 0, y: 0 }, { x: C.baseW, y: 0 }, { x: C.baseW, y: C.baseH }, { x: 0, y: C.baseH }]); ctx.fill();
  poly(ctx, v, [{ x: C.cx - C.roadHalf, y: C.cy }, { x: C.cx + C.roadHalf, y: C.cy }, { x: C.cx + C.roadHalf, y: C.unloadLineY }, { x: C.cx - C.roadHalf, y: C.unloadLineY }]); ctx.fill();
  poly(ctx, v, [{ x: C.cx - C.openingHalf, y: C.baseH - 0.1 }, { x: C.cx + C.openingHalf, y: C.baseH - 0.1 }, { x: C.cx + C.openingHalf, y: C.baseH + 0.12 }, { x: C.cx - C.openingHalf, y: C.baseH + 0.12 }]); ctx.fill();
  ctx.fillStyle = COLORS.island;
  for (const island of islands) { poly(ctx, v, island); ctx.fill(); }
  // 작업구역 표시
  ctx.fillStyle = COLORS.zone;
  poly(ctx, v, [{ x: C.startLineX, y: 0 }, { x: C.baseW, y: 0 }, { x: C.baseW, y: C.baseH }, { x: C.startLineX, y: C.baseH }]); ctx.fill();
  poly(ctx, v, [{ x: C.cx - C.roadHalf, y: REVERSE_LINE_Y }, { x: C.cx + C.roadHalf, y: REVERSE_LINE_Y }, { x: C.cx + C.roadHalf, y: C.unloadLineY }, { x: C.cx - C.roadHalf, y: C.unloadLineY }]); ctx.fill();
  // 코스선
  ctx.strokeStyle = COLORS.line; ctx.lineWidth = lw; ctx.lineJoin = "round";
  for (const line of outline) { poly(ctx, v, line, false); ctx.stroke(); }
  // 안쪽 선: 주차보조선, 출발선/도착선
  ctx.strokeStyle = COLORS.inner; ctx.lineWidth = lw * 0.9;
  for (const x of [C.auxLineX, C.startLineX]) { poly(ctx, v, [{ x, y: 0 }, { x, y: C.baseH }], false); ctx.stroke(); }
  // 후진선
  ctx.strokeStyle = COLORS.reverseLine; ctx.lineWidth = Math.max(2.5, REVERSE_LINE_HALF * 2 * v.scale);
  poly(ctx, v, [{ x: C.cx - C.roadHalf - 0.25, y: REVERSE_LINE_Y }, { x: C.cx + C.roadHalf + 0.25, y: REVERSE_LINE_Y }], false); ctx.stroke();
  const fs = Math.max(9, Math.min(13, v.scale * 0.42));
  if (detail) {
    label(ctx, v, "주차구역", C.auxLineX / 2, C.baseH / 2 + 0.55, COLORS.inner, fs);
    label(ctx, v, "작업구역①", (C.startLineX + C.cx) / 2 - 0.4, 0.42, COLORS.zoneLabel, fs);
    label(ctx, v, "작업구역②", C.cx + C.roadHalf + 0.35, (REVERSE_LINE_Y + C.unloadLineY) / 2 + 1.6, COLORS.zoneLabel, fs, "left");
    label(ctx, v, "출발선", C.startLineX, -0.45, COLORS.inner, fs * 0.9);
    label(ctx, v, "주차보조선", C.auxLineX, -0.45, COLORS.inner, fs * 0.9);
    label(ctx, v, "후진선", C.cx - C.roadHalf - 0.35, REVERSE_LINE_Y, COLORS.reverseLine, fs * 0.9, "right");
    label(ctx, v, "하차선", C.cx - C.roadHalf - 0.35, C.unloadLineY, COLORS.inner, fs * 0.9, "right");
  }
  // 드럼통·표준 파렛트
  ctx.fillStyle = COLORS.drum; poly(ctx, v, circle(DRUM.x, DRUM.y, DRUM.r)); ctx.fill();
  ctx.strokeStyle = COLORS.drumTop; ctx.lineWidth = 1; poly(ctx, v, circle(DRUM.x, DRUM.y, DRUM.r * 0.7)); ctx.stroke();
}

function drawStd(ctx: CanvasRenderingContext2D, v: View, s: SimState) {
  ctx.fillStyle = COLORS.std; poly(ctx, v, rect(s.std.x, s.std.y, Math.PI / 2, STD_PALLET.half, STD_PALLET.half)); ctx.fill();
  ctx.strokeStyle = "#737373"; ctx.lineWidth = 1; ctx.stroke();
}

function drawPallet(ctx: CanvasRenderingContext2D, v: View, p: { x: number; y: number; angle: number }, fallen = false) {
  ctx.globalAlpha = fallen ? 0.55 : 1;
  ctx.fillStyle = COLORS.pallet; poly(ctx, v, rect(p.x, p.y, p.angle, PALLET.half, PALLET.half)); ctx.fill();
  ctx.fillStyle = COLORS.palletDark;
  for (const side of [1, -1]) {
    const c = { x: p.x - Math.sin(p.angle) * side * ((PALLET.pocketIn + PALLET.pocketOut) / 2), y: p.y + Math.cos(p.angle) * side * ((PALLET.pocketIn + PALLET.pocketOut) / 2) };
    poly(ctx, v, rect(c.x, c.y, p.angle, PALLET.half, (PALLET.pocketOut - PALLET.pocketIn) / 2)); ctx.fill();
  }
  ctx.fillStyle = COLORS.cargo; poly(ctx, v, rect(p.x, p.y, p.angle, 0.28, 0.28)); ctx.fill();
  ctx.globalAlpha = 1;
}

function drawVehicle(ctx: CanvasRenderingContext2D, v: View, s: SimState) {
  const ux = Math.cos(s.psi), uy = Math.sin(s.psi);
  const at = (along: number, lat: number) => ({ x: s.x + ux * along - uy * lat, y: s.y + uy * along + ux * lat });
  // 포크
  const lowest = forkLowest(s);
  ctx.fillStyle = lowest <= 0.003 ? COLORS.forkGround : COLORS.fork;
  for (const side of [1, -1]) {
    const c = at(V.a + V.forkLen / 2, side * V.forkLat);
    poly(ctx, v, rect(c.x, c.y, s.psi, V.forkLen / 2, V.forkHalfWid)); ctx.fill();
  }
  // 바퀴
  for (const tire of tirePoints(s)) {
    const minSdf = Math.min(...tire.pts.map(courseSdf));
    ctx.fillStyle = minSdf < 0.03 ? COLORS.tireHit : minSdf < 0.18 ? COLORS.tireWarn : COLORS.tire;
    const xs = tire.pts.slice(0, 6);
    poly(ctx, v, [xs[0], xs[4], xs[5], xs[1]]); ctx.fill();
  }
  // 차체
  ctx.fillStyle = COLORS.body;
  poly(ctx, v, [at(V.bodyRear, -V.bodyHalf), at(V.bodyFront - 0.25, -V.bodyHalf), at(V.bodyFront - 0.25, V.bodyHalf), at(V.bodyRear, V.bodyHalf)]); ctx.fill();
  ctx.fillStyle = COLORS.bodyDark;
  poly(ctx, v, [at(V.bodyRear, -V.bodyHalf), at(V.bodyRear + 0.5, -V.bodyHalf), at(V.bodyRear + 0.5, V.bodyHalf), at(V.bodyRear, V.bodyHalf)]); ctx.fill();
  poly(ctx, v, [at(-0.9, -0.42), at(-0.2, -0.42), at(-0.2, 0.42), at(-0.9, 0.42)]); ctx.strokeStyle = "#bfdbfe"; ctx.lineWidth = 1.2; ctx.stroke();
  // 마스트·캐리지
  ctx.fillStyle = "#111827";
  poly(ctx, v, [at(V.a - 0.12, -0.5), at(V.a, -0.5), at(V.a, 0.5), at(V.a - 0.12, 0.5)]); ctx.fill();
  if (s.pallet.where === "carried") drawPallet(ctx, v, carriedPose(s));
}

export type DrawOptions = { route: boolean; trail: boolean; detail: boolean };

export function drawScene(ctx: CanvasRenderingContext2D, w: number, h: number, v: View, s: SimState, o: DrawOptions) {
  ctx.fillStyle = COLORS.ground; ctx.fillRect(0, 0, w, h);
  drawCourse(ctx, v, o.detail);
  drawStd(ctx, v, s);
  if (s.pallet.where !== "carried") drawPallet(ctx, v, s.pallet, s.pallet.where === "fallen");
  if (o.route) {
    const route = ["forward", "unload", "pickup", "start", "ready"].includes(s.phase) ? ROUTE_FORWARD : ["reverse", "place", "return", "park", "touch", "repick"].includes(s.phase) ? ROUTE_REVERSE : null;
    if (route) {
      ctx.setLineDash([6, 6]); ctx.strokeStyle = route === ROUTE_FORWARD ? COLORS.route : COLORS.routeBack; ctx.lineWidth = 2;
      poly(ctx, v, route, false); ctx.stroke(); ctx.setLineDash([]);
    }
  }
  if (o.trail && s.trail.length > 1) { ctx.strokeStyle = COLORS.trail; ctx.lineWidth = 1.5; poly(ctx, v, [...s.trail, { x: s.x, y: s.y }], false); ctx.stroke(); }
  drawVehicle(ctx, v, s);
  s.faults.forEach((f, i) => {
    const X = sx(v, f.x), Y = sy(v, f.y), r = 9;
    ctx.fillStyle = COLORS.fault; ctx.beginPath(); ctx.arc(X, Y, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.font = "800 11px Pretendard, system-ui, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(String(i + 1), X, Y + 0.5);
  });
}
