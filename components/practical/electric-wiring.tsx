"use client";

import { notePracticalWrite } from "@/lib/practical/record-events";
import { PracticeBack } from "./practical-ui";

/**
 * 전기기능사 결선 연습 화면. 실제 시험 진행(수험 후기 대조)에 맞춘 순서:
 * ① 제도(단자대 번호 매기기 · 작업판 단자대 이름 · 시퀀스도 핀 번호) → ② 제어판 결선 → ③ 회로시험기 점검 → ④ 제출과 감독위원 동작 검사.
 * 연습 모드: 힌트, 예시 채우기, 정답 미리보기, 전원을 넣는 동작 시험
 * 실전 모드: 전원 없이 회로시험기로만 점검하고 제출하면 감독위원 동작 검사처럼 결과를 보여 줌
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DEVICE_TYPES, WIRE_KINDS, wireKind, type WireKind } from "@/lib/practical/electric-parts";
import { ELECTRIC_TASKS, findElectricTask, type Action, type ElectricTask, type Ref } from "@/lib/practical/electric-tasks";
import {
  ELECTRIC_RULES, answerNets, answerWires, applyAction, applyTbAssignment, assignmentComplete, checkWiring, createState, exampleAssignment,
  failedRules, leadsToAssign, meter, pinCorrect, pinQuiz, refLabel, resolve, tbLinkOf, tick, withDisplayTbs,
  type Meter, type PinAnswers, type Report, type SimState, type Snapshot, type TbAssignment, type Wire,
} from "@/lib/practical/electric-sim";
import { ElectricBoard } from "./electric-board";
import { ElectricLadder, type PinLabel } from "./electric-ladder";

export type ElectricMode = "practice" | "exam";
type Panel = "draft" | "drawing" | "meter" | "run" | "check";
type Doc = "ladder" | "main" | "operation";
type Saved = { wires: Wire[]; tbOrder: Record<string, string[]>; fuse: boolean; assign: TbAssignment; pins: PinAnswers };
type Run = { at: string; task: string; mode: ElectricMode; pass: boolean; fails: string[] };

const SAVE_KEY = (taskId: string, mode: ElectricMode) => `passmate:practical:electric:v1:${mode}:${taskId}`;
const RUNS_KEY = "passmate:practical:electric:runs";
const TIP_KEY = "passmate:practical:electric:tip2";
/** 실전 모드 시계: 제어판 작업 목표 1시간 30분 (수험 후기 기준). 실제 시험 4시간 30분에는 배관·입선이 들어 있다 */
const PANEL_TARGET = 5400;
const ZOOMS = [1, 1.25, 1.5];
const SYM_NAME: Record<string, string> = {
  no: "a접점", nc: "b접점", coil: "코일", power: "전원", "delay-no": "한시 a접점", "delay-nc": "한시 b접점", "flicker-no": "플리커 a접점", "flicker-nc": "플리커 b접점",
  "trip-no": "과전류 a접점", "trip-nc": "과전류 b접점", "fls-no": "수위 a접점", "fls-nc": "수위 b접점",
};
const LEAD_NAME: Record<string, string> = { SRC: "전원", EL: "전극" };

function readSaved(taskId: string, mode: ElectricMode): Partial<Saved> | null {
  try {
    const raw = window.localStorage.getItem(SAVE_KEY(taskId, mode));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<Saved>;
    if (!Array.isArray(parsed.wires)) return null;
    return { ...parsed, wires: parsed.wires.filter((w) => w && typeof w.a === "string" && typeof w.b === "string" && WIRE_KINDS.some((k) => k.id === w.kind)) };
  } catch { return null; }
}
function writeSaved(taskId: string, mode: ElectricMode, saved: Saved) {
  try { window.localStorage.setItem(SAVE_KEY(taskId, mode), JSON.stringify(saved)); } catch { /* 저장 없이 계속 */ }
}
function pushRun(run: Run) {
  let list: Run[] = [];
  try { const raw = window.localStorage.getItem(RUNS_KEY); const parsed: unknown = raw ? JSON.parse(raw) : []; if (Array.isArray(parsed)) list = parsed as Run[]; } catch { /* 이전 기록 없이 */ }
  try { window.localStorage.setItem(RUNS_KEY, JSON.stringify([run, ...list].slice(0, 20))); notePracticalWrite(); } catch { /* 기록 없이 계속 */ }
}
const fmtClock = (sec: number) => {
  const s = Math.max(0, Math.floor(sec));
  return `${Math.floor(s / 3600)}:${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;
};
const swatch = (id: WireKind) => { const k = wireKind(id); return k.stripe ? `repeating-linear-gradient(135deg, ${k.color} 0 5px, ${k.stripe} 5px 10px)` : k.color; };
const tbText = (ref?: Ref) => (ref ? ref.replace(".", "-") : "—");

/** 단자 설명: "MC1 6번 (A1) · 코일" */
function pinRole(task: ElectricTask, ref: Ref) {
  const link = tbLinkOf(task, ref);
  if (link) {
    const ext = task.externals.find((e) => e.id === link.dev);
    return ext ? `${ext.name}${["1", "2"].includes(link.lead) ? "" : ` · ${link.lead}`}` : "";
  }
  if (ref.startsWith("TB")) return "아직 배정하지 않은 단자";
  const [devId, pin] = ref.split(".");
  const device = task.devices.find((d) => d.id === devId);
  if (!device) return "";
  const roles = DEVICE_TYPES[device.type].elements.filter((el) => el.a === pin || el.b === pin).map((el) => {
    if (el.kind === "load") return el.role === "coil" ? `코일 ${el.a}-${el.b}` : `전원 ${el.a}-${el.b}`;
    if (el.kind === "bridge") return `내부 연결 ${el.a}-${el.b}`;
    const name = el.by === "handle" ? "차단기 극" : el.by === "fuse" ? "퓨즈" : el.by === "delay" ? (el.no ? "한시 a접점" : "한시 b접점") : el.by === "flicker" ? (el.no ? "플리커 a접점" : "플리커 b접점") : el.no ? "a접점" : "b접점";
    return `${name} ${el.a}-${el.b}`;
  });
  return `${DEVICE_TYPES[device.type].name} 소켓 · ${roles.join(", ")}`;
}

let wireSeq = 0;
const newWireId = () => `w${Date.now().toString(36)}${(wireSeq++).toString(36)}`;

export function ElectricWiring({ backHref, initialTask, initialMode }: { backHref: string; initialTask: string; initialMode: ElectricMode }) {
  const [taskId, setTaskId] = useState(findElectricTask(initialTask).id);
  const [mode, setMode] = useState<ElectricMode>(initialMode);
  const task = useMemo(() => findElectricTask(taskId), [taskId]);
  const [wires, setWires] = useState<Wire[]>([]);
  const [tbOrder, setTbOrder] = useState<Record<string, string[]>>({});
  const [fuse, setFuse] = useState(true);
  const [assign, setAssign] = useState<TbAssignment>({});
  const [pins, setPins] = useState<PinAnswers>({});
  const [selLead, setSelLead] = useState<string | null>(null);
  const [quizFocus, setQuizFocus] = useState<number | undefined>(undefined);
  const [loaded, setLoaded] = useState(false);
  const [kind, setKind] = useState<WireKind>("AUX");
  const [pending, setPending] = useState<Ref | null>(null);
  const [hover, setHover] = useState<Ref | null>(null);
  const [selectedWire, setSelectedWire] = useState<string | null>(null);
  const [panel, setPanel] = useState<Panel>("draft");
  const [doc, setDoc] = useState<Doc>("ladder");
  const [hint, setHint] = useState(true);
  const [showAnswer, setShowAnswer] = useState(false);
  const [zoom, setZoom] = useState(0);
  const [tip, setTip] = useState(false);
  const [report, setReport] = useState<Report | null>(null);
  const [inspect, setInspect] = useState(0);
  const [flag, setFlag] = useState<{ refs: Ref[]; wires: string[] }>({ refs: [], wires: [] });
  const [ladderRefs, setLadderRefs] = useState<Ref[]>([]);
  const [probes, setProbes] = useState<Ref[]>([]);
  const [metered, setMetered] = useState(false);
  const meterState = useRef<SimState>(createState());
  const [meterTick, setMeterTick] = useState(0);
  const runState = useRef<SimState>(createState());
  const [snap, setSnap] = useState<Snapshot | null>(null);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [message, setMessage] = useState("");

  const leads = useMemo(() => leadsToAssign(task), [task]);
  const assigned = useMemo(() => assignmentComplete(task, assign), [task, assign]);
  /** 화면과 채점이 쓰는 과제: 단자대 번호를 다 매기면 그 배정대로 단자 주소를 옮긴다 */
  const work = useMemo(() => (assigned ? applyTbAssignment(task, assign) : withDisplayTbs(task, assign)), [task, assign, assigned]);
  const nets = useMemo(() => (assigned ? answerNets(work) : []), [work, assigned]);
  const quiz = useMemo(() => pinQuiz(task), [task]);
  /** 예시(과제 데이터) 단자대 주소 → 수험자가 매긴 단자대 주소. 배정 전이면 빈 문자열 */
  const mapRef = useCallback((ref: Ref) => { if (!ref.startsWith("TB")) return ref; const link = tbLinkOf(task, ref); return link ? assign[`${link.dev}.${link.lead}`] ?? "" : ref; }, [task, assign]);

  useEffect(() => { try { setTip(window.localStorage.getItem(TIP_KEY) !== "done"); } catch { setTip(true); } }, []);
  const closeTip = () => { setTip(false); try { window.localStorage.setItem(TIP_KEY, "done"); } catch { /* 이번만 닫힘 */ } };

  // 과제·모드가 바뀌면 저장된 작업을 불러온다 (이전 저장본에 단자대 배정이 없으면 예시 배정으로 이어서)
  useEffect(() => {
    const saved = readSaved(task.id, mode);
    const savedWires = saved?.wires ?? [];
    setWires(savedWires);
    setTbOrder(saved?.tbOrder ?? {});
    setFuse(saved?.fuse ?? true);
    const nextAssign = saved?.assign ?? (savedWires.length ? exampleAssignment(task) : {});
    setAssign(nextAssign);
    setPins(saved?.pins ?? {});
    setPending(null); setSelectedWire(null); setReport(null); setFlag({ refs: [], wires: [] }); setProbes([]); setShowAnswer(false); setMetered(false); setInspect(0);
    meterState.current = createState(); runState.current = createState(); setSnap(null);
    setPanel(assignmentComplete(task, nextAssign) ? "drawing" : "draft");
    setSelLead(null);
    setStartedAt(mode === "exam" ? Date.now() : null);
    setLoaded(true);
  }, [task, mode]);
  useEffect(() => { if (loaded) writeSaved(task.id, mode, { wires, tbOrder, fuse, assign, pins }); }, [loaded, task.id, mode, wires, tbOrder, fuse, assign, pins]);
  useEffect(() => {
    if (!startedAt) return;
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [startedAt]);
  useEffect(() => {
    const url = new URL(window.location.href);
    url.searchParams.set("task", task.id); url.searchParams.set("mode", mode);
    window.history.replaceState(window.history.state, "", url);
  }, [task.id, mode]);

  // 동작 시험: 열려 있는 동안 시간을 흘린다
  useEffect(() => {
    if (panel !== "run" || mode !== "practice" || !assigned) return;
    const state = runState.current;
    state.fuse = fuse;
    setSnap(resolve(work, wires, state));
    const id = window.setInterval(() => setSnap(tick(work, wires, state, 0.1)), 100);
    return () => window.clearInterval(id);
  }, [panel, mode, work, wires, fuse, assigned]);
  const act = (action: Action) => { runState.current.fuse = fuse; setSnap(applyAction(work, wires, runState.current, action)); };

  // 실전 제출 뒤 감독위원 동작 검사: 한 단계씩 보여 준다
  useEffect(() => {
    if (!report || mode !== "exam" || inspect > report.steps.length) return;
    const id = window.setTimeout(() => setInspect((n) => n + 1), inspect === 0 ? 900 : 650);
    return () => window.clearTimeout(id);
  }, [report, mode, inspect]);

  const netOf = useMemo(() => { const map = new Map<Ref, number>(); nets.forEach((net) => net.refs.forEach((ref) => map.set(ref, net.id))); return map; }, [nets]);
  const freeTbRefs = useMemo(() => {
    if (panel !== "draft" || !selLead) return new Set<Ref>();
    const used = new Set(Object.values(assign));
    return new Set(task.tbs.flatMap((tb) => tb.links.map((_, i) => `${tb.id}.${i + 1}`)).filter((ref) => !used.has(ref)));
  }, [panel, selLead, assign, task]);
  const hintRefs = useMemo(() => {
    if (panel === "draft") return freeTbRefs;
    if (mode !== "practice" || !hint || !pending) return new Set<Ref>();
    const id = netOf.get(pending);
    return new Set(id === undefined ? [] : nets[id]?.refs.filter((ref) => ref !== pending) ?? []);
  }, [panel, freeTbRefs, mode, hint, pending, netOf, nets]);
  const metering = panel === "meter";
  const drafting = panel === "draft";

  const nextLead = (from: TbAssignment, skip?: string) => leads.find((l) => !from[l.key] && l.key !== skip)?.key ?? null;
  const assignTo = (ref: Ref) => {
    if (!selLead) {
      const owner = Object.entries(assign).find(([, r]) => r === ref)?.[0];
      if (owner) setSelLead(owner); else setMessage("왼쪽 목록에서 배정할 리드를 먼저 고르세요");
      return;
    }
    const next = { ...assign };
    for (const [key, r] of Object.entries(next)) if (r === ref) delete next[key];
    next[selLead] = ref;
    setAssign(next);
    setSelLead(nextLead(next, selLead));
    setReport(null);
  };

  const onPin = useCallback((ref: Ref) => {
    setSelectedWire(null);
    if (drafting) {
      if (!ref.startsWith("TB")) { setMessage("제도 단계에서는 단자대(TB5·TB6) 단자만 눌러요"); return; }
      assignTo(ref); return;
    }
    if (metering) { setProbes((list) => (list.length >= 2 ? [ref] : [...list, ref])); setMetered(true); return; }
    if (ref.startsWith("TB") && !assigned) { setMessage("먼저 ① 제도에서 단자대 번호를 모두 매겨 주세요"); setPanel("draft"); return; }
    if (!pending) {
      setPending(ref);
      if (mode === "practice" && hint) { const id = netOf.get(ref); if (id !== undefined) setKind(nets[id].cls); }
      return;
    }
    if (pending === ref) { setPending(null); return; }
    const exists = wires.some((w) => (w.a === pending && w.b === ref) || (w.a === ref && w.b === pending));
    if (exists) { setMessage("이미 이어진 단자예요"); setPending(null); return; }
    setWires((list) => [...list, { id: newWireId(), a: pending, b: ref, kind }]);
    setPending(null);
    setReport(null);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [drafting, metering, assigned, pending, wires, kind, mode, hint, netOf, nets, selLead, assign]);

  const deleteWire = (id: string | null) => { if (!id) return; setWires((list) => list.filter((w) => w.id !== id)); setSelectedWire(null); setReport(null); };
  const undo = () => { setWires((list) => list.slice(0, -1)); setReport(null); };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof Element && event.target.closest("input,select,textarea,button")) return;
      if (event.key === "Escape") { setPending(null); setSelectedWire(null); setSelLead(null); }
      if ((event.key === "Delete" || event.key === "Backspace") && selectedWire) { event.preventDefault(); deleteWire(selectedWire); }
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "z") { event.preventDefault(); undo(); }
      const index = ["1", "2", "3", "4", "5"].indexOf(event.key);
      if (index >= 0 && !event.ctrlKey && !event.metaKey) setKind(WIRE_KINDS[index].id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });
  useEffect(() => { if (!message) return; const id = window.setTimeout(() => setMessage(""), 2400); return () => window.clearTimeout(id); }, [message]);

  const pinsFilled = quiz.filter((q) => pins[q.index]?.[0] && pins[q.index]?.[1]).length;
  const pinsRight = quiz.filter((q) => pinCorrect(q.el, pins[q.index])).length;
  const outerDone = task.outerTbs.every((o) => o.labels.every((_, i) => tbOrder[o.id]?.[i]));
  const draftDone = assigned && outerDone && pinsFilled === quiz.length;

  const grade = () => {
    if (!assigned) { setMessage("① 제도에서 단자대 번호를 먼저 매겨 주세요"); setPanel("draft"); return; }
    const result = checkWiring(work, wires, { fuse, tbOrder });
    setReport(result);
    setInspect(0);
    setFlag({ refs: [], wires: [] });
    pushRun({ at: new Date().toISOString(), task: task.id, mode, pass: result.findings.length === 0, fails: Array.from(failedRules(result)) });
  };

  const meterResult: Meter | null = useMemo(() => {
    void meterTick;
    return probes.length === 2 ? meter(work, wires, meterState.current, probes[0], probes[1]) : null;
  }, [probes, work, wires, meterTick]);
  const setMeter = (fn: (s: SimState) => void) => { fn(meterState.current); setMeterTick((n) => n + 1); };

  const doneNets = useMemo(() => nets.filter((net) => {
    const set = new Set(net.refs);
    const adj = new Map<Ref, Ref[]>();
    const link = (a: Ref, b: Ref) => { adj.set(a, [...(adj.get(a) ?? []), b]); adj.set(b, [...(adj.get(b) ?? []), a]); };
    for (const w of wires) if (set.has(w.a) && set.has(w.b)) link(w.a, w.b);
    for (const device of task.devices) for (const el of DEVICE_TYPES[device.type].elements) if (el.kind === "bridge") { const a = `${device.id}.${el.a}`, b = `${device.id}.${el.b}`; if (set.has(a) && set.has(b)) link(a, b); }
    const seen = new Set<Ref>([net.refs[0]]); const stack = [net.refs[0]];
    while (stack.length) for (const next of adj.get(stack.pop()!) ?? []) if (!seen.has(next)) { seen.add(next); stack.push(next); }
    return seen.size === net.refs.length;
  }).length, [nets, wires, task]);
  const elapsed = startedAt ? (now - startedAt) / 1000 : 0;
  const failed = report ? failedRules(report) : new Set<string>();
  const selected = wires.find((w) => w.id === selectedWire);
  const focus = pending ?? hover;

  const fillExample = () => { const ex = exampleAssignment(task); setAssign(ex); setSelLead(null); setTbOrder(Object.fromEntries(task.outerTbs.map((o) => [o.id, [...o.labels]]))); };
  const fillPins = () => setPins(Object.fromEntries(quiz.map((q) => [q.index, [q.el.a.split(".")[1], q.el.b.split(".")[1]]])) as PinAnswers);
  const loadAnswer = () => {
    if (wires.length && !window.confirm("지금 이은 전선을 지우고 정답 결선으로 바꿀까요?")) return;
    const nextAssign = assigned ? assign : exampleAssignment(task);
    setAssign(nextAssign);
    setWires(answerWires(applyTbAssignment(task, nextAssign)).map((w) => ({ ...w, id: newWireId() })));
    setTbOrder(Object.fromEntries(task.outerTbs.map((o) => [o.id, [...o.labels]])));
    setReport(null);
  };
  const clearAll = () => { if (wires.length && !window.confirm("이은 전선을 모두 지울까요?")) return; setWires([]); setReport(null); };
  const switchPanel = (next: Panel) => { setPanel(next); setPending(null); if (next !== "meter") setProbes([]); if (next !== "draft") setSelLead(null); };
  const percent = nets.length ? Math.round((doneNets / nets.length) * 100) : 0;
  const pinLabel = (index: number): PinLabel | null => {
    const q = quiz.find((item) => item.index === index);
    if (!q) return null;
    const answer = pins[index];
    const filled = !!(answer?.[0] && answer?.[1]);
    return { a: answer?.[0] ?? "", b: answer?.[1] ?? "", state: !filled ? "empty" : mode === "exam" ? "plain" : pinCorrect(q.el, answer) ? "ok" : "bad" };
  };

  const steps: { id: Panel; no: string; title: string; status: string; done: boolean }[] = [
    { id: "draft", no: "1", title: "제도", status: draftDone ? "완료" : assigned ? `핀 번호 ${pinsFilled}/${quiz.length}` : `단자대 ${Object.keys(assign).length}/${leads.length}`, done: draftDone },
    { id: "drawing", no: "2", title: "제어판 결선", status: mode === "practice" && assigned ? `묶음 ${doneNets}/${nets.length}` : `전선 ${wires.length}가닥`, done: mode === "practice" ? assigned && doneNets === nets.length : wires.length > 0 },
    { id: "meter", no: "3", title: "점검", status: metered ? "회로시험기 사용" : "회로시험기", done: metered },
    { id: "check", no: "4", title: mode === "exam" ? "제출·동작 검사" : "채점", status: report ? (report.findings.length ? "실격 사유 있음" : "통과") : "전", done: !!report && report.findings.length === 0 },
  ];

  return <div className="esim">
    <header className="esim-bar">
      <PracticeBack href={backHref} />
      <div className="esim-bar__title">
        <span className="esim-bar__eyebrow">전기기능사 실기 · 결선 연습</span>
        <label className="esim-task">
          <span className="sr-only">연습 과제</span>
          <select value={task.id} onChange={(event) => setTaskId(event.target.value)}>
            {ELECTRIC_TASKS.map((item) => <option key={item.id} value={item.id}>{item.level} · {item.title}</option>)}
          </select>
        </label>
      </div>
      {mode === "practice" && assigned && <div className="esim-progress" aria-label="진행">
        <span>결선 묶음 <b>{doneNets}</b>/{nets.length}</span>
        <span className="esim-progress__bar"><i style={{ width: `${percent}%` }} /></span>
      </div>}
      {startedAt && <span className={`esim-clock${elapsed > PANEL_TARGET ? " is-over" : ""}`} title="수험 후기 기준 제어판 작업 목표. 실제 시험 4시간 30분에는 배관·입선이 들어 있어요">
        <small>제어판 목표 1:30</small>{fmtClock(elapsed)}
      </span>}
      <div className="esim-seg" role="group" aria-label="모드">
        <button type="button" aria-pressed={mode === "practice"} onClick={() => setMode("practice")}>연습</button>
        <button type="button" aria-pressed={mode === "exam"} onClick={() => setMode("exam")}>실전</button>
      </div>
    </header>

    <ol className="esim-steps-bar" aria-label="진행 단계">
      {steps.map((step) => <li key={step.id}>
        <button type="button" className={`${step.done ? "is-done" : ""}${(panel === step.id || (step.id === "drawing" && (panel === "drawing" || panel === "run"))) ? " is-current" : ""}`} onClick={() => switchPanel(step.id)}>
          <span className="esim-steps-bar__no">{step.done ? "✓" : step.no}</span>
          <span><b>{step.title}</b><small>{step.status}</small></span>
        </button>
      </li>)}
    </ol>

    <div className="esim-layout">
      <section className="esim-stage" aria-label="제어판">
        <div className="esim-toolbar">
          {drafting ? <p className="esim-toolbar__mode"><span className="esim-dot" />{selLead ? `${leadText(task, selLead)} → 제어판 단자대의 빈 단자를 누르세요` : "오른쪽에서 리드를 고르고 단자대 단자를 눌러 배정해요"}</p>
            : metering ? <p className="esim-toolbar__mode"><span className="esim-dot esim-dot--meter" />회로시험기 리드 A·B를 댈 단자를 차례로 누르세요</p> : <>
            <div className="esim-palette" role="radiogroup" aria-label="전선 종류">
              {WIRE_KINDS.map((item, i) => <button key={item.id} type="button" role="radio" aria-checked={kind === item.id} onClick={() => setKind(item.id)} title={`${item.use} · ${item.label} ${item.size} (단축키 ${i + 1})`}>
                <span className="esim-palette__swatch" style={{ background: swatch(item.id) }} />
                <span className="esim-palette__text"><b>{item.label}</b><small>{item.use.replace("주회로 ", "")}</small></span>
              </button>)}
            </div>
            <div className="esim-toolbar__actions">
              <button type="button" className="esim-icon" onClick={undo} disabled={!wires.length} title="되돌리기 (Ctrl+Z)" aria-label="되돌리기">↶</button>
              <button type="button" className="esim-icon" onClick={clearAll} disabled={!wires.length} title="모두 지우기" aria-label="모두 지우기">⌫</button>
            </div>
          </>}
          <div className="esim-zoom" role="group" aria-label="확대">
            <button type="button" className="esim-icon" onClick={() => setZoom((z) => Math.max(0, z - 1))} disabled={zoom === 0} aria-label="축소">−</button>
            <span>{zoom === 0 ? "맞춤" : `${Math.round(ZOOMS[zoom] * 100)}%`}</span>
            <button type="button" className="esim-icon" onClick={() => setZoom((z) => Math.min(ZOOMS.length - 1, z + 1))} disabled={zoom === ZOOMS.length - 1} aria-label="확대">+</button>
          </div>
        </div>

        {tip && <div className="esim-tip" role="note">
          <ol>
            <li><b>제도</b>: 단자대 번호와 핀 번호를 먼저 적어요</li>
            <li><b>결선</b>: 전선 색을 고르고 단자 두 개를 차례로 눌러요</li>
            <li><b>점검</b>: 회로시험기로 확인하고 <b>제출</b>해요</li>
          </ol>
          <button type="button" onClick={closeTip}>알겠어요</button>
        </div>}
        <p className="esim-narrow">결선은 PC 큰 화면에서 쓰기 좋아요. 휴대폰에서는 제어판을 옆으로 밀어 보세요.</p>

        <div className="esim-boardscroll">
          <ElectricBoard
            task={work} wires={wires} pending={pending} selectedWire={selectedWire}
            highlight={new Set(ladderRefs)} flagged={new Set(flag.refs)} hintRefs={hintRefs} badWires={new Set(flag.wires)}
            probes={metering ? probes : []}
            ghost={showAnswer && mode === "practice" && assigned ? answerWires(work) : []}
            energized={panel === "run" && snap ? snap.loads : {}}
            zoom={ZOOMS[zoom]}
            onPin={onPin} onHover={setHover}
            onWire={(id) => { if (!metering && !drafting) { setSelectedWire(id); setPending(null); } }}
            onBlank={() => { setPending(null); setSelectedWire(null); }}
          />
        </div>

        <div className="esim-status" aria-live="polite">
          {selected ? <div className="esim-status__wire">
            <span className="esim-palette__swatch" style={{ background: swatch(selected.kind) }} />
            <span className="esim-status__text"><b>선택한 전선</b> {refLabel(work, selected.a)} ↔ {refLabel(work, selected.b)}</span>
            <select aria-label="선택한 전선 종류" value={selected.kind} onChange={(event) => setWires((list) => list.map((w) => (w.id === selected.id ? { ...w, kind: event.target.value as WireKind } : w)))}>
              {WIRE_KINDS.map((item) => <option key={item.id} value={item.id}>{item.label} {item.size}</option>)}
            </select>
            <button type="button" className="esim-chipbtn esim-chipbtn--danger" onClick={() => deleteWire(selected.id)}>지우기</button>
          </div> : focus ? <p className="esim-status__text">
            {pending && !metering && <span className="esim-dot" />}
            <b>{refLabel(work, focus)}</b> <span className="esim-muted">{pinRole(work, focus)}</span>
            {pending && !metering && <span className="esim-muted"> · 이을 단자를 누르세요 (Esc 취소)</span>}
          </p> : <p className="esim-status__text esim-muted">실제 시험처럼 소켓(베이스)만 배선해요. 릴레이·타이머 같은 채점용 기구는 동작 검사 때 감독위원이 꽂아요 · 단자에 마우스를 올리면 역할이 보여요</p>}
          {mode === "practice" && !metering && !drafting && <div className="esim-status__opts">
            <label className="esim-switch"><input type="checkbox" checked={hint} onChange={(event) => setHint(event.target.checked)} /><span />힌트</label>
            <label className="esim-switch"><input type="checkbox" checked={showAnswer} onChange={(event) => setShowAnswer(event.target.checked)} disabled={!assigned} /><span />정답 미리보기</label>
          </div>}
        </div>
        {message && <p className="esim-toast" role="status">{message}</p>}
      </section>

      <aside className="esim-side">
        <div className="esim-tabs" role="tablist" aria-label="도구">
          {([["draft", "제도"], ["drawing", "도면"], ["meter", "회로시험기"], ...(mode === "practice" ? [["run", "동작 시험"]] as const : []), ["check", mode === "exam" ? "제출" : "채점"]] as const).map(([id, label]) =>
            <button key={id} type="button" role="tab" aria-selected={panel === id} onClick={() => switchPanel(id)}>{label}</button>)}
        </div>

        {panel === "draft" && <div className="esim-card">
          <p className="esim-note">실제 시험에서 가장 먼저 하는 일이에요. 받은 시퀀스도에 제어판 단자대 번호와 기구 핀 번호를 적어 두고, 그대로 배선해요.</p>
          <section className="esim-group">
            <div className="esim-headrow"><h3>1. 단자대 번호 매기기</h3><span className={`esim-count${assigned ? " is-done" : ""}`}>{Object.keys(assign).length}/{leads.length}</span></div>
            <p className="esim-note">바깥 기구(전원·전동기·누름버튼·램프 등)의 리드를 제어판 단자대 TB5·TB6에 하나씩 배정하세요. 리드를 고르고 제어판의 빈 단자를 누르면 돼요.</p>
            <div className="esim-leads">{task.externals.map((ext) => {
              const mine = leads.filter((l) => l.dev === ext.id);
              if (!mine.length) return null;
              return <div key={ext.id} className="esim-leads__row">
                <span className="esim-leads__name" style={ext.color ? { color: ext.color } : undefined}>{LEAD_NAME[ext.id] ?? ext.id}<small>{ext.name.replace(/^[^ ]+ /, "")}</small></span>
                <div>{mine.map((l) => <button key={l.key} type="button" aria-pressed={selLead === l.key} className={assign[l.key] ? "is-set" : ""} onClick={() => setSelLead(selLead === l.key ? null : l.key)}>
                  <b>{["1", "2"].includes(l.lead) ? `${ext.id}-${l.lead}` : l.lead}</b><small>{tbText(assign[l.key])}</small>
                </button>)}</div>
              </div>;
            })}</div>
            <div className="esim-row">
              {mode === "practice" && <button type="button" className="esim-chipbtn" onClick={fillExample}>예시대로 채우기</button>}
              <button type="button" className="esim-chipbtn" onClick={() => { setAssign({}); setSelLead(leads[0]?.key ?? null); }} disabled={!Object.keys(assign).length}>모두 비우기</button>
            </div>
            {wires.length > 0 && <p className="esim-warn">이미 이은 전선이 있어요. 단자대 번호를 바꾸면 전선은 그 단자에 그대로 남으니 결선을 다시 확인하세요.</p>}
          </section>

          <section className="esim-group esim-outer">
            <div className="esim-headrow"><h3>2. 작업판 단자대 이름</h3><span className={`esim-count${outerDone ? " is-done" : ""}`}>{outerDone ? "완료" : "미완료"}</span></div>
            <p className="esim-note">작업판에 붙이는 전원·전동기 단자대예요. 가로 단자대는 왼쪽부터 순서대로 적어요. 틀리면 실격이에요.</p>
            {task.outerTbs.map((outer) => <div key={outer.id} className="esim-outer__row">
              <span>{outer.id}<small>{outer.name.replace(" (가로)", "")}</small></span>
              <div>{outer.labels.map((_, i) => <select key={i} aria-label={`${outer.id} ${i + 1}번째 단자`} value={tbOrder[outer.id]?.[i] ?? ""} onChange={(event) => setTbOrder((prev) => { const list = [...(prev[outer.id] ?? outer.labels.map(() => ""))]; list[i] = event.target.value; return { ...prev, [outer.id]: list }; })}>
                <option value="">—</option>
                {[...outer.labels].sort().map((label) => <option key={label} value={label}>{label}</option>)}
              </select>)}</div>
            </div>)}
          </section>

          <section className="esim-group">
            <div className="esim-headrow"><h3>3. 시퀀스도에 핀 번호 적기</h3><span className={`esim-count${pinsFilled === quiz.length ? " is-done" : ""}`}>{mode === "practice" ? `맞음 ${pinsRight}/${quiz.length}` : `${pinsFilled}/${quiz.length}`}</span></div>
            <p className="esim-note">기구 내부 결선도를 보고 접점·코일마다 소켓 핀 번호를 적어요. 여기 적은 번호가 도면 탭 시퀀스도에 표시돼요.{mode === "exam" ? " 맞았는지는 제출할 때 알려 줘요." : ""}</p>
            <div className="esim-ladder"><ElectricLadder task={task} snap={null} labels={pinLabel} focus={quizFocus} tbName={mapRef} /></div>
            <ul className="esim-pinquiz">{quiz.map((q) => {
              const device = task.devices.find((d) => d.id === q.el.a.split(".")[0]);
              const options = device ? DEVICE_TYPES[device.type].pins.map((p) => p.id).sort((a, b) => Number(a) - Number(b)) : [];
              const answer = pins[q.index] ?? ["", ""];
              const state = pinLabel(q.index)?.state;
              const set = (side: 0 | 1, value: string) => setPins((prev) => { const next = [...(prev[q.index] ?? ["", ""])] as [string, string]; next[side] = value; return { ...prev, [q.index]: next }; });
              return <li key={q.index} className={state ? `is-${state}` : ""} onMouseEnter={() => setQuizFocus(q.index)} onMouseLeave={() => setQuizFocus(undefined)} onFocus={() => setQuizFocus(q.index)}>
                <span><b>{q.el.tag}</b> {SYM_NAME[q.el.sym] ?? q.el.sym}<small>{q.rung.from} → {q.rung.to}</small></span>
                <select aria-label={`${q.el.tag} ${SYM_NAME[q.el.sym] ?? ""} 왼쪽 핀`} value={answer[0]} onChange={(event) => set(0, event.target.value)}><option value="">?</option>{options.map((o) => <option key={o} value={o}>{o}</option>)}</select>
                <i>–</i>
                <select aria-label={`${q.el.tag} ${SYM_NAME[q.el.sym] ?? ""} 오른쪽 핀`} value={answer[1]} onChange={(event) => set(1, event.target.value)}><option value="">?</option>{options.map((o) => <option key={o} value={o}>{o}</option>)}</select>
                {state === "ok" && <em aria-label="맞음">✓</em>}{state === "bad" && <em aria-label="틀림">✕</em>}
              </li>;
            })}</ul>
            {mode === "practice" && <button type="button" className="esim-link" onClick={fillPins}>예시대로 채우기</button>}
          </section>
          <button type="button" className="button button-primary" disabled={!assigned} onClick={() => switchPanel("drawing")}>{assigned ? "② 제어판 결선으로" : "단자대 번호를 다 매기면 결선할 수 있어요"}</button>
        </div>}

        {panel === "drawing" && <div className="esim-card">
          <div className="esim-subtabs" role="group" aria-label="도면 종류">
            {([["ladder", "시퀀스도"], ["main", "주회로·접지"], ["operation", "동작 사항"]] as const).map(([id, label]) => <button key={id} type="button" aria-pressed={doc === id} onClick={() => setDoc(id)}>{label}</button>)}
          </div>
          {doc === "ladder" && <>
            <p className="esim-note">R0·T는 퓨즈 2차 측, R은 EOCR b접점 뒤예요. 이름이 같은 접속점은 같은 전선 묶음이에요. 작은 숫자는 ① 제도에서 적은 핀 번호이고, 단자대 번호는 기호 아래에 있어요.</p>
            <div className="esim-ladder"><ElectricLadder task={task} snap={null} labels={pinLabel} tbName={mapRef} onHover={(refs) => setLadderRefs((refs ?? []).map(mapRef).filter(Boolean))} /></div>
          </>}
          {doc === "main" && <ul className="esim-netlist">{task.mainNets.map((net, i) => <li key={i}>
            <span className="esim-palette__swatch" style={{ background: swatch(net.cls) }} />
            <span>{net.refs.map((ref) => { if (!ref.startsWith("TB")) return refLabel(task, ref); const mine = mapRef(ref); const link = tbLinkOf(task, ref); return mine ? refLabel(work, mine) : `단자대 ? (${link ? `${LEAD_NAME[link.dev] ?? link.dev} ${link.lead}` : ""})`; }).join("  →  ")}</span>
          </li>)}</ul>}
          {doc === "operation" && <div className="esim-ops">
            {task.operation.map((group) => <section key={group.title}><h3>{group.title}</h3><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></section>)}
            <section><h3>단자대로 들어오는 바깥 기구</h3><ul>{task.externals.map((ext) => <li key={ext.id}>{ext.name}</li>)}</ul></section>
          </div>}
        </div>}

        {panel === "meter" && <MeterPanel task={work} state={meterState.current} probes={probes} result={meterResult} setMeter={setMeter} clear={() => setProbes([])} />}
        {panel === "run" && mode === "practice" && (assigned ? <RunPanel task={work} snap={snap} state={runState.current} act={act} /> : <div className="esim-card"><p className="esim-note">① 제도에서 단자대 번호를 다 매기면 동작 시험을 할 수 있어요.</p></div>)}

        {panel === "check" && <div className="esim-card esim-check">
          <section className="esim-precheck">
            <h3>{mode === "exam" ? "제출 전 확인" : "채점 전 확인"}</h3>
            <ul className="esim-checklist">
              <li className={assigned ? "is-ok" : ""}>단자대 번호 {Object.keys(assign).length}/{leads.length}</li>
              <li className={outerDone ? "is-ok" : ""}>작업판 단자대 이름 {outerDone ? "적음" : "덜 적음"}</li>
              <li className={pinsFilled === quiz.length ? "is-ok" : ""}>핀 번호 {pinsFilled}/{quiz.length}</li>
              <li className={metered ? "is-ok" : ""}>회로시험기 점검 {metered ? "함" : "안 함"}</li>
            </ul>
            <label className="esim-switch"><input type="checkbox" checked={fuse} onChange={(event) => setFuse(event.target.checked)} /><span />퓨즈홀더에 퓨즈를 끼웠어요</label>
          </section>
          <button type="button" className="button button-primary esim-grade" onClick={grade} disabled={!assigned}>{mode === "exam" ? "제출하고 동작 검사 받기" : "지금 결선 채점하기"}</button>
          {mode === "practice" && <button type="button" className="esim-link" onClick={loadAnswer}>정답 결선 불러오기</button>}
          {report && mode === "exam" && <Inspection report={report} shown={inspect} />}
          {report && (mode === "practice" || inspect > report.steps.length) && <ReportView report={report} failed={failed} pins={mode === "exam" ? { right: pinsRight, total: quiz.length } : null} onFocus={(refs, wireIds) => setFlag({ refs, wires: wireIds })} />}
        </div>}
      </aside>
    </div>
    <p className="esim-disclaimer">연습용 시뮬레이션이에요. PASSMATE가 시험과 같은 기구·규칙으로 만든 연습 회로이며 실제 시험의 공개도면·장비·채점과 다를 수 있어요. 실제 시험 4시간 30분에는 배관·입선·컨트롤박스 결선이 들어 있고, 화면에서는 다루지 않아요.</p>
  </div>;
}

function leadText(task: ElectricTask, key: string) {
  const [dev, lead] = key.split(".");
  const ext = task.externals.find((e) => e.id === dev);
  return `${LEAD_NAME[dev] ?? dev} ${["1", "2"].includes(lead) ? `리드 ${lead}` : lead}${ext && !LEAD_NAME[dev] ? "" : ""}`;
}

/** 실전 모드 제출 뒤: 감독위원이 채점용 기구를 꽂고 전원을 넣어 동작을 확인하는 장면 */
function Inspection({ report, shown }: { report: Report; shown: number }) {
  const done = shown > report.steps.length;
  const steps = report.steps.slice(0, Math.max(0, shown - 1));
  const workingOk = report.steps.length > 0 && report.steps.every((s) => s.ok);
  const otherFails = report.findings.length > 0;
  return <section className="esim-inspect" aria-live="polite">
    <h3>감독위원 동작 검사</h3>
    <p className="esim-note">실제 시험에서는 제출하고 기다리면 감독위원이 채점용 기구를 소켓에 꽂고 전원을 넣어 확인해요.</p>
    <ol className="esim-steps">
      {shown >= 1 && <li className="is-good"><span>채점용 기구를 꽂고 전원 투입</span></li>}
      {steps.map((step, i) => <li key={i} className={step.ok ? "is-good" : "is-bad"}><span>{step.say}</span>{!step.ok && <small>{step.fault ?? step.mismatches.map((m) => `${m.key} ${m.expected === "blink" ? "깜빡임" : m.expected ? "동작" : "정지"} 기대 → ${m.actual}`).join(", ")}</small>}</li>)}
      {!done && <li className="is-wait"><span>확인하는 중…</span></li>}
    </ol>
    {done && <div className={`esim-stamp${workingOk && !otherFails ? " is-ok" : workingOk ? " is-warn" : " is-bad"}`}>
      <strong>{workingOk ? "OK" : "실격"}</strong>
      <span>{workingOk ? (otherFails ? "동작은 정상이지만 아래 실격 사유가 있어요" : "동작 정상 · 화면에서 판정한 실격 사유 없음") : "동작 불량 · 작동하지 않아 실격으로 서명하게 돼요"}</span>
    </div>}
    {done && workingOk && <p className="esim-note">정상 동작이 곧 합격은 아니에요. 외관·치수·소켓 방향·배관은 따로 채점돼요.</p>}
  </section>;
}

function ReportView({ report, failed, pins, onFocus }: { report: Report; failed: Set<string>; pins: { right: number; total: number } | null; onFocus: (refs: Ref[], wires: string[]) => void }) {
  const auto = ELECTRIC_RULES.filter((rule) => rule.auto);
  const manual = ELECTRIC_RULES.filter((rule) => !rule.auto);
  const passed = report.findings.length === 0;
  return <div className="esim-report">
    <div className={`esim-verdict${passed ? " is-good" : " is-bad"}`}>
      <strong>{passed ? "실격 사유 없음" : `실격 사유 ${failed.size}가지`}</strong>
      <span>자동 판정 {auto.length}가지 중 {auto.length - failed.size}가지 통과 · 동작 시험 {report.steps.filter((s) => s.ok).length}/{report.steps.length}{pins ? ` · 핀 번호 ${pins.right}/${pins.total} 맞음` : ""}</span>
    </div>
    {report.warnings.map((w) => <p key={w} className="esim-warn">{w}</p>)}
    {report.findings.length > 0 && <section>
      <h3>고칠 곳 <small>누르면 제어판에 표시돼요</small></h3>
      <ul className="esim-findings">{report.findings.map((finding, i) => <li key={i}><button type="button" onClick={() => onFocus(finding.refs ?? [], finding.wireIds ?? [])}>{finding.text}</button></li>)}</ul>
    </section>}
    <section>
      <h3>자동 판정</h3>
      <ul className="esim-rules">{auto.map((rule) => <li key={rule.id} className={failed.has(rule.id) ? "is-bad" : "is-good"}>
        <span className="esim-pill">{failed.has(rule.id) ? "실격" : "통과"}</span><span>{rule.text}</span>
      </li>)}</ul>
    </section>
    <section>
      <h3>동작 시험</h3>
      <ol className="esim-steps">{report.steps.map((step, i) => <li key={i} className={step.ok ? "is-good" : "is-bad"}>
        <span>{step.say}</span>
        {!step.ok && <small>{step.fault ?? step.mismatches.map((m) => `${m.key} ${m.expected === "blink" ? "깜빡임" : m.expected ? "동작" : "정지"} 기대 → ${m.actual}`).join(", ")}</small>}
      </li>)}</ol>
    </section>
    <details className="esim-manual">
      <summary>화면에서 판정하지 않는 {manual.length}가지</summary>
      <ul>{manual.map((rule) => <li key={rule.id}>{rule.text}</li>)}</ul>
      <p>배관·새들·커넥터·외관, 소켓 홈 방향·MCCB 방향, 컨트롤박스 결선은 실제 작업으로 따로 점검하세요.</p>
    </details>
  </div>;
}

function MeterPanel({ task, state, probes, result, setMeter, clear }: { task: ElectricTask; state: SimState; probes: Ref[]; result: Meter | null; setMeter: (fn: (s: SimState) => void) => void; clear: () => void }) {
  const pbs = task.externals.filter((e) => e.kind === "pb-no" || e.kind === "pb-nc");
  const hasSs = task.externals.some((e) => e.kind === "ss");
  const mcs = task.devices.filter((d) => d.type === "mc12");
  const toggle = (label: string, checked: boolean, fn: (v: boolean) => void) => <label className="esim-switch" key={label}><input type="checkbox" checked={checked} onChange={(event) => fn(event.target.checked)} /><span />{label}</label>;
  return <div className="esim-card">
    <div className={`esim-meter is-${result?.result ?? "idle"}`} role="status">
      <div className="esim-meter__screen">{result ? (result.result === "open" ? "OL" : result.result === "short" ? "0.0" : "≈ Ω") : "– – –"}<small>{result ? (result.result === "open" ? "단선" : "도통") : "대기"}</small></div>
      <div className="esim-meter__leads">
        <span><i className="is-a">A</i>{probes[0] ? refLabel(task, probes[0]) : "단자를 누르세요"}</span>
        <span><i className="is-b">B</i>{probes[1] ? refLabel(task, probes[1]) : "—"}</span>
      </div>
      {result && <p>{result.text}</p>}
    </div>
    <button type="button" className="esim-link" onClick={clear} disabled={!probes.length}>리드 떼기</button>
    <section className="esim-group">
      <h3>조작하며 재기</h3>
      <div className="esim-toggles">
        {toggle("MCCB 올림", state.mccb, (v) => setMeter((s) => { s.mccb = v; }))}
        {pbs.map((pb) => toggle(`${pb.id} 누름`, !!state.pressed[pb.id], (v) => setMeter((s) => { s.pressed[pb.id] = v; })))}
        {mcs.map((d) => toggle(`${d.id} 손으로 누름`, !!state.manual[d.id], (v) => setMeter((s) => { s.manual[d.id] = v; })))}
        {toggle("EOCR 트립(테스트)", state.tripped, (v) => setMeter((s) => { s.tripped = v; }))}
      </div>
      {hasSs && <div className="esim-seg esim-seg--small" role="group" aria-label="셀렉터 스위치">
        <button type="button" aria-pressed={state.ss === "M"} onClick={() => setMeter((s) => { s.ss = "M"; })}>SS 수동(M)</button>
        <button type="button" aria-pressed={state.ss === "A"} onClick={() => setMeter((s) => { s.ss = "A"; })}>SS 자동(A)</button>
      </div>}
    </section>
    <p className="esim-note">실제 시험에서도 전원을 넣지 않고 회로시험기·벨시험기로만 점검해요. 합격자들은 제어판을 마친 뒤 한 번, 모두 마친 뒤 한 번 이상 점검했다고 해요. 예: R0와 T 사이를 재면서 PB1을 누르면 코일 저항이 읽혀야 하고, 0 Ω이면 단락이에요.</p>
  </div>;
}

function RunPanel({ task, snap, state, act }: { task: ElectricTask; snap: Snapshot | null; state: SimState; act: (a: Action) => void }) {
  const ext = (kind: string) => task.externals.filter((e) => e.kind === kind);
  const hold = (id: string) => ({
    onPointerDown: (event: React.PointerEvent) => { (event.currentTarget as HTMLElement).setPointerCapture?.(event.pointerId); act({ press: id }); },
    onPointerUp: () => act({ release: id }),
    onPointerCancel: () => act({ release: id }),
    onKeyDown: (event: React.KeyboardEvent) => { if (event.key === " " || event.key === "Enter") { event.preventDefault(); act({ press: id }); } },
    onKeyUp: (event: React.KeyboardEvent) => { if (event.key === " " || event.key === "Enter") act({ release: id }); },
  });
  const coils = task.devices.filter((d) => DEVICE_TYPES[d.type].elements.some((e) => e.kind === "load"));
  const hasFls = task.devices.some((d) => d.type === "fls8");
  const hasTimer = task.devices.some((d) => d.type === "timer8");
  return <div className="esim-card">
    <div className="esim-box" aria-label="컨트롤 박스">
      <div className="esim-box__lamps">
        {ext("lamp").map((lamp) => <span key={lamp.id} className={`esim-lamp${snap?.loads[lamp.id] ? " is-on" : ""}`} style={{ ["--lamp" as string]: lamp.color }}><i />{lamp.id}</span>)}
        {ext("buzzer").map((bz) => <span key={bz.id} className={`esim-lamp esim-lamp--bz${snap?.loads[bz.id] ? " is-on" : ""}`}><i>♪</i>{bz.id}</span>)}
      </div>
      <div className="esim-box__buttons">
        {ext("pb-nc").concat(ext("pb-no")).map((pb) => <button key={pb.id} type="button" className="esim-pb" style={{ ["--pb" as string]: pb.color }} {...hold(pb.id)}><span>{pb.id}</span><small>{pb.kind === "pb-nc" ? "정지" : "기동"}</small></button>)}
        {ext("ss").map((ss) => <div key={ss.id} className="esim-ss" role="group" aria-label="셀렉터 스위치">
          <button type="button" aria-pressed={state.ss === "M"} onClick={() => act({ ss: "M" })}>M<small>수동</small></button>
          <span className={`esim-ss__knob is-${state.ss}`} aria-hidden="true" />
          <button type="button" aria-pressed={state.ss === "A"} onClick={() => act({ ss: "A" })}>A<small>자동</small></button>
        </div>)}
      </div>
    </div>
    <div className="esim-actions">
      <button type="button" className={`esim-power${state.mccb ? " is-on" : ""}`} aria-pressed={state.mccb} onClick={() => act({ mccb: !state.mccb })}><span className="esim-power__lever" />MCCB {state.mccb ? "ON" : "OFF"}</button>
      {hasFls && <button type="button" className="esim-chipbtn" aria-pressed={state.level} onClick={() => act({ level: !state.level })}>💧 수위 {state.level ? "감지" : "낮음"}</button>}
      <button type="button" className="esim-chipbtn" onClick={() => act({ overload: true })}>과부하 발생</button>
      <button type="button" className="esim-chipbtn" onClick={() => act({ reset: true })}>EOCR 리셋</button>
    </div>
    <div className="esim-motors">
      {ext("motor").map((motor) => {
        const s = snap?.motors[motor.id] ?? "stop";
        return <div key={motor.id} className={`esim-motor is-${s}`}><i aria-hidden="true" /><b>{motor.id}</b><span>{{ stop: "정지", run: "운전 중", reverse: "역회전", "open-phase": "결상" }[s]}</span></div>;
      })}
    </div>
    <dl className="esim-live">
      <div><dt>여자된 기구</dt><dd>{coils.filter((d) => snap?.loads[d.id]).map((d) => d.id).join(" · ") || "없음"}</dd></div>
      {hasTimer && <div><dt>타이머 T</dt><dd>{state.coils.T ? `${Math.min(task.timerSeconds, state.elapsed.T ?? 0).toFixed(1)} / ${task.timerSeconds}초` : "정지"}</dd></div>}
    </dl>
    {snap?.fault && <p className="esim-warn" role="alert">{snap.fault}</p>}
    {!snap?.live && state.mccb && !snap?.fault && <p className="esim-warn">퓨즈 2차 측에 전원이 오지 않아요. 전원 단자대 → MCCB → 퓨즈 결선과 퓨즈를 확인하세요.</p>}
    <p className="esim-note">연습 모드에서만 전원을 넣어 볼 수 있어요. 실제 시험장에서는 수험자가 전원을 넣을 수 없고, 제출한 뒤 감독위원이 동작을 확인해요.</p>
  </div>;
}
