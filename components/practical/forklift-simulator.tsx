"use client";

import { notePracticalWrite } from "@/lib/practical/record-events";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { ASSUMED, DRUM, PALLET, STD_PALLET, VEHICLE as V } from "@/lib/practical/forklift-course";
import {
  NOT_SIMULATED, NO_INPUT, PHASE_STEPS, SEGMENTS, coachText, createSim, examClock, faultText, giveSignal, stepIndex, stepSim,
  type Fault, type FaultCode, type Input, type Mode, type Phase, type Segment, type SimState,
} from "@/lib/practical/forklift-sim";
import { DRIVE, ENGINE, type Lever } from "@/lib/practical/forklift-powertrain";
import { drawScene, fitView, focusView } from "./forklift-draw";

const RUNS_KEY = "passmate:practical:forklift:runs";
export type RunRecord = { at: string; mode: Mode; segment: Segment; clock: number; finished: boolean; faults: string[] };
export function readRuns(): RunRecord[] {
  try { const raw = window.localStorage.getItem(RUNS_KEY); const parsed: unknown = raw ? JSON.parse(raw) : []; return Array.isArray(parsed) ? (parsed as RunRecord[]).slice(0, 30) : []; } catch { return []; }
}
export function saveRun(run: RunRecord) {
  try { window.localStorage.setItem(RUNS_KEY, JSON.stringify([run, ...readRuns()].slice(0, 30))); notePracticalWrite(); } catch { /* 저장이 막혀도 결과 화면은 보인다 */ }
}

export const fmt = (sec: number) => `${Math.floor(Math.max(0, sec) / 60)}:${String(Math.floor(Math.max(0, sec) % 60)).padStart(2, "0")}`;
const cm = (m: number) => `${Math.round(m * 100)}cm`;

export type Hud = {
  phase: Phase; step: number; clock: number; signalLeft: number | null; h: number; tip: number; tilt: number; steer: number; v: number;
  rpm: number; lever: Lever; accel: number; brake: number; inching: number; clutch: number;
  faults: Fault[]; notes: string[]; coach: string; ended: boolean; finished: boolean; carried: boolean; contact: SimState["contact"];
};
export function snapshot(s: SimState): Hud {
  return {
    phase: s.phase, step: stepIndex(s.phase), clock: examClock(s), signalLeft: s.phase === "start" && s.signalAt !== null ? 60 - (s.t - s.signalAt) : null,
    h: s.h, tip: s.h - V.forkLen * Math.sin(s.tilt), tilt: s.tilt, steer: s.steer, v: s.v,
    rpm: s.rpm, lever: s.lever, accel: s.accel, brake: s.brake, inching: s.inching, clutch: s.clutch, faults: [...s.faults], notes: [...s.notes], coach: coachText(s),
    ended: s.ended, finished: s.finished, carried: s.pallet.where === "carried", contact: s.contact,
  };
}

const KEYMAP: Record<string, string> = {
  ArrowUp: "accel", ArrowDown: "brake", Space: "inching", ArrowLeft: "left", ArrowRight: "right", KeyW: "up", KeyS: "down", KeyQ: "tiltF", KeyE: "tiltB",
  ShiftLeft: "fine", ShiftRight: "fine", KeyC: "center",
};
const LEVER_KEYS: Record<string, Lever> = { KeyF: 1, KeyN: 0, KeyR: -1 };
/** 키보드·화면 버튼은 아날로그가 아니라서, 누르고 있는 동안 페달이 점점 깊이 밟히고 떼면 돌아온다 (초당 변화량) */
export const PEDAL_RAMP = { accel: { up: 1.1, down: 2.5 }, brake: { up: 3, down: 4 }, inching: { up: 2.2, down: 3 } } as const;
type Pedals = { accel: number; brake: number; inching: number };

/** 엔진 회전계 (0~3,000rpm) */
function Tachometer({ rpm }: { rpm: number }) {
  const max = 3000, cx = 50, cy = 50, r = 40;
  const at = (value: number, radius = r) => { const a = Math.PI - (Math.min(max, Math.max(0, value)) / max) * Math.PI; return { x: cx + radius * Math.cos(a), y: cy - radius * Math.sin(a) }; };
  const arc = (from: number, to: number) => { const a = at(from), b = at(to); return `M ${a.x.toFixed(2)} ${a.y.toFixed(2)} A ${r} ${r} 0 0 1 ${b.x.toFixed(2)} ${b.y.toFixed(2)}`; };
  const needle = at(rpm, r - 4);
  return <svg className="fsim-tach" viewBox="0 0 100 56" role="img" aria-label={`엔진 회전수 ${Math.round(rpm)}rpm`}>
    <path d={arc(0, max)} className="fsim-tach__track" />
    <path d={arc(ENGINE.max + 100, max)} className="fsim-tach__red" />
    <path d={arc(0, Math.max(1, rpm))} className="fsim-tach__fill" />
    {[0, 1000, 2000, 3000].map((v) => { const t = at(v, r - 12); return <text key={v} x={t.x} y={t.y + 3} className="fsim-tach__tick">{v / 1000}</text>; })}
    <line x1={cx} y1={cy} x2={needle.x} y2={needle.y} className="fsim-tach__needle" />
    <text x={cx} y={cy - 14} className="fsim-tach__value">{Math.round(rpm / 10) * 10}</text>
    <text x={cx} y={cy - 4} className="fsim-tach__unit">rpm</text>
  </svg>;
}

export function Dashboard({ hud }: { hud: Hud }) {
  const declutched = hud.lever !== 0 && hud.clutch < 0.05;
  const bars: [string, number][] = [["인칭", hud.inching], ["브레이크", hud.brake], ["가속", hud.accel]];
  return <div className="fsim-dash" aria-label="계기판">
    <div className="fsim-dash__tach"><Tachometer rpm={hud.rpm} /></div>
    <div className="fsim-dash__speed"><strong>{(Math.abs(hud.v) * 3.6).toFixed(1)}</strong><span>km/h{hud.v < -0.02 ? " 후진" : hud.v > 0.02 ? " 전진" : ""}</span></div>
    <div className="fsim-dash__lever" aria-label={`전후진 레버 ${hud.lever === 1 ? "전진" : hud.lever === -1 ? "후진" : "중립"}`}>{([1, 0, -1] as const).map((l) => <b key={l} className={hud.lever === l ? "is-on" : ""}>{l === 1 ? "F" : l === 0 ? "N" : "R"}</b>)}</div>
    <div className="fsim-dash__pedals">
      {bars.map(([label, level]) => <span key={label} className="fsim-pedalbar"><span className="fsim-pedalbar__track"><i style={{ height: `${level * 100}%` }} />{label === "인칭" && <em style={{ bottom: `${DRIVE.inchClutchEnd * 100}%` }} />}</span><small>{label}</small></span>)}
      <small className={`fsim-dash__clutch${declutched ? " is-off" : ""}`}>{hud.lever === 0 ? "중립" : declutched ? "구동 끊김" : hud.clutch < 0.95 ? "반클러치" : "구동 연결"}</small>
    </div>
  </div>;
}

function targetBand(s: Hud): { lo: number; hi: number; label: string } | null {
  if (s.phase === "pickup" && !s.carried) return { lo: DRUM.top + PALLET.deck, hi: DRUM.top + PALLET.pocketTop - V.forkThick, label: "구멍" };
  if (s.phase === "repick") return { lo: STD_PALLET.top + PALLET.deck, hi: STD_PALLET.top + PALLET.pocketTop - V.forkThick, label: "구멍" };
  if (s.phase === "place" && s.carried) return { lo: DRUM.top + PALLET.pocketTop - V.forkThick + 0.02, hi: 1.3, label: "드럼 위" };
  return null;
}

export function HeightGauge({ hud }: { hud: Hud }) {
  const max = 1.3, pct = (m: number) => `${(1 - Math.min(max, Math.max(0, m)) / max) * 100}%`;
  const band = targetBand(hud);
  return <div className="fsim-gauge" aria-label={`포크 높이 ${cm(hud.h)}`}>
    <div className="fsim-gauge__track">
      <span className="fsim-gauge__band" style={{ top: pct(0.3), bottom: `${(0.2 / max) * 100}%` }} title="이동 20~30cm" />
      <span className="fsim-gauge__limit" style={{ top: pct(0.5) }} />
      {band && <span className="fsim-gauge__target" style={{ top: pct(band.hi), bottom: `${(Math.min(max, band.lo) / max) * 100}%` }} />}
      <span className="fsim-gauge__mark" style={{ top: pct(hud.h) }} />
      {Math.abs(hud.tip - hud.h) > 0.01 && <span className="fsim-gauge__tip" style={{ top: pct(hud.tip) }} />}
    </div>
    <div className="fsim-gauge__labels"><span style={{ top: pct(0.5) }}>50</span><span style={{ top: pct(0.25) }}>20~30</span>{band && <span className="is-target" style={{ top: pct((band.lo + Math.min(band.hi, max)) / 2) }}>{band.label}</span>}</div>
  </div>;
}

function HoldButton({ id, label, held, className = "", aria, level }: { id: string; label: string; held: React.MutableRefObject<Set<string>>; className?: string; aria?: string; level?: number }) {
  const [on, setOn] = useState(false);
  const press = (e: React.PointerEvent) => { e.preventDefault(); (e.target as HTMLElement).setPointerCapture?.(e.pointerId); held.current.add(id); setOn(true); };
  const release = () => { held.current.delete(id); setOn(false); };
  return <button type="button" className={`fsim-btn ${className}${on ? " is-on" : ""}`} style={level !== undefined ? ({ "--level": level } as React.CSSProperties) : undefined} aria-label={aria ?? label} onPointerDown={press} onPointerUp={release} onPointerCancel={release} onPointerLeave={release} onContextMenu={(e) => e.preventDefault()}>{label}</button>;
}

export function ForkliftSimulator({ backHref, initialMode = "practice", initialSegment = "full", setupExtra }: { backHref: string; initialMode?: Mode; initialSegment?: Segment; setupExtra?: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [segment, setSegment] = useState<Segment>(initialMode === "exam" ? "full" : initialSegment);
  const [showRoute, setShowRoute] = useState(true);
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);
  const [fine, setFine] = useState(false);
  const [hud, setHud] = useState<Hud | null>(null);
  const [runs, setRuns] = useState<RunRecord[]>([]);
  const simRef = useRef<SimState | null>(null);
  const held = useRef(new Set<string>());
  const pausedRef = useRef(false);
  const fineRef = useRef(false);
  const centering = useRef(false);
  const pedals = useRef<Pedals>({ accel: 0, brake: 0, inching: 0 });
  const leverRef = useRef<Lever>(0);
  const [lever, setLeverState] = useState<Lever>(0);
  const setLever = useCallback((l: Lever) => { leverRef.current = l; setLeverState(l); }, []);
  const mainRef = useRef<HTMLCanvasElement>(null);
  const insetRef = useRef<HTMLCanvasElement>(null);
  const routeRef = useRef(showRoute);

  useEffect(() => { setRuns(readRuns()); }, []);
  useEffect(() => { pausedRef.current = paused; }, [paused]);
  useEffect(() => { fineRef.current = fine; }, [fine]);
  useEffect(() => { routeRef.current = showRoute; }, [showRoute]);

  const readInput = useCallback((): Input => {
    const k = held.current, s = simRef.current;
    if (k.has("center")) centering.current = true;
    let steer = (k.has("right") ? 1 : 0) - (k.has("left") ? 1 : 0);
    if (steer !== 0) centering.current = false;
    if (centering.current && s) { if (Math.abs(s.steer) < 0.02) { s.steer = 0; centering.current = false; } else steer = -Math.sign(s.steer); }
    return { ...NO_INPUT, lever: leverRef.current, ...pedals.current, steer, lift: k.has("up") ? 1 : k.has("down") ? -1 : 0, tilt: k.has("tiltF") ? 1 : k.has("tiltB") ? -1 : 0, fine: fineRef.current || k.has("fine") };
  }, []);

  const draw = useCallback(() => {
    const s = simRef.current; if (!s) return;
    for (const [canvas, inset] of [[mainRef.current, false], [insetRef.current, true]] as const) {
      if (!canvas) continue;
      const dpr = Math.min(2, window.devicePixelRatio || 1), w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) continue;
      if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
      const ctx = canvas.getContext("2d"); if (!ctx) continue;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (inset) {
        const c = { x: s.x + Math.cos(s.psi) * 1.1, y: s.y + Math.sin(s.psi) * 1.1 };
        drawScene(ctx, w, h, focusView(w, h, c, 5), s, { route: false, trail: false, detail: false });
      } else {
        drawScene(ctx, w, h, fitView(w, h), s, { route: routeRef.current && s.mode === "practice", trail: s.mode === "practice" || s.ended || s.finished, detail: true });
      }
    }
  }, []);

  // 시뮬레이션 루프
  useEffect(() => {
    if (!running) return;
    let raf = 0, last = performance.now(), lastHud = 0, saved = false;
    const frame = (now: number) => {
      const s = simRef.current; if (!s) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (!pausedRef.current) {
        const k = held.current, fineNow = fineRef.current || k.has("fine");
        for (const key of ["accel", "brake", "inching"] as const) {
          const target = k.has(key) ? (key === "accel" && fineNow ? 0.4 : 1) : 0, cur = pedals.current[key], ramp = PEDAL_RAMP[key];
          pedals.current[key] = cur < target ? Math.min(target, cur + ramp.up * dt) : Math.max(target, cur - ramp.down * dt);
        }
        stepSim(s, readInput(), dt);
      }
      draw();
      const over = s.ended || s.finished;
      if (now - lastHud > 90 || over) { lastHud = now; setHud(snapshot(s)); }
      if (over && !saved) {
        saved = true;
        saveRun({ at: new Date().toISOString(), mode: s.mode, segment: s.segment, clock: examClock(s), finished: s.finished, faults: s.faults.map((f) => f.code) });
        setRuns(readRuns());
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [running, draw, readInput]);

  // 키보드
  useEffect(() => {
    if (!running) return;
    const down = (e: KeyboardEvent) => {
      if (e.code === "Space" && simRef.current?.phase === "ready") { e.preventDefault(); giveSignal(simRef.current); return; }
      if (e.code === "KeyP" || e.code === "Escape") { setPaused((p) => !p); return; }
      if (e.code in LEVER_KEYS) { e.preventDefault(); setLever(LEVER_KEYS[e.code]); return; }
      const id = KEYMAP[e.code]; if (!id) return;
      e.preventDefault(); held.current.add(id);
    };
    const up = (e: KeyboardEvent) => { const id = KEYMAP[e.code]; if (id) held.current.delete(id); };
    // 창을 벗어나거나 탭이 가려지면 누르고 있던 조작을 모두 놓는다
    const blur = () => held.current.clear();
    const hidden = () => { if (document.hidden) { held.current.clear(); setPaused(true); } };
    window.addEventListener("keydown", down); window.addEventListener("keyup", up); window.addEventListener("blur", blur); document.addEventListener("visibilitychange", hidden);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); window.removeEventListener("blur", blur); document.removeEventListener("visibilitychange", hidden); };
  }, [running, setLever]);

  // 화면 크기가 바뀌면 다시 그림
  useEffect(() => {
    if (!running) return;
    const ro = new ResizeObserver(() => draw());
    if (mainRef.current) ro.observe(mainRef.current);
    return () => ro.disconnect();
  }, [running, draw]);

  function start(nextMode = mode, nextSegment = segment) {
    held.current.clear(); centering.current = false; pedals.current = { accel: 0, brake: 0, inching: 0 };
    simRef.current = createSim(nextMode, nextMode === "exam" ? "full" : nextSegment);
    setLever(0); // 어느 구간이든 중립에서 시작: 레버를 넣기 전에는 움직이지 않는다
    setMode(nextMode); setSegment(nextMode === "exam" ? "full" : nextSegment);
    setPaused(false); setHud(snapshot(simRef.current)); setRunning(true);
  }
  function quit() { setRunning(false); setHud(null); simRef.current = null; held.current.clear(); }

  if (!running || !hud) return <SetupScreen backHref={backHref} mode={mode} setMode={setMode} segment={segment} setSegment={setSegment} showRoute={showRoute} setShowRoute={setShowRoute} runs={runs} onStart={() => start()} extra={setupExtra} />;

  const over = hud.ended || hud.finished;
  const steerDeg = Math.round((hud.steer * 180) / Math.PI);
  return <div className="fsim">
    <header className="fsim-top">
      <button type="button" className="fsim-link" onClick={quit}>← 나가기</button>
      <div className="fsim-clock" aria-live="off"><span>{mode === "exam" ? "실전" : `연습 · ${SEGMENTS.find((x) => x.id === segment)?.title}`}</span><strong className={hud.clock > 200 ? "is-warn" : ""}>{fmt(hud.clock)}</strong>{segment === "full" && <small>/ 4:00</small>}</div>
      <button type="button" className="fsim-link" onClick={() => setPaused((p) => !p)} disabled={over}>{paused ? "계속" : "일시정지"}</button>
    </header>

    <ol className="fsim-steps" aria-label="작업 단계">{Array.from({ length: 9 }, (_, i) => i + 1).map((n) => <li key={n} className={n < hud.step || hud.finished ? "is-done" : n === hud.step ? "is-now" : ""}>{n}</li>)}</ol>
    <p className="fsim-coach"><b>{hud.step}. {PHASE_STEPS.find((p) => p.phase === hud.phase)?.title}</b> {hud.coach}{hud.signalLeft !== null && <> · 출발까지 <b>{Math.max(0, Math.ceil(hud.signalLeft))}초</b></>}</p>

    <Dashboard hud={hud} />

    <div className="fsim-stage">
      <canvas ref={mainRef} className="fsim-canvas" role="img" aria-label="지게차 코스 평면도" />
      <div className="fsim-inset"><canvas ref={insetRef} aria-hidden="true" /><span>포크 확대</span></div>
      <div className="fsim-side">
        <HeightGauge hud={hud} />
        <dl className="fsim-readout">
          <div><dt>포크</dt><dd>{cm(hud.h)}</dd></div>
          <div><dt>마스트</dt><dd>{hud.tilt > 0.005 ? `앞 ${Math.round((hud.tilt * 180) / Math.PI)}°` : hud.tilt < -0.005 ? `뒤 ${Math.round((-hud.tilt * 180) / Math.PI)}°` : "수직"}</dd></div>
          <div><dt>핸들</dt><dd>{steerDeg === 0 ? "가운데" : `${steerDeg > 0 ? "오른쪽" : "왼쪽"} ${Math.abs(steerDeg)}°`}</dd></div>
        </dl>
      </div>
      {hud.notes.length > 0 && !over && mode === "practice" && <p className="fsim-note" role="status">{hud.notes[0]}</p>}
      {hud.phase === "ready" && !over && <button type="button" className="fsim-signal button button-primary" onClick={() => { if (simRef.current) giveSignal(simRef.current); }}>출발 신호</button>}
      {paused && !over && <div className="fsim-overlay"><p>일시정지</p><button type="button" className="button button-primary" onClick={() => setPaused(false)}>계속하기</button></div>}
      {over && <ResultPanel hud={hud} mode={mode} segment={segment} runs={runs} onRetry={() => start(mode, segment)} onSetup={quit} />}
    </div>

    {mode === "practice" && hud.faults.length > 0 && !over && <ol className="fsim-faults" aria-label="연습 중 실격 기록">{hud.faults.slice(-3).map((f) => <li key={`${f.code}-${f.t}`}><b>{hud.faults.indexOf(f) + 1}</b> {f.message}</li>)}</ol>}

    <div className="fsim-controls" aria-label="조작">
      <div className="fsim-lever" role="group" aria-label="전후진 레버">
        {([[1, "F 전진"], [0, "N 중립"], [-1, "R 후진"]] as const).map(([value, label]) => <button type="button" key={value} className={`fsim-lever__btn${lever === value ? " is-on" : ""}`} aria-pressed={lever === value} onClick={() => setLever(value)}>{label}</button>)}
      </div>
      <label className="fsim-fine"><input type="checkbox" checked={fine} onChange={(e) => setFine(e.target.checked)} /> 미세 조작</label>
      <div className="fsim-pad fsim-pad--steer">
        <HoldButton id="left" label="◀" aria="핸들 왼쪽" held={held} />
        <HoldButton id="right" label="▶" aria="핸들 오른쪽" held={held} />
        <HoldButton id="center" label="가운데" aria="핸들 가운데로" held={held} className="fsim-btn--small fsim-btn--wide" />
        <span className="fsim-pad__label">핸들</span>
      </div>
      <div className="fsim-pad fsim-pad--pedals">
        <HoldButton id="inching" label="인칭" aria="인칭 페달" held={held} className="fsim-btn--pedal fsim-btn--inch" level={hud.inching} />
        <HoldButton id="brake" label="브레이크" aria="브레이크 페달" held={held} className="fsim-btn--pedal fsim-btn--brake" level={hud.brake} />
        <HoldButton id="accel" label="가속" aria="가속 페달" held={held} className="fsim-btn--pedal fsim-btn--accel" level={hud.accel} />
        <span className="fsim-pad__label">페달 (누르는 동안 깊이 밟힘)</span>
      </div>
      <div className="fsim-pad fsim-pad--mast">
        <HoldButton id="up" label="▲" aria="포크 올리기" held={held} />
        <HoldButton id="tiltF" label="앞" aria="마스트 앞으로" held={held} />
        <HoldButton id="down" label="▼" aria="포크 내리기" held={held} />
        <HoldButton id="tiltB" label="뒤" aria="마스트 뒤로" held={held} />
        <span className="fsim-pad__label">포크 · 마스트</span>
      </div>
    </div>
    <p className="fsim-keys">키보드: F/N/R 전후진 레버 · ↑ 가속 · ↓ 브레이크 · Space 인칭(출발 전에는 출발 신호) · ←→ 핸들 · C 핸들 가운데 · W/S 포크 · Q/E 마스트 앞·뒤 · Shift 미세 · P 일시정지</p>
  </div>;
}

export function SetupScreen({ backHref, mode, setMode, segment, setSegment, showRoute, setShowRoute, runs, onStart, extra, title = "지게차 코스운전 시뮬레이션", lead }: {
  backHref: string; mode: Mode; setMode: (m: Mode) => void; segment: Segment; setSegment: (s: Segment) => void; showRoute: boolean; setShowRoute: (v: boolean) => void; runs: RunRecord[]; onStart: () => void; extra?: React.ReactNode; title?: string; lead?: string;
}) {
  const recent = runs.slice(0, 5);
  return <div className="fsim-setup">
    <Link className="fsim-link" href={backHref} prefetch={false}>← 지게차운전기능사</Link>
    <h1>{title}</h1>
    <p className="fsim-lead">{lead ?? "공개문제 도면대로 만든 코스를 위에서 내려다보며 9단계 작업 순서와 실격 기준을 연습해요."}</p>
    <fieldset className="fsim-choice"><legend>모드</legend>
      <label className={mode === "practice" ? "is-on" : ""}><input type="radio" name="mode" checked={mode === "practice"} onChange={() => setMode("practice")} /><b>연습 모드</b><span>실격이 나와도 계속하고, 경로 안내와 코칭을 볼 수 있어요</span></label>
      <label className={mode === "exam" ? "is-on" : ""}><input type="radio" name="mode" checked={mode === "exam"} onChange={() => setMode("exam")} /><b>실전 모드</b><span>4분 제한, 첫 실격에서 바로 끝나요. 경로 안내 없음</span></label>
    </fieldset>
    {mode === "practice" && <fieldset className="fsim-choice fsim-choice--chips"><legend>연습할 구간</legend>
      {SEGMENTS.map((item) => <label key={item.id} className={segment === item.id ? "is-on" : ""}><input type="radio" name="segment" checked={segment === item.id} onChange={() => setSegment(item.id)} />{item.title}</label>)}
    </fieldset>}
    {mode === "practice" && <label className="fsim-toggle"><input type="checkbox" checked={showRoute} onChange={(e) => setShowRoute(e.target.checked)} /> 참고 경로 표시</label>}
    {extra}
    <button type="button" className="button button-primary fsim-start" onClick={onStart}>시작하기</button>
    {recent.length > 0 && <section className="fsim-history" aria-label="최근 기록"><h2>최근 기록</h2><ul>{recent.map((r) => <li key={r.at}><span>{new Date(r.at).toLocaleString("ko-KR", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit" })}</span><span>{r.mode === "exam" ? "실전" : SEGMENTS.find((x) => x.id === r.segment)?.title}</span><b className={r.faults.length ? "is-bad" : "is-good"}>{r.faults.length ? `실격 ${r.faults.length}` : r.finished ? `완주 ${fmt(r.clock)}` : "중단"}</b></li>)}</ul><small>기록은 이 브라우저에만 저장돼요.</small></section>}
    <details className="fsim-about"><summary>시뮬레이션 기준과 한계</summary>
      <ul>
        <li>코스 치수·작업 순서·실격 기준은 Q-Net 공개문제(2025-12-22)를 따릅니다. 원본 도면은 싣지 않고 새로 그렸어요.</li>
        <li>공개문제 실격 기준 18가지 중 {18 - NOT_SIMULATED.length}가지를 자동 판정해요. 엔진 정지와 안전사고 우려는 실제 장비·시험위원 판단이라 판정하지 않아요.</li>
        <li>항목별 세부 배점은 공개되지 않아 점수는 계산하지 않고, 실격 여부와 시간만 보여 줘요.</li>
        <li>도면에 없는 값은 가정했어요: {ASSUMED.join(" · ")}.</li>
        <li>연습용 시뮬레이션이에요. 실제 장비의 조작감과 시험위원의 판정은 다를 수 있으니 실제 장비 연습과 함께 쓰세요.</li>
      </ul>
    </details>
  </div>;
}

export function ResultPanel({ hud, mode, segment, runs, onRetry, onSetup }: { hud: Hud; mode: Mode; segment: Segment; runs: RunRecord[]; onRetry: () => void; onSetup: () => void }) {
  const clean = hud.faults.length === 0 && hud.finished;
  const counts = new Map<string, number>();
  for (const r of runs.slice(0, 20)) for (const f of r.faults) counts.set(f, (counts.get(f) ?? 0) + 1);
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 3);
  const [folded, setFolded] = useState(false);
  if (folded) return <button type="button" className="fsim-result-peek button button-primary" onClick={() => setFolded(false)}>결과 다시 보기</button>;
  return <div className="fsim-result" role="dialog" aria-modal="false" aria-labelledby="fsim-result-title">
    <h2 id="fsim-result-title">{clean ? "실격 없이 완주했어요" : hud.faults.length ? (mode === "exam" ? "실격으로 끝났어요" : `실격 ${hud.faults.length}건`) : "구간을 마쳤어요"}</h2>
    <p className="fsim-result__time">{segment === "full" ? `시험 시간 ${fmt(hud.clock)} / 4:00` : `구간 시간 ${fmt(hud.clock)}`}</p>
    {hud.faults.length > 0 && <ol className="fsim-result__faults">{hud.faults.map((f, i) => <li key={`${f.code}-${f.t}`}><b>{i + 1}</b><span>{f.message}</span></li>)}</ol>}
    {hud.faults.length > 0 && <p className="fsim-result__hint">코스 위 빨간 번호가 실격한 위치예요. <button type="button" className="fsim-link fsim-link--inline" onClick={() => setFolded(true)}>코스에서 위치 보기</button></p>}
    {top.length > 0 && <p className="fsim-result__trend">최근 자주 나온 실격: {top.map(([code, n]) => `${faultText(code as FaultCode)} ${n}회`).join(" · ")}</p>}
    <p className="fsim-result__note">세부 배점이 공개되지 않아 점수는 계산하지 않아요. 실제 시험 판정과 다를 수 있어요.</p>
    <div className="fsim-result__actions"><button type="button" className="button button-primary" onClick={onRetry}>다시 하기</button><button type="button" className="button button-secondary" onClick={onSetup}>모드·구간 바꾸기</button></div>
  </div>;
}

