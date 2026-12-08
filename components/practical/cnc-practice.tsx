"use client";

import { notePracticalWrite } from "@/lib/practical/record-events";
import { PracticeBack, usePracticalSynced } from "./practical-ui";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { fmtNum, gradeCncPath, primPoint, readNumberAnswer, samplePrim, simulateCnc, type CncGrade, type CncMachine, type CncSim, type PlanePt } from "@/lib/practical/cnc";
import { CNC_KIND_LABEL, CNC_STATS_KEY, CNC_TASKS, LATHE_START, gradeCncNumber, type CncStats, type CncTask, type CncTaskKind } from "@/lib/practical/cnc-tasks";

function readStats(): CncStats {
  try { const raw = window.localStorage.getItem(CNC_STATS_KEY); const parsed: unknown = raw ? JSON.parse(raw) : {}; return parsed && typeof parsed === "object" && !Array.isArray(parsed) ? (parsed as CncStats) : {}; } catch { return {}; }
}
function writeStats(stats: CncStats) {
  try { window.localStorage.setItem(CNC_STATS_KEY, JSON.stringify(stats)); notePracticalWrite(); } catch { /* 저장이 막혀도 화면 기록은 남는다 */ }
}

const MACHINE_INFO: Record<CncMachine, { label: string; note: string }> = {
  lathe: {
    label: "CNC 선반 정삭 경로",
    note: "X는 지름값이고 도면은 중심선 위 윗반쪽이에요(Z 오른쪽, X 위쪽). 원호는 원고의 기준(원호 평면에 수직인 축의 양의 끝에서 봄)대로 이 그림에서 G02 시계 · G03 반시계로 읽어요. 공구 끝 크기는 0으로 보고 완성 윤곽을 그대로 따라가요",
  },
  mill: {
    label: "머시닝센터 윤곽·구멍",
    note: "+Z 쪽에서 본 XY 평면(X 오른쪽, Y 위쪽)에서 G02 시계 · G03 반시계예요. 공구 지름은 0으로 보고 윤곽 자체를 경로로 비교해요(G41·G42 보정은 그림에 반영하지 않아요)",
  },
};

type Filter = "all" | CncTaskKind;
const FILTERS: Filter[] = ["all", "program", "find", "calc"];
const filterLabel = (f: Filter) => f === "all" ? "전체" : CNC_KIND_LABEL[f];

/* ------------------------------------------------------------------ 도면 SVG */
interface View { k: number; uMin: number; vMax: number; padL: number; padT: number; W: number; H: number }
function makeView(task: CncTask): View {
  const W = 360;
  if (task.machine === "lathe" && task.target.stock.kind === "lathe") {
    const st = task.target.stock;
    const end = Math.min(...task.target.contour.flatMap((p) => [p.a.u, p.b.u]));
    const uMin = end - st.length * 0.5, uMax = LATHE_START.z + 3, vMax = Math.max(st.diameter / 2, LATHE_START.x / 2) + 3;
    const padL = 10, padT = 10, padB = 34;
    const k = (W - padL * 2) / (uMax - uMin);
    return { k, uMin, vMax, padL, padT, W, H: Math.round(padT + vMax * k + padB) };
  }
  const uMin = -10, uMax = 74, vMin = -10, vMax = 74, padL = 6, padT = 6;
  const k = (W - padL * 2) / (uMax - uMin);
  return { k, uMin, vMax, padL, padT, W, H: Math.round(padT * 2 + (vMax - vMin) * k) };
}

interface Label { text: string; p: PlanePt; dx: number; dy: number; anchor: "start" | "middle" | "end"; soft?: boolean }
function drawingLabels(task: CncTask, view: View): Label[] {
  const out: Label[] = [];
  const add = (l: Label) => { if (!out.some((o) => o.text === l.text && Math.abs(o.p.u - l.p.u) < 3 && Math.abs(o.p.v - l.p.v) < 3)) out.push(l); };
  const lathe = task.machine === "lathe";
  const contour = task.target.contour;
  for (const p of contour) {
    if (p.kind === "arc") {
      const m = primPoint(p, 0.5), len = Math.hypot(m.u - p.c.u, m.v - p.c.v) || 1;
      const nu = (m.u - p.c.u) / len, nv = (m.v - p.c.v) / len;
      add({ text: `R${fmtNum(p.r)}`, p: m, dx: nu * 14, dy: -nv * 14 + 4, anchor: nu > 0.3 ? "start" : nu < -0.3 ? "end" : "middle" });
      continue;
    }
    const du = p.b.u - p.a.u, dv = p.b.v - p.a.v, mid = { u: (p.a.u + p.b.u) / 2, v: (p.a.v + p.b.v) / 2 };
    if (Math.abs(du) > 1e-6 && Math.abs(Math.abs(du) - Math.abs(dv)) < 1e-6 && Math.abs(du) <= 6) { add({ text: `C${fmtNum(Math.abs(du))}`, p: mid, dx: 7, dy: -5, anchor: "start" }); continue; }
    if (!lathe) continue;
    if (Math.abs(dv) < 1e-6 && p.a.v > 1e-6 && Math.abs(du) > 0.5) add({ text: `Ø${fmtNum(p.a.v * 2)}`, p: mid, dx: 0, dy: -5, anchor: "middle" });
    else if (Math.abs(du) > 1e-6 && Math.abs(dv) > 1e-6) {
      add({ text: `Ø${fmtNum(p.a.v * 2)}`, p: p.a, dx: 0, dy: -6, anchor: "middle", soft: true });
      add({ text: `Ø${fmtNum(p.b.v * 2)}`, p: p.b, dx: 0, dy: -6, anchor: "middle", soft: true });
    }
  }
  // 좌표 눈금: 선반은 중심선 아래 Z, 밀링은 아래 X · 왼쪽 Y. 가까우면 두 줄로 엇갈린다
  const uniq = (xs: number[]) => [...new Set(xs.map((x) => Math.round(x * 1000) / 1000))].sort((a, b) => b - a);
  const pts = contour.flatMap((p) => [p.a, p.b]);
  const full = contour.filter((p) => p.kind === "arc" && p.sweep > Math.PI * 1.99).map((p) => (p.kind === "arc" ? p.c : p.a));
  const holes = (task.target.holes ?? []).map((h) => ({ u: h.x, v: h.y }));
  const ticks = (values: number[], place: (v: number, alt: boolean) => Label) => {
    let prev = Infinity, alt = false;
    for (const v of values) { alt = Math.abs(prev - v) * view.k < 22 ? !alt : false; prev = v; out.push(place(v, alt)); }
  };
  if (lathe && task.target.stock.kind === "lathe") {
    const st = task.target.stock, end = Math.min(...pts.map((p) => p.u));
    out.push({ text: `소재 Ø${fmtNum(st.diameter)}`, p: { u: end - st.length * 0.45, v: st.diameter / 2 }, dx: 0, dy: -5, anchor: "start" });
  }
  if (lathe) ticks(uniq([0, ...pts.map((p) => p.u)]), (u, alt) => ({ text: fmtNum(u), p: { u, v: 0 }, dx: 0, dy: alt ? 27 : 15, anchor: "middle" }));
  else {
    const all = [...pts, ...full, ...holes, { u: 0, v: 0 }, { u: 70, v: 70 }];
    ticks(uniq(all.map((p) => p.u)), (u, alt) => ({ text: fmtNum(u), p: { u, v: 0 }, dx: 0, dy: alt ? 24 : 13, anchor: "middle" }));
    ticks(uniq(all.map((p) => p.v)), (v, alt) => ({ text: fmtNum(v), p: { u: 0, v }, dx: alt ? -22 : -7, dy: 4, anchor: "end" }));
  }
  // 테이퍼 끝 지름은 같은 지름의 직선 구간 치수가 있으면 생략한다
  return out.filter((l) => !l.soft || !out.some((o) => !o.soft && o.text === l.text)).map((l) => ({ ...l, text: task.mask?.[l.text] ?? l.text }));
}

function CncDrawing({ task, sim, upto, grade }: { task: CncTask; sim: CncSim | null; upto: number | null; grade: CncGrade | null }) {
  const view = useMemo(() => makeView(task), [task]);
  const labels = useMemo(() => drawingLabels(task, view), [task, view]);
  const sx = (u: number) => view.padL + (u - view.uMin) * view.k;
  const sy = (v: number) => view.padT + (view.vMax - v) * view.k;
  const poly = (pts: PlanePt[]) => pts.map((p) => `${sx(p.u).toFixed(1)},${sy(p.v).toFixed(1)}`).join(" ");
  const { contour, stock } = task.target;
  const outline = contour.flatMap((p, i) => (i ? samplePrim(p, 0.5).slice(1) : samplePrim(p, 0.5)));
  let partShape: ReactNode = null, stockShape: ReactNode = null;
  if (stock.kind === "lathe") {
    const R = stock.diameter / 2, first = contour[0].a, last = contour[contour.length - 1].b, far = last.u - stock.length;
    stockShape = <rect className="csim-stock" x={sx(far)} y={sy(R)} width={(0 - far) * view.k} height={R * view.k} />;
    partShape = <polygon className="csim-part" points={poly([{ u: first.u, v: 0 }, ...outline, { u: last.u, v: R }, { u: far, v: R }, { u: far, v: 0 }])} />;
  } else {
    const rect = <rect className={stock.part === "boss" ? "csim-stock" : "csim-part"} x={sx(stock.x0)} y={sy(stock.y1)} width={(stock.x1 - stock.x0) * view.k} height={(stock.y1 - stock.y0) * view.k} />;
    stockShape = rect;
    if (stock.part === "boss") partShape = <polygon className="csim-part" points={poly(outline)} />;
    if (stock.part === "pocket") partShape = <polygon className="csim-cleared" points={poly(outline)} />;
  }
  const blocks = sim?.blocks ?? [];
  const limit = upto === null ? Infinity : blocks[upto]?.moveTo ?? 0;
  const currentFrom = upto === null ? -1 : blocks[upto]?.moveFrom ?? -1;
  const moves = (sim?.moves ?? []).slice(0, Number.isFinite(limit) ? limit : undefined);
  const lastMove = moves[moves.length - 1];
  const tool = lastMove ? lastMove.prim.b : null;
  const start = task.machine === "lathe" ? { u: task.start.z, v: task.start.x / 2 } : { u: task.start.x, v: task.start.y };
  const marks = (grade?.issues ?? []).filter((i) => i.at);

  return <figure className="csim-figure">
    <svg className="csim-svg" viewBox={`0 0 ${view.W} ${view.H}`} role="img" aria-label={`${task.title} 목표 도면${sim ? "과 공구 경로" : ""}`}>
      {stockShape}
      {partShape}
      {stock.kind === "mill" && (task.target.holes ?? []).map((h) => <circle key={`${h.x}-${h.y}`} className="csim-hole" cx={sx(h.x)} cy={sy(h.y)} r={(h.d / 2) * view.k} />)}
      {stock.kind === "lathe" && <line className="csim-axis" x1={sx(view.uMin)} x2={view.W - 4} y1={sy(0)} y2={sy(0)} />}
      {contour.length > 0 && <polyline className="csim-contour" points={poly(outline)} />}
      <g className="csim-origin"><circle cx={sx(0)} cy={sy(0)} r={3} /></g>
      <rect className="csim-start" x={sx(start.u) - 3.5} y={sy(start.v) - 3.5} width={7} height={7} />
      {labels.map((l, i) => <text key={i} className="csim-label" x={sx(l.p.u) + l.dx} y={sy(l.p.v) + l.dy} textAnchor={l.anchor}>{l.text}</text>)}
      {moves.map((m, i) => {
        const cls = `${m.rapid ? "csim-rapid" : "csim-feed"}${i >= currentFrom && currentFrom >= 0 ? " is-current" : ""}`;
        if (Math.hypot(m.prim.b.u - m.prim.a.u, m.prim.b.v - m.prim.a.v) < 1e-6 && m.prim.kind === "line") return <circle key={i} className={`${cls} csim-plunge`} cx={sx(m.prim.a.u)} cy={sy(m.prim.a.v)} r={m.rapid ? 2.5 : 3.5} />;
        return <polyline key={i} className={cls} points={poly(samplePrim(m.prim, 0.5))} />;
      })}
      {tool && <circle className="csim-tool" cx={sx(tool.u)} cy={sy(tool.v)} r={4} />}
      {marks.map((m, i) => m.at && <g key={i} className="csim-issue"><circle cx={sx(m.at.u)} cy={sy(m.at.v)} r={7} /><text x={sx(m.at.u) + 9} y={sy(m.at.v) - 7}>{i + 1}</text></g>)}
    </svg>
    <figcaption className="csim-legend">
      <span><i className="csim-key is-contour" />목표 윤곽</span>
      <span><i className="csim-key is-rapid" />급속 G00</span>
      <span><i className="csim-key is-feed" />절삭 이송</span>
      <span><i className="csim-key is-start" />시작점</span>
      {stock.kind === "lathe" ? <span>아래 숫자: Z 좌표 · Ø: 지름</span> : <span>아래 X · 왼쪽 Y 좌표{stock.part !== "block" ? ` · 깊이 Z${fmtNum(stock.depth)}` : ""}</span>}
    </figcaption>
  </figure>;
}

/* ------------------------------------------------------------------ 본 화면 */
function feedText(feed: number | null, mode: "G94" | "G95") {
  return feed === null ? "F 없음" : `F${fmtNum(feed)} ${mode === "G95" ? "mm/rev" : "mm/min"}`;
}

/** 컴퓨터응용선반·밀링기능사 CNC 프로그램 연습: 도면을 보고 정삭 경로를 쓰고, 실행해 겹쳐 보고, 채점한다 */
export function CncPractice({ slug, backHref, machine }: { slug: string; backHref: string; machine: CncMachine }) {
  const tasks = CNC_TASKS[machine];
  const info = MACHINE_INFO[machine];
  const [filter, setFilter] = useState<Filter>("all");
  const [taskId, setTaskId] = useState(tasks[0].id);
  const task = tasks.find((t) => t.id === taskId) ?? tasks[0];
  const [drafts, setDrafts] = useState<Record<string, string>>({});
  const code = drafts[task.id] ?? task.skeleton;
  const [sim, setSim] = useState<CncSim | null>(null);
  const [step, setStep] = useState<number | null>(null);
  const [grade, setGrade] = useState<CncGrade | null>(null);
  const [showModel, setShowModel] = useState(false);
  const [picked, setPicked] = useState<string | null>(null);
  const [value, setValue] = useState("");
  const [calcOk, setCalcOk] = useState<boolean | null>(null);
  const [stats, setStats] = useState<CncStats>({});
  usePracticalSynced(() => setStats(readStats()));
  const section = useRef<HTMLElement>(null);
  useEffect(() => { setStats(readStats()); }, []);

  const record = (ok: boolean) => {
    const prev = stats[task.id] ?? { tried: 0, correct: 0, solved: false };
    const next = { ...stats, [task.id]: { tried: prev.tried + 1, correct: prev.correct + (ok ? 1 : 0), solved: prev.solved || ok } };
    setStats(next); writeStats(next);
  };
  const choose = (id: string) => {
    setTaskId(id); setSim(null); setStep(null); setGrade(null); setShowModel(false); setPicked(null); setValue(""); setCalcOk(null);
    requestAnimationFrame(() => section.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };
  const programText = task.kind === "program" ? code : task.shown ?? "";
  const run = () => { const s = simulateCnc(programText, machine, task.start); setSim(s); setStep(null); return s; };
  const stepBlocks = (sim?.blocks ?? []).map((b, i) => ({ b, i })).filter(({ b }) => b.moveTo > b.moveFrom);
  const stepPos = step === null ? -1 : stepBlocks.findIndex(({ i }) => i === step);
  const startStep = () => { const s = run(); const first = s.blocks.findIndex((b) => b.moveTo > b.moveFrom); setStep(first >= 0 ? first : null); };
  const moveStep = (d: number) => { const next = stepBlocks[stepPos + d]; if (next) setStep(next.i); };
  const check = () => { const s = run(); const g = gradeCncPath(s, task.target); setGrade(g); record(g.ok); };
  const pick = (choice: string) => { if (picked) return; setPicked(choice); record(choice === task.answer); if (!sim) run(); };
  const checkCalc = () => {
    if (calcOk !== null) return;
    const ok = gradeCncNumber(task, readNumberAnswer(value));
    if (ok === null) return;
    setCalcOk(ok); record(ok);
  };
  const current = step === null ? null : sim?.blocks[step] ?? null;
  const solved = tasks.filter((t) => stats[t.id]?.solved).length;
  const notes = sim?.notes ?? [];
  const listing = task.kind === "program" ? null : programText.split("\n");

  return <div className="wsim lsim csim">
    <header className="esim-bar wsim-bar">
      <PracticeBack href={backHref} />
      <div className="esim-bar__title">
        <span className="esim-bar__eyebrow">{slug} 실기 · CNC 프로그램 연습</span>
        <strong>{info.label}</strong>
      </div>
      <div className="wsim-status" aria-live="polite"><span>푼 과제 {solved}/{tasks.length}</span></div>
    </header>

    <p className="wsim-disclaimer">{info.note}. 코드 뜻은 원고가 예로 든 LinuxCNC 문서 기준이라 시험장 제어기의 코드표와 함께 확인해요. 도면은 연습용으로 새로 그렸어요.</p>

    <nav className="ptab-segments csim-filter" aria-label="과제 종류">
      {FILTERS.map((f) => <button key={f} type="button" className={filter === f ? "is-on" : ""} aria-pressed={filter === f} onClick={() => setFilter(f)}>{filterLabel(f)}</button>)}
    </nav>
    <ol className="csim-tasks" aria-label="과제 목록">
      {tasks.filter((t) => filter === "all" || t.kind === filter).map((t) => <li key={t.id}>
        <button type="button" className={t.id === task.id ? "is-on" : ""} aria-current={t.id === task.id ? "true" : undefined} onClick={() => choose(t.id)}>
          <b>{t.no}</b><span>{t.title}</span><small>{CNC_KIND_LABEL[t.kind]}{stats[t.id]?.solved ? " · ✓" : ""}</small>
        </button>
      </li>)}
    </ol>

    <section ref={section} className="wsim-item csim-card" aria-labelledby="csim-title">
      <div className="wsim-item__head">
        <span className="wsim-item__no">{task.no}</span>
        <strong id="csim-title">{task.title}</strong>
        <span className="wsim-item__area">{CNC_KIND_LABEL[task.kind]}</span>
        {stats[task.id] && <span className="wsim-item__pts">{stats[task.id].correct}/{stats[task.id].tried}</span>}
      </div>
      <ul className="csim-req">{task.requirements.map((r) => <li key={r}>{r}</li>)}</ul>

      <CncDrawing task={task} sim={sim} upto={step} grade={grade} />

      {task.kind === "program" && <div className="csim-editor">
        <label htmlFor="csim-code">프로그램 <small>시작점 {machine === "lathe" ? `X${fmtNum(task.start.x)} Z${fmtNum(task.start.z)}` : `X${fmtNum(task.start.x)} Y${fmtNum(task.start.y)} Z${fmtNum(task.start.z)}`}</small></label>
        <textarea id="csim-code" className="csim-code" rows={14} spellCheck={false} autoCapitalize="characters" autoCorrect="off" autoComplete="off" wrap="off" value={code}
          onChange={(e) => { const text = e.target.value; setDrafts((d) => ({ ...d, [task.id]: text })); setGrade(null); }} />
      </div>}

      {listing && <pre className="wsim-code csim-listing" aria-label="프로그램">{listing.map((l, i) => {
        const label = l.split(" ")[0];
        const cls = current?.line === i + 1 ? "is-on" : picked && label === task.answer ? "is-good" : picked && label === picked ? "is-bad" : undefined;
        return <span key={i} className={cls}>{l || " "}{"\n"}</span>;
      })}</pre>}

      <div className="csim-actions">
        {task.kind !== "calc" || task.shown ? <>
          <button type="button" className="button button-secondary" onClick={run}>실행</button>
          <button type="button" className="button button-secondary" onClick={startStep}>한 줄씩</button>
        </> : null}
        {task.kind === "program" && <>
          <button type="button" className="button button-primary" onClick={check}>채점</button>
          <button type="button" className="button button-secondary" onClick={() => { setDrafts((d) => ({ ...d, [task.id]: task.skeleton })); setSim(null); setStep(null); setGrade(null); }}>다시 쓰기</button>
        </>}
      </div>

      {current && <div className="csim-step" aria-live="polite">
        <div className="csim-step__nav">
          <button type="button" onClick={() => moveStep(-1)} disabled={stepPos <= 0} aria-label="이전 줄">◀</button>
          <span>{stepPos + 1}/{stepBlocks.length}</span>
          <button type="button" onClick={() => moveStep(1)} disabled={stepPos >= stepBlocks.length - 1} aria-label="다음 줄">▶</button>
          <button type="button" onClick={() => setStep(null)}>전체 보기</button>
        </div>
        <p><b>{current.line}번째 줄</b> <code>{current.text}</code></p>
        <p className="csim-step__state">끝 위치 {machine === "lathe" ? `X${fmtNum(current.pos.x)}(지름) Z${fmtNum(current.pos.z)}` : `X${fmtNum(current.pos.x)} Y${fmtNum(current.pos.y)} Z${fmtNum(current.pos.z)}`} · {feedText(current.feed, current.feedMode)} · 주축 {current.spindleDir === "M5" ? "정지" : `${current.spindleDir} ${current.spindle === null ? "" : `S${fmtNum(current.spindle)}`} ${current.spindleMode === "G96" ? "m/min" : "rpm"}`}</p>
      </div>}

      {notes.length > 0 && <ul className="csim-notes" aria-label="해석 안내">{notes.slice(0, 12).map((n, i) => <li key={i} className={`is-${n.level}`}>{n.text}</li>)}</ul>}

      {task.kind === "program" && grade && <div className="wsim-explain" aria-live="polite">
        <b className={grade.ok ? "lsim-ok" : "lsim-no"}>{grade.ok ? "OK — 목표 윤곽과 0.02 mm 안에서 맞아요" : `NG — ${grade.issues.length}곳을 고쳐야 해요`}</b>
        {!grade.ok && <ol className="csim-issues">{grade.issues.slice(0, 10).map((is, i) => <li key={i}>{is.text}</li>)}</ol>}
        <p>{task.explain}</p>
      </div>}

      {task.kind === "find" && <>
        <p className="wsim-prompt csim-question">어느 줄이 틀렸나요?</p>
        <div className="wsim-choices is-compact" role="radiogroup" aria-label="틀린 줄">
          {(task.choices ?? []).map((c) => {
            const state = picked ? (c === task.answer ? " is-answer" : c === picked ? " is-wrong" : "") : "";
            return <button key={c} type="button" role="radio" aria-checked={picked === c} disabled={Boolean(picked)} className={`wsim-choice${picked === c ? " is-on" : ""}${state}`} onClick={() => pick(c)}>{c}</button>;
          })}
        </div>
        {picked && <div className="wsim-explain">
          <b className={picked === task.answer ? "lsim-ok" : "lsim-no"}>{picked === task.answer ? "정답이에요" : `정답은 ${task.answer}`}</b>
          <p>{task.explain}</p>
        </div>}
      </>}

      {task.kind === "calc" && <>
        <p className="wsim-prompt csim-question">{task.question}</p>
        <form className="bsim-answer csim-answer" onSubmit={(e) => { e.preventDefault(); checkCalc(); }}>
          <label htmlFor="csim-input">답</label>
          <input id="csim-input" inputMode="decimal" autoComplete="off" value={value} disabled={calcOk !== null} onChange={(e) => setValue(e.target.value)} placeholder="숫자" />
          {task.unit && <span>{task.unit}</span>}
          <button type="submit" className="button button-primary" disabled={calcOk !== null || !value.trim()}>채점</button>
        </form>
        {calcOk !== null && <div className="wsim-explain">
          <b className={calcOk ? "lsim-ok" : "lsim-no"}>{calcOk ? "정답이에요" : `정답은 ${fmtNum(task.value ?? 0)} ${task.unit ?? ""}`}</b>
          <p>{task.explain}</p>
        </div>}
      </>}

      {(task.kind === "program" || picked || calcOk !== null) && <button type="button" className="wsim-link" onClick={() => setShowModel((v) => !v)}>{showModel ? "모범 프로그램 닫기" : "모범 프로그램 보기"}</button>}
      {showModel && <pre className="wsim-code csim-model" data-lang="모범 프로그램">{task.model}</pre>}

      <details className="csim-hints">
        <summary>힌트 {task.hints.length}개</summary>
        <ul>{task.hints.map((h) => <li key={h}>{h}</li>)}</ul>
      </details>
    </section>

    <footer className="wsim-foot"><Link className="button button-secondary" href={backHref} prefetch={false}>실기 탭으로</Link></footer>
  </div>;
}
