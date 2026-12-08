"use client";

import { notePracticalWrite } from "@/lib/practical/record-events";
import { PracticeBack, usePracticalSynced } from "./practical-ui";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { colToLetters, formatCell, type CellResult } from "@/lib/practical/sheet-engine";
import {
  FUNCTION_HELP, SHEET_STATS_KEY, gradeSheetTask, targetCells, taskBounds, tasksForGrade,
  type SheetGrade, type SheetGradeResult, type SheetStats, type SheetTask,
} from "@/lib/practical/sheet-tasks";

function readStats(): SheetStats {
  try { const raw = window.localStorage.getItem(SHEET_STATS_KEY); const parsed: unknown = raw ? JSON.parse(raw) : {}; return parsed && typeof parsed === "object" ? (parsed as SheetStats) : {}; } catch { return {}; }
}
function writeStats(stats: SheetStats) {
  try { window.localStorage.setItem(SHEET_STATS_KEY, JSON.stringify(stats)); notePracticalWrite(); } catch { /* 저장이 막혀도 화면 기록은 남는다 */ }
}

const alignOf = (v: CellResult) => (typeof v === "number" ? "is-num" : typeof v === "string" || v === null ? "" : "is-center");

/** 워크시트처럼 열 글자·행 번호가 붙은 표. 정답 칸은 채점 전에는 비워 두고 채점 뒤에 내 값과 정답을 함께 보인다 */
function SheetGrid({ task, result }: { task: SheetTask; result: SheetGradeResult | null }) {
  const { cols, rows } = taskBounds(task);
  const graded = new Map((result?.cells ?? []).map((c) => [c.address, c]));
  const targets = new Set(targetCells(task));
  const letters = Array.from({ length: cols }, (_, i) => colToLetters(i + 1));
  return <div className="ssim-gridwrap" role="region" aria-label="워크시트 (가로로 밀어 볼 수 있어요)" tabIndex={0}>
    <table className="ssim-grid">
      <thead><tr><th scope="col" className="ssim-corner" aria-label="행·열 머리글" />{letters.map((l) => <th key={l} scope="col">{l}</th>)}</tr></thead>
      <tbody>{Array.from({ length: rows }, (_, r) => r + 1).map((row) => <tr key={row}>
        <th scope="row">{row}</th>
        {letters.map((l) => {
          const address = `${l}${row}`;
          const format = task.formats?.[l];
          if (targets.has(address)) {
            const g = graded.get(address);
            if (!g) return <td key={address} className="is-target" aria-label={`${address} 정답 칸`} />;
            return <td key={address} className={`is-target ${g.ok ? "is-good" : "is-bad"} ${alignOf(g.user)}`}>
              <span className="ssim-user">{formatCell(g.user, format)}</span>
              {!g.ok && <span className="ssim-expect">정답 {formatCell(g.expected, format)}</span>}
            </td>;
          }
          const raw = task.cells[address];
          const value: CellResult = raw === undefined ? null : raw;
          const label = typeof value === "string" && /^\[.+\]$/.test(value);
          return <td key={address} className={`${alignOf(value)}${label ? " is-label" : ""}`}>{formatCell(value, format)}</td>;
        })}
      </tr>)}</tbody>
    </table>
  </div>;
}

const rangeText = (task: SheetTask) => task.target.from === task.target.to ? `[${task.target.col}${task.target.from}]` : `[${task.target.col}${task.target.from}:${task.target.col}${task.target.to}]`;

/** 컴퓨터활용능력 실기 계산작업 연습: 표를 보고 수식을 써서 채점한다 */
export function SheetPractice({ slug, backHref, grade, initialTaskId }: { slug: string; backHref: string; grade: SheetGrade; initialTaskId?: string }) {
  const tasks = useMemo(() => tasksForGrade(grade), [grade]);
  const [taskId, setTaskId] = useState<string | null>(null);
  const [formula, setFormula] = useState("");
  const [result, setResult] = useState<SheetGradeResult | null>(null);
  const [counted, setCounted] = useState(false);
  const [showList, setShowList] = useState(false);
  const [streak, setStreak] = useState(0);
  const [session, setSession] = useState({ tried: 0, correct: 0 });
  const [stats, setStats] = useState<SheetStats>({});
  usePracticalSynced(() => setStats(readStats()));
  const input = useRef<HTMLInputElement>(null);

  const pick = (id: string) => { setTaskId(id); setFormula(""); setResult(null); setCounted(false); setShowList(false); };
  const pickRandom = () => {
    const pool = tasks.filter((t) => t.id !== taskId);
    const list = pool.length ? pool : tasks;
    pick(list[Math.floor(Math.random() * list.length)].id);
  };
  // 무작위 문제는 화면이 붙은 뒤에 고른다 (서버 화면과 어긋나지 않도록)
  useEffect(() => {
    setStats(readStats());
    const first = tasks.find((t) => t.id === initialTaskId) ?? tasks[Math.floor(Math.random() * tasks.length)];
    if (first) pick(first.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [grade]);

  const task = tasks.find((t) => t.id === taskId) ?? null;
  const total = stats[grade];
  const solved = new Set(total?.solved ?? []);

  const check = () => {
    if (!task) return;
    const graded = gradeSheetTask(task, formula);
    if (!graded) { input.current?.focus(); return; }
    setResult(graded);
    if (counted) {
      // 같은 문제를 고쳐 다시 채점하면 시도·정답 수는 처음 한 번만 세고, 맞힌 문제 표시만 남긴다
      const prev = stats[grade];
      if (graded.ok && prev && Array.isArray(prev.solved) && !prev.solved.includes(task.id)) {
        const next: SheetStats = { ...stats, [grade]: { ...prev, solved: [...prev.solved, task.id] } };
        setStats(next); writeStats(next);
      }
      return;
    }
    setCounted(true);
    const ok = graded.ok;
    const nextStreak = ok ? streak + 1 : 0;
    setStreak(nextStreak);
    setSession((s) => ({ tried: s.tried + 1, correct: s.correct + (ok ? 1 : 0) }));
    const prev = stats[grade] ?? { tried: 0, correct: 0, best: 0, solved: [] };
    const prevSolved = Array.isArray(prev.solved) ? prev.solved : [];
    const next: SheetStats = { ...stats, [grade]: { tried: prev.tried + 1, correct: prev.correct + (ok ? 1 : 0), best: Math.max(prev.best, nextStreak), solved: ok && !prevSolved.includes(task.id) ? [...prevSolved, task.id] : prevSolved } };
    setStats(next); writeStats(next);
  };

  const number = task ? tasks.indexOf(task) + 1 : 0;
  const fill = task ? task.target.from !== task.target.to : false;
  const first = task ? `${task.target.col}${task.target.from}` : "";
  const wrongCells = result?.cells.filter((c) => !c.ok).length ?? 0;
  const helpNames = task ? task.required.filter((name) => FUNCTION_HELP[name]) : [];

  return <div className="wsim lsim ssim">
    <header className="esim-bar wsim-bar">
      <PracticeBack href={backHref} />
      <div className="esim-bar__title">
        <span className="esim-bar__eyebrow">{slug} 실기 · 엑셀 함수 계산</span>
        <strong>{task ? task.title : "문제를 고르는 중이에요"}</strong>
      </div>
      <div className="wsim-status" aria-live="polite"><span>이번 {session.correct}/{session.tried} · 연속 {streak}</span></div>
    </header>

    <p className="wsim-disclaimer">컴퓨터활용능력 {grade} 실기의 계산작업처럼 표를 보고 수식을 써 보세요. 첫 칸에 쓴 수식을 아래로 채우기 한 것처럼 모든 칸을 채점하고, 요구한 함수를 썼는지도 함께 봐요. 표의 자료는 연습용으로 만든 예시예요.{total ? ` 누적 ${total.correct}/${total.tried} · 최고 연속 ${total.best} · 맞힌 문제 ${solved.size}/${tasks.length}` : ""}</p>

    <div className="ptab-segments ssim-tools">
      <button type="button" onClick={pickRandom}>무작위 문제</button>
      <button type="button" className={showList ? "is-on" : ""} aria-expanded={showList} aria-controls="ssim-list" onClick={() => setShowList((v) => !v)}>문제 목록 {tasks.length}개</button>
    </div>
    {showList && <ol id="ssim-list" className="ssim-list">{tasks.map((t, i) => <li key={t.id}>
      <button type="button" className={t.id === taskId ? "is-on" : ""} aria-current={t.id === taskId ? "true" : undefined} onClick={() => pick(t.id)}>
        <span className="ssim-list__no">{i + 1}</span>
        <span className="ssim-list__title">{t.title}<small>{t.topic} · {t.required.join(", ")}</small></span>
        {solved.has(t.id) && <span className="ssim-list__done" aria-label="맞힌 문제">✓</span>}
      </button>
    </li>)}</ol>}

    {task && <section className="wsim-item lsim-card" aria-labelledby="ssim-prompt">
      <div className="wsim-item__head">
        <span className="wsim-item__no">{number}번</span>
        <span className="wsim-item__area">{task.topic}</span>
        <span className="wsim-item__pts">{task.grades.length > 1 ? "1·2급 공통" : `${task.grades[0]}`}</span>
      </div>
      <p id="ssim-prompt" className="wsim-prompt">{task.prompt}</p>
      <SheetGrid task={task} result={result} />

      <form className="ssim-form" onSubmit={(e) => { e.preventDefault(); check(); }}>
        <label htmlFor="ssim-input">{first} 셀에 입력할 수식</label>
        <div className="ssim-fx">
          <span aria-hidden="true">fx</span>
          <input id="ssim-input" ref={input} value={formula} onChange={(e) => { setFormula(e.target.value); if (result) setResult(null); }}
            placeholder="=SUM(A1:A5)" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} inputMode="text" lang="en" />
          <button type="submit" className="button button-primary" disabled={!formula.trim()}>채점</button>
        </div>
        <p className="lsim-hint">{fill ? `[${first}]에 쓴 수식을 ${rangeText(task)}까지 채우기 한 결과로 채점해요. 고정할 범위에는 $를 붙이세요.` : `${rangeText(task)} 한 칸에 들어갈 수식이에요.`} 등호(=)는 빼도 돼요.</p>
      </form>

      {result && <div className="wsim-explain" aria-live="polite">
        <b className={result.ok ? "lsim-ok" : "lsim-no"}>{result.ok ? "정답이에요" : "다시 확인해 보세요"}</b>
        {result.syntaxError && <p>수식을 읽을 수 없어요. {result.syntaxError}</p>}
        {!result.syntaxError && result.missing.length > 0 && <p>요구한 함수가 빠졌어요: {result.missing.join(", ")}</p>}
        {!result.syntaxError && wrongCells > 0 && <p>{result.cells.length}칸 중 {wrongCells}칸의 결과가 정답과 달라요. 표의 빨간 칸에서 정답을 확인하세요.</p>}
        {!result.syntaxError && fill && result.formulas.length > 1 && <p className="ssim-code">채우기 결과: {result.formulas[0]} → … → {result.formulas[result.formulas.length - 1]}</p>}
        <p className="ssim-code">모범 수식 {first}: {task.model}{fill ? ` (→ ${task.target.col}${task.target.to}까지 채우기)` : ""}</p>
        <p>{task.tip}</p>
        {helpNames.length > 0 && <ul className="ssim-help">{helpNames.map((name) => <li key={name}>{FUNCTION_HELP[name]}</li>)}</ul>}
        <p className="lsim-hint">같은 답이 나오는 다른 수식도 요구한 함수를 쓰면 정답으로 쳐요. 수식을 고쳐 다시 채점할 수 있어요.</p>
      </div>}

      <div className="lsim-actions">
        <button type="button" className={`button ${result?.ok ? "button-primary" : "button-secondary"}`} onClick={pickRandom}>{result?.ok ? "다음 문제" : "다른 문제"}</button>
      </div>
    </section>}

    <footer className="wsim-foot"><Link className="button button-secondary" href={backHref} prefetch={false}>실기 탭으로</Link></footer>
  </div>;
}

