/**
 * 지게차 코스운전 시뮬레이션 엔진 (화면과 분리된 순수 함수).
 * 2D 화면과 이후 3D 화면이 같은 엔진·판정을 쓴다. 단위: m, s, rad.
 * 실격 코드는 lib/practical-guides.ts 의 실격 기준 id와 같다.
 */
import {
  COURSE as C, DRUM, LINE_HALF, PALLET, REVERSE_LINE_HALF, REVERSE_LINE_Y, STD_PALLET, VEHICLE as V,
  courseSdf, inStartArea, inZone1, inZone2, regionOf, type Region, type Vec,
} from "./forklift-course";
import { ENGINE, liftSpeed, stepPowertrain, tiltSpeed, type Lever } from "./forklift-powertrain";

export type FaultCode =
  | "time-over" | "start-late" | "fork-drag-start" | "wrong-course" | "line-touch" | "fork-ground" | "reverse-line-miss"
  | "fork-high" | "drop" | "drum-fall" | "drum-touch" | "leave-empty" | "place-offset" | "push-offset" | "push-standard" | "shallow-insert";
/** 화면에서 판정하지 않는 공개문제 실격 기준: 엔진 정지(실장비 특성), 안전사고 우려(시험위원 판단) */
export const NOT_SIMULATED = ["engine-stall", "unsafe"] as const;

export type Phase = "ready" | "start" | "pickup" | "forward" | "unload" | "touch" | "repick" | "reverse" | "place" | "return" | "park" | "done";
export const PHASE_STEPS: { phase: Phase; step: number; title: string }[] = [
  { phase: "ready", step: 1, title: "출발" }, { phase: "start", step: 1, title: "출발" },
  { phase: "pickup", step: 2, title: "드럼통 위 파렛트 싣기" },
  { phase: "forward", step: 3, title: "전진 코스 주행" },
  { phase: "unload", step: 4, title: "표준 파렛트에 내리기" },
  { phase: "touch", step: 5, title: "후진선 터치" },
  { phase: "repick", step: 6, title: "다시 싣기" },
  { phase: "reverse", step: 7, title: "후진 코스 주행" },
  { phase: "place", step: 8, title: "드럼통 위에 내려놓기" },
  { phase: "return", step: 9, title: "주차구역으로 후진·포크 내리기" }, { phase: "park", step: 9, title: "주차구역으로 후진·포크 내리기" },
  { phase: "done", step: 9, title: "종료" },
];

export type Mode = "exam" | "practice";
export type Segment = "full" | "pickup" | "forward" | "unload" | "reverse" | "place";
export const SEGMENTS: { id: Segment; title: string }[] = [
  { id: "full", title: "처음부터 끝까지" },
  { id: "pickup", title: "드럼통 상차" },
  { id: "forward", title: "전진 코스" },
  { id: "unload", title: "하차·후진선·재상차" },
  { id: "reverse", title: "후진 코스" },
  { id: "place", title: "드럼통 하차·주차" },
];

/**
 * 운전자 입력. 페달은 밟은 정도(0~1), 레버는 전진 1·중립 0·후진 -1.
 * steer·lift·tilt 는 레버·핸들을 미는 방향(-1~1), fine 은 미세 조작(핸들·마스트 레버를 조금만 미는 효과).
 */
export type Input = {
  lever: Lever; accel: number; brake: number; inching: number; steer: number; lift: number; tilt: number; fine?: boolean;
  /** 핸들을 직접 돌리는 조작: 뒷바퀴 목표 각도(rad). 주면 steer(돌리는 방향) 대신 쓴다 */
  steerTarget?: number;
};
/** 핸들 한 바퀴(360°)에 뒷바퀴가 돌아가는 각도. 끝에서 끝까지 약 4바퀴 */
export const STEERING_RATIO = 10.4;
export const NO_INPUT: Input = { lever: 0, accel: 0, brake: 0, inching: 0, steer: 0, lift: 0, tilt: 0 };

type PalletWhere = "drum" | "std" | "carried" | "ground" | "fallen";
export type Pallet = { where: PalletWhere; x: number; y: number; angle: number; bottom: number };
export type Fault = { code: FaultCode; message: string; t: number; x: number; y: number };

export type SimState = {
  mode: Mode; segment: Segment; t: number;
  phase: Phase; signalAt: number | null; clockStart: number | null; clockEnd: number | null;
  x: number; y: number; psi: number; v: number; steer: number; h: number; tilt: number;
  rpm: number; lever: Lever; accel: number; brake: number; inching: number; clutch: number;
  pallet: Pallet; std: { x: number; y: number }; carryGap: number; carryLat: number;
  touched: boolean; gearDist: number; faults: Fault[]; ended: boolean; finished: boolean;
  trail: Vec[]; notes: string[]; contact: "none" | "tip" | "heel" | "flat";
};

const TIME_LIMIT = 240;
const START_LIMIT = 60;
const FAULT_TEXT: Record<FaultCode, string> = {
  "time-over": "시험 시간 4분 초과",
  "start-late": "출발 신호 뒤 1분 안에 출발선을 지나지 못함",
  "fork-drag-start": "포크가 바닥에 닿은 채로 출발선까지 감",
  "wrong-course": "요구사항·도면과 다른 코스로 주행",
  "line-touch": "바퀴가 코스선을 밟음",
  "fork-ground": "포크·파렛트가 바닥에 닿음",
  "reverse-line-miss": "후진선 밖의 바닥에 포크를 내림",
  "fork-high": "주행구간에서 포크가 50cm보다 높음",
  "drop": "화물·파렛트를 떨어뜨림",
  "drum-fall": "드럼통·파렛트를 넘어뜨리거나 부숨",
  "drum-touch": "포크·화물로 드럼통을 건드림",
  "leave-empty": "파렛트를 싣지 않고 작업구역을 벗어남",
  "place-offset": "표준 파렛트 위 어긋남 20cm 초과",
  "push-offset": "파렛트를 밀어 20cm 넘게 어긋남",
  "push-standard": "포크로 표준 파렛트를 밈",
  "shallow-insert": "포크를 20cm 넘게 덜 넣음",
};

const dirOf = (psi: number) => ({ x: Math.cos(psi), y: Math.sin(psi) });
const leftOf = (psi: number) => ({ x: -Math.sin(psi), y: Math.cos(psi) });
const at = (s: SimState, along: number, lat: number, psi = s.psi): Vec => {
  const u = dirOf(psi), n = leftOf(psi);
  return { x: s.x + u.x * along + n.x * lat, y: s.y + u.y * along + n.y * lat };
};
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

/** 바퀴 네 개의 윤곽 표본점 (뒷바퀴는 조향각만큼 돌아간다) */
export function tirePoints(s: SimState) {
  const out: { front: boolean; pts: Vec[] }[] = [];
  for (const side of [1, -1]) {
    for (const front of [true, false]) {
      const tire = front ? V.frontTire : V.rearTire;
      const cAlong = front ? 0 : -V.wheelbase, cLat = side * tire.lat;
      const ang = front ? s.psi : s.psi + s.steer;
      const center = at(s, cAlong, cLat);
      const u = dirOf(ang), n = leftOf(ang), pts: Vec[] = [];
      for (const fa of [-0.5, 0, 0.5]) for (const fl of [-0.5, 0.5]) pts.push({ x: center.x + u.x * fa * tire.len + n.x * fl * tire.wid, y: center.y + u.y * fa * tire.len + n.y * fl * tire.wid });
      pts.push({ x: center.x + u.x * 0.5 * tire.len, y: center.y + u.y * 0.5 * tire.len }, { x: center.x - u.x * 0.5 * tire.len, y: center.y - u.y * 0.5 * tire.len });
      out.push({ front, pts });
    }
  }
  return out;
}

/** 포크 날 두 개의 중심선 표본점과 각 점의 바닥 높이 */
export function forkPoints(s: SimState) {
  const blades: { pts: (Vec & { s: number; bottom: number })[] }[] = [];
  for (const side of [1, -1]) {
    const pts: (Vec & { s: number; bottom: number })[] = [];
    for (let i = 0; i <= 10; i++) {
      const along = (V.forkLen * i) / 10;
      for (const w of [-V.forkHalfWid, V.forkHalfWid]) {
        const p = at(s, V.a + along, side * V.forkLat + w);
        pts.push({ ...p, s: along, bottom: s.h - along * Math.sin(s.tilt) });
      }
    }
    blades.push({ pts });
  }
  return blades;
}
const tipBottom = (s: SimState) => s.h - V.forkLen * Math.sin(s.tilt);
export const forkLowest = (s: SimState) => Math.min(s.h, tipBottom(s));

function palletFrame(p: { x: number; y: number; angle: number }, q: Vec) {
  const dx = q.x - p.x, dy = q.y - p.y, c = Math.cos(p.angle), sn = Math.sin(p.angle);
  return { along: dx * c + dy * sn, lat: -dx * sn + dy * c };
}
const inSquare = (f: { along: number; lat: number }, half: number) => Math.abs(f.along) <= half && Math.abs(f.lat) <= half;

export function carriedPose(s: SimState) {
  const c = at(s, V.a + s.carryGap + PALLET.half, s.carryLat);
  return { x: c.x, y: c.y, angle: s.psi, bottom: s.h + V.forkThick - PALLET.pocketTop };
}

function startPose(segment: Segment): Partial<SimState> & { pallet: Pallet } {
  const drumPallet: Pallet = { where: "drum", x: DRUM.x, y: DRUM.y, angle: 0, bottom: DRUM.top };
  const carried: Pallet = { where: "carried", x: 0, y: 0, angle: 0, bottom: 0 };
  const y = C.baseH / 2;
  switch (segment) {
    case "pickup": return { phase: "pickup", x: 9.2, y, psi: 0, h: 0.25, pallet: drumPallet };
    case "forward": return { phase: "forward", x: 9.4, y, psi: 0, h: 0.25, pallet: carried };
    case "unload": return { phase: "unload", x: C.cx, y: C.cy + C.rInner + 0.4, psi: Math.PI / 2, h: 0.28, pallet: carried };
    case "reverse": return { phase: "reverse", x: C.cx, y: C.unloadLineY - 1.0, psi: Math.PI / 2, h: 0.28, pallet: carried, touched: true };
    case "place": return { phase: "place", x: 10.2, y, psi: 0, h: 0.3, pallet: carried, touched: true };
    default: return { phase: "ready", x: C.auxLineX - V.a - V.forkLen / 2, y, psi: 0, h: 0, pallet: drumPallet };
  }
}

export function createSim(mode: Mode, segment: Segment = "full"): SimState {
  const pose = startPose(segment);
  const s: SimState = {
    mode, segment, t: 0, phase: "ready", signalAt: null, clockStart: null, clockEnd: null,
    x: 0, y: 0, psi: 0, v: 0, steer: 0, h: 0, tilt: 0,
    rpm: ENGINE.idle, lever: 0, accel: 0, brake: 0, inching: 0, clutch: 0,
    std: { x: STD_PALLET.x, y: STD_PALLET.y }, carryGap: 0.02, carryLat: 0,
    touched: false, gearDist: 0, faults: [], ended: false, finished: false, trail: [], notes: [], contact: "none",
    ...pose,
  };
  if (s.pallet.where === "carried") s.pallet = { where: "carried", ...carriedPose(s) };
  if (segment !== "full") { s.signalAt = 0; s.clockStart = 0; }
  return s;
}

export function giveSignal(s: SimState) { if (s.phase === "ready") { s.phase = "start"; s.signalAt = s.t; } }

export function examClock(s: SimState) {
  if (s.clockStart === null) return 0;
  return (s.clockEnd ?? s.t) - s.clockStart;
}

function fault(s: SimState, code: FaultCode, where?: Vec) {
  const p = where ?? { x: s.x, y: s.y };
  const recent = s.faults.find((f) => f.code === code && (s.mode === "exam" || (s.t - f.t < 3 && Math.hypot(f.x - p.x, f.y - p.y) < 2)));
  if (recent) return;
  s.faults.push({ code, message: FAULT_TEXT[code], t: s.t, x: p.x, y: p.y });
  if (s.mode === "exam") s.ended = true;
}
export const faultText = (code: FaultCode) => FAULT_TEXT[code];

const FORBIDDEN: Partial<Record<Phase, Region[]>> = {
  forward: ["roadW", "ringW", "ringNW", "ringSW", "ringSE", "roadN"],
  unload: ["roadW", "ringW", "ringNW", "ringSW", "ringSE", "roadS", "roadE", "ringE", "center"],
  touch: ["roadW", "ringW", "ringNW", "ringSW", "ringSE", "roadS", "roadE", "ringE", "center"],
  repick: ["roadW", "ringW", "ringNW", "ringSW", "ringSE", "roadS", "roadE", "ringE", "center"],
  reverse: ["roadE", "ringE", "ringNE", "ringNW", "ringSE", "roadS"],
  place: ["roadN", "roadS", "roadE", "roadW", "center", "ringE", "ringW", "ringN", "ringNE", "ringNW", "ringSE", "ringSW", "stub"],
  return: ["roadN", "roadS", "roadE", "roadW", "center", "ringE", "ringW", "ringN", "ringNE", "ringNW", "ringSE", "ringSW", "stub"],
};
const COURSE_ROADS: Partial<Record<Phase, Region[]>> = {
  forward: ["roadS", "center", "roadE", "ringE", "ringNE"],
  reverse: ["roadN", "center", "roadW", "ringW", "ringSW"],
};

type Contact = { pallet: boolean; std: boolean; push: boolean; pocketOk: boolean };

/** 포크·캐리지와 놓여 있는 파렛트·표준 파렛트·드럼통의 접촉 */
function contacts(s: SimState): Contact {
  const out: Contact = { pallet: false, std: false, push: false, pocketOk: true };
  const blades = forkPoints(s);
  const resting = s.pallet.where === "drum" || s.pallet.where === "std" || s.pallet.where === "ground";
  let anyIn = 0;
  for (const blade of blades) {
    let bladeIn = false;
    for (const p of blade.pts) {
      if (resting) {
        const f = palletFrame(s.pallet, p);
        const top = p.bottom + V.forkThick;
        if (inSquare(f, PALLET.half) && top > s.pallet.bottom && p.bottom < s.pallet.bottom + PALLET.height) {
          bladeIn = true; out.pallet = true;
          const lat = Math.abs(f.lat);
          const lateralOk = lat >= PALLET.pocketIn && lat <= PALLET.pocketOut;
          const verticalOk = p.bottom >= s.pallet.bottom + PALLET.deck - 0.005 && top <= s.pallet.bottom + PALLET.pocketTop + 0.005;
          if (!lateralOk || !verticalOk) out.pocketOk = false;
        }
      }
      const fs = palletFrame({ ...s.std, angle: Math.PI / 2 }, p);
      if (inSquare(fs, STD_PALLET.half) && p.bottom < STD_PALLET.top) out.std = true;
    }
    if (bladeIn) anyIn++;
  }
  if (out.pallet && anyIn < 2) out.pocketOk = false;
  // 캐리지(포크 뿌리) 면이 파렛트 앞면에 닿으면 민다
  if (resting) {
    for (let i = -4; i <= 4; i++) {
      const f = palletFrame(s.pallet, at(s, V.a - 0.02, i * 0.1));
      if (inSquare(f, PALLET.half) && s.h < s.pallet.bottom + PALLET.height && s.h + 0.6 > s.pallet.bottom) out.push = true;
    }
  }
  if (s.pallet.where === "carried") {
    const cp = carriedPose(s);
    if (cp.bottom < STD_PALLET.top - 0.01) { // 위에서 내려놓는 순간은 밀기가 아니다
      for (const da of [-1, 0, 1]) for (const dl of [-1, 0, 1]) {
        const q = { x: cp.x + Math.cos(cp.angle) * da * PALLET.half - Math.sin(cp.angle) * dl * PALLET.half, y: cp.y + Math.sin(cp.angle) * da * PALLET.half + Math.cos(cp.angle) * dl * PALLET.half };
        if (inSquare(palletFrame({ ...s.std, angle: Math.PI / 2 }, q), STD_PALLET.half)) out.std = true;
      }
    }
  }
  return out;
}

function drumTouched(s: SimState) {
  for (const blade of forkPoints(s)) for (const p of blade.pts) {
    if (Math.hypot(p.x - DRUM.x, p.y - DRUM.y) < DRUM.r && p.bottom < DRUM.top) return true;
  }
  if (s.pallet.where === "carried") {
    const cp = carriedPose(s);
    if (cp.bottom < DRUM.top - 0.01) {
      const f = palletFrame(cp, DRUM);
      const nearA = clamp(f.along, -PALLET.half, PALLET.half), nearL = clamp(f.lat, -PALLET.half, PALLET.half);
      if (Math.hypot(f.along - nearA, f.lat - nearL) < DRUM.r) return true;
    }
  }
  return false;
}

function frontWheelOutside(s: SimState, inside: (p: Vec) => boolean) {
  return tirePoints(s).some((t) => t.front && t.pts.every((p) => !inside(p)));
}
const inAnyZone = (p: Vec) => inZone1(p) || inZone2(p) || inStartArea(p);

/** dt초 진행. 화면은 매 프레임 호출하고 내부에서 1/120초 단위로 나눈다. */
export function stepSim(s: SimState, input: Input, dt: number) {
  if (s.ended || s.finished) return s;
  let remaining = Math.min(dt, 0.1);
  while (remaining > 1e-6) { const h = Math.min(remaining, 1 / 120); substep(s, input, h); remaining -= h; if (s.ended || s.finished) break; }
  return s;
}

function substep(s: SimState, input: Input, dt: number) {
  s.t += dt;
  s.notes = [];
  const fine = input.fine ? 0.4 : 1;
  // 조향: 핸들은 손을 떼도 그 자리에 머문다 (실제 지게차처럼). 파워 스티어링이라 회전수와 무관하게 둔다
  if (input.steerTarget !== undefined) {
    // 유압 파워 스티어링: 핸들 각도를 목표로 뒷바퀴가 따라 돈다 (회전수가 낮으면 조금 느림)
    const rate = (1.1 + 0.9 * Math.min(1, s.rpm / ENGINE.max)) * dt;
    s.steer = clamp(s.steer + clamp(clamp(input.steerTarget, -V.maxSteer, V.maxSteer) - s.steer, -rate, rate), -V.maxSteer, V.maxSteer);
  } else {
    s.steer = clamp(s.steer + clamp(input.steer, -1, 1) * 1.4 * fine * dt, -V.maxSteer, V.maxSteer);
  }
  // 동력: 페달·레버 → 엔진 회전수 → 토크컨버터 → 속도. 출발 신호 전에는 주차 브레이크 상태
  const liftLever = clamp(input.lift, -1, 1) * fine, tiltLever = clamp(input.tilt, -1, 1) * fine;
  const liftValve = liftLever > 0 && s.h < V.maxLift ? liftLever : 0;
  const loadKg = s.pallet.where === "carried" ? 50 : 0; // 이동 파렛트 + 화물 30kg
  s.lever = input.lever; s.accel = clamp(input.accel, 0, 1); s.brake = clamp(input.brake, 0, 1); s.inching = clamp(input.inching, 0, 1);
  const power = stepPowertrain({ rpm: s.rpm, v: s.v }, { accel: s.accel, brake: s.brake, inching: s.inching, lever: s.lever }, liftValve, s.phase === "ready", dt, loadKg);
  s.rpm = power.rpm; s.v = power.v; s.clutch = power.clutch;
  // 마스트: 올림·틸트는 유압 펌프(회전수)에 비례, 내림은 자중
  const prevH = s.h;
  s.h = clamp(s.h + liftSpeed(s.rpm, liftLever) * dt, 0, V.maxLift);
  s.tilt = clamp(s.tilt + tiltSpeed(s.rpm, tiltLever) * dt, V.tiltBack, V.tiltForward);
  // 포크는 바닥을 뚫지 못한다
  if (forkLowest(s) < 0) s.h -= forkLowest(s);

  // 이동 (앞축 기준, 뒷바퀴 조향)
  const prev = { x: s.x, y: s.y, psi: s.psi };
  const u = dirOf(s.psi);
  s.x += u.x * s.v * dt; s.y += u.y * s.v * dt;
  s.psi += (-s.v * Math.tan(s.steer) / V.wheelbase) * dt;
  const moved = Math.hypot(s.x - prev.x, s.y - prev.y);

  // 파렛트와의 접촉
  let c = contacts(s);
  const resting = s.pallet.where === "drum" || s.pallet.where === "std" || s.pallet.where === "ground";
  if (resting && c.pallet && c.pocketOk && liftLever < 0 && s.h < prevH) {
    // 포크가 파렛트 바닥판에 얹히면 더 내려가지 않는다
    const floor = s.pallet.bottom + PALLET.deck;
    if (forkLowest(s) < floor) { s.h += floor - forkLowest(s); c = contacts(s); }
  }
  if (resting && ((c.pallet && !c.pocketOk) || c.push)) {
    if (Math.abs(s.v) > 0.6) fault(s, "drum-fall");
    const dx = s.x - prev.x, dy = s.y - prev.y;
    if (s.v > 0 && moved > 0) {
      s.pallet.x += dx; s.pallet.y += dy;
      s.notes.push("파렛트를 밀고 있어요");
      if (s.pallet.where === "drum" && Math.hypot(s.pallet.x - DRUM.x, s.pallet.y - DRUM.y) > 0.45) { s.pallet.where = "fallen"; s.pallet.bottom = 0; fault(s, "drop"); }
      if (s.pallet.where === "std" && (Math.abs(s.pallet.x - s.std.x) > 0.2 || Math.abs(s.pallet.y - s.std.y) > 0.2)) fault(s, "push-offset");
    } else if (c.pallet && !c.pocketOk) {
      s.notes.push("포크가 파렛트 구멍에 맞지 않아요");
    }
  }
  if (c.std) { fault(s, "push-standard"); const dx = s.x - prev.x, dy = s.y - prev.y; if (s.v > 0) { s.std.x += dx; s.std.y += dy; if (s.pallet.where === "std") { s.pallet.x += dx; s.pallet.y += dy; } } }
  if (drumTouched(s)) fault(s, "drum-touch");

  // 싣기
  if (resting && c.pallet && c.pocketOk && s.h + V.forkThick >= s.pallet.bottom + PALLET.pocketTop - 0.002 && s.h > prevH) {
    const rel = { x: s.pallet.x - s.x, y: s.pallet.y - s.y };
    const along = rel.x * u.x + rel.y * u.y;
    const n = leftOf(s.psi);
    s.carryGap = Math.max(0, along - PALLET.half - V.a);
    s.carryLat = rel.x * n.x + rel.y * n.y;
    if (s.carryGap > 0.2) fault(s, "shallow-insert");
    s.pallet = { where: "carried", ...carriedPose(s) };
    onPickup(s);
  }
  // 내려놓기
  if (s.pallet.where === "carried") {
    const cp = carriedPose(s);
    s.pallet = { where: "carried", ...cp };
    const onDrum = Math.hypot(cp.x - DRUM.x, cp.y - DRUM.y) < PALLET.half + DRUM.r;
    const fStd = palletFrame({ ...s.std, angle: Math.PI / 2 }, cp);
    const onStd = Math.abs(fStd.along) < PALLET.half * 2 && Math.abs(fStd.lat) < PALLET.half * 2;
    const support = onDrum ? DRUM.top : onStd ? STD_PALLET.top : 0;
    if (cp.bottom <= support + 0.0005 && s.h < prevH) release(s, cp, onDrum ? "drum" : onStd ? "std" : "ground", fStd);
  }

  // 바닥 접촉
  const lowest = forkLowest(s);
  s.contact = lowest > 0.002 ? "none" : s.tilt > 0.005 ? "tip" : s.tilt < -0.005 ? "heel" : "flat";
  if (s.contact !== "none") groundContact(s);

  // 바퀴와 코스선
  const tires = tirePoints(s);
  for (const tire of tires) {
    const hit = tire.pts.find((p) => courseSdf(p) < LINE_HALF);
    if (hit) { fault(s, "line-touch", hit); break; }
    // 출발선·도착선은 화물을 실었을 때만 터치 판정
    if (s.pallet.where === "carried" && tire.pts.every((p) => p.y <= C.baseH)) {
      const xs = tire.pts.map((p) => p.x);
      if (Math.min(...xs) <= C.startLineX + LINE_HALF && Math.max(...xs) >= C.startLineX - LINE_HALF) { fault(s, "line-touch", tire.pts[2]); break; }
    }
  }

  // 출발·시간
  if (s.phase === "start") {
    if (s.signalAt !== null && s.t - s.signalAt > START_LIMIT) fault(s, "start-late");
    if (s.x >= C.startLineX) { s.clockStart = s.t; s.phase = "pickup"; }
  }
  if (s.phase === "start" || s.phase === "ready") {
    const tip = at(s, V.a + V.forkLen, 0);
    if (s.phase === "start" && lowest <= 0.002 && tip.x >= C.startLineX) fault(s, "fork-drag-start");
  }
  if (s.segment === "full" && s.clockStart !== null && s.clockEnd === null && s.t - s.clockStart > TIME_LIMIT) fault(s, "time-over");

  // 작업구역 이탈
  if (s.phase === "pickup" && s.pallet.where !== "carried" && frontWheelOutside(s, inZone1)) fault(s, "leave-empty");
  if ((s.phase === "touch" || s.phase === "repick") && s.pallet.where !== "carried") {
    const tips = [at(s, V.a + V.forkLen, V.forkLat), at(s, V.a + V.forkLen, -V.forkLat)];
    if (tips.every((p) => p.y < REVERSE_LINE_Y - REVERSE_LINE_HALF - 0.15)) fault(s, "leave-empty");
  }

  // 조작 코칭
  if (s.phase !== "ready") {
    if (s.lever === 0 && s.accel > 0.3) s.notes.push("레버가 중립(N)이라 차가 움직이지 않아요");
    else if (liftLever > 0 && s.rpm < 1100 && Math.abs(s.v) < 0.05) s.notes.push("인칭 페달로 차를 세운 채 가속하면 포크가 빨리 올라가요");
    else if (s.lever !== 0 && Math.sign(s.v) === -s.lever && Math.abs(s.v) > 0.3) s.notes.push("움직이는 중에 레버 방향을 바꿨어요. 먼저 멈추세요");
  } else if (s.accel > 0.2 || s.lever !== 0) s.notes.push("출발 신호 전에는 주차 상태예요");

  // 주행구간: 포크 높이
  const inDrive = frontWheelOutside(s, inAnyZone);
  if (inDrive && s.h > 0.5) fault(s, "fork-high");
  if (inDrive && Math.abs(s.v) > 0.15 && (s.h < 0.18 || s.h > 0.32)) s.notes.push("이동할 때 포크는 20~30cm로");

  // 코스 순서
  const center = at(s, -V.wheelbase / 2, 0);
  const region = regionOf(center);
  if (FORBIDDEN[s.phase]?.includes(region)) fault(s, "wrong-course", center);
  if (COURSE_ROADS[s.phase]?.includes(region)) {
    const wrongGear = s.phase === "forward" ? s.v < -0.05 : s.v > 0.05;
    if (wrongGear) { s.gearDist += moved; if (s.gearDist > 2) fault(s, "wrong-course", center); }
  }
  if (s.phase === "forward" && inZone2({ x: s.x, y: s.y })) { s.phase = "unload"; s.gearDist = 0; }
  if (s.phase === "reverse" && s.y < C.baseH) { s.phase = "place"; s.gearDist = 0; }
  if (s.phase === "return" && s.clockEnd === null && s.x < C.startLineX) { s.clockEnd = s.t; s.phase = "park"; }

  if (s.trail.length === 0 || Math.hypot(s.trail[s.trail.length - 1].x - s.x, s.trail[s.trail.length - 1].y - s.y) > 0.25) {
    s.trail.push({ x: s.x, y: s.y });
    if (s.trail.length > 1500) s.trail.shift();
  }
}

function onPickup(s: SimState) {
  if (s.phase === "pickup") { s.phase = "forward"; s.gearDist = 0; }
  else if (s.phase === "touch") { fault(s, "wrong-course"); s.phase = "reverse"; s.gearDist = 0; }
  else if (s.phase === "repick") { s.phase = "reverse"; s.gearDist = 0; }
}

function release(s: SimState, cp: ReturnType<typeof carriedPose>, onto: "drum" | "std" | "ground", fStd: { along: number; lat: number }) {
  if (onto === "drum") {
    const off = Math.hypot(cp.x - DRUM.x, cp.y - DRUM.y);
    s.pallet = { where: off > DRUM.r + 0.25 ? "fallen" : "drum", x: cp.x, y: cp.y, angle: cp.angle, bottom: off > DRUM.r + 0.25 ? 0 : DRUM.top };
    if (s.pallet.where === "fallen") fault(s, "drop");
    else if (s.phase === "place") s.phase = "return";
    return;
  }
  if (onto === "std") {
    if (Math.abs(fStd.along) > PALLET.half || Math.abs(fStd.lat) > PALLET.half) {
      s.pallet = { where: "fallen", x: cp.x, y: cp.y, angle: cp.angle, bottom: 0 }; fault(s, "drop"); return;
    }
    s.pallet = { where: "std", x: cp.x, y: cp.y, angle: cp.angle, bottom: STD_PALLET.top };
    if (Math.abs(fStd.along) > 0.2 || Math.abs(fStd.lat) > 0.2) fault(s, "place-offset");
    if (s.phase === "unload") s.phase = "touch";
    return;
  }
  s.pallet = { where: "ground", x: cp.x, y: cp.y, angle: cp.angle, bottom: 0 };
  if (!inStartArea({ x: s.x, y: s.y })) fault(s, "fork-ground");
}

function groundContact(s: SimState) {
  const front = { x: s.x, y: s.y };
  if (s.phase === "touch") {
    const tips = [at(s, V.a + V.forkLen, V.forkLat), at(s, V.a + V.forkLen, -V.forkLat)];
    const onLine = tips.every((p) => Math.abs(p.y - REVERSE_LINE_Y) <= REVERSE_LINE_HALF + 0.04 && Math.abs(p.x - C.cx) <= C.roadHalf + 0.1);
    if (s.contact === "tip" && onLine) { s.touched = true; s.phase = "repick"; return; }
    fault(s, "reverse-line-miss", tips[0]);
    return;
  }
  if (s.phase === "repick" && s.contact === "tip") {
    const tips = [at(s, V.a + V.forkLen, V.forkLat), at(s, V.a + V.forkLen, -V.forkLat)];
    if (tips.every((p) => Math.abs(p.y - REVERSE_LINE_Y) <= REVERSE_LINE_HALF + 0.04)) return; // 터치 상태 유지
  }
  if (s.phase === "park") {
    const heel = at(s, V.a, 0), tip = at(s, V.a + V.forkLen, 0);
    if (Math.min(heel.x, tip.x) <= C.auxLineX && Math.max(heel.x, tip.x) >= C.auxLineX && inStartArea(front)) { s.finished = true; s.phase = "done"; }
    return;
  }
  if (inStartArea(front) && (s.phase === "ready" || s.phase === "start" || s.phase === "return")) return;
  fault(s, "fork-ground", at(s, V.a + V.forkLen / 2, 0));
}

export function stepIndex(phase: Phase) { return PHASE_STEPS.find((p) => p.phase === phase)!.step; }

export function coachText(s: SimState): string {
  const hole = (bottom: number) => `${Math.round((bottom + PALLET.deck) * 100)}~${Math.round((bottom + PALLET.pocketTop - V.forkThick) * 100)}cm`;
  switch (s.phase) {
    case "ready": return "출발 신호를 누르세요. 신호 뒤 1분 안에 출발선을 지나야 해요";
    case "start": return "레버를 F(전진)에 넣고 포크를 20~30cm 올린 뒤, 가속 페달을 살짝 밟아 출발선을 지나세요";
    case "pickup": return s.pallet.where === "drum" ? `포크를 구멍 높이(${hole(DRUM.top)})에 맞추고 드럼통 쪽으로 곧게 가서, 끝까지 넣은 뒤 들어 올리세요. 인칭 페달을 밟고 가속하면 포크가 빨리 올라가요` : "파렛트를 실었어요";
    case "forward": return "레버 R로 조금 후진해 포크를 20~30cm로 내리고, 레버 F로 전진 코스(위 → 오른쪽 → 원형 오른쪽 위)를 가세요";
    case "unload": return "표준 파렛트 위로 들어가 천천히 내리세요. 어긋남은 20cm 이내";
    case "touch": return "레버 R로 후진하며 마스트를 앞으로 기울이고, 포크 끝만 후진선에 닿게 내리세요";
    case "repick": return `다시 전진해 포크를 구멍 높이(${hole(STD_PALLET.top)})로 넣고 들어 올리세요`;
    case "reverse": return "포크를 20~30cm로 맞추고 레버 R로 후진 코스(아래 → 왼쪽 → 원형 왼쪽 아래)를 따라 작업구역①까지 가세요";
    case "place": return `드럼통을 향해 포크 높이를 드럼통보다 높게(${Math.round((DRUM.top + 0.12) * 100)}cm 이상) 맞추고 파렛트를 내려놓으세요`;
    case "return": return "레버 R로 포크를 빼고 높이를 맞춘 뒤, 후진해 도착선을 지나세요";
    case "park": return "주차구역에서 포크를 주차보조선 위에 내려놓으면 끝나요";
    case "done": return "종료했어요";
  }
}
