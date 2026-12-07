/**
 * CNC 프로그램 연습 과제 (선반 12 · 머시닝센터 11)
 * 모든 도면 형상은 이 연습을 위해 새로 정한 것이며 공개도면을 옮기지 않았다.
 * 코드 규칙은 lib/practical/cnc.ts 머리말의 원고 단원(jt·ju CORE)을 따른다.
 * 모범 프로그램은 같은 형상 정의에서 자동으로 만들어 도면과 어긋나지 않게 한다.
 */
import { arcPrim, centerFromRadius, fmtNum, linePrim, type CncMachine, type CncPos, type CncTarget, type PathPrim, type PlanePt } from "./cnc";

export type CncTaskKind = "program" | "find" | "calc";
export interface CncTask {
  id: string; machine: CncMachine; kind: CncTaskKind; no: number;
  title: string;
  requirements: string[];
  start: CncPos;
  target: CncTarget;
  /** 모범 프로그램(전체) */
  model: string;
  /** 프로그램 완성: 편집기 첫 내용(접근·후퇴만 들어 있음) */
  skeleton: string;
  /** 모범 프로그램에서 윤곽(또는 구멍)을 만드는 줄 번호(1부터) */
  contourLines: number[];
  /** 그중 방향을 바꾸면 형상이 달라지는 원호 줄(한 바퀴 원 제외) */
  arcLines: number[];
  /** 오류 찾기·좌표 계산에서 보여 주는 프로그램 */
  shown?: string;
  choices?: string[];
  answer?: string;
  question?: string; value?: number; unit?: string;
  /** 도면 치수 글자 바꾸기(좌표 계산에서 묻는 값을 ?로) */
  mask?: Record<string, string>;
  hints: string[];
  explain: string;
}

export const CNC_KIND_LABEL: Record<CncTaskKind, string> = { program: "프로그램 완성", find: "오류 찾기", calc: "좌표 계산" };
export const CNC_STATS_KEY = "passmate:practical:cnc:stats";
export type CncStats = Record<string, { tried: number; correct: number; solved: boolean }>;

export const LATHE_START: CncPos = { x: 60, y: 0, z: 10 };
export const MILL_START: CncPos = { x: -20, y: -20, z: 50 };

const n = fmtNum;

/* ------------------------------------------------------------------ 선반 빌더 */
type LStep = { x: number; z: number; arc?: "cw" | "ccw"; r?: number; ik?: boolean; inc?: boolean };
interface Built { target: CncTarget; model: string[]; skeleton: string[]; contourLines: number[]; arcLines: number[] }

function numberLines(lines: string[]) {
  let k = 0;
  return lines.map((l) => l.startsWith("(") ? l : `N${(++k) * 10} ${l}`);
}

function buildLathe(stockD: number, steps: LStep[], x0 = 0): Built {
  const head = ["(정삭 윤곽 · 공구 끝 크기는 0으로 봐요)", "G18 G21 G7 G90 G95 (G7: X는 지름값)", "G97 S1000 M03", `G00 X${n(x0)} Z2`, "G01 Z0 F0.15"];
  const body: string[] = [], contour: PathPrim[] = [], contourIdx: number[] = [], arcIdx: number[] = [];
  let px = x0, pz = 0, lastArc = false, inc = false;
  for (const s of steps) {
    if (s.inc && !inc) { body.push("G91 (증분)"); inc = true; }
    if (!s.inc && inc) { body.push("G90"); inc = false; }
    const a: PlanePt = { u: pz, v: px / 2 }, b: PlanePt = { u: s.z, v: s.x / 2 };
    const words: string[] = [];
    if (s.arc) words.push(s.arc === "cw" ? "G02" : "G03"); else if (lastArc) words.push("G01");
    if (inc) { if (s.x !== px) words.push(`X${n(s.x - px)}`); if (s.z !== pz) words.push(`Z${n(s.z - pz)}`); }
    else { if (s.x !== px) words.push(`X${n(s.x)}`); if (s.z !== pz) words.push(`Z${n(s.z)}`); }
    if (s.arc) {
      const c = centerFromRadius(a, b, s.r ?? 0, s.arc === "cw");
      if (!c) throw new Error(`선반 원호를 만들 수 없음: ${JSON.stringify(s)}`);
      words.push(...(s.ik ? [`I${n(c.v - a.v)}`, `K${n(c.u - a.u)}`] : [`R${n(s.r ?? 0)}`]));
      contour.push(arcPrim(a, b, c, s.arc === "cw"));
      arcIdx.push(body.length);
    } else contour.push(linePrim(a, b));
    contourIdx.push(body.length);
    body.push(words.join(" "));
    px = s.x; pz = s.z; lastArc = Boolean(s.arc);
  }
  if (inc) body.push("G90");
  if (px !== stockD) throw new Error("선반 윤곽은 소재 지름에서 끝나야 함");
  const tail = [`G00 X${n(stockD + 4)}`, `G00 X${n(LATHE_START.x)} Z${n(LATHE_START.z)}`, "M05", "M30"];
  const base = head.length + 1;
  return {
    target: { machine: "lathe", contour, stock: { kind: "lathe", diameter: stockD, length: 15 } },
    model: [...head, ...body, ...tail],
    skeleton: [...head, "(여기에 정삭 경로를 이어서 써요)", ...tail],
    contourLines: contourIdx.map((i) => base + i), arcLines: arcIdx.map((i) => base + i),
  };
}

/* ------------------------------------------------------------------ 밀링 빌더 */
type MStep = { x: number; y: number; arc?: "cw" | "ccw"; r?: number; c?: [number, number]; ij?: boolean };
interface MillShape { depth: number; part: "boss" | "pocket"; lead: [number, number]; start: [number, number]; steps: MStep[]; leadOut?: [number, number] }
const STOCK = { x0: 0, y0: 0, x1: 70, y1: 70 };

function moveWords(px: number, py: number, x: number, y: number) {
  const w: string[] = [];
  if (x !== px) w.push(`X${n(x)}`);
  if (y !== py) w.push(`Y${n(y)}`);
  return w;
}

function buildMill(shape: MillShape): Built {
  const { depth, lead, start } = shape;
  const head = [`(깊이 Z${n(depth)} 정삭 윤곽 · 공구 지름은 0으로 봐요)`, "G17 G21 G90 G94 G54", "S1200 M03", `G00 X${n(lead[0])} Y${n(lead[1])}`, "G00 Z5", `G01 Z${n(depth)} F80`, `G01 ${moveWords(lead[0], lead[1], start[0], start[1]).join(" ")} F120`];
  const body: string[] = [], contour: PathPrim[] = [], contourIdx: number[] = [], arcIdx: number[] = [];
  let [px, py] = start, lastArc = false;
  for (const s of shape.steps) {
    const a: PlanePt = { u: px, v: py }, b: PlanePt = { u: s.x, v: s.y };
    const words: string[] = [];
    if (s.arc) {
      const cw = s.arc === "cw";
      const c = s.c ? { u: s.c[0], v: s.c[1] } : centerFromRadius(a, b, s.r ?? 0, cw);
      if (!c) throw new Error(`밀링 원호를 만들 수 없음: ${JSON.stringify(s)}`);
      const prim = arcPrim(a, b, c, cw);
      const full = prim.sweep > Math.PI * 2 - 1e-9;
      words.push(cw ? "G02" : "G03", ...(full ? [`X${n(s.x)}`, `Y${n(s.y)}`] : moveWords(px, py, s.x, s.y)));
      words.push(...(s.ij || s.c ? [`I${n(c.u - a.u)}`, `J${n(c.v - a.v)}`] : [`R${n(s.r ?? 0)}`]));
      contour.push(prim);
      if (!full) arcIdx.push(body.length);
    } else {
      if (lastArc) words.push("G01");
      words.push(...moveWords(px, py, s.x, s.y));
      contour.push(linePrim(a, b));
    }
    contourIdx.push(body.length);
    body.push(words.join(" "));
    px = s.x; py = s.y; lastArc = Boolean(s.arc);
  }
  const tail = [...(shape.leadOut ? [`${lastArc ? "G01 " : ""}${moveWords(px, py, shape.leadOut[0], shape.leadOut[1]).join(" ")}`] : []), "G00 Z50", "M05", "M30"];
  const base = head.length + 1;
  return {
    target: { machine: "mill", contour, stock: { kind: "mill", ...STOCK, depth, part: shape.part } },
    model: [...head, ...body, ...tail],
    skeleton: [...head, "(여기에 윤곽 경로를 이어서 써요)", ...tail],
    contourLines: contourIdx.map((i) => base + i), arcLines: arcIdx.map((i) => base + i),
  };
}

function buildHoles(points: [number, number][], ret: 98 | 99, r: number, z: number, initZ: number): Built {
  const head = ["(드릴 사이클 · 구멍 위치와 깊이만 그려요)", "G17 G21 G90 G94 G54", "S1000 M03", `G00 X${n(points[0][0])} Y${n(points[0][1])}`, `G00 Z${n(initZ)}`];
  const body: string[] = [`G${ret} G81 X${n(points[0][0])} Y${n(points[0][1])} R${n(r)} Z${n(z)} F80`];
  for (let i = 1; i < points.length; i++) body.push(moveWords(points[i - 1][0], points[i - 1][1], points[i][0], points[i][1]).join(" "));
  const tail = ["G80", "G00 Z50", "M05", "M30"];
  const base = head.length + 1;
  return {
    target: { machine: "mill", contour: [], stock: { kind: "mill", ...STOCK, depth: z, part: "block" }, holes: points.map(([x, y]) => ({ x, y, z, d: 8 })) },
    model: [...head, ...body, ...tail],
    skeleton: [...head, "(여기에 드릴 사이클을 써요)", ...tail],
    contourLines: body.map((_, i) => base + i), arcLines: [],
  };
}

type TaskText = Pick<CncTask, "id" | "no" | "title" | "requirements" | "hints" | "explain">;

function programTask(machine: CncMachine, text: TaskText, built: Built): CncTask {
  return { ...text, machine, kind: "program", start: machine === "lathe" ? LATHE_START : MILL_START, target: built.target, model: built.model.join("\n"), skeleton: built.skeleton.join("\n"), contourLines: built.contourLines, arcLines: built.arcLines };
}

/** 모범 프로그램의 한 줄(1부터)을 바꿔 틀린 프로그램을 만들고, 그 줄의 N번호를 답으로 한다 */
function findTask(machine: CncMachine, text: TaskText, built: Built, line: number, wrong: (s: string) => string): CncTask {
  const numbered = numberLines(built.model);
  const shown = numbered.slice();
  const original = numbered[line - 1];
  const changed = wrong(original);
  if (changed === original) throw new Error(`${text.id}: 바뀐 줄이 없음`);
  shown[line - 1] = changed;
  const label = (l: string) => l.split(" ")[0];
  return {
    ...programTask(machine, text, built), kind: "find", model: numbered.join("\n"), shown: shown.join("\n"),
    choices: built.contourLines.map((i) => label(numbered[i - 1])), answer: label(original),
  };
}

function calcTask(machine: CncMachine, text: TaskText, built: Built, q: { question: string; value: number; unit?: string; mask?: Record<string, string>; numbered?: boolean }): CncTask {
  const model = q.numbered ? numberLines(built.model).join("\n") : built.model.join("\n");
  return { ...programTask(machine, text, built), kind: "calc", model, shown: q.numbered ? model : undefined, question: q.question, value: q.value, unit: q.unit ?? "mm", mask: q.mask };
}

const swapArc = (s: string) => s.includes("G02") ? s.replace("G02", "G03") : s.replace("G03", "G02");

/* ------------------------------------------------------------------ 선반 과제 */
const LATHE: CncTask[] = [
  programTask("lathe", {
    id: "lathe-step", no: 1, title: "단 붙은 축 · C1 모따기",
    requirements: ["끝면(X0)부터 깎고 바깥 모서리에 C1 모따기를 해요", "Ø20을 Z-15까지, Ø30을 Z-30까지 깎아요", "Z-30에서 소재 지름 Ø40까지 올라가 끝내요"],
    hints: ["X는 지름값이에요. C1이면 반지름 방향 1 mm, 지름으로는 2 mm라 X18에서 모따기를 시작해요", "G01은 모달이라 다음 줄부터 다시 쓰지 않아도 돼요", "한 축만 바뀌는 줄은 그 축만 써도 돼요(예: X30)"],
    explain: "끝면 → C1 모따기 → Ø20 → 단 → Ø30 → 단 순서로 점을 이어요.",
  }, buildLathe(40, [{ x: 18, z: 0 }, { x: 20, z: -1 }, { x: 20, z: -15 }, { x: 30, z: -15 }, { x: 30, z: -30 }, { x: 40, z: -30 }])),
  programTask("lathe", {
    id: "lathe-taper", no: 2, title: "C2 모따기와 1:5 테이퍼",
    requirements: ["끝면에서 C2 모따기 후 Ø20을 Z-12까지 깎아요", "Z-12~Z-42는 Ø20에서 Ø26으로 커지는 1:5 테이퍼예요", "Ø26을 Z-50까지 깎고 Ø40으로 올라가요"],
    hints: ["테이퍼 1:5는 지름 차 ÷ 길이 = 1/5예요. 길이 30이면 지름이 6 커져요", "테이퍼는 X와 Z를 한 줄에 함께 써서 비스듬히 움직여요"],
    explain: "테이퍼 끝 X26 = X20 + 30 × 1/5. X와 Z를 함께 쓴 G01 한 줄이 테이퍼예요.",
  }, buildLathe(40, [{ x: 16, z: 0 }, { x: 20, z: -2 }, { x: 20, z: -12 }, { x: 26, z: -42 }, { x: 26, z: -50 }, { x: 40, z: -50 }])),
  programTask("lathe", {
    id: "lathe-convex", no: 3, title: "볼록 R3 모서리",
    requirements: ["끝면에서 Ø30으로 넘어가는 모서리는 볼록한 R3이에요", "Ø30을 Z-20까지 깎고 Ø38까지 올라간 뒤 C1 모따기로 Ø40에서 끝내요"],
    hints: ["원호 시작점은 지름 X24(=30−2×3)예요", "Z 오른쪽·X 위쪽 그림에서 이 원호는 반시계 방향이라 G03이에요", "R 지령은 R3처럼 반지름을 써요"],
    explain: "볼록한 모서리를 끝면에서 바깥지름 쪽으로 깎으면 반시계(G03)예요.",
  }, buildLathe(40, [{ x: 24, z: 0 }, { x: 30, z: -3, arc: "ccw", r: 3 }, { x: 30, z: -20 }, { x: 38, z: -20 }, { x: 40, z: -21 }])),
  programTask("lathe", {
    id: "lathe-concave", no: 4, title: "오목 R4 필릿",
    requirements: ["끝면 C2 모따기, Ø20을 Z-18까지 깎아요", "Ø20에서 단으로 올라가는 안쪽 모서리는 오목한 R4예요", "단은 Z-22에 있고 Ø36까지 올라간 뒤 C2 모따기로 Ø40에서 끝내요"],
    hints: ["오목 R4는 Z-18에서 시작해 Z-22, 지름 X28(=20+2×4)에서 끝나요", "오목한 모서리는 Z 오른쪽·X 위쪽 그림에서 시계 방향이라 G02예요"],
    explain: "필릿(오목 R)은 시계(G02), 볼록 R은 반시계(G03)로 기억해요 — 이 연습의 도면 방향 기준이에요.",
  }, buildLathe(40, [{ x: 16, z: 0 }, { x: 20, z: -2 }, { x: 20, z: -18 }, { x: 28, z: -22, arc: "cw", r: 4 }, { x: 36, z: -22 }, { x: 40, z: -24 }])),
  programTask("lathe", {
    id: "lathe-groove", no: 5, title: "홈 4×Ø16 · 증분 지령",
    requirements: ["C1 모따기, Ø20을 Z-25까지 깎아요", "Z-14~Z-18에 폭 4, 바닥 Ø16의 홈이 있어요(이 연습은 같은 공구 경로로 봐요)", "Z-25에서 Ø34로 올라가 C1, Ø36을 Z-35까지 깎고 Ø40으로 끝내요"],
    hints: ["홈 부분을 G91 증분으로 써 보세요: X-4 → Z-4 → X4. 증분 X도 지름값이에요", "증분 구간이 끝나면 G90으로 돌아와요"],
    explain: "모범 프로그램은 홈을 G91 증분으로 썼어요. 증분 X-4는 지름으로 4, 반지름으로는 2만큼 내려가요.",
  }, buildLathe(40, [{ x: 18, z: 0 }, { x: 20, z: -1 }, { x: 20, z: -14 }, { x: 16, z: -14, inc: true }, { x: 16, z: -18, inc: true }, { x: 20, z: -18, inc: true }, { x: 20, z: -25 }, { x: 34, z: -25 }, { x: 36, z: -26 }, { x: 36, z: -35 }, { x: 40, z: -35 }])),
  programTask("lathe", {
    id: "lathe-thread-taper", no: 6, title: "나사부 외경 · 홈 · 테이퍼",
    requirements: ["앞쪽 Ø20은 나사부 외경이에요(나사 절삭 사이클은 다루지 않아요). C2 모따기 후 Z-18까지 깎아요", "Z-18~Z-22에 바닥 Ø16 홈이 있어요", "Z-22에서 Ø24로 올라가 Z-42까지 Ø32로 커지는 테이퍼, Ø32를 Z-50까지 깎고 Ø40으로 끝내요"],
    hints: ["홈 뒤쪽 벽은 Z-22에서 X16 → X24로 바로 올라가요", "테이퍼 한 줄: X32 Z-42"],
    explain: "나사부는 외경까지만 정삭하고, 나사 가공(G76 등)은 제어기마다 인수 뜻이 달라 이 연습에서 다루지 않아요.",
  }, buildLathe(40, [{ x: 16, z: 0 }, { x: 20, z: -2 }, { x: 20, z: -18 }, { x: 16, z: -18 }, { x: 16, z: -22 }, { x: 24, z: -22 }, { x: 32, z: -42 }, { x: 32, z: -50 }, { x: 40, z: -50 }])),
  programTask("lathe", {
    id: "lathe-ik", no: 7, title: "I·K로 원호 쓰기",
    requirements: ["끝면 Ø10에서 볼록 R5로 Ø20에 이어져요", "Ø20을 Z-15까지, 오목 R5로 Ø30에 이어져요(Z-20)", "Ø30을 Z-30까지 깎고 Ø38, C1으로 Ø40에서 끝내요", "원호는 R 대신 I·K로 써 보세요(채점은 경로 모양으로 해요)"],
    hints: ["I·K는 시작점에서 원호 중심까지의 거리예요. I는 X 방향이지만 지름 모드에서도 반지름값으로 써요", "첫 원호 중심은 시작점(X10 Z0)에서 Z로 −5 → I0 K-5", "두 번째 원호 중심은 시작점(X20 Z-15)에서 반지름으로 +5 → I5 K0"],
    explain: "X 끝점은 지름값, I는 반지름값이라는 차이를 기억해요(원고 1-3).",
  }, buildLathe(40, [{ x: 10, z: 0 }, { x: 20, z: -5, arc: "ccw", r: 5, ik: true }, { x: 20, z: -15 }, { x: 30, z: -20, arc: "cw", r: 5, ik: true }, { x: 30, z: -30 }, { x: 38, z: -30 }, { x: 40, z: -31 }])),
  programTask("lathe", {
    id: "lathe-dome", no: 8, title: "반구 끝 R12",
    requirements: ["끝이 반지름 12의 둥근 머리예요. X0 Z0에서 바로 R12 원호로 Ø24에 이어져요", "Ø24를 Z-25까지, Ø30으로 올라가 C2, Ø34를 Z-35까지 깎고 Ø40으로 끝내요"],
    hints: ["원호 끝점은 X24 Z-12, 중심은 X0 Z-12(중심선 위)예요", "중심선에서 바깥지름 쪽으로 볼록하게 깎으니 G03이에요"],
    explain: "R12 원호의 끝점 Z = −R, 지름 X = 2R이에요.",
  }, buildLathe(40, [{ x: 24, z: -12, arc: "ccw", r: 12 }, { x: 24, z: -25 }, { x: 30, z: -25 }, { x: 34, z: -27 }, { x: 34, z: -35 }, { x: 40, z: -35 }])),
];

{
  const built = buildLathe(40, [{ x: 20, z: 0 }, { x: 24, z: -2 }, { x: 24, z: -15 }, { x: 30, z: -15 }, { x: 30, z: -28 }, { x: 36, z: -28 }, { x: 40, z: -30 }]);
  LATHE.push(findTask("lathe", {
    id: "lathe-find-coord", no: 9, title: "틀린 좌표 한 줄 찾기",
    requirements: ["도면과 다르게 쓴 좌표가 한 줄 있어요. 그 줄의 N번호를 골라요", "실행해서 경로를 도면에 겹쳐 봐도 돼요"],
    hints: ["Ø30 구간이 어디서 끝나는지 도면의 Z 값과 비교해요", "모달 좌표는 다음 줄로 이어지니, 한 줄이 틀리면 뒤 점들이 함께 밀려요"],
    explain: "도면의 Ø30 구간은 Z-28에서 끝나요. 그 줄이 Z-26이라 단이 2 mm 짧아지고 뒤의 단·모따기도 함께 밀려요.",
  }, built, built.contourLines[4], (s) => s.replace("Z-28", "Z-26")));
}
{
  const built = buildLathe(40, [{ x: 14, z: 0 }, { x: 20, z: -3, arc: "ccw", r: 3 }, { x: 20, z: -16 }, { x: 28, z: -20, arc: "cw", r: 4 }, { x: 36, z: -20 }, { x: 40, z: -22 }]);
  LATHE.push(findTask("lathe", {
    id: "lathe-find-arc", no: 10, title: "G02·G03 방향 찾기",
    requirements: ["원호 방향(G02·G03)을 반대로 쓴 줄이 한 줄 있어요. 그 줄의 N번호를 골라요"],
    hints: ["이 연습의 도면은 Z 오른쪽·X 위쪽이에요. 그 방향에서 G02는 시계, G03은 반시계예요", "볼록한 모서리와 오목한 모서리의 방향이 서로 반대예요"],
    explain: "끝면에서 Ø20으로 넘어가는 볼록 R3은 반시계라 G03이에요. G02로 쓰면 원호가 완성 형상 안쪽으로 파여 과절삭돼요. 오목 R4는 시계라 G02가 맞아요.",
  }, built, built.arcLines[0], swapArc));
}
{
  const built = buildLathe(40, [{ x: 20, z: 0 }, { x: 24, z: -2 }, { x: 24, z: -10 }, { x: 28, z: -30 }, { x: 28, z: -38 }, { x: 40, z: -38 }]);
  LATHE.push(calcTask("lathe", {
    id: "lathe-calc-taper", no: 11, title: "테이퍼 끝점 X 계산",
    requirements: ["Z-10~Z-30 구간은 1:5 테이퍼예요(지름 차 ÷ 길이 = 1/5)", "테이퍼 끝점의 X(지름)값을 구해요"],
    hints: ["지름 차 = 길이 × 1/5", "반지름이 아니라 지름이 커지는 양이에요"],
    explain: "길이 20 × 1/5 = 지름 차 4 → X24 + 4 = X28. 반지름으로는 2 mm만 커져요(원고 1-40 테이퍼, 1-3 지름값).",
  }, built, { question: "테이퍼 끝점(Z-30)의 X값(지름)은 얼마인가요?", value: 28, mask: { "Ø28": "Ø?" } }));
}
{
  const built = buildLathe(40, [{ x: 26, z: 0 }, { x: 30, z: -2 }, { x: 30, z: -20 }, { x: 40, z: -20 }]);
  LATHE.push(calcTask("lathe", {
    id: "lathe-calc-chamfer", no: 12, title: "모따기 시작 X 계산",
    requirements: ["Ø30 끝면 모서리에 C2 모따기가 있어요", "끝면(Z0)에서 모따기가 시작되는 점의 X(지름)값을 구해요"],
    hints: ["45° 모따기 C2는 축방향 2 mm, 반지름 방향 2 mm예요", "X는 지름값이니 반지름 차의 두 배를 빼요"],
    explain: "반지름으로 2 mm, 지름으로 4 mm 줄어 X30 − 4 = X26이에요(원고 1-15 모따기).",
  }, built, { question: "C2 모따기가 시작되는 끝면 위의 X값(지름)은 얼마인가요?", value: 26 }));
}

/* ------------------------------------------------------------------ 머시닝센터 과제 */
const MILL: CncTask[] = [
  programTask("mill", {
    id: "mill-boss-r", no: 1, title: "사각 보스 · R6과 C5",
    requirements: ["소재 70×70, 원점은 왼쪽 아래 모서리 윗면(X0 Y0 Z0)이에요", "보스 X10~60, Y10~60을 깊이 Z-3에서 정삭해요(바깥은 황삭이 끝났어요)", "세 모서리는 R6, 오른쪽 위는 C5 모따기예요. 왼쪽 변 Y25에서 들어가 시계 방향으로 돌아요"],
    hints: ["+Z 쪽에서 본 XY 평면에서 보스 바깥을 시계 방향으로 돌면 볼록 모서리는 G02예요", "R6 모서리는 변 끝에서 6 mm 앞에서 시작해요(예: X10 Y54 → X16 Y60)", "한 바퀴 돌아 시작점 X10 Y25로 돌아와요"],
    explain: "시계 방향으로 돌면 바깥 모서리 R은 모두 G02예요. 반대 방향으로 돌면 G03으로 바뀌어요.",
  }, buildMill({ depth: -3, part: "boss", lead: [-5, 25], start: [10, 25], leadOut: [-5, 25], steps: [
    { x: 10, y: 54 }, { x: 16, y: 60, arc: "cw", r: 6 }, { x: 55, y: 60 }, { x: 60, y: 55 }, { x: 60, y: 16 }, { x: 54, y: 10, arc: "cw", r: 6 }, { x: 16, y: 10 }, { x: 10, y: 16, arc: "cw", r: 6 }, { x: 10, y: 25 },
  ] })),
  programTask("mill", {
    id: "mill-boss-arc", no: 2, title: "반원 보스 · I·J 지령",
    requirements: ["보스 아래는 X12~58의 사각형, 위는 반지름 23의 반원이에요(반원 중심 X35 Y45)", "깊이 Z-3, 왼쪽 변 Y25에서 들어가 시계 방향으로 돌아요", "반원은 I·J로 써 보세요"],
    hints: ["I·J는 시작점(X12 Y45)에서 중심(X35 Y45)까지 → I23 J0", "반원 위쪽을 시계 방향으로 지나니 G02예요"],
    explain: "180° 원호도 I·J로 쓰면 중심이 분명해요.",
  }, buildMill({ depth: -3, part: "boss", lead: [2, 25], start: [12, 25], leadOut: [2, 25], steps: [
    { x: 12, y: 45 }, { x: 58, y: 45, arc: "cw", c: [35, 45] }, { x: 58, y: 10 }, { x: 12, y: 10 }, { x: 12, y: 25 },
  ] })),
  programTask("mill", {
    id: "mill-circle-pocket", no: 3, title: "원형 포켓 Ø30",
    requirements: ["중심 X35 Y35, 지름 30, 깊이 Z-4의 원형 포켓 벽을 정삭해요(안쪽은 황삭이 끝났어요)", "포켓 중심에서 내려가 X50 Y35로 나간 뒤 반시계로 한 바퀴 돌아요"],
    hints: ["시작점과 끝점이 같은 한 바퀴 원은 R로 쓸 수 없어요. I·J로 중심을 써요 → I-15 J0", "한 바퀴를 돌고 중심으로 돌아와 올라가요"],
    explain: "한 바퀴 원: G03 X50 Y35 I-15 J0. 돌아가는 방향(상향·하향 절삭)은 이 연습에서 채점하지 않아요.",
  }, buildMill({ depth: -4, part: "pocket", lead: [35, 35], start: [50, 35], leadOut: [35, 35], steps: [{ x: 50, y: 35, arc: "ccw", c: [35, 35] }] })),
  programTask("mill", {
    id: "mill-rect-pocket", no: 4, title: "사각 포켓 · 모서리 R5",
    requirements: ["포켓 X20~50, Y22~48, 깊이 Z-4, 네 모서리 R5예요", "중심에서 내려가 아래 변 X35 Y22로 나간 뒤 반시계 방향으로 돌아요"],
    hints: ["포켓 안을 반시계로 돌면 모서리 R은 모두 G03이에요", "모서리는 변 끝에서 5 mm 앞에서 시작해요(예: X45 Y22 → X50 Y27)"],
    explain: "포켓을 반시계로 돌면 안쪽 모서리는 G03, 시계로 돌면 G02예요.",
  }, buildMill({ depth: -4, part: "pocket", lead: [35, 35], start: [35, 22], leadOut: [35, 35], steps: [
    { x: 45, y: 22 }, { x: 50, y: 27, arc: "ccw", r: 5 }, { x: 50, y: 43 }, { x: 45, y: 48, arc: "ccw", r: 5 }, { x: 25, y: 48 }, { x: 20, y: 43, arc: "ccw", r: 5 }, { x: 20, y: 27 }, { x: 25, y: 22, arc: "ccw", r: 5 }, { x: 35, y: 22 },
  ] })),
  programTask("mill", {
    id: "mill-slot", no: 5, title: "장공(슬롯) 포켓",
    requirements: ["폭 12, 양 끝이 반원(R6)인 슬롯이에요. 두 반원 중심은 X22 Y35와 X48 Y35", "깊이 Z-4, 중심에서 아래 변 X35 Y29로 나가 반시계로 돌아요"],
    hints: ["오른쪽 반원: X48 Y29 → X48 Y41, 반시계 G03 R6", "반원(180°)은 R로 써도 중심이 하나로 정해져요"],
    explain: "슬롯 = 직선 두 개 + 반원 두 개. 반시계로 돌면 두 반원 모두 G03이에요.",
  }, buildMill({ depth: -4, part: "pocket", lead: [35, 35], start: [35, 29], leadOut: [35, 35], steps: [
    { x: 48, y: 29 }, { x: 48, y: 41, arc: "ccw", r: 6 }, { x: 22, y: 41 }, { x: 22, y: 29, arc: "ccw", r: 6 }, { x: 35, y: 29 },
  ] })),
  programTask("mill", {
    id: "mill-notch", no: 6, title: "홈 파인 보스 · 볼록·오목 원호",
    requirements: ["보스 X10~60, Y10~60, 깊이 Z-3이에요", "윗변 X30~40에 반지름 5의 반원 홈(중심 X35 Y60)이 파여 있어요", "오른쪽 아래 모서리는 R12예요. 왼쪽 변 Y30에서 들어가 시계 방향으로 돌아요"],
    hints: ["시계 방향으로 돌 때 보스 안쪽으로 파인 홈은 반시계라 G03이에요", "볼록 모서리 R12는 G02: X60 Y22 → X48 Y10"],
    explain: "같은 방향으로 돌아도 볼록 모서리와 오목한 홈은 원호 방향이 반대예요.",
  }, buildMill({ depth: -3, part: "boss", lead: [-5, 30], start: [10, 30], leadOut: [-5, 30], steps: [
    { x: 10, y: 60 }, { x: 30, y: 60 }, { x: 40, y: 60, arc: "ccw", r: 5 }, { x: 60, y: 60 }, { x: 60, y: 22 }, { x: 48, y: 10, arc: "cw", r: 12 }, { x: 10, y: 10 }, { x: 10, y: 30 },
  ] })),
  programTask("mill", {
    id: "mill-holes", no: 7, title: "구멍 4개 · G81 드릴 사이클",
    requirements: ["X15 Y15, X55 Y15, X55 Y55, X15 Y55에 Ø8 구멍을 깊이 Z-10까지 뚫어요", "R면은 Z3, 구멍 사이 이동은 R면 높이로 해요(G99)", "첫 구멍 위 Z15에서 사이클을 시작하고 G80으로 끝내요"],
    hints: ["G99 G81 X15 Y15 R3 Z-10 F80 한 줄이면 첫 구멍이 끝나요", "사이클이 살아 있으면 다음 줄에는 바뀐 좌표만 써요(X55 → Y55 → X15)"],
    explain: "G81은 R면까지 급속, 바닥까지 이송, 복귀를 묶은 사이클이에요. G99는 R면으로 복귀해요(원고 1-41).",
  }, buildHoles([[15, 15], [55, 15], [55, 55], [15, 55]], 99, 3, -10, 15)),
];

{
  const built = buildMill({ depth: -3, part: "boss", lead: [-5, 30], start: [10, 30], leadOut: [-5, 30], steps: [
    { x: 10, y: 55 }, { x: 15, y: 60, arc: "cw", r: 5 }, { x: 60, y: 60 }, { x: 60, y: 15 }, { x: 55, y: 10, arc: "cw", r: 5 }, { x: 10, y: 10 }, { x: 10, y: 30 },
  ] });
  MILL.push(findTask("mill", {
    id: "mill-find-coord", no: 8, title: "틀린 좌표 한 줄 찾기",
    requirements: ["보스 X10~60, Y10~60, 두 모서리 R5, 깊이 Z-3이에요", "도면과 다르게 쓴 좌표가 한 줄 있어요. 그 줄의 N번호를 골라요"],
    hints: ["윗변이 어디까지 가는지 도면과 비교해요", "실행하면 오른쪽 변이 어디를 지나는지 보여요"],
    explain: "윗변은 X60까지예요. 그 줄이 X58이라 오른쪽 변 전체가 2 mm 안쪽을 지나 과절삭돼요.",
  }, built, built.contourLines[2], (s) => s.replace("X60", "X58")));
}
{
  const built = buildMill({ depth: -4, part: "pocket", lead: [35, 35], start: [35, 20], leadOut: [35, 35], steps: [
    { x: 49, y: 20 }, { x: 55, y: 26, arc: "ccw", r: 6 }, { x: 55, y: 44 }, { x: 49, y: 50, arc: "ccw", r: 6 }, { x: 21, y: 50 }, { x: 15, y: 44, arc: "ccw", r: 6 }, { x: 15, y: 26 }, { x: 21, y: 20, arc: "ccw", r: 6 }, { x: 35, y: 20 },
  ] });
  MILL.push(findTask("mill", {
    id: "mill-find-arc", no: 9, title: "G02·G03 방향 찾기",
    requirements: ["포켓 X15~55, Y20~50, 모서리 R6, 깊이 Z-4를 반시계로 돌아요", "원호 방향을 반대로 쓴 줄이 한 줄 있어요. 그 줄의 N번호를 골라요"],
    hints: ["+Z 쪽에서 본 XY 평면에서 G02는 시계, G03은 반시계예요", "포켓을 반시계로 돌면 네 모서리 원호의 방향이 모두 같아야 해요"],
    explain: "반시계로 도는 포켓의 모서리는 모두 G03이에요. 오른쪽 위 모서리를 G02로 쓰면 원호가 포켓 안쪽으로 휘어 모서리에 살이 남아요.",
  }, built, built.arcLines[1], swapArc));
}
{
  const built = buildHoles([[20, 20], [50, 20], [50, 50]], 98, 3, -12, 15);
  const text = (id: string, no: number, title: string, explain: string, hints: string[]): TaskText => ({
    id, no, title, explain, hints,
    requirements: ["구멍 세 개를 G98 G81 사이클로 뚫어요", "사이클은 Z15에서 시작해요. R면 Z3, 구멍 바닥 Z-12예요"],
  });
  MILL.push(calcTask("mill", text("mill-calc-return", 10, "G98 복귀 높이", "G98은 사이클 시작 전 초기 Z(15)가 R면(3)보다 높으면 초기 Z15로 복귀해요. G99였다면 R면 Z3으로 복귀해요. 초기 Z가 R보다 낮으면 G98도 R로 복귀해요(원고 1-41).", ["G98과 G99는 최종 복귀 높이가 달라요", "초기 Z와 R면 중 어느 쪽이 높은지 비교해요"]), built,
    { question: "G98 G81 블록에서 구멍 하나를 뚫은 뒤 공구가 복귀하는 Z값은 얼마인가요?", value: 15, numbered: true }));
  MILL.push(calcTask("mill", text("mill-calc-feed", 11, "R면부터 이송 거리", "R3에서 Z-12까지 3 − (−12) = 15 mm예요. 바닥 좌표의 절댓값 12와 다르게 읽어요. F80 mm/min이면 이 구간만 15/80 min = 11.25 s예요(원고 1-41).", ["가공 이송은 R면에서 시작해요", "좌표의 차이로 거리를 구해요"]), built,
    { question: "구멍 하나에서 R면부터 구멍 바닥까지 가공 이송(F80)으로 움직이는 거리는 몇 mm인가요?", value: 15, numbered: true }));
}

export const CNC_TASKS: Record<CncMachine, CncTask[]> = { lathe: LATHE, mill: MILL };

export function gradeCncNumber(task: CncTask, value: number | null): boolean | null {
  if (value === null || task.value === undefined) return null;
  return Math.abs(value - task.value) <= 0.005;
}
