/**
 * 전기기능사 결선 연습 엔진 (화면과 분리된 순수 함수).
 * - 정답 결선(전선 묶음)을 시퀀스도·주회로 목록에서 계산
 * - 사용자가 이은 전선으로 회로를 풀어 코일·램프·전동기 동작을 계산 (자기유지·타이머·플리커·EOCR·플로트리스)
 * - 회로시험기(무전원 도통 시험)
 * - 공개문제 실격 기준 15가지 중 화면에서 판정할 수 있는 항목을 판정
 * 교류 회로를 "어느 상이 닿았는가"로 단순화한다. 두 상 사이에 직접 걸린 부하만 동작한다.
 */
import { DEVICE_TYPES, type DeviceElement, type TbLink, type WireKind } from "./electric-parts";
import { ladderElements, type Action, type ElectricTask, type Expect, type LadderEl, type Par, type Ref, type Series } from "./electric-tasks";

export type Wire = { id: string; a: Ref; b: Ref; kind: WireKind };
export type Phase = "L1" | "L2" | "L3" | "PE";

/* ---------------- 단자 목록 ---------------- */

export function allRefs(task: ElectricTask): Ref[] {
  const refs: Ref[] = [];
  for (const device of task.devices) for (const pin of DEVICE_TYPES[device.type].pins) refs.push(`${device.id}.${pin.id}`);
  for (const tb of task.tbs) tb.links.forEach((_, i) => refs.push(`${tb.id}.${i + 1}`));
  return refs;
}

/** 바깥 기구 리드가 이어진 제어판 단자대 단자 */
export function externalRef(task: ElectricTask, dev: string, lead: string): Ref | undefined {
  for (const tb of task.tbs) {
    const index = tb.links.findIndex((link) => link?.dev === dev && link.lead === lead);
    if (index >= 0) return `${tb.id}.${index + 1}`;
  }
  return undefined;
}

export function tbLinkOf(task: ElectricTask, ref: Ref) {
  const [id, n] = ref.split(".");
  return task.tbs.find((tb) => tb.id === id)?.links[Number(n) - 1] ?? null;
}

/* ---------------- 단자대 번호 매기기 (제도) ---------------- */

/** 바깥 기구 리드 하나: "PB0.1", "SRC.L1" */
export const leadKey = (link: TbLink) => `${link.dev}.${link.lead}`;
export type TbAssignment = Record<string, Ref>;

/** 과제가 예시로 가진 단자 배정 (연습 모드의 "예시대로 채우기") */
export function exampleAssignment(task: ElectricTask): TbAssignment {
  const out: TbAssignment = {};
  for (const tb of task.tbs) tb.links.forEach((link, i) => { if (link) out[leadKey(link)] = `${tb.id}.${i + 1}`; });
  return out;
}

/** 배정해야 할 리드 목록 (바깥 기구 순서대로) */
export function leadsToAssign(task: ElectricTask): { key: string; dev: string; lead: string }[] {
  const keys = Object.keys(exampleAssignment(task));
  return task.externals.flatMap((ext) => keys.filter((key) => key.startsWith(`${ext.id}.`)).map((key) => ({ key, dev: ext.id, lead: key.slice(ext.id.length + 1) })));
}

export function assignmentComplete(task: ElectricTask, assign: TbAssignment) {
  const leads = leadsToAssign(task);
  const used = new Set<Ref>();
  for (const { key } of leads) { const ref = assign[key]; if (!ref || used.has(ref)) return false; used.add(ref); }
  return true;
}

/** 화면 표시용: 사용자가 배정한 대로 단자대 링크만 바꾼다 (배정이 덜 끝나도 됨) */
export function withDisplayTbs(task: ElectricTask, assign: TbAssignment): ElectricTask {
  const tbs = task.tbs.map((tb) => ({ ...tb, links: tb.links.map(() => null as TbLink | null) }));
  for (const tb of task.tbs) for (const link of tb.links) {
    if (!link) continue;
    const ref = assign[leadKey(link)];
    if (!ref) continue;
    const [id, n] = ref.split(".");
    const target = tbs.find((t) => t.id === id);
    if (target) target.links[Number(n) - 1] = link;
  }
  return { ...task, tbs };
}

/**
 * 사용자가 매긴 단자대 번호로 과제를 바꾼다: 단자대 링크와 시퀀스도·주회로의 단자 주소를 함께 옮긴다.
 * 배정이 끝난 경우에만 쓴다 (assignmentComplete).
 */
export function applyTbAssignment(task: ElectricTask, assign: TbAssignment): ElectricTask {
  const map = new Map<Ref, Ref>();
  for (const tb of task.tbs) tb.links.forEach((link, i) => { if (link && assign[leadKey(link)]) map.set(`${tb.id}.${i + 1}`, assign[leadKey(link)]); });
  const r = (ref: Ref) => map.get(ref) ?? ref;
  const series = (list: Series): Series => list.map((item) => (isPar(item) ? { par: item.par.map(series) } : { ...item, a: r(item.a), b: r(item.b) }));
  return {
    ...withDisplayTbs(task, assign),
    mainNets: task.mainNets.map((net) => ({ ...net, refs: net.refs.map(r) })),
    ladder: task.ladder.map((rung) => ({ ...rung, from: r(rung.from), to: r(rung.to), body: series(rung.body) })),
    nodes: Object.fromEntries(Object.entries(task.nodes).map(([name, refs]) => [name, refs.map(r)])),
  };
}

/* ---------------- 시퀀스도 핀 번호 (제도) ---------------- */

/** 핀 번호를 적어야 하는 기호 (제어판 기구 단자. 단자대로 들어오는 바깥 기구는 단자대 번호 매기기로 대신함) */
export function pinQuiz(task: ElectricTask) {
  return ladderElements(task).map(({ el, rung }, index) => ({ index, el, rung, device: !el.a.startsWith("TB") && !el.b.startsWith("TB") })).filter((item) => item.device);
}
export type PinAnswers = Record<number, [string, string]>;
export function pinCorrect(el: LadderEl, answer: [string, string] | undefined) {
  if (!answer) return false;
  const a = el.a.split(".")[1], b = el.b.split(".")[1];
  return (answer[0] === a && answer[1] === b) || (answer[0] === b && answer[1] === a);
}

/* ---------------- 유니온 파인드 ---------------- */

class Groups {
  private parent = new Map<string, string>();
  find(x: string): string {
    let p = this.parent.get(x) ?? x;
    if (p === x) return x;
    p = this.find(p);
    this.parent.set(x, p);
    return p;
  }
  join(a: string, b: string) { const ra = this.find(a), rb = this.find(b); if (ra !== rb) this.parent.set(ra, rb); }
}

/* ---------------- 정답 결선 ---------------- */

export type AnswerNet = { id: number; cls: WireKind; refs: Ref[] };

const isPar = (item: Series[number]): item is Par => "par" in item;

export function answerNets(task: ElectricTask): AnswerNet[] {
  const g = new Groups();
  const refs = new Set(allRefs(task));
  const node = (name: string) => (refs.has(name) ? name : `@${name}`);
  let anon = 0;
  const walk = (start: string, series: Series): string => {
    let cur = start;
    for (const item of series) {
      if (isPar(item)) {
        const join = `@par${anon++}`;
        for (const branch of item.par) g.join(walk(cur, branch), join);
        cur = join;
      } else {
        g.join(cur, item.a);
        cur = item.b;
      }
    }
    return cur;
  };
  for (const rung of task.ladder) g.join(walk(node(rung.from), rung.body), node(rung.to));
  for (const [name, list] of Object.entries(task.nodes)) for (const ref of list) g.join(node(name), ref);
  const cls = new Map<string, WireKind>();
  for (const net of task.mainNets) { for (const ref of net.refs) g.join(net.refs[0], ref); }
  for (const net of task.mainNets) cls.set(g.find(net.refs[0]), net.cls);
  const byRoot = new Map<string, Ref[]>();
  const used = new Set<Ref>([...task.mainNets.flatMap((net) => net.refs), ...task.ladder.flatMap((rung) => collect(rung.body)), ...Object.values(task.nodes).flat()]);
  for (const ref of used) { if (!refs.has(ref)) continue; const root = g.find(ref); byRoot.set(root, [...(byRoot.get(root) ?? []), ref]); }
  return Array.from(byRoot.entries()).filter(([, list]) => list.length > 1).map(([root, list], id) => ({ id, cls: cls.get(root) ?? "AUX", refs: list }));
}

function collect(series: Series): Ref[] {
  return series.flatMap((item) => (isPar(item) ? item.par.flatMap(collect) : [item.a, item.b]));
}

/** 정답 결선을 전선으로 이은 예시 (전선 묶음마다 단자를 차례로 이음, 단자당 최대 2가닥) */
export function answerWires(task: ElectricTask): Wire[] {
  const wires: Wire[] = [];
  for (const net of answerNets(task)) {
    for (let i = 1; i < net.refs.length; i++) wires.push({ id: `ans-${net.id}-${i}`, a: net.refs[i - 1], b: net.refs[i], kind: net.cls });
  }
  return wires;
}

/* ---------------- 회로 상태 ---------------- */

export type SimState = {
  mccb: boolean;
  fuse: boolean;
  ss: "A" | "M";
  level: boolean;
  pressed: Record<string, boolean>;
  tripped: boolean;
  /** 기구 id → 코일(전원) 여자 */
  coils: Record<string, boolean>;
  elapsed: Record<string, number>;
  flicker: Record<string, number>;
  /** 손으로 누른 전자접촉기·릴레이 (회로시험기 점검용) */
  manual: Record<string, boolean>;
  clock: number;
  fault: string | null;
};

export function createState(fuse = true): SimState {
  return { mccb: false, fuse, ss: "M", level: false, pressed: {}, tripped: false, coils: {}, elapsed: {}, flicker: {}, manual: {}, clock: 0, fault: null };
}

type Load = { owner: string; a: Ref; b: Ref; kind: "coil" | "power" | "lamp" | "buzzer" };
export type Snapshot = {
  loads: Record<string, boolean>;
  motors: Record<string, "stop" | "run" | "reverse" | "open-phase">;
  live: boolean;
  fault: string | null;
};

function elementClosed(task: ElectricTask, state: SimState, deviceId: string, el: Extract<DeviceElement, { kind: "contact" }>, fls: Record<string, boolean>, powered: boolean) {
  let actuated = false;
  switch (el.by) {
    case "coil": actuated = powered && !!state.coils[deviceId] || !!state.manual[deviceId]; break;
    case "delay": actuated = powered && !!state.coils[deviceId] && (state.elapsed[deviceId] ?? 0) >= task.timerSeconds; break;
    case "flicker": actuated = powered && !!state.coils[deviceId] && Math.floor((state.flicker[deviceId] ?? 0) / task.flickerSeconds) % 2 === 0; break;
    case "trip": actuated = state.tripped; break;
    case "handle": actuated = state.mccb; break;
    case "level": actuated = powered && !!fls[deviceId]; break;
    case "fuse": return state.fuse;
  }
  return el.no ? actuated : !actuated;
}

/** 전선·접점으로 이어진 단자 묶음 */
function conduct(task: ElectricTask, wires: Wire[], state: SimState, fls: Record<string, boolean>, powered: boolean) {
  const g = new Groups();
  for (const wire of wires) g.join(wire.a, wire.b);
  for (const device of task.devices) {
    for (const el of DEVICE_TYPES[device.type].elements) {
      if (el.kind === "bridge") g.join(`${device.id}.${el.a}`, `${device.id}.${el.b}`);
      else if (el.kind === "contact" && elementClosed(task, state, device.id, el, fls, powered)) g.join(`${device.id}.${el.a}`, `${device.id}.${el.b}`);
    }
  }
  for (const ext of task.externals) {
    const r = (lead: string) => externalRef(task, ext.id, lead);
    const link = (a?: Ref, b?: Ref) => { if (a && b) g.join(a, b); };
    if (ext.kind === "pb-no" && state.pressed[ext.id]) link(r("1"), r("2"));
    if (ext.kind === "pb-nc" && !state.pressed[ext.id]) link(r("1"), r("2"));
    if (ext.kind === "ss") link(r("C"), r(state.ss));
  }
  return g;
}

function loadsOf(task: ElectricTask): Load[] {
  const loads: Load[] = [];
  for (const device of task.devices) for (const el of DEVICE_TYPES[device.type].elements) {
    if (el.kind === "load") loads.push({ owner: device.id, a: `${device.id}.${el.a}`, b: `${device.id}.${el.b}`, kind: el.role });
  }
  for (const ext of task.externals) {
    if (ext.kind !== "lamp" && ext.kind !== "buzzer") continue;
    const a = externalRef(task, ext.id, "1"), b = externalRef(task, ext.id, "2");
    if (a && b) loads.push({ owner: ext.id, a, b, kind: ext.kind });
  }
  return loads;
}

function phasesOf(task: ElectricTask, g: Groups) {
  const phases = new Map<string, Set<Phase>>();
  for (const phase of ["L1", "L2", "L3", "PE"] as Phase[]) {
    const ref = externalRef(task, "SRC", phase);
    if (!ref) continue;
    const root = g.find(ref);
    phases.set(root, new Set([...(phases.get(root) ?? []), phase]));
  }
  return phases;
}

const PHASE_NAME: Record<Phase, string> = { L1: "L1", L2: "L2", L3: "L3", PE: "보호도체" };

/** 한 번 풀기: 현재 접점 상태에서 어떤 부하에 전압이 걸리는가 */
function evaluate(task: ElectricTask, wires: Wire[], state: SimState, fls: Record<string, boolean>) {
  const g = conduct(task, wires, state, fls, true);
  const phases = phasesOf(task, g);
  let short: string | null = null;
  for (const set of phases.values()) if (set.size > 1) short = `${Array.from(set, (p) => PHASE_NAME[p]).join("·")}이(가) 직접 이어져 단락`;
  const phaseAt = (ref: Ref): Phase | undefined => { const set = phases.get(g.find(ref)); return set && set.size === 1 ? Array.from(set)[0] : undefined; };
  const on = (a: Ref, b: Ref) => { const pa = phaseAt(a), pb = phaseAt(b); return !!pa && !!pb && pa !== pb && pa !== "PE" && pb !== "PE"; };
  const loads: Record<string, boolean> = {};
  for (const load of loadsOf(task)) loads[load.owner] = !short && on(load.a, load.b);
  const nextFls: Record<string, boolean> = {};
  for (const device of task.devices) {
    if (device.type !== "fls8") continue;
    const wired = ([["7", "E1"], ["8", "E2"], ["1", "E3"]] as const).every(([pin, lead]) => { const ref = externalRef(task, "EL", lead); return !!ref && g.find(ref) === g.find(`${device.id}.${pin}`); });
    nextFls[device.id] = !!loads[device.id] && state.level && wired;
  }
  const motors: Snapshot["motors"] = {};
  for (const ext of task.externals) {
    if (ext.kind !== "motor") continue;
    const ps = (["U", "V", "W"] as const).map((lead) => { const ref = externalRef(task, ext.id, lead); return ref ? phaseAt(ref) : undefined; });
    const live = ps.filter((p): p is Phase => !!p && p !== "PE");
    if (short || live.length === 0) motors[ext.id] = "stop";
    else if (new Set(live).size < 3) motors[ext.id] = "open-phase";
    else {
      const seq = ps.join(",");
      motors[ext.id] = ["L1,L2,L3", "L2,L3,L1", "L3,L1,L2"].includes(seq) ? "run" : "reverse";
    }
  }
  const fuseOut = task.nodes.R0?.[0];
  const live = !short && !!fuseOut && !!phaseAt(fuseOut);
  return { loads, motors, short, fls: nextFls, live };
}

/** 코일 상태가 더 바뀌지 않을 때까지 되풀이해 푼다 (자기유지·인터록) */
export function resolve(task: ElectricTask, wires: Wire[], state: SimState): Snapshot {
  let fls: Record<string, boolean> = {};
  let result = evaluate(task, wires, state, fls);
  for (let i = 0; i < 40; i++) {
    if (result.short) {
      state.fault = `${result.short}: 차단기가 떨어졌습니다`;
      state.mccb = false;
      state.coils = {};
      result = evaluate(task, wires, state, {});
      if (result.short) { state.fault = `${result.short} (차단기 앞쪽)`; return { loads: {}, motors: {}, live: false, fault: state.fault }; }
      continue;
    }
    const coils: Record<string, boolean> = {};
    for (const device of task.devices) if (DEVICE_TYPES[device.type].elements.some((el) => el.kind === "load")) coils[device.id] = !!result.loads[device.id];
    const same = Object.keys(coils).every((id) => !!state.coils[id] === coils[id]) && Object.keys(result.fls).every((id) => !!fls[id] === result.fls[id]);
    if (same) return { loads: result.loads, motors: result.motors, live: result.live, fault: state.fault };
    for (const [id, onNow] of Object.entries(coils)) {
      if (!onNow) { state.elapsed[id] = 0; state.flicker[id] = 0; }
    }
    state.coils = coils;
    fls = result.fls;
    result = evaluate(task, wires, state, fls);
  }
  state.fault = "코일이 계속 붙었다 떨어집니다 (채터링). 자기 b접점으로 코일을 끊는 결선이 있는지 보세요";
  return { loads: result.loads, motors: result.motors, live: result.live, fault: state.fault };
}

export function applyAction(task: ElectricTask, wires: Wire[], state: SimState, action: Action): Snapshot {
  if ("mccb" in action) { state.mccb = action.mccb; if (action.mccb) state.fault = null; }
  else if ("press" in action) state.pressed[action.press] = true;
  else if ("release" in action) state.pressed[action.release] = false;
  else if ("ss" in action) state.ss = action.ss;
  else if ("level" in action) state.level = action.level;
  else if ("reset" in action) state.tripped = false;
  else if ("overload" in action) {
    // EOCR은 전원이 들어와 있어야 과전류를 감지한다
    resolve(task, wires, state);
    if (state.coils.EOCR) state.tripped = true;
  }
  return resolve(task, wires, state);
}

export function tick(task: ElectricTask, wires: Wire[], state: SimState, dt: number): Snapshot {
  state.clock += dt;
  for (const device of task.devices) {
    if (!state.coils[device.id]) continue;
    if (device.type === "timer8") state.elapsed[device.id] = (state.elapsed[device.id] ?? 0) + dt;
    if (device.type === "fr8") state.flicker[device.id] = (state.flicker[device.id] ?? 0) + dt;
  }
  return resolve(task, wires, state);
}

/* ---------------- 동작 시험 ---------------- */

export type StepResult = { say: string; ok: boolean; mismatches: { key: string; expected: boolean | "blink"; actual: string }[]; fault: string | null };

export function indicator(snapshot: Snapshot, key: string) {
  if (key in snapshot.motors) return snapshot.motors[key] === "run";
  return !!snapshot.loads[key];
}

export function runScenario(task: ElectricTask, wires: Wire[], fuse = true): StepResult[] {
  const state = createState(fuse);
  let snap = resolve(task, wires, state);
  const results: StepResult[] = [];
  for (const step of task.scenario) {
    for (const action of step.act ?? []) snap = applyAction(task, wires, state, action);
    const seen: Record<string, Set<boolean>> = {};
    const record = () => { for (const key of Object.keys(step.expect)) (seen[key] ??= new Set()).add(indicator(snap, key)); };
    const wait = step.wait ?? 0.3;
    const dt = 0.05;
    for (let t = 0; t < wait - 1e-9; t += dt) { snap = tick(task, wires, state, dt); if (t > wait / 3) record(); }
    record();
    const mismatches: StepResult["mismatches"] = [];
    for (const [key, expected] of Object.entries(step.expect) as [string, Expect[string]][]) {
      if (expected === "blink") {
        if (!(seen[key]?.has(true) && seen[key]?.has(false))) mismatches.push({ key, expected, actual: seen[key]?.has(true) ? "계속 켜짐" : "꺼짐" });
      } else {
        const actual = indicator(snap, key);
        if (actual !== expected) mismatches.push({ key, expected, actual: describe(snap, key) });
      }
    }
    results.push({ say: step.say, ok: mismatches.length === 0 && !state.fault, mismatches, fault: state.fault });
    if (state.fault) break;
  }
  return results;
}

function describe(snapshot: Snapshot, key: string) {
  const motor = snapshot.motors[key];
  if (motor) return { stop: "정지", run: "운전", reverse: "역회전", "open-phase": "결상(2상만 걸림)" }[motor];
  return snapshot.loads[key] ? "켜짐" : "꺼짐";
}

/* ---------------- 회로시험기 ---------------- */

export type Meter = { result: "short" | "load" | "open"; text: string };

/** 전원을 넣지 않고 두 단자 사이 도통을 잰다. 누름버튼·셀렉터·접촉기 수동 조작 상태를 반영한다 */
export function meter(task: ElectricTask, wires: Wire[], state: SimState, a: Ref, b: Ref): Meter {
  const off: SimState = { ...state, coils: {}, elapsed: {}, flicker: {} };
  const g = conduct(task, wires, off, {}, false);
  if (g.find(a) === g.find(b)) return { result: "short", text: "도통 (0 Ω에 가까움)" };
  const ra = g.find(a), rb = g.find(b);
  for (const load of loadsOf(task)) {
    const la = g.find(load.a), lb = g.find(load.b);
    if ((la === ra && lb === rb) || (la === rb && lb === ra)) return { result: "load", text: `도통 (${load.owner} ${load.kind === "lamp" ? "램프" : load.kind === "buzzer" ? "부저" : load.kind === "power" ? "전원부" : "코일"} 저항이 읽힘)` };
  }
  return { result: "open", text: "단선 (∞ Ω)" };
}

/* ---------------- 실격 기준 판정 ---------------- */

/** 공개문제 실격 기준 15가지 (PASSMATE 문장). id는 lib/practical-guides.ts 전기기능사 항목과 같다 */
export const ELECTRIC_RULES: { id: string; text: string; auto: boolean; how?: string }[] = [
  { id: "diagram", text: "도면·배치도·시퀀스 동작 사항과 다르게 결선하거나 동작함 (전자접촉기·타이머·릴레이·누름버튼·램프 색 포함)", auto: true, how: "정답 결선과 비교하고 동작 시험을 돌려 봐요" },
  { id: "wire-spec", text: "주회로(갈색·흑색·회색)와 보조회로(황색) 전선의 굵기·색이 도면·유의사항과 다름", auto: true, how: "전선마다 쓰인 회로와 색을 비교해요" },
  { id: "via-tb", text: "제어판 밖으로 나가는 배선을 제어판 단자대를 거치지 않고 바로 이음", auto: false, how: "화면에서는 바깥 기구가 늘 단자대로만 들어와요" },
  { id: "no-power", text: "배선이나 배관·케이블 가공이 불량해 전기가 공급되지 않음", auto: true, how: "MCCB를 넣었을 때 퓨즈 2차 측까지 전원이 오는지 봐요" },
  { id: "unverifiable", text: "기구를 꽂을 수 없는 등 배선 상태 때문에 동작을 확인할 수 없음", auto: false },
  { id: "pe", text: "보호도체(접지)를 결선하지 않았거나 녹색-황색 2.5 mm²가 아님 (전동기로 나가는 쪽은 제외)", auto: true, how: "전원 PE에서 전동기 단자대 PE까지 이어졌는지 봐요" },
  { id: "cover", text: "컨트롤 박스 커버 등을 조립하지 않아 속이 보임", auto: false },
  { id: "tolerance", text: "배관·기구 배치가 ±50 mm를 넘는 곳이 3곳 이상이거나 ±100 mm를 넘는 곳이 1곳 이상", auto: false },
  { id: "connector", text: "컨트롤 박스·8각 박스·제어판과 전선관·케이블 접속부에 커넥터를 제대로 쓰지 않음 (빠뜨리거나 필요 없는 곳에 씀)", auto: false },
  { id: "saddle", text: "기구와 전선관·케이블이 만나는 곳 가까이(300 mm 이하)에 새들 고정을 빠뜨림", auto: false },
  { id: "rolled", text: "전선관이나 케이블을 말아서 배관함", auto: false },
  { id: "tb-order", text: "전원(L1·L2·L3·PE), 전동기(U·V·W·PE), 리밋스위치(LS1·LS2), 플로트리스(E1·E2·E3) 단자대 배치 순서가 다름", auto: true, how: "가로는 왼쪽부터, 세로는 위쪽부터 순서를 맞췄는지 봐요" },
  { id: "three-wires", text: "한 단자에 전선 3가닥 이상을 접속함", auto: true, how: "단자마다 전선 수를 세요" },
  { id: "between", text: "제어판 안에서 기구와 기구 사이로 수직 배선함", auto: false },
  { id: "kec", text: "전기설비기술기준·한국전기설비규정(KEC)대로 공사하지 않음", auto: false },
];

export type Finding = { rule: string; text: string; refs?: Ref[]; wireIds?: string[] };
export type Report = { findings: Finding[]; steps: StepResult[]; warnings: string[]; wireCount: number; netsDone: number; netsTotal: number };

export function refLabel(task: ElectricTask, ref: Ref) {
  const link = tbLinkOf(task, ref);
  if (link) {
    const ext = task.externals.find((e) => e.id === link.dev);
    const lead = link.dev === "SRC" ? link.lead : `${ext?.id ?? link.dev} ${link.lead}`;
    return `${ref.replace(".", "-")} (${lead})`;
  }
  const [devId, pin] = ref.split(".");
  const device = task.devices.find((d) => d.id === devId);
  const note = device ? DEVICE_TYPES[device.type].pins.find((p) => p.id === pin)?.note : undefined;
  return `${devId} ${pin}번${note ? ` (${note})` : ""}`;
}

const KIND_NAME: Record<WireKind, string> = { L1: "갈색 2.5 mm²", L2: "흑색 2.5 mm²", L3: "회색 2.5 mm²", PE: "녹색-황색 2.5 mm²", AUX: "황색 1.5 mm²" };

export function checkWiring(task: ElectricTask, wires: Wire[], opts: { fuse: boolean; tbOrder: Record<string, string[]> }): Report {
  const nets = answerNets(task);
  const netOf = new Map<Ref, AnswerNet>();
  for (const net of nets) for (const ref of net.refs) netOf.set(ref, net);
  const findings: Finding[] = [];
  const warnings: string[] = [];

  // 1) 전선 하나하나: 같은 정답 묶음 안의 단자를 이었는가, 색·굵기가 맞는가
  for (const wire of wires) {
    const na = netOf.get(wire.a), nb = netOf.get(wire.b);
    if (!na || !nb || na !== nb) {
      findings.push({ rule: "diagram", text: `도면에 없는 결선: ${refLabel(task, wire.a)} ↔ ${refLabel(task, wire.b)}`, wireIds: [wire.id], refs: [wire.a, wire.b] });
      continue;
    }
    if (wire.kind !== na.cls) {
      const rule = na.cls === "PE" || wire.kind === "PE" ? "pe" : "wire-spec";
      findings.push({ rule, text: `${refLabel(task, wire.a)} ↔ ${refLabel(task, wire.b)}: ${KIND_NAME[na.cls]}을(를) 써야 하는데 ${KIND_NAME[wire.kind]}을(를) 씀`, wireIds: [wire.id] });
    }
  }

  // 2) 한 단자 3가닥
  const count = new Map<Ref, number>();
  for (const wire of wires) for (const ref of [wire.a, wire.b]) count.set(ref, (count.get(ref) ?? 0) + 1);
  for (const [ref, n] of count) if (n >= 3) findings.push({ rule: "three-wires", text: `${refLabel(task, ref)}에 전선 ${n}가닥`, refs: [ref] });

  // 3) 빠진 결선: 정답 묶음마다 단자가 모두 이어졌는가 (기구 내부 연결 포함)
  let netsDone = 0;
  const bridges: [Ref, Ref][] = task.devices.flatMap((device) => DEVICE_TYPES[device.type].elements.filter((el) => el.kind === "bridge").map((el) => [`${device.id}.${el.a}`, `${device.id}.${el.b}`] as [Ref, Ref]));
  for (const net of nets) {
    const g = new Groups();
    const inNet = new Set(net.refs);
    for (const wire of wires) if (inNet.has(wire.a) && inNet.has(wire.b)) g.join(wire.a, wire.b);
    for (const [a, b] of bridges) if (inNet.has(a) && inNet.has(b)) g.join(a, b);
    const roots = new Map<string, Ref[]>();
    for (const ref of net.refs) roots.set(g.find(ref), [...(roots.get(g.find(ref)) ?? []), ref]);
    if (roots.size === 1) { netsDone++; continue; }
    const parts = Array.from(roots.values()).map((list) => list.map((ref) => refLabel(task, ref)).join(", "));
    findings.push({ rule: net.cls === "PE" ? "pe" : "diagram", text: `빠진 결선 (${KIND_NAME[net.cls]}): ${parts.join("  ⟷  ")}`, refs: net.refs });
  }

  // 4) 바깥 단자대 배치 순서
  for (const outer of task.outerTbs) {
    const answer = opts.tbOrder[outer.id] ?? [];
    if (outer.labels.some((label, i) => answer[i] !== label)) findings.push({ rule: "tb-order", text: `${outer.id} ${outer.name}: 왼쪽부터 ${outer.labels.join(", ")} 순서여야 함 (지금 ${answer.map((v) => v || "빈칸").join(", ")})` });
  }

  // 5) 동작 시험과 전원 공급
  if (!opts.fuse) warnings.push("퓨즈홀더에 퓨즈를 끼우지 않았어요. 유의사항에 따라 퓨즈를 끼워 두어야 해요");
  const probe = createState(true);
  const first = applyAction(task, wires, probe, { mccb: true });
  if (!first.live && !probe.fault) findings.push({ rule: "no-power", text: "MCCB를 넣어도 퓨즈 2차 측(보조회로)에 전원이 오지 않음" });
  const steps = runScenario(task, wires, true);
  for (const step of steps) {
    if (step.ok) continue;
    const detail = step.fault ?? step.mismatches.map((m) => `${m.key} ${m.expected === "blink" ? "깜빡임" : m.expected ? "동작" : "정지"} 기대 → ${m.actual}`).join(", ");
    findings.push({ rule: "diagram", text: `동작 시험 '${step.say}': ${detail}` });
    break;
  }
  return { findings, steps, warnings, wireCount: wires.length, netsDone, netsTotal: nets.length };
}

export function failedRules(report: Report) {
  return new Set(report.findings.map((finding) => finding.rule));
}
