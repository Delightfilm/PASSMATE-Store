/**
 * 투상도 훈련: 블록을 쌓은 입체(바닥 격자마다 높이)를 무작위로 만들고, 등각도와 3각법 투상도를 계산한다.
 * - 정면도: 앞(−y)에서 +y 쪽으로 본 모습, 오른쪽이 +x
 * - 평면도: 위에서 내려다본 모습, 아래쪽이 앞(정면도 쪽)
 * - 우측면도: 오른쪽(+x)에서 본 모습, 왼쪽이 앞(정면도 쪽) — 3각법 배치와 같다
 * 숨은선은 그리지 않고 보이는 외형선만 그린다. 시험 도면을 옮기지 않는다.
 */
export type ViewKind = "front" | "top" | "right";
export const VIEW_LABEL: Record<ViewKind, string> = { front: "정면도", top: "평면도", right: "우측면도" };

/** heights[x][y]: 왼쪽→오른쪽 x, 앞→뒤 y */
export type Solid = number[][];
/** 투상도 = 단위 선분 모음 ("x1,y1,x2,y2", 도면 좌표: 오른쪽 +, 아래 +) */
export type View = { w: number; h: number; segs: string[] };

type Rand = () => number;
const NX = 3, NY = 3, NZ = 3;

/** 칸마다 보이는 면의 깊이(없으면 null)로 외형선을 만든다 */
function linesFromDepth(w: number, h: number, depth: (u: number, v: number) => number | null): View {
  const segs = new Set<string>();
  const d = (u: number, v: number) => (u < 0 || v < 0 || u >= w || v >= h ? null : depth(u, v));
  for (let u = 0; u <= w; u++) for (let v = 0; v < h; v++) {
    const a = d(u - 1, v), b = d(u, v);
    if (a !== b) segs.add(`${u},${v},${u},${v + 1}`);
  }
  for (let v = 0; v <= h; v++) for (let u = 0; u < w; u++) {
    const a = d(u, v - 1), b = d(u, v);
    if (a !== b) segs.add(`${u},${v},${u + 1},${v}`);
  }
  return { w, h, segs: [...segs].sort() };
}

export function projectView(solid: Solid, kind: ViewKind): View {
  if (kind === "top") {
    // 도면의 아래쪽이 앞(y=0): 행 v = NY−1−y
    return linesFromDepth(NX, NY, (u, v) => { const hgt = solid[u][NY - 1 - v]; return hgt > 0 ? -hgt : null; });
  }
  if (kind === "front") {
    // 도면의 아래쪽이 바닥: 행 v = NZ−1−z. 깊이 = 처음 막히는 y
    return linesFromDepth(NX, NZ, (u, v) => { const z = NZ - 1 - v; for (let y = 0; y < NY; y++) if (solid[u][y] > z) return y; return null; });
  }
  // 우측면도: 가로 u = y (왼쪽이 앞), 깊이 = 오른쪽에서 처음 막히는 x
  return linesFromDepth(NY, NZ, (u, v) => { const z = NZ - 1 - v; for (let x = NX - 1; x >= 0; x--) if (solid[x][u] > z) return NX - 1 - x; return null; });
}

export const viewKey = (view: View) => `${view.w}x${view.h}:${view.segs.join("|")}`;
/** 좌우로 뒤집은 투상도 (좌측면도·잘못된 배치를 흉내 낸 보기) */
export function mirrorView(view: View): View {
  const segs = view.segs.map((s) => { const [x1, y1, x2, y2] = s.split(",").map(Number); const a = view.w - x1, b = view.w - x2; return a <= b ? `${a},${y1},${b},${y2}` : `${b},${y2},${a},${y1}`; });
  return { ...view, segs: [...new Set(segs)].sort() };
}

const clone = (s: Solid) => s.map((col) => [...col]);
const filled = (s: Solid) => s.flat().filter((h) => h > 0).length;

/** 너무 단순하지 않은 입체를 만든다 (평면·정면·측면이 모두 사각형 하나가 아니도록) */
export function makeSolid(rand: Rand = Math.random): Solid {
  for (let tries = 0; tries < 400; tries++) {
    const s: Solid = Array.from({ length: NX }, () => Array.from({ length: NY }, () => {
      const r = rand(); return r < 0.18 ? 0 : r < 0.5 ? 1 : r < 0.8 ? 2 : 3;
    }));
    if (filled(s) < 5) continue;
    // 바닥이 이어져 있어야 한다 (떠 있는 블록 없이 한 덩어리)
    const seen = new Set<string>(); const start = s.flatMap((col, x) => col.map((h, y) => (h > 0 ? [x, y] : null))).find(Boolean)!;
    const stack = [start];
    while (stack.length) { const [x, y] = stack.pop()!; const k = `${x},${y}`; if (seen.has(k) || x < 0 || y < 0 || x >= NX || y >= NY || s[x][y] === 0) continue; seen.add(k); stack.push([x + 1, y], [x - 1, y], [x, y + 1], [x, y - 1]); }
    if (seen.size !== filled(s)) continue;
    const views = (["front", "top", "right"] as ViewKind[]).map((k) => projectView(s, k));
    if (views.some((v) => v.segs.length < 9)) continue;
    return s;
  }
  return [[1, 1, 1], [2, 1, 0], [3, 2, 1]];
}

export type ProjectionQuestion = { solid: Solid; ask: ViewKind; options: View[]; answer: number; notes: string[] };

/** 보기 4개: 정답 + 다른 방향에서 본 모습·좌우 반전·블록 하나를 바꾼 입체의 같은 방향 투상도 */
export function makeProjectionQuestion(ask: ViewKind, rand: Rand = Math.random): ProjectionQuestion {
  for (let tries = 0; tries < 50; tries++) {
    const solid = makeSolid(rand);
    const correct = projectView(solid, ask);
    const candidates: { view: View; note: string }[] = [];
    const others = (["front", "top", "right"] as ViewKind[]).filter((k) => k !== ask);
    for (const k of others) candidates.push({ view: projectView(solid, k), note: `${VIEW_LABEL[k]}예요` });
    candidates.push({ view: mirrorView(correct), note: ask === "right" ? "좌측면도(왼쪽에서 본 모습)예요" : "좌우가 뒤집혔어요" });
    for (let i = 0; i < 12; i++) {
      const t = clone(solid); const x = Math.floor(rand() * NX), y = Math.floor(rand() * NY);
      t[x][y] = Math.max(0, Math.min(NZ, t[x][y] + (rand() < 0.5 ? -1 : 1)));
      candidates.push({ view: projectView(t, ask), note: "블록 하나의 높이가 달라요" });
    }
    const seen = new Set([viewKey(correct)]); const picked: { view: View; note: string }[] = [];
    // 비슷한 보기(블록 하나 차이)를 먼저 두 개, 나머지는 다른 방향·반전에서
    const near = candidates.filter((c) => c.note.startsWith("블록")); const far = candidates.filter((c) => !c.note.startsWith("블록"));
    for (const c of [...near.slice(0, 2), ...shuffle(far, rand), ...near.slice(2)]) {
      const key = viewKey(c.view);
      if (seen.has(key) || c.view.w !== correct.w || c.view.h !== correct.h) continue;
      seen.add(key); picked.push(c); if (picked.length === 3) break;
    }
    if (picked.length < 3) continue;
    const order = shuffle([0, 1, 2, 3], rand);
    const all = [{ view: correct, note: "정답" }, ...picked];
    return { solid, ask, options: order.map((i) => all[i].view), answer: order.indexOf(0), notes: order.map((i) => all[i].note) };
  }
  throw new Error("투상도 문제를 만들지 못했어요");
}

function shuffle<T>(list: T[], rand: Rand) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

/* ---------- 등각도 (SVG 다각형) ---------- */
const C30 = Math.cos(Math.PI / 6), S30 = 0.5;
/** 앞(−y)·오른쪽(+x)·위가 보이는 방향. 화면 x = (x + y)·cos30, 화면 y(아래 +) = (x − y)·sin30 − z */
export function isoPoint(x: number, y: number, z: number, unit: number) {
  return [(x + y) * C30 * unit, ((x - y) * S30 - z) * unit] as const;
}
export type IsoFace = { points: string; shade: "top" | "front" | "right" };
/** 앞에서 먼 블록부터 그리는 순서로 보이는 세 면을 만든다 */
export function isoFaces(solid: Solid, unit: number): { faces: IsoFace[]; box: [number, number, number, number] } {
  const cubes: [number, number, number][] = [];
  solid.forEach((col, x) => col.forEach((h, y) => { for (let z = 0; z < h; z++) cubes.push([x, y, z]); }));
  cubes.sort((a, b) => (a[0] - a[1] + a[2]) - (b[0] - b[1] + b[2]) || a[2] - b[2]);
  const faces: IsoFace[] = []; let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  const poly = (pts: (readonly [number, number])[]) => { pts.forEach(([px, py]) => { minX = Math.min(minX, px); maxX = Math.max(maxX, px); minY = Math.min(minY, py); maxY = Math.max(maxY, py); }); return pts.map(([px, py]) => `${px.toFixed(1)},${py.toFixed(1)}`).join(" "); };
  for (const [x, y, z] of cubes) {
    const p = (dx: number, dy: number, dz: number) => isoPoint(x + dx, y + dy, z + dz, unit);
    faces.push({ shade: "front", points: poly([p(0, 0, 0), p(1, 0, 0), p(1, 0, 1), p(0, 0, 1)]) });
    faces.push({ shade: "right", points: poly([p(1, 0, 0), p(1, 1, 0), p(1, 1, 1), p(1, 0, 1)]) });
    faces.push({ shade: "top", points: poly([p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1)]) });
  }
  return { faces, box: [minX, minY, maxX, maxY] };
}
