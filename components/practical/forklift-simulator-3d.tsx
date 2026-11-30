"use client";

/**
 * PC 전용 3D 지게차 코스 시뮬레이션. 엔진·판정은 2D와 같고(lib/practical), 화면과 조작부만 다르다.
 * 조작: 핸들을 돌리고, 페달은 누른 위치만큼 밟히고, 리프트·틸트 레버는 미는 만큼 움직인다.
 */
import { useCallback, useEffect, useRef, useState } from "react";
import { DRIVE, type Lever } from "@/lib/practical/forklift-powertrain";
import { VEHICLE as V } from "@/lib/practical/forklift-course";
import {
  NO_INPUT, PHASE_STEPS, SEGMENTS, STEERING_RATIO, createSim, examClock, giveSignal, stepSim,
  type Input, type Mode, type Segment, type SimState,
} from "@/lib/practical/forklift-sim";
import { Dashboard, HeightGauge, PEDAL_RAMP, ResultPanel, SetupScreen, fmt, readRuns, saveRun, snapshot, type Hud, type RunRecord } from "./forklift-simulator";
import { createForkliftScene, type CameraMode, type ForkliftScene, type Quality } from "./forklift-3d/scene";

const WHEEL_MAX = (V.maxSteer * STEERING_RATIO * 180) / Math.PI; // 한쪽으로 약 2바퀴
const SPEED_LIMIT = 6; // km/h, 속도 제한 보조
const KEYS: Record<string, string> = {
  ArrowUp: "accel", ArrowDown: "brake", Space: "inching", ArrowLeft: "left", ArrowRight: "right",
  KeyW: "up", KeyS: "down", KeyQ: "tiltF", KeyE: "tiltB", ShiftLeft: "fine", ShiftRight: "fine", KeyC: "center",
};
const CAMERAS: { id: CameraMode; label: string }[] = [{ id: "cab", label: "운전석" }, { id: "chase", label: "추적" }, { id: "side", label: "측면" }, { id: "top", label: "위에서" }];
type Assists = { path: boolean; center: boolean; limit: boolean };
const ASSIST_LABELS: [keyof Assists, string][] = [["path", "예상 경로"], ["center", "핸들 자동 복귀"], ["limit", `속도 제한 ${SPEED_LIMIT}km/h`]];

export function ForkliftSimulator3D({ backHref, initialMode = "practice", initialSegment = "full", setupExtra }: { backHref: string; initialMode?: Mode; initialSegment?: Segment; setupExtra?: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [segment, setSegment] = useState<Segment>(initialMode === "exam" ? "full" : initialSegment);
  const [showRoute, setShowRoute] = useState(true);
  const [running, setRunning] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hud, setHud] = useState<Hud | null>(null);
  const [runs, setRuns] = useState<RunRecord[]>([]);
  const [lever, setLeverState] = useState<Lever>(0);
  const [cam, setCam] = useState<CameraMode>("chase");
  const [quality, setQuality] = useState<Quality>("high");
  const [assists, setAssists] = useState<Assists>({ path: true, center: true, limit: true });
  const [view, setView] = useState({ wheelDeg: 0, lift: 0, tilt: 0 });

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<ForkliftScene | null>(null);
  const simRef = useRef<SimState | null>(null);
  const held = useRef(new Set<string>());
  const keyPedals = useRef({ accel: 0, brake: 0, inching: 0 });
  const touchPedals = useRef({ accel: 0, brake: 0, inching: 0 });
  const axes = useRef({ lift: 0, tilt: 0 });
  const wheel = useRef({ deg: 0, held: false, last: 0, centering: false });
  const leverRef = useRef<Lever>(0);
  const pausedRef = useRef(false);
  const assistsRef = useRef(assists);
  const modeRef = useRef(mode);
  const camRef = useRef<CameraMode>("chase");
  const snapshots = useRef<{ list: SimState[]; last: number }>({ list: [], last: -1 });
  const lastInput = useRef<Input>(NO_INPUT);
  const wheelEl = useRef<HTMLDivElement>(null);

  useEffect(() => { setRuns(readRuns()); }, []);
  useEffect(() => { pausedRef.current = paused; }, [paused]);
  useEffect(() => { assistsRef.current = assists; }, [assists]);
  useEffect(() => { modeRef.current = mode; }, [mode]);
  const setLever = useCallback((l: Lever) => { leverRef.current = l; setLeverState(l); }, []);
  const chooseCam = useCallback((c: CameraMode) => { camRef.current = c; setCam(c); sceneRef.current?.setCamera(c); }, []);

  const readInput = useCallback((dt: number): Input => {
    const s = simRef.current!, k = held.current, fine = k.has("fine"), practice = modeRef.current === "practice", a = assistsRef.current;
    for (const key of ["accel", "brake", "inching"] as const) {
      const target = k.has(key) ? (key === "accel" && fine ? 0.4 : 1) : 0, cur = keyPedals.current[key], ramp = PEDAL_RAMP[key];
      keyPedals.current[key] = cur < target ? Math.min(target, cur + ramp.up * dt) : Math.max(target, cur - ramp.down * dt);
    }
    const ped = { accel: Math.max(keyPedals.current.accel, touchPedals.current.accel), brake: Math.max(keyPedals.current.brake, touchPedals.current.brake), inching: Math.max(keyPedals.current.inching, touchPedals.current.inching) };
    const w = wheel.current, keySteer = (k.has("right") ? 1 : 0) - (k.has("left") ? 1 : 0);
    if (k.has("center")) w.centering = true;
    if (keySteer) { w.centering = false; w.deg += keySteer * (fine ? 160 : 420) * dt; }
    else if (!w.held && (w.centering || (practice && a.center))) { const step = 540 * dt; w.deg = Math.abs(w.deg) <= step ? 0 : w.deg - Math.sign(w.deg) * step; if (w.deg === 0) w.centering = false; }
    w.deg = Math.max(-WHEEL_MAX, Math.min(WHEEL_MAX, w.deg));
    if (practice && a.limit) { const room = SPEED_LIMIT / 3.6 - Math.abs(s.v); ped.accel = Math.min(ped.accel, Math.max(0, room * 1.6 + 0.08)); }
    const keyLift = k.has("up") ? 1 : k.has("down") ? -1 : 0, keyTilt = k.has("tiltF") ? 1 : k.has("tiltB") ? -1 : 0, scale = fine ? 0.4 : 1;
    return { ...NO_INPUT, lever: leverRef.current, ...ped, steer: 0, steerTarget: ((w.deg * Math.PI) / 180) / STEERING_RATIO, lift: keyLift ? keyLift * scale : axes.current.lift, tilt: keyTilt ? keyTilt * scale : axes.current.tilt };
  }, []);

  // 3D 장면과 매 프레임 루프
  useEffect(() => {
    if (!running || !canvasRef.current) return;
    const scene = createForkliftScene(canvasRef.current, quality);
    sceneRef.current = scene; scene.setCamera(camRef.current);
    const ro = new ResizeObserver(() => scene.resize()); ro.observe(canvasRef.current);
    let raf = 0, last = performance.now(), lastHud = 0, saved = false;
    const frame = (now: number) => {
      const s = simRef.current; if (!s) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      const over = s.ended || s.finished;
      if (!pausedRef.current && !over) {
        const input = readInput(dt); lastInput.current = input; stepSim(s, input, dt);
        if (modeRef.current === "practice" && s.t - snapshots.current.last >= 0.5) { snapshots.current.last = s.t; snapshots.current.list.push(structuredClone(s)); if (snapshots.current.list.length > 30) snapshots.current.list.shift(); }
      }
      const a = assistsRef.current, practice = modeRef.current === "practice";
      scene.render(simRef.current!, { wheelDeg: wheel.current.deg, lift: lastInput.current.lift, tilt: lastInput.current.tilt, showPath: practice && a.path && !over, showGuides: practice, lever: leverRef.current }, dt);
      if (now - lastHud > 90 || over) { lastHud = now; setHud(snapshot(simRef.current!)); setView({ wheelDeg: wheel.current.deg, lift: lastInput.current.lift, tilt: lastInput.current.tilt }); }
      if (over && !saved) { saved = true; const sim = simRef.current!; saveRun({ at: new Date().toISOString(), mode: sim.mode, segment: sim.segment, clock: examClock(sim), finished: sim.finished, faults: sim.faults.map((f) => f.code) }); setRuns(readRuns()); chooseCam("top"); }
      if (!over) saved = false;
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); scene.dispose(); sceneRef.current = null; };
    // 화질은 setQuality 로 바꾸고 장면은 다시 만들지 않는다
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, readInput, chooseCam]);
  useEffect(() => { sceneRef.current?.setQuality(quality); }, [quality]);

  // 키보드
  useEffect(() => {
    if (!running) return;
    const down = (e: KeyboardEvent) => {
      const s = simRef.current; if (!s) return;
      if (e.code === "Space" && s.phase === "ready") { e.preventDefault(); giveSignal(s); return; }
      if (e.code === "KeyP" || e.code === "Escape") { setPaused((p) => !p); return; }
      if (e.code === "KeyV") { const i = CAMERAS.findIndex((c) => c.id === camRef.current); chooseCam(CAMERAS[(i + 1) % CAMERAS.length].id); return; }
      if (e.code === "KeyZ") { rewind(); return; }
      if (e.code === "KeyF" || e.code === "KeyN" || e.code === "KeyR") { setLever(e.code === "KeyF" ? 1 : e.code === "KeyN" ? 0 : -1); return; }
      const id = KEYS[e.code]; if (id) { e.preventDefault(); held.current.add(id); }
    };
    const up = (e: KeyboardEvent) => { const id = KEYS[e.code]; if (id) held.current.delete(id); };
    const blur = () => held.current.clear();
    const hidden = () => { if (document.hidden) { held.current.clear(); setPaused(true); } };
    window.addEventListener("keydown", down); window.addEventListener("keyup", up); window.addEventListener("blur", blur); document.addEventListener("visibilitychange", hidden);
    return () => { window.removeEventListener("keydown", down); window.removeEventListener("keyup", up); window.removeEventListener("blur", blur); document.removeEventListener("visibilitychange", hidden); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [running, setLever, chooseCam]);

  function start(nextMode = mode, nextSegment = segment) {
    held.current.clear(); keyPedals.current = { accel: 0, brake: 0, inching: 0 }; touchPedals.current = { accel: 0, brake: 0, inching: 0 }; axes.current = { lift: 0, tilt: 0 };
    wheel.current = { deg: 0, held: false, last: 0, centering: false }; snapshots.current = { list: [], last: -1 };
    simRef.current = createSim(nextMode, nextMode === "exam" ? "full" : nextSegment);
    setMode(nextMode); setSegment(nextMode === "exam" ? "full" : nextSegment);
    setAssists(nextMode === "practice" ? { path: true, center: true, limit: true } : { path: false, center: false, limit: false });
    setLever(0); chooseCam("chase"); sceneRef.current?.resetWheels();
    setPaused(false); setHud(snapshot(simRef.current)); setRunning(true);
  }
  function rewind() {
    const s = simRef.current, list = snapshots.current.list;
    if (!s || modeRef.current !== "practice" || !list.length) return;
    const goal = s.t - 3; let pick = list[0];
    for (const snap of list) if (snap.t <= goal) pick = snap;
    simRef.current = structuredClone(pick); snapshots.current = { list: list.filter((x) => x.t <= pick.t), last: pick.t };
    held.current.clear(); keyPedals.current = { accel: 0, brake: 0, inching: 0 };
    wheel.current.deg = (pick.steer * STEERING_RATIO * 180) / Math.PI; sceneRef.current?.resetWheels(); setPaused(false); setHud(snapshot(simRef.current));
  }
  function quit() { setRunning(false); setHud(null); simRef.current = null; held.current.clear(); }

  // 화면 조작: 핸들(돌리기), 페달(누른 깊이), 레버(민 만큼)
  const capture = (el: Element, e: React.PointerEvent) => { try { el.setPointerCapture(e.pointerId); } catch { /* 지원하지 않으면 그냥 둔다 */ } };
  const wheelAngle = (e: React.PointerEvent) => { const r = wheelEl.current!.getBoundingClientRect(); return (Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2)) * 180) / Math.PI; };
  const wheelHandlers = {
    onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => { if ((e.target as HTMLElement).closest("button")) return; e.preventDefault(); capture(e.currentTarget, e); wheel.current.held = true; wheel.current.centering = false; wheel.current.last = wheelAngle(e); },
    onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => { if (!wheel.current.held) return; const a = wheelAngle(e); let d = a - wheel.current.last; if (d > 180) d -= 360; if (d < -180) d += 360; wheel.current.last = a; wheel.current.deg = Math.max(-WHEEL_MAX, Math.min(WHEEL_MAX, wheel.current.deg + d)); },
    onPointerUp: () => { wheel.current.held = false; }, onPointerCancel: () => { wheel.current.held = false; }, onLostPointerCapture: () => { wheel.current.held = false; },
  };
  const pedalHandlers = (k: "accel" | "brake" | "inching") => {
    const set = (e: React.PointerEvent<HTMLDivElement>) => { const r = e.currentTarget.getBoundingClientRect(); touchPedals.current[k] = Math.max(0, Math.min(1, (e.clientY - r.top - 6) / (r.height - 16))); };
    const up = () => { touchPedals.current[k] = 0; };
    return { onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => { e.preventDefault(); capture(e.currentTarget, e); set(e); }, onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => { if (e.buttons || e.pointerType === "touch") set(e); }, onPointerUp: up, onPointerCancel: up, onLostPointerCapture: up, onContextMenu: (e: React.MouseEvent) => e.preventDefault() };
  };
  const axisHandlers = (k: "lift" | "tilt") => {
    const set = (e: React.PointerEvent<HTMLDivElement>) => { const r = e.currentTarget.getBoundingClientRect(); const v = Math.max(-1, Math.min(1, ((r.top + r.height / 2) - e.clientY) / (r.height / 2 - 20))); axes.current[k] = Math.abs(v) < 0.12 ? 0 : (v - Math.sign(v) * 0.12) / 0.88; };
    const up = () => { axes.current[k] = 0; };
    return { onPointerDown: (e: React.PointerEvent<HTMLDivElement>) => { e.preventDefault(); capture(e.currentTarget, e); set(e); }, onPointerMove: (e: React.PointerEvent<HTMLDivElement>) => { if (e.buttons || e.pointerType === "touch") set(e); }, onPointerUp: up, onPointerCancel: up, onLostPointerCapture: up };
  };

  if (!running || !hud) return <SetupScreen backHref={backHref} mode={mode} setMode={setMode} segment={segment} setSegment={setSegment} showRoute={showRoute} setShowRoute={setShowRoute} runs={runs} onStart={() => start()}
    title="지게차 코스운전 3D 시뮬레이션" lead="공개문제 도면대로 만든 시험장을 운전석·추적·측면·위 시점으로 보며 9단계 작업과 실격 기준을 연습해요. 핸들은 돌리고, 페달은 누른 만큼 밟히고, 레버는 미는 만큼 움직여요." extra={setupExtra} />;

  const over = hud.ended || hud.finished, practice = mode === "practice";
  const turns = view.wheelDeg / 360;
  return <div className="f3d">
    <header className="f3d-top">
      <button type="button" className="fsim-link" onClick={quit}>← 나가기</button>
      <span className="f3d-tag">{mode === "exam" ? "실전" : `연습 · ${SEGMENTS.find((x) => x.id === segment)?.title}`}</span>
      <ol className="fsim-steps f3d-steps" aria-label="작업 단계">{Array.from({ length: 9 }, (_, i) => i + 1).map((n) => <li key={n} className={n < hud.step || hud.finished ? "is-done" : n === hud.step ? "is-now" : ""}>{n}</li>)}</ol>
      <div className="fsim-clock"><strong className={hud.clock > 200 ? "is-warn" : ""}>{fmt(hud.clock)}</strong>{segment === "full" && <small>/ 4:00</small>}</div>
      <div className="f3d-top-actions">
        <button type="button" className="button button-secondary" onClick={() => start(mode, segment)}>↺ 다시하기</button>
        {practice && <button type="button" className="button button-secondary" onClick={rewind}>3초 전으로</button>}
        <button type="button" className="button button-secondary" onClick={() => setPaused((p) => !p)} disabled={over}>{paused ? "계속" : "일시정지"}</button>
      </div>
    </header>
    <p className="f3d-coach"><b>{hud.step}. {PHASE_STEPS.find((p) => p.phase === hud.phase)?.title}</b> {hud.coach}{hud.signalLeft !== null && <> · 출발까지 <b>{Math.max(0, Math.ceil(hud.signalLeft))}초</b></>}</p>

    <div className="f3d-main">
      <div className="f3d-stage">
        <canvas ref={canvasRef} className="f3d-canvas" role="img" aria-label="지게차 시험장 3D 화면" />
        {hud.notes.length > 0 && !over && practice && <p className="fsim-note f3d-note" role="status">{hud.notes[0]}</p>}
        {hud.phase === "ready" && !over && <button type="button" className="fsim-signal button button-primary" onClick={() => { if (simRef.current) giveSignal(simRef.current); }}>출발 신호</button>}
        {paused && !over && <div className="fsim-overlay"><p>일시정지</p><button type="button" className="button button-primary" onClick={() => setPaused(false)}>계속하기</button></div>}
        {over && <ResultPanel hud={hud} mode={mode} segment={segment} runs={runs} onRetry={() => start(mode, segment)} onSetup={quit} />}
      </div>
      <aside className="f3d-side" aria-label="계기와 설정">
        <Dashboard hud={hud} />
        <section className="f3d-card f3d-fork">
          <HeightGauge hud={hud} />
          <dl className="f3d-readout">
            <div><dt>포크</dt><dd>{Math.round(hud.h * 100)}cm</dd></div>
            <div><dt>마스트</dt><dd>{hud.tilt > 0.005 ? `앞 ${Math.round((hud.tilt * 180) / Math.PI)}°` : hud.tilt < -0.005 ? `뒤 ${Math.round((-hud.tilt * 180) / Math.PI)}°` : "수직"}</dd></div>
            <div><dt>뒷바퀴</dt><dd>{Math.round((hud.steer * 180) / Math.PI) === 0 ? "가운데" : `${hud.steer > 0 ? "오른쪽" : "왼쪽"} ${Math.abs(Math.round((hud.steer * 180) / Math.PI))}°`}</dd></div>
          </dl>
        </section>
        <section className="f3d-card">
          <h2 className="f3d-card-title">시점</h2>
          <div className="f3d-seg" role="group" aria-label="시점">{CAMERAS.map((c) => <button type="button" key={c.id} aria-pressed={cam === c.id} onClick={() => chooseCam(c.id)}>{c.label}</button>)}</div>
          <h2 className="f3d-card-title">화질</h2>
          <div className="f3d-seg" role="group" aria-label="화질">{([["high", "고화질"], ["standard", "표준"]] as const).map(([q, label]) => <button type="button" key={q} aria-pressed={quality === q} onClick={() => setQuality(q)}>{label}</button>)}</div>
        </section>
        {practice && hud.faults.length > 0 && !over && <ol className="f3d-faults" aria-label="연습 중 실격 기록">{hud.faults.slice(-4).map((f) => <li key={`${f.code}-${f.t}`}><b>{hud.faults.indexOf(f) + 1}</b>{f.message}</li>)}</ol>}
      </aside>
    </div>

    <div className="f3d-deck" aria-label="운전 조작">
      <div className="f3d-group">
        <span className="f3d-label">전후진 레버</span>
        <div className="f3d-lever" role="group" aria-label="전후진 레버">{([[1, "F", "전진"], [0, "N", "중립"], [-1, "R", "후진"]] as const).map(([v, key, label]) => <button type="button" key={v} aria-pressed={lever === v} onClick={() => setLever(v)}><b>{key}</b>{label}</button>)}</div>
      </div>
      <div className="f3d-group">
        <span className="f3d-label">핸들 · {Math.abs(turns) < 0.05 ? "가운데" : `${turns > 0 ? "오른쪽" : "왼쪽"} ${Math.abs(turns).toFixed(1)}바퀴`}</span>
        <div className="f3d-wheel" ref={wheelEl} role="slider" tabIndex={0} aria-label="핸들" aria-valuemin={-Math.round(WHEEL_MAX)} aria-valuemax={Math.round(WHEEL_MAX)} aria-valuenow={Math.round(view.wheelDeg)} {...wheelHandlers}>
          <svg viewBox="0 0 100 100" aria-hidden="true" style={{ transform: `rotate(${view.wheelDeg}deg)` }}><circle className="rim" cx="50" cy="50" r="40" /><line className="spoke" x1="50" y1="50" x2="14" y2="58" /><line className="spoke" x1="50" y1="50" x2="86" y2="58" /><line className="spoke" x1="50" y1="50" x2="50" y2="90" /><line className="mark" x1="50" y1="4" x2="50" y2="14" /><circle className="knob" cx="74" cy="21" r="7" /></svg>
          <button type="button" className="f3d-wheel-center" onClick={() => { wheel.current.centering = true; }}>가운데</button>
        </div>
      </div>
      <div className="f3d-group">
        <span className="f3d-label">리프트 · 틸트 레버</span>
        <div className="f3d-levers">
          {(["lift", "tilt"] as const).map((k) => <div key={k} className={`f3d-vlever${Math.abs(k === "lift" ? view.lift : view.tilt) > 0.01 ? " is-on" : ""}`} role="slider" aria-label={k === "lift" ? "리프트 레버 (위로 밀면 올림)" : "틸트 레버 (위로 밀면 앞으로)"} aria-valuemin={-1} aria-valuemax={1} aria-valuenow={Number((k === "lift" ? view.lift : view.tilt).toFixed(2))} style={{ "--y": k === "lift" ? view.lift : view.tilt } as React.CSSProperties} {...axisHandlers(k)}>
            <span className="tip top">{k === "lift" ? "올림" : "앞"}</span><span className="knob" /><span className="tip bot">{k === "lift" ? "내림" : "뒤"}</span><span className="name">{k === "lift" ? "리프트" : "틸트"}</span>
          </div>)}
        </div>
      </div>
      <div className="f3d-group f3d-group--assists">
        <span className="f3d-label">운전 보조 {!practice && "· 실전에서는 꺼져요"}</span>
        <div className="f3d-toggles">{ASSIST_LABELS.map(([k, label]) => <button type="button" key={k} aria-pressed={assists[k]} disabled={!practice} onClick={() => setAssists((a) => ({ ...a, [k]: !a[k] }))}>{label}</button>)}</div>
      </div>
      <div className="f3d-group f3d-group--pedals">
        <span className="f3d-label">페달 · 누른 위치만큼 밟혀요 (아래로 갈수록 깊게)</span>
        <div className="f3d-pedals">
          {([["inching", "인칭", hud.inching], ["brake", "브레이크", hud.brake], ["accel", "가속", hud.accel]] as const).map(([k, label, lv]) => <div key={k} className={`f3d-pedal f3d-pedal--${k}`} role="slider" aria-label={`${label} 페달`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(lv * 100)} style={{ "--level": lv, "--clutch-end": DRIVE.inchClutchEnd } as React.CSSProperties} {...pedalHandlers(k)}>
            <i /><b>{Math.round(lv * 100)}</b><small>{label}</small>
          </div>)}
        </div>
      </div>
      <p className="f3d-keys">키보드: F/N/R 레버 · ↑ 가속 · ↓ 브레이크 · Space 인칭(출발 전에는 출발 신호) · ←→ 핸들 · C 핸들 가운데 · W/S 리프트 · Q/E 틸트 · Shift 살살 · V 시점 · Z 3초 전 · P 일시정지</p>
    </div>
  </div>;
}
