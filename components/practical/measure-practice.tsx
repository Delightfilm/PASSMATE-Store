"use client";

import { notePracticalWrite } from "@/lib/practical/record-events";
import { PracticeBack } from "./practical-ui";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { checkAnswer, fmt3, makeProblem, MEASURE_KINDS, MEASURE_RUNS_KEY, type MeasureCheck, type MeasureKind, type MeasureProblem, type MeasureRun } from "@/lib/practical/measure";
import { InstrumentView } from "./measure-instruments";

type Mode = "practice" | "exam";
const EXAM_KINDS: MeasureKind[] = ["vernier05", "vernier02", "center", "micro01", "micro001", "dial", "geometric", "cylinder", "dovetail"];
const EXAM_SECONDS = 1800;

const clock = (sec: number) => { const s = Math.max(0, Math.floor(sec)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; };
const newSeed = () => Math.floor(Math.random() * 1_000_000_000);

function saveRun(run: MeasureRun) {
  try { const raw = window.localStorage.getItem(MEASURE_RUNS_KEY); const list: unknown = raw ? JSON.parse(raw) : []; const prev = Array.isArray(list) ? (list as MeasureRun[]).filter((r) => r.at !== run.at) : []; window.localStorage.setItem(MEASURE_RUNS_KEY, JSON.stringify([run, ...prev].slice(0, 20))); notePracticalWrite(); } catch { /* 저장이 막혀도 결과는 화면에 남는다 */ }
}

/** 정밀측정기능사 측정 연습: 측정기 눈금 읽기·측정값 계산 (무작위 값) */
export function MeasurePractice({ backHref, initialMode, initialKind }: { backHref: string; initialMode: Mode; initialKind?: MeasureKind }) {
  const mode = initialMode;
  const [kind, setKind] = useState<MeasureKind>(initialKind ?? "vernier05");
  const [problems, setProblems] = useState<MeasureProblem[] | null>(null);
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, { value: string; work: string }>>({});
  const [checks, setChecks] = useState<Record<number, MeasureCheck>>({});
  const [stats, setStats] = useState({ correct: 0, total: 0 });
  const [zoom, setZoom] = useState(14);
  const [elapsed, setElapsed] = useState(0);
  const [finished, setFinished] = useState(false);
  const runAt = useRef(new Date().toISOString());

  // 무작위 값은 화면에서만 만든다 (서버 렌더와 어긋나지 않게)
  useEffect(() => {
    if (mode === "exam") setProblems(EXAM_KINDS.map((k) => makeProblem(k, newSeed())));
    else setProblems([makeProblem(kind, newSeed())]);
  }, [mode, kind]);
  useEffect(() => {
    if (mode !== "exam" || finished) return;
    const t = window.setInterval(() => setElapsed((v) => v + 1), 1000);
    return () => window.clearInterval(t);
  }, [mode, finished]);

  const problem = problems?.[index];
  const answer = answers[index] ?? { value: "", work: "" };
  const check = checks[index];
  const strict = mode === "exam";
  const setAnswer = (patch: Partial<{ value: string; work: string }>) => setAnswers((prev) => ({ ...prev, [index]: { ...answer, ...patch } }));

  const grade = () => {
    if (!problem) return;
    const result = checkAnswer(problem, answer.value, answer.work, strict);
    setChecks((prev) => ({ ...prev, [index]: result }));
    if (mode === "practice") {
      const next = { correct: stats.correct + result.score, total: stats.total + 1 };
      setStats(next);
      saveRun({ at: runAt.current, mode, correct: next.correct, total: next.total, seconds: 0 });
    }
  };
  const nextProblem = () => { setProblems([makeProblem(kind, newSeed())]); setAnswers({}); setChecks({}); };

  const finish = useCallback(() => {
    if (!problems) return;
    const results: Record<number, MeasureCheck> = {};
    problems.forEach((p, i) => { const a = answers[i] ?? { value: "", work: "" }; results[i] = checkAnswer(p, a.value, a.work, true); });
    setChecks(results);
    setFinished(true);
    const correct = Object.values(results).reduce((s, r) => s + r.score, 0);
    saveRun({ at: runAt.current, mode: "exam", correct, total: problems.length, seconds: elapsed });
  }, [problems, answers, elapsed]);
  useEffect(() => { if (mode === "exam" && !finished && elapsed >= EXAM_SECONDS) finish(); }, [mode, finished, elapsed, finish]);

  const examScore = useMemo(() => Object.values(checks).reduce((s, r) => s + r.score, 0), [checks]);
  const reveal = mode === "practice" ? Boolean(check) : finished;

  return <div className="wsim msim">
    <header className="esim-bar wsim-bar">
      <PracticeBack href={backHref} />
      <div className="esim-bar__title">
        <span className="esim-bar__eyebrow">정밀측정기능사 실기 · 측정 연습</span>
        <strong>{mode === "exam" ? "실전 과제 (30분)" : MEASURE_KINDS.find((k) => k.kind === kind)?.label}</strong>
      </div>
      <div className="wsim-status" aria-live="polite">
        {mode === "exam" && !finished && <span className={`wsim-timer${EXAM_SECONDS - elapsed <= 300 ? " is-low" : ""}`}>남은 시간 {clock(EXAM_SECONDS - elapsed)}</span>}
        {mode === "practice" && <span>맞힘 {stats.correct}/{stats.total}</span>}
        {mode === "exam" && <span>{index + 1}/{problems?.length ?? 0}문항</span>}
      </div>
      <div className="esim-seg" role="group" aria-label="모드">
        <Link className={mode === "practice" ? "is-on" : ""} href={`?mode=practice&kind=${kind}`} prefetch={false}>연습</Link>
        <Link className={mode === "exam" ? "is-on" : ""} href="?mode=exam" prefetch={false}>실전</Link>
      </div>
    </header>

    <p className="wsim-disclaimer">값은 매번 무작위로 바뀌어요. 공개문제 기록 규칙대로 mm 값은 소수 셋째 자리까지 쓰고, 계산이 필요한 값은 계산 과정(공식 포함)을 쓰세요. {mode === "exam" ? "실전은 규칙을 어기면 값이 맞아도 0점이에요." : "연습은 값이 맞으면 규칙 위반을 알려 주기만 해요."} 화면 눈금은 실제 기기와 모양이 다를 수 있어요.</p>

    {mode === "practice" && <div className="msim-kinds" role="tablist" aria-label="연습 종류">
      {(["read", "calc"] as const).map((group) => <div key={group}><b>{group === "read" ? "눈금 읽기" : "측정값 계산"}</b>
        {MEASURE_KINDS.filter((k) => k.group === group).map((k) => <button key={k.kind} type="button" role="tab" aria-selected={k.kind === kind} className={k.kind === kind ? "is-on" : ""} onClick={() => { setKind(k.kind); setAnswers({}); setChecks({}); }}>{k.label}<small>{k.task}</small></button>)}
      </div>)}
    </div>}

    {mode === "exam" && finished && problems && <section className="wsim-result" aria-labelledby="msim-result">
      <h2 id="msim-result">결과 <b className={examScore / problems.length >= 0.6 ? "is-good" : "is-bad"}>{examScore}/{problems.length}문항</b> <small>규칙을 지켜 맞힌 문항 수예요. 실제 채점 배점과는 달라요</small></h2>
      <ol className="msim-review">{problems.map((p, i) => <li key={i}><button type="button" className="wsim-link" onClick={() => setIndex(i)}>{i + 1}. {p.title}</button> <span className={checks[i]?.score ? "is-good" : "is-bad"}>{checks[i]?.message}</span></li>)}</ol>
    </section>}

    {!problem ? <p className="wsim-notice">문제를 만드는 중이에요…</p> : <article className={`wsim-item msim-card${check ? (check.score ? " is-good" : check.valueOk ? " is-part" : " is-bad") : ""}`}>
      <div className="wsim-item__head"><span className="wsim-item__no">{problem.task}</span><span className="wsim-item__area">{problem.title}</span></div>
      <p className="wsim-prompt">{problem.prompt}</p>
      {problem.view && <>
        {problem.view.type === "vernier" && <div className="msim-zoom" role="group" aria-label="확대">확대 {[8, 14, 24, 40].map((z) => <button key={z} type="button" className={z === zoom ? "is-on" : ""} onClick={() => setZoom(z)}>{z === 8 ? "전체" : `${z / 8 * 100 | 0}%`}</button>)}</div>}
        <InstrumentView view={problem.view} reveal={reveal} zoom={zoom} />
      </>}
      {problem.given && <div className="wsim-tablewrap"><table className="wsim-table"><tbody>{problem.given.map((g) => <tr key={g.label}><th>{g.label}</th><td>{g.value}</td></tr>)}</tbody></table></div>}
      {problem.needsWork && <label className="wsim-work"><span>계산 과정 (공식 포함) <small>실전에서는 비우면 0점</small></span><textarea rows={3} value={answer.work} disabled={reveal} onChange={(e) => setAnswer({ work: e.target.value })} placeholder="예: 중심거리 = L − (d₁ + d₂)/2 = …" /></label>}
      <div className="wsim-blank">
        <label htmlFor="msim-answer">측정값</label>
        <div className="wsim-blank__row"><input id="msim-answer" inputMode="decimal" autoComplete="off" value={answer.value} disabled={reveal} onChange={(e) => setAnswer({ value: e.target.value })} onKeyDown={(e) => { if (e.key === "Enter" && mode === "practice" && !check) grade(); }} placeholder="0.000" /><span className="wsim-unit">mm</span></div>
      </div>
      {check && <p className={`msim-msg ${check.score ? "is-good" : check.valueOk ? "is-part" : "is-bad"}`} role="status">{check.message}</p>}
      {reveal && <div className="wsim-explain"><b>풀이 · 정답 {fmt3(problem.answer)} mm</b><p>{problem.explanation}</p></div>}
      <div className="msim-actions">
        {mode === "practice" && !check && <button type="button" className="button button-primary" onClick={grade}>채점하기</button>}
        {mode === "practice" && check && <button type="button" className="button button-primary" onClick={nextProblem}>다음 문제</button>}
        {mode === "exam" && <>
          <button type="button" className="button button-secondary" disabled={index === 0} onClick={() => setIndex(index - 1)}>이전</button>
          {index + 1 < (problems?.length ?? 0) && <button type="button" className="button button-secondary" onClick={() => setIndex(index + 1)}>다음</button>}
          {!finished && <button type="button" className="button button-primary" onClick={() => { if (window.confirm("제출하고 채점할까요?")) finish(); }}>제출하고 채점</button>}
        </>}
      </div>
    </article>}

    <footer className="wsim-foot"><Link className="button button-secondary" href={backHref} prefetch={false}>실기 탭으로</Link></footer>
  </div>;
}
