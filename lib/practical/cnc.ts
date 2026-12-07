/**
 * CNC 프로그램 연습용 G코드 해석기 · 2D 경로 시뮬레이터 · 윤곽 채점기 (입력 문자열을 코드로 실행하지 않음)
 *
 * 코드의 뜻은 사실 확인된 원고(읽기 전용)에서만 가져온다. 원고가 다루지 않는 코드는 추측해 해석하지 않고
 * 줄 번호와 함께 한국어 안내로 알린다.
 *  - 선반 jt: passmate-store-pdf/_production/jobs/jt/draft/CORE.md (컴퓨터응용선반기능사)
 *  - 밀링 ju: passmate-store-pdf/_production/jobs/ju/draft/CORE.md (컴퓨터응용밀링기능사)
 * 두 원고는 LinuxCNC 문서의 의미를 예로 들며, 다른 제어기의 같은 번호가 같은 뜻이라고 보지 않는다(jt 1-8, 1-42).
 *
 * 규칙별 근거 (원고 단원)
 *  - 선반 X는 지름값(LinuxCNC G7), G8이면 반지름값. 원호 중심 I는 지름 모드에서도 반지름값 ........ jt 1-3
 *  - G0 급속 위치결정 · G1 지정 이송 직선 · G2/G3 원호 ........................................ ju 1-14·1-15, jt 1-15
 *  - G2 시계 · G3 반시계: 원호 평면에 수직인 회전축의 "양의 끝"에서 본 방향 .................. jt 1-15(G18=ZX), ju 1-15(G17=XY)
 *    · 선반 원고는 공구대(앞쪽/뒤쪽) 위치를 정하지 않는다. 원고의 규칙을 오른손 좌표계에 그대로 적용하면
 *      +Y 쪽에서 본 ZX 평면은 "Z 오른쪽 · X 위쪽" 그림이 된다(Z×X=+Y가 보는 사람 쪽). 그래서 이 연습의 도면
 *      (Z 오른쪽, X(반지름) 위쪽, 중심선 위 윗반쪽 윤곽)에서 G2는 시계, G3는 반시계로 그린다.
 *    · 밀링은 +Z 쪽에서 본 XY 평면(X 오른쪽, Y 위쪽)에서 G2 시계 · G3 반시계.
 *  - 원호의 시작점과 끝점이 같은 반지름 위에 있는지 확인 ....................................... ju 1-15
 *  - G90/G91 절대·증분, G90.1/G91.1 원호 중심 절대·증분은 별도 그룹(기본: 시작점 기준 증분) .... jt 1-17, ju 1-15
 *  - G17/G18/G19 평면 선택 .................................................................. ju 1-15, jt 1-15
 *  - G20/G21 단위, 모달 그룹 추적, 같은 그룹 코드를 한 블록에 함께 쓰지 않기 ................... jt 1-21, ju 1-14
 *  - G94 분당 이송 · G95 회전당 이송 ......................................................... jt 1-8
 *  - G96 일정 표면속도 · G97 rpm (선반) ...................................................... jt 1-19
 *  - G54~G59 공작물 좌표계 선택(이 연습은 도면 원점 = 공작물 원점) · G53 비모달 기계 좌표 ..... jt 1-16
 *  - G41/G42 경로 왼쪽·오른쪽 공구 반지름 보정 — 그림·채점에 반영하지 않음(공구 크기 0) ........ ju 1-16
 *  - G43 공구 길이 보정 — 그림에 반영하지 않음 ............................................... jt 1-18
 *  - G81/G82/G83 드릴 사이클, G80 취소, G98/G99 최종 복귀, G83 Q>0, 초기 Z 유지 ............... ju 1-41
 *    · G98: 초기 Z가 R보다 높으면 초기 Z, 낮으면 R로 복귀 / G99: R로 복귀
 *  - 선반 G98/G99는 제어기마다 뜻이 달라(LinuxCNC 복귀 수준 / Haas 선반 이송 단위) 해석하지 않음 .. jt 1-42
 *  - 선반 G33·G70·G71·G72·G74·G75·G76 사이클은 경로로 펼치지 않음 ............................. jt 1-14, 1-20, 1-42
 *  - M3/M4/M5 주축, M6 공구 교환, M0/M1 정지, M7/M8/M9 절삭유 .................................. ju 1-14
 *  - M2/M30 프로그램 종료, %로 감싼 파일과 구별 .............................................. jt 1-22, ju 1-14
 * 원고가 다루지 않아 해석·채점하지 않는 것: G28, G40, G49, G50, G92, G04, 음수 R(180°를 넘는 원호), 선반 U/W,
 * G83 중간 후퇴 높이, 공구 노즈 반경·공구 지름 보정량, 상향/하향 절삭 방향. 채점은 공구 크기를 0으로 보고
 * 프로그램한 이송 경로를 목표 윤곽과 비교한다.
 */

export type CncMachine = "lathe" | "mill";
/** 그림 평면 좌표: 선반 u=Z, v=반지름(X/2) · 밀링 u=X, v=Y */
export interface PlanePt { u: number; v: number }
export interface LinePrim { kind: "line"; a: PlanePt; b: PlanePt }
export interface ArcPrim { kind: "arc"; a: PlanePt; b: PlanePt; c: PlanePt; r: number; cw: boolean; start: number; sweep: number }
export type PathPrim = LinePrim | ArcPrim;

const TAU = Math.PI * 2;
const dist = (p: PlanePt, q: PlanePt) => Math.hypot(p.u - q.u, p.v - q.v);
const angleOf = (p: PlanePt, c: PlanePt) => Math.atan2(p.v - c.v, p.u - c.u);
const normAngle = (a: number) => ((a % TAU) + TAU) % TAU;

export const fmtNum = (n: number) => { const r = Math.round(n * 1000) / 1000; return Object.is(r, -0) ? "0" : String(r); };

export const linePrim = (a: PlanePt, b: PlanePt): LinePrim => ({ kind: "line", a, b });

/** 중심을 아는 원호. 시작점과 끝점이 같으면 한 바퀴(360°) */
export function arcPrim(a: PlanePt, b: PlanePt, c: PlanePt, cw: boolean): ArcPrim {
  const r = dist(a, c);
  const start = angleOf(a, c);
  let sweep = dist(a, b) < 1e-7 ? TAU : normAngle(cw ? start - angleOf(b, c) : angleOf(b, c) - start);
  if (sweep < 1e-12) sweep = TAU;
  return { kind: "arc", a, b, c, r, cw, start, sweep };
}

/** R 지령(180° 이하의 짧은 원호)의 중심. 시계 방향이면 진행 방향의 오른쪽, 반시계면 왼쪽에 중심이 있다 */
export function centerFromRadius(a: PlanePt, b: PlanePt, r: number, cw: boolean): PlanePt | null {
  const d = dist(a, b);
  if (d < 1e-7 || !(r > 0)) return null;
  const half = d / 2;
  if (half > r + 1e-6) return null;
  const h = Math.sqrt(Math.max(0, r * r - half * half));
  const du = (b.u - a.u) / d, dv = (b.v - a.v) / d;
  const nu = cw ? dv : -dv, nv = cw ? -du : du;
  return { u: (a.u + b.u) / 2 + nu * h, v: (a.v + b.v) / 2 + nv * h };
}

export function primLength(p: PathPrim) { return p.kind === "line" ? dist(p.a, p.b) : p.r * p.sweep; }

export function primPoint(p: PathPrim, t: number): PlanePt {
  if (p.kind === "line") return { u: p.a.u + (p.b.u - p.a.u) * t, v: p.a.v + (p.b.v - p.a.v) * t };
  const th = p.start + (p.cw ? -1 : 1) * p.sweep * t;
  return { u: p.c.u + p.r * Math.cos(th), v: p.c.v + p.r * Math.sin(th) };
}

export function distToPrim(p: PathPrim, q: PlanePt): number {
  if (p.kind === "line") {
    const du = p.b.u - p.a.u, dv = p.b.v - p.a.v, len2 = du * du + dv * dv;
    if (len2 < 1e-18) return dist(p.a, q);
    const t = Math.max(0, Math.min(1, ((q.u - p.a.u) * du + (q.v - p.a.v) * dv) / len2));
    return Math.hypot(q.u - (p.a.u + du * t), q.v - (p.a.v + dv * t));
  }
  const dc = dist(q, p.c);
  if (dc < 1e-12) return p.r;
  const d = normAngle(p.cw ? p.start - angleOf(q, p.c) : angleOf(q, p.c) - p.start);
  if (d <= p.sweep + 1e-12 || p.sweep >= TAU - 1e-9) return Math.abs(dc - p.r);
  return Math.min(dist(q, p.a), dist(q, p.b));
}

/** 원호는 2° 이하 간격으로 나눈다 */
export function samplePrim(p: PathPrim, step = 0.1): PlanePt[] {
  const n = Math.max(1, Math.ceil(primLength(p) / step), p.kind === "arc" ? Math.ceil(p.sweep / (Math.PI / 90)) : 1);
  return Array.from({ length: n + 1 }, (_, i) => primPoint(p, i / n));
}

/* ------------------------------------------------------------------ 시뮬레이터 */

/** 기계 지령 좌표: 선반 x는 지름값, y는 쓰지 않음 */
export interface CncPos { x: number; y: number; z: number }
export interface CncMove { line: number; rapid: boolean; prim: PathPrim; z0: number; z1: number; feed: number | null; cycle: boolean }
export type CncNoteLevel = "error" | "warn" | "info";
export interface CncNote { line: number; level: CncNoteLevel; text: string }
export interface CncBlock {
  line: number; text: string; pos: CncPos;
  feed: number | null; feedMode: "G94" | "G95";
  spindleMode: "G96" | "G97"; spindle: number | null; spindleDir: "M3" | "M4" | "M5";
  moveFrom: number; moveTo: number;
}
export interface CncSim {
  machine: CncMachine; moves: CncMove[]; notes: CncNote[]; blocks: CncBlock[];
  holes: { x: number; y: number; line: number }[]; ended: boolean;
}

const GROUPS: [string, number[]][] = [
  ["이동", [0, 1, 2, 3, 33, 70, 71, 72, 74, 75, 76, 80, 81, 82, 83]],
  ["거리 모드", [90, 91]], ["원호 중심 모드", [90.1, 91.1]], ["평면", [17, 18, 19]], ["단위", [20, 21]],
  ["이송 모드", [93, 94, 95]], ["주축 모드", [96, 97]], ["복귀", [98, 99]], ["지름/반지름", [7, 8]],
  ["반지름 보정", [40, 41, 42]], ["좌표계", [54, 55, 56, 57, 58, 59]],
];
const COMMON_G = [0, 1, 2, 3, 20, 21, 40, 41, 42, 43, 54, 55, 56, 57, 58, 59, 90, 91, 91.1, 94, 95];
const SUPPORTED_G: Record<CncMachine, Set<number>> = {
  lathe: new Set([...COMMON_G, 7, 8, 18, 96, 97]),
  mill: new Set([...COMMON_G, 17, 80, 81, 82, 83, 90.1, 98, 99]),
};
const SUPPORTED_M = new Set([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 30]);
const gKey = (g: number) => Math.round(g * 10) / 10;
const gName = (g: number) => `G${g < 10 && Number.isInteger(g) ? "0" : ""}${g}`;

function unsupportedG(g: number, machine: CncMachine): string {
  if (machine === "lathe" && [33, 70, 71, 72, 74, 75, 76].includes(g)) return `${gName(g)} 사이클은 이 연습에서 경로로 펼치지 않아요. 정삭 윤곽을 G01·G02·G03으로 직접 써 보세요`;
  if (machine === "lathe" && (g === 98 || g === 99)) return `선반의 ${gName(g)} 코드는 제어기마다 뜻이 달라(LinuxCNC는 고정 사이클 복귀, Haas 선반은 이송 단위) 해석하지 않아요. 이송 단위는 G94·G95로 써요`;
  if (machine === "lathe" && [80, 81, 82, 83].includes(g)) return `${gName(g)} 드릴 사이클은 선반 연습에서 다루지 않아요`;
  if (machine === "lathe" && (g === 17 || g === 19)) return `선반 연습은 G18(ZX 평면)만 써요`;
  if (machine === "lathe" && g === 90.1) return `선반 연습에서 원호 중심 절대 모드(G90.1)는 해석하지 않아요. I·K는 시작점에서 중심까지의 거리로 써요`;
  if (machine === "mill" && (g === 18 || g === 19)) return `머시닝센터 연습은 G17(XY 평면)만 그려요`;
  if (machine === "mill" && (g === 7 || g === 8 || g === 96 || g === 97)) return `${gName(g)} 코드는 선반 원고의 코드라 머시닝센터 연습에서 해석하지 않아요`;
  if (g === 53) return `G53 기계 좌표 이동은 공작물 좌표 그림에 그리지 않아요`;
  if (g === 93) return `G93 역시간 이송은 이 연습에서 해석하지 않아요`;
  return `${gName(g)} 코드는 원고에서 다루지 않거나 제어기마다 뜻이 달라 이 연습에서 해석하지 않아요. 이 줄의 이동은 그리지 않아요`;
}

const LETTERS = new Set("GMNFSTXYZIJKRPQDHL".split(""));
const WORD = /\s*([A-Za-z])\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+))/y;

/** G코드 프로그램을 한 줄씩 해석해 이동 경로를 만든다. 오류가 있어도 멈추지 않고 줄 번호로 알린다 */
export function simulateCnc(source: string, machine: CncMachine, start: CncPos): CncSim {
  const lathe = machine === "lathe";
  const notes: CncNote[] = [], moves: CncMove[] = [], blocks: CncBlock[] = [], holes: CncSim["holes"] = [];
  const seen = new Set<string>();
  const note = (line: number, level: CncNoteLevel, text: string) => {
    if (level !== "error") { if (seen.has(text)) return; seen.add(text); }
    notes.push({ line, level, text });
  };
  // 시작 상태: jt 1-21의 상태 추적 예(G21·G90·G94·G97), 선반은 지름 모드(G7), 원호 중심은 시작점 기준 증분(G91.1)
  let x = start.x, y = start.y, z = start.z; // 선반 x는 지름값으로 보관
  let abs = true, arcAbs = false, unit = 1, diam = true;
  let feedMode: "G94" | "G95" = "G94", feed: number | null = null;
  let spindleMode: "G96" | "G97" = "G97", spindle: number | null = null, spindleDir: "M3" | "M4" | "M5" = "M5";
  let motion: number | null = null, retMode: 98 | 99 | null = null;
  let cycleR: number | null = null, cycleZ: number | null = null, cycleQ: number | null = null, initZ: number | null = null;
  let ended = false;
  const plane = (px: number, py: number, pz: number): PlanePt => lathe ? { u: pz, v: px / 2 } : { u: px, v: py };

  const lines = source.replace(/\r\n?/g, "\n").split("\n");
  if (lines.length > 1500) note(1500, "warn", "1,500줄까지만 실행해요");
  for (let i = 0; i < Math.min(lines.length, 1500); i++) {
    const lineNo = i + 1;
    const raw = lines[i];
    let code = "", inComment = false;
    for (const ch of raw) {
      if (inComment) { if (ch === ")") inComment = false; continue; }
      if (ch === "(") { inComment = true; continue; }
      if (ch === ";") break;
      code += ch;
    }
    if (inComment) note(lineNo, "warn", `${lineNo}번째 줄: 주석을 닫는 괄호 ')'가 없어요`);
    code = code.trim().toUpperCase();
    if (!code || code.startsWith("%")) continue;
    if (ended) { note(lineNo, "info", "프로그램 끝(M02·M30) 뒤의 줄은 실행하지 않아요"); continue; }
    if (code.startsWith("/")) { note(lineNo, "warn", `${lineNo}번째 줄: 블록 건너뛰기(/)는 해석하지 않아 이 줄을 실행하지 않았어요`); continue; }

    const gs: number[] = [], ms: number[] = [], w: Record<string, number> = {};
    let pos = 0, bad = "";
    while (pos < code.length) {
      if (/\s/.test(code[pos])) { pos++; continue; }
      WORD.lastIndex = pos;
      const m = WORD.exec(code);
      if (!m) { bad = code.slice(pos, pos + 12); break; }
      pos = WORD.lastIndex;
      const letter = m[1], value = Number(m[2]);
      if (letter === "G") gs.push(gKey(value));
      else if (letter === "M") ms.push(value);
      else if (letter in w) { bad = `${letter} 주소가 두 번`; break; }
      else w[letter] = value;
    }
    if (bad) { note(lineNo, "error", `${lineNo}번째 줄: 읽을 수 없는 부분이 있어요 — "${bad}"`); continue; }
    if ("O" in w) { note(lineNo, "info", `${lineNo}번째 줄: 프로그램 번호(O) 줄은 건너뛰어요`); continue; }
    const strange = Object.keys(w).filter((k) => !LETTERS.has(k));
    if (strange.length) {
      note(lineNo, "warn", `${lineNo}번째 줄: ${strange.join("·")} 주소는 이 연습에서 해석하지 않아 이 줄을 실행하지 않았어요${lathe && strange.some((k) => k === "U" || k === "W") ? ". 증분은 G91로 써요" : ""}`);
      continue;
    }
    const groupClash = GROUPS.find(([, codes]) => gs.filter((g) => codes.includes(g)).length > 1);
    if (groupClash) { note(lineNo, "error", `${lineNo}번째 줄: 같은 묶음(${groupClash[0]})의 G코드를 한 줄에 함께 썼어요`); continue; }
    const unsupported = gs.filter((g) => !SUPPORTED_G[machine].has(g));
    for (const g of unsupported) note(lineNo, "warn", `${lineNo}번째 줄: ${unsupportedG(g, machine)}`);
    for (const m of ms.filter((m) => !SUPPORTED_M.has(m))) note(lineNo, "warn", `${lineNo}번째 줄: M${m} 코드는 이 연습에서 해석하지 않아요`);
    const moveFrom = moves.length;
    const pushBlock = () => blocks.push({ line: lineNo, text: raw.trim(), pos: { x, y, z }, feed, feedMode, spindleMode, spindle, spindleDir, moveFrom, moveTo: moves.length });
    if (unsupported.length) { pushBlock(); continue; }

    if (lathe && "Y" in w) { note(lineNo, "warn", `${lineNo}번째 줄: 선반 연습에는 Y축이 없어 Y 값을 무시했어요`); delete w.Y; }
    if (lathe && "J" in w) { note(lineNo, "warn", `${lineNo}번째 줄: 선반(ZX 평면) 원호의 중심은 I·K로 써요. J는 무시했어요`); delete w.J; }
    if (!lathe && "K" in w) { note(lineNo, "warn", `${lineNo}번째 줄: XY 평면 원호의 중심은 I·J로 써요. K는 무시했어요`); delete w.K; }

    const has = (g: number) => gs.includes(g);
    if (has(20)) { unit = 25.4; note(lineNo, "warn", `${lineNo}번째 줄: G20(인치)이라 좌표를 25.4배 해서 mm로 그려요`); }
    if (has(21)) unit = 1;
    if (has(7)) diam = true;
    if (has(8)) diam = false;
    if (has(94)) feedMode = "G94";
    if (has(95)) feedMode = "G95";
    if ("F" in w) { feed = w.F; if (!(w.F > 0)) note(lineNo, "warn", `${lineNo}번째 줄: 이송 F는 0보다 커야 해요`); }
    if (has(96)) spindleMode = "G96";
    if (has(97)) spindleMode = "G97";
    if ("S" in w) spindle = w.S;
    for (const m of ms) {
      if (m === 3) spindleDir = "M3";
      if (m === 4) spindleDir = "M4";
      if (m === 5) spindleDir = "M5";
      if (m === 0 || m === 1) note(lineNo, "info", "M00·M01 정지는 그림에서 멈추지 않고 지나가요");
    }
    if (has(90)) abs = true;
    if (has(91)) abs = false;
    if (has(90.1)) arcAbs = true;
    if (has(91.1)) arcAbs = false;
    if (has(98)) retMode = 98;
    if (has(99)) retMode = 99;
    if (has(41) || has(42)) note(lineNo, "info", "G41·G42 공구 반지름 보정은 그림과 채점에 반영하지 않아요(공구 크기를 0으로 봐요)");
    if (has(40)) note(lineNo, "info", "G40은 원고에서 다루지 않아 그대로 지나가요(경로에는 영향이 없어요)");
    if (has(43)) note(lineNo, "info", "G43 공구 길이 보정은 그림에 반영하지 않아요");

    const motionCode = gs.find((g) => [0, 1, 2, 3, 80, 81, 82, 83].includes(g));
    const wasCycle = motion !== null && motion >= 81;
    if (motionCode !== undefined) {
      if (motionCode === 80) { motion = null; initZ = null; }
      else {
        if (motionCode >= 81 && !wasCycle) { initZ = z; cycleR = null; cycleZ = null; cycleQ = null; }
        if (motionCode < 80) initZ = null;
        motion = motionCode;
      }
    }

    const sc = unit;
    if (motion !== null && motion >= 81) {
      // ---- 밀링 드릴 사이클 (ju 1-41)
      if ("R" in w) cycleR = w.R * sc;
      if ("Z" in w) cycleZ = w.Z * sc;
      if ("Q" in w) cycleQ = w.Q * sc;
      const active = motionCode !== undefined || "X" in w || "Y" in w;
      if (active) {
        if (!abs) note(lineNo, "error", `${lineNo}번째 줄: G91 상태의 드릴 사이클은 이 연습에서 해석하지 않아요. G90으로 써요`);
        else if (retMode === null) note(lineNo, "error", `${lineNo}번째 줄: 드릴 사이클 전에 G98 또는 G99로 복귀 높이를 정해요`);
        else if (cycleR === null || cycleZ === null) note(lineNo, "error", `${lineNo}번째 줄: 드릴 사이클에는 R(R면)과 Z(구멍 바닥)가 필요해요`);
        else if (motion === 83 && !(cycleQ !== null && cycleQ > 0)) note(lineNo, "error", `${lineNo}번째 줄: G83에는 0보다 큰 Q가 필요해요`);
        else {
          if (motion === 83) note(lineNo, "info", "G83의 중간 후퇴는 그리지 않고 구멍 바닥까지 한 번에 그려요");
          const nx = "X" in w ? w.X * sc : x, ny = "Y" in w ? w.Y * sc : y;
          const add = (rapid: boolean, ax: number, ay: number, az: number, bx: number, by: number, bz: number) =>
            moves.push({ line: lineNo, rapid, prim: linePrim({ u: ax, v: ay }, { u: bx, v: by }), z0: az, z1: bz, feed: rapid ? null : feed, cycle: true });
          if (nx !== x || ny !== y) add(true, x, y, z, nx, ny, z);
          if (z !== cycleR) add(true, nx, ny, z, nx, ny, cycleR);
          if (feed === null) note(lineNo, "warn", `${lineNo}번째 줄: 이송 F 값이 아직 없어요`);
          add(false, nx, ny, cycleR, nx, ny, cycleZ);
          const top = initZ ?? z;
          const back = retMode === 99 ? cycleR : Math.max(top, cycleR);
          add(true, nx, ny, cycleZ, nx, ny, back);
          x = nx; y = ny; z = back;
          holes.push({ x, y, line: lineNo });
        }
      }
    } else {
      const hasAxis = "X" in w || "Z" in w || (!lathe && "Y" in w);
      const hasArcWord = "R" in w || "I" in w || "J" in w || "K" in w;
      if (hasAxis && motion === null) note(lineNo, "warn", `${lineNo}번째 줄: 이동 G코드(G00·G01·G02·G03)가 아직 없어 이 좌표로 움직이지 않았어요`);
      else if (hasAxis && motion !== null) {
        let nx = x, ny = y, nz = z;
        if ("X" in w) {
          const v = w.X * sc;
          if (lathe) { const dia = diam ? v : v * 2; nx = abs ? dia : x + dia; } else nx = abs ? v : x + v;
        }
        if (!lathe && "Y" in w) ny = abs ? w.Y * sc : y + w.Y * sc;
        if ("Z" in w) nz = abs ? w.Z * sc : z + w.Z * sc;
        const a = plane(x, y, z), b = plane(nx, ny, nz);
        if (motion === 0 || motion === 1) {
          if (hasArcWord) note(lineNo, "warn", `${lineNo}번째 줄: R·I·J·K는 원호(G02·G03)에서만 써요`);
          if (motion === 1 && feed === null) note(lineNo, "warn", `${lineNo}번째 줄: 이송 F 값이 아직 없어요`);
          moves.push({ line: lineNo, rapid: motion === 0, prim: linePrim(a, b), z0: z, z1: nz, feed: motion === 0 ? null : feed, cycle: false });
        } else {
          const cw = motion === 2;
          let c: PlanePt | null = null;
          if ("R" in w && ("I" in w || "J" in w || "K" in w)) note(lineNo, "error", `${lineNo}번째 줄: R과 I·${lathe ? "K" : "J"}를 한 줄에 함께 썼어요. 하나만 써요`);
          else if ("R" in w) {
            const r = w.R * sc;
            if (!(r > 0)) note(lineNo, "error", `${lineNo}번째 줄: R이 0이거나 음수예요. 180°를 넘는 원호(음수 R)는 이 연습에서 다루지 않아요`);
            else if (dist(a, b) < 1e-7) note(lineNo, "error", `${lineNo}번째 줄: R 지령으로는 시작점으로 돌아오는 한 바퀴 원을 그릴 수 없어요. I·${lathe ? "K" : "J"}로 중심을 써요`);
            else {
              c = centerFromRadius(a, b, r, cw);
              if (!c) note(lineNo, "error", `${lineNo}번째 줄: R${fmtNum(r)}이 너무 작아 두 점을 잇는 원호가 없어요(두 점 거리 ${fmtNum(dist(a, b))} mm)`);
            }
          } else if ("I" in w || "J" in w || "K" in w) {
            // 선반 I는 지름 모드에서도 반지름값(jt 1-3), K는 Z 방향 / 밀링 I는 X, J는 Y
            const du = lathe ? (w.K ?? 0) * sc : (w.I ?? 0) * sc;
            const dv = lathe ? (w.I ?? 0) * sc : (w.J ?? 0) * sc;
            const cand = arcAbs ? { u: du, v: dv } : { u: a.u + du, v: a.v + dv };
            const ra = dist(a, cand), rb = dist(b, cand);
            if (ra < 1e-6) note(lineNo, "error", `${lineNo}번째 줄: 원호 중심이 시작점과 같아요`);
            else if (Math.abs(ra - rb) > 0.01) note(lineNo, "error", `${lineNo}번째 줄: 시작점과 끝점이 같은 원 위에 있지 않아요(중심까지 ${fmtNum(ra)} mm와 ${fmtNum(rb)} mm)`);
            else c = cand;
          } else note(lineNo, "error", `${lineNo}번째 줄: 원호에 R 또는 I·${lathe ? "K" : "J"}가 없어요`);
          if (c) {
            if (feed === null) note(lineNo, "warn", `${lineNo}번째 줄: 이송 F 값이 아직 없어요`);
            if (!lathe && nz !== z) note(lineNo, "info", "Z가 함께 바뀌는 원호(나선)는 평면 그림으로만 보여 줘요");
            moves.push({ line: lineNo, rapid: false, prim: arcPrim(a, b, c, cw), z0: z, z1: nz, feed, cycle: false });
          }
        }
        x = nx; y = ny; z = nz;
      }
    }
    if (ms.includes(2) || ms.includes(30)) ended = true;
    pushBlock();
  }
  return { machine, moves, notes, blocks, holes, ended };
}

/* ------------------------------------------------------------------ 채점 */

export type CncStock =
  | { kind: "lathe"; diameter: number; length: number }
  | { kind: "mill"; x0: number; y0: number; x1: number; y1: number; depth: number; part: "boss" | "pocket" | "block" };
export interface CncHole { x: number; y: number; z: number; d: number }
export interface CncTarget { machine: CncMachine; contour: PathPrim[]; stock: CncStock; holes?: CncHole[] }
export interface CncIssue { kind: "error" | "gouge" | "rapid" | "uncut"; text: string; line?: number; at?: PlanePt }
export interface CncGrade { ok: boolean; issues: CncIssue[] }

interface Prepared { depth: (p: PlanePt, z: number) => number }
const prepared = new WeakMap<CncTarget, Prepared>();

function polygonOf(prims: PathPrim[]): PlanePt[] {
  const pts: PlanePt[] = [];
  for (const p of prims) { const s = samplePrim(p, 0.5); pts.push(...(pts.length ? s.slice(1) : s)); }
  return pts;
}
function insidePolygon(q: PlanePt, poly: PlanePt[]) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const a = poly[i], b = poly[j];
    if ((a.v > q.v) !== (b.v > q.v) && q.u < ((b.u - a.u) * (q.v - a.v)) / (b.v - a.v) + a.u) inside = !inside;
  }
  return inside;
}
const minDist = (prims: PathPrim[], q: PlanePt) => prims.reduce((m, p) => Math.min(m, distToPrim(p, q)), Infinity);

/** 소재 안으로 들어간 깊이(양수 = 완성 형상 안쪽). 황삭이 끝나 완성 윤곽만 남았다고 본다 */
function prepare(target: CncTarget): Prepared {
  const hit = prepared.get(target);
  if (hit) return hit;
  let result: Prepared;
  const { stock, contour } = target;
  if (stock.kind === "lathe") {
    // 선반: 중심선 위 윤곽과 척 쪽 소재(윤곽 끝 Z부터 length만큼)를 합친 회전체. 중심선은 경계가 아니다
    const R = stock.diameter / 2;
    const first = contour[0].a, last = contour[contour.length - 1].b;
    const far = last.u - stock.length;
    const tail: PathPrim[] = [];
    if (Math.abs(last.v - R) > 1e-9) tail.push(linePrim(last, { u: last.u, v: R }));
    tail.push(linePrim({ u: last.u, v: R }, { u: far, v: R }), linePrim({ u: far, v: R }, { u: far, v: 0 }));
    const head: PathPrim[] = first.v > 1e-9 ? [linePrim({ u: first.u, v: 0 }, first)] : [];
    const boundary = [...head, ...contour, ...tail];
    // 다각형은 중심선 아래(v=-1)까지 내려 닫아, 중심선 위의 점도 확실히 안쪽으로 판정한다
    const poly = [{ u: first.u, v: -1 }, ...polygonOf(boundary), { u: far, v: -1 }];
    result = { depth: (p) => { const q = { u: p.u, v: Math.abs(p.v) }; const d = minDist(boundary, q); return insidePolygon(q, poly) ? d : -d; } };
  } else {
    const { x0, y0, x1, y1, depth: floor, part } = stock;
    const rect = [linePrim({ u: x0, v: y0 }, { u: x1, v: y0 }), linePrim({ u: x1, v: y0 }, { u: x1, v: y1 }), linePrim({ u: x1, v: y1 }, { u: x0, v: y1 }), linePrim({ u: x0, v: y1 }, { u: x0, v: y0 })];
    const poly = contour.length ? polygonOf(contour) : [];
    const inRect = (q: PlanePt) => q.u > x0 && q.u < x1 && q.v > y0 && q.v < y1;
    const holes = target.holes ?? [];
    result = {
      depth: (q, z) => {
        if (z >= 0) return -z;
        if (!inRect(q)) return -minDist(rect, q);
        for (const h of holes) if (Math.hypot(q.u - h.x, q.v - h.y) < h.d / 2) return z >= h.z ? -(z - h.z) - 0.001 : h.z - z;
        let side = -Infinity, bottom = -Infinity;
        const inPart = part === "block" ? true : part === "boss" ? insidePolygon(q, poly) : !insidePolygon(q, poly);
        if (inPart) side = Math.min(part === "block" ? Infinity : minDist(contour, q), part === "boss" ? Infinity : minDist(rect, q), -z);
        if (part !== "block" && z < floor) bottom = Math.min(floor - z, minDist(rect, q));
        const d = Math.max(side, bottom);
        return Number.isFinite(d) ? d : -Math.min(-z, minDist(contour.length ? contour : rect, q));
      },
    };
  }
  prepared.set(target, result);
  return result;
}

export function describePoint(machine: CncMachine, p: PlanePt, z?: number) {
  return machine === "lathe" ? `X${fmtNum(p.v * 2)} Z${fmtNum(p.u)}` : `X${fmtNum(p.u)} Y${fmtNum(p.v)}${z === undefined ? "" : ` Z${fmtNum(z)}`}`;
}

/**
 * 이송 경로와 목표 윤곽을 양쪽에서 표본으로 비교한다(허용 0.02 mm).
 *  1) 이송 경로 → 완성 형상: 완성 형상 안쪽으로 허용보다 깊이 들어가면 과절삭
 *  2) 목표 윤곽 → 이송 경로: 윤곽의 모든 표본점 가까이 절삭 이송이 지나가야 함(밀링은 지정 깊이에서)
 *  3) 급속(G00) 이동이 완성 형상 안을 지나가면 오류
 */
export function gradeCncPath(sim: CncSim, target: CncTarget, tol = 0.02): CncGrade {
  const issues: CncIssue[] = [];
  for (const n of sim.notes) if (n.level === "error") issues.push({ kind: "error", text: n.text, line: n.line });
  const { depth } = prepare(target);
  const machine = target.machine;
  const where = (p: PlanePt, z: number) => describePoint(machine, p, machine === "mill" ? z : undefined);
  for (const m of sim.moves) {
    const len3 = Math.hypot(primLength(m.prim), m.z1 - m.z0);
    const n = Math.max(2, Math.ceil(len3 / 0.1));
    let worst = 0, at: PlanePt | null = null, atZ = 0;
    for (let i = 0; i <= n; i++) {
      const t = i / n, p = primPoint(m.prim, t), zz = m.z0 + (m.z1 - m.z0) * t;
      const d = depth(p, zz);
      if (d > tol && d > worst) { worst = d; at = p; atZ = zz; }
    }
    if (at) issues.push(m.rapid
      ? { kind: "rapid", line: m.line, at, text: `${m.line}번째 줄: 급속(G00) 이동이 소재 안을 지나가요 (${where(at, atZ)} 부근)` }
      : { kind: "gouge", line: m.line, at, text: `${m.line}번째 줄: 완성 윤곽 안쪽까지 깎아요 (${where(at, atZ)} 부근, 최대 ${fmtNum(worst)} mm)` });
  }
  const millDepth = target.stock.kind === "mill" ? target.stock.depth : 0;
  const cutting = sim.moves.filter((m) => !m.rapid && (machine === "lathe" || (Math.abs(m.z0 - millDepth) <= tol && Math.abs(m.z1 - millDepth) <= tol))).map((m) => m.prim);
  let run: { from: PlanePt; to: PlanePt; worst: number } | null = null;
  const flush = () => {
    if (!run) return;
    const span = dist(run.from, run.to) < 0.05 ? `${describePoint(machine, run.from)} 부근` : `${describePoint(machine, run.from)} ~ ${describePoint(machine, run.to)} 구간`;
    const off = Number.isFinite(run.worst) ? `경로와 최대 ${fmtNum(run.worst)} mm 차이` : "이 깊이의 절삭 이송이 없어요";
    issues.push({ kind: "uncut", at: run.from, text: `윤곽 ${span}을 따라가지 않았어요${machine === "mill" ? ` (깊이 Z${fmtNum(millDepth)})` : ""} — ${off}` });
    run = null;
  };
  for (const p of target.contour) {
    for (const q of samplePrim(p, 0.1)) {
      const d = minDist(cutting, q);
      if (d > tol) { if (run) { run.to = q; run.worst = Math.max(run.worst, d); } else run = { from: q, to: q, worst: d }; }
      else flush();
    }
    flush();
  }
  for (const h of target.holes ?? []) {
    const done = sim.moves.some((m) => !m.rapid && Math.abs(m.prim.b.u - h.x) <= tol && Math.abs(m.prim.b.v - h.y) <= tol && Math.abs(m.z1 - h.z) <= tol);
    if (!done) issues.push({ kind: "uncut", at: { u: h.x, v: h.y }, text: `구멍 X${fmtNum(h.x)} Y${fmtNum(h.y)}를 Z${fmtNum(h.z)}까지 뚫지 않았어요` });
  }
  if (!sim.moves.some((m) => !m.rapid)) issues.push({ kind: "uncut", text: "절삭 이송(G01·G02·G03)이 하나도 없어요" });
  return { ok: issues.length === 0, issues };
}

/** 숫자 답 읽기: "X28", "Ø28", "-12.5" 모두 받는다 */
export function readNumberAnswer(input: string): number | null {
  const m = input.replace(/[\s,]/g, "").match(/[+-]?(?:\d+(?:\.\d*)?|\.\d+)/);
  return m ? Number(m[0]) : null;
}
