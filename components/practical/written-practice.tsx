"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { blankAnswerText, gradeItem, gradeSet, PASS_PERCENT, type BlankAnswer, type ItemResult, type SetResult } from "@/lib/practical/written-grade";
import { writtenPracticeHref, writtenRunsKey, type WrittenRun } from "@/lib/practical/written-sets";
import type { WrittenBlank, WrittenItem, WrittenSet } from "@/lib/practical/written-types";

type Mode = "practice" | "exam";
type Props = { set: WrittenSet; backHref: string; initialMode: Mode; area?: string; retryWrong?: boolean };
type Answers = Record<string, BlankAnswer[]>;

const clock = (sec: number) => {
  const s = Math.max(0, Math.floor(sec));
  const h = Math.floor(s / 3600); const m = Math.floor((s % 3600) / 60); const r = s % 60;
  return `${h ? `${h}:` : ""}${String(m).padStart(h ? 2 : 1, "0")}:${String(r).padStart(2, "0")}`;
};

function readRuns(slug: string): WrittenRun[] {
  try { const raw = window.localStorage.getItem(writtenRunsKey(slug)); const parsed: unknown = raw ? JSON.parse(raw) : []; return Array.isArray(parsed) ? (parsed as WrittenRun[]) : []; } catch { return []; }
}
function writeRun(slug: string, run: WrittenRun) {
  try { const rest = readRuns(slug).filter((item) => item.at !== run.at); window.localStorage.setItem(writtenRunsKey(slug), JSON.stringify([run, ...rest].slice(0, 20))); } catch { /* 저장이 막혀도 결과는 화면에 남는다 */ }
}

/** 필답형 실기 답안 연습 화면: 연습(문항마다 바로 채점) · 실전(실제 시험 시간, 제출 후 채점) */
export function WrittenPractice({ set, backHref, initialMode, area, retryWrong }: Props) {
  const mode = initialMode;
  const [items, setItems] = useState<WrittenItem[]>(() => (area ? set.items.filter((item) => item.area === area) : set.items));
  const [notice, setNotice] = useState<string | null>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [work, setWork] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState<Set<string>>(new Set());
  const [submitted, setSubmitted] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const runAt = useRef(new Date().toISOString());

  // 지난 기록에서 틀린 문항만 다시 풀기
  useEffect(() => {
    if (!retryWrong) return;
    const wrong = new Set(readRuns(set.slug)[0]?.wrong ?? []);
    const picked = set.items.filter((item) => wrong.has(item.id));
    if (picked.length) { setItems(picked); setNotice(`지난 기록에서 틀린 ${picked.length}문항만 모았어요`); }
    else setNotice("지난 기록에 틀린 문항이 없어 전체 문항을 보여 줘요");
  }, [retryWrong, set]);

  const finished = mode === "exam" ? submitted : false;
  useEffect(() => {
    if (finished) return;
    const timer = window.setInterval(() => setElapsed((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [finished]);

  const remaining = set.timeLimitSeconds - elapsed;
  const result: SetResult = useMemo(() => gradeSet(items, answers), [items, answers]);
  const checkedResult = useMemo(() => gradeSet(items.filter((item) => checked.has(item.id)), answers), [items, checked, answers]);

  const elapsedRef = useRef(0);
  elapsedRef.current = elapsed;
  const save = useCallback((graded: SetResult) => {
    const wrong = graded.items.filter((r) => r.score < r.max && !r.pending).map((r) => r.id);
    writeRun(set.slug, { at: runAt.current, mode, score: graded.score, max: graded.max, percent: graded.percent, pass: graded.pass, wrong, seconds: elapsedRef.current });
  }, [set.slug, mode]);

  const submit = useCallback(() => { setSubmitted(true); }, []);
  // 시간이 다 되면 자동 제출
  useEffect(() => { if (mode === "exam" && !submitted && remaining <= 0) submit(); }, [mode, submitted, remaining, submit]);
  // 제출·스스로 채점이 바뀔 때마다 기록 갱신
  useEffect(() => { if (mode === "exam" && submitted) save(result); }, [mode, submitted, result, save]);
  useEffect(() => { if (mode === "practice" && checked.size > 0) save(checkedResult); }, [mode, checked, checkedResult, save]);
  // 실전 진행 중 나가기 경고
  useEffect(() => {
    if (mode !== "exam" || submitted) return;
    const warn = (event: BeforeUnloadEvent) => { event.preventDefault(); };
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [mode, submitted]);

  const setBlank = (id: string, index: number, patch: Partial<BlankAnswer>) => setAnswers((prev) => {
    const list = [...(prev[id] ?? [])];
    list[index] = { ...(list[index] ?? { value: "" }), ...patch };
    return { ...prev, [id]: list };
  });
  const check = (id: string) => setChecked((prev) => new Set(prev).add(id));
  const retry = (id: string) => {
    setChecked((prev) => { const next = new Set(prev); next.delete(id); return next; });
    setAnswers((prev) => { const next = { ...prev }; delete next[id]; return next; });
  };

  const answered = items.filter((item) => (answers[item.id] ?? []).some((a) => a?.value?.trim())).length;
  const reveal = (id: string) => (mode === "exam" ? submitted : checked.has(id));
  const confirmSubmit = () => {
    const left = items.length - answered;
    if (left > 0 && !window.confirm(`아직 답을 쓰지 않은 문항이 ${left}개 있어요. 제출할까요?`)) return;
    submit();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return <div className="wsim">
    <header className="esim-bar wsim-bar">
      <Link className="esim-back" href={backHref} prefetch={false} aria-label="실기 탭으로 돌아가기">←</Link>
      <div className="esim-bar__title">
        <span className="esim-bar__eyebrow">{set.slug} 실기 · 필답형 답안 연습</span>
        <strong>{set.subject}{area ? ` · ${area}` : ""}</strong>
      </div>
      <div className="wsim-status" aria-live="polite">
        {mode === "exam" && !submitted && <span className={`wsim-timer${remaining <= 300 ? " is-low" : ""}`} aria-label="남은 시간">⏱ {clock(remaining)}</span>}
        <span>{answered}/{items.length}문항 작성</span>
      </div>
      <div className="esim-seg" role="group" aria-label="모드">
        <Link className={mode === "practice" ? "is-on" : ""} aria-current={mode === "practice" ? "page" : undefined} href={writtenPracticeHref(set.slug, { mode: "practice", area })} prefetch={false}>연습</Link>
        <Link className={mode === "exam" ? "is-on" : ""} aria-current={mode === "exam" ? "page" : undefined} href={writtenPracticeHref(set.slug, { mode: "exam" })} prefetch={false}>실전</Link>
      </div>
    </header>

    <p className="wsim-disclaimer">PASSMATE가 출제기준 범위에서 새로 만든 연습 문제예요. 실제 시험의 문항 수·배점·채점과 다를 수 있어요.{mode === "exam" ? ` 실제 시험 시간 ${clock(set.timeLimitSeconds)} 안에 모두 풀고 제출하세요.` : " 문항마다 답을 쓰고 채점하기를 누르세요."}</p>
    {notice && <p className="wsim-notice">{notice}</p>}

    {mode === "exam" && submitted && <ResultPanel result={result} items={items} />}
    {mode === "practice" && checked.size > 0 && <div className="wsim-score" aria-live="polite">채점한 {checked.size}문항 <b>{checkedResult.score}/{checkedResult.max}점</b> · 100점 환산 <b className={checkedResult.pass ? "is-good" : "is-bad"}>{checkedResult.percent}점</b></div>}

    <ol className="wsim-items">
      {items.map((item, index) => <ItemCard key={item.id} no={index + 1} item={item} answers={answers[item.id] ?? []} work={work[item.id] ?? ""}
        locked={mode === "exam" ? submitted : checked.has(item.id)} revealed={reveal(item.id)} result={reveal(item.id) ? gradeItem(item, answers[item.id]) : null}
        onBlank={(i, patch) => setBlank(item.id, i, patch)} onWork={(value) => setWork((prev) => ({ ...prev, [item.id]: value }))}
        onCheck={mode === "practice" ? () => check(item.id) : undefined} onRetry={mode === "practice" ? () => retry(item.id) : undefined} />)}
    </ol>

    <footer className="wsim-foot">
      {mode === "exam" && !submitted && <button type="button" className="button button-primary" onClick={confirmSubmit}>답안 제출하고 채점</button>}
      {mode === "exam" && submitted && <Link className="button button-primary" href={writtenPracticeHref(set.slug, { mode: "practice", retry: "wrong" })} prefetch={false}>틀린 문항 다시 풀기</Link>}
      <Link className="button button-secondary" href={backHref} prefetch={false}>실기 탭으로</Link>
    </footer>
  </div>;
}

function ResultPanel({ result, items }: { result: SetResult; items: WrittenItem[] }) {
  const byArea = new Map<string, { score: number; max: number }>();
  result.items.forEach((r, i) => { const a = items[i].area; const cur = byArea.get(a) ?? { score: 0, max: 0 }; byArea.set(a, { score: cur.score + r.score, max: cur.max + r.max }); });
  const weakest = Array.from(byArea.entries()).filter(([, v]) => v.max > 0).sort((x, y) => x[1].score / x[1].max - y[1].score / y[1].max)[0];
  return <section className="wsim-result" aria-labelledby="wsim-result-title">
    <h2 id="wsim-result-title">채점 결과 <b className={result.pass ? "is-good" : "is-bad"}>{result.percent}점</b> <small>{result.pass ? "합격 기준 통과" : `합격 기준 ${PASS_PERCENT}점 미만`}</small></h2>
    {result.pending > 0 && <p>서술형 {result.pending}문항은 아래에서 모범 답안과 비교해 직접 채점하면 점수에 들어가요.</p>}
    <ul className="wsim-areas">{Array.from(byArea.entries()).map(([area, v]) => <li key={area}><span>{area}</span><b>{Math.round(v.score * 10) / 10}/{v.max}</b></li>)}</ul>
    {weakest && weakest[1].score < weakest[1].max && <p>가장 약한 영역은 <b>{weakest[0]}</b>이에요. 해설을 읽고 이 영역을 연습 모드로 다시 풀어 보세요.</p>}
  </section>;
}

type CardProps = {
  no: number; item: WrittenItem; answers: BlankAnswer[]; work: string; locked: boolean; revealed: boolean; result: ItemResult | null;
  onBlank: (index: number, patch: Partial<BlankAnswer>) => void; onWork: (value: string) => void; onCheck?: () => void; onRetry?: () => void;
};

function ItemCard({ no, item, answers, work, locked, revealed, result, onBlank, onWork, onCheck, onRetry }: CardProps) {
  const state = result ? (result.pending ? "is-pending" : result.score >= result.max ? "is-good" : result.score > 0 ? "is-part" : "is-bad") : "";
  return <li className={`wsim-item ${state}`} id={`q-${item.id}`}>
    <div className="wsim-item__head">
      <span className="wsim-item__no">문제 {no}</span>
      <span className="wsim-item__area">{item.area}</span>
      <span className="wsim-item__pts">{result ? `${result.score}/${item.points}점` : `${item.points}점`}</span>
    </div>
    <p className="wsim-prompt">{item.prompt}</p>
    {item.table && <div className="wsim-tablewrap"><table className="wsim-table">{item.table.caption && <caption>{item.table.caption}</caption>}<thead><tr>{item.table.head.map((h, i) => <th key={i}>{h}</th>)}</tr></thead><tbody>{item.table.rows.map((row, r) => <tr key={r}>{row.map((cell, c) => <td key={c}>{cell}</td>)}</tr>)}</tbody></table></div>}
    {item.code && <pre className="wsim-code" data-lang={item.code.lang}><code>{item.code.text}</code></pre>}
    {item.showWork && <label className="wsim-work"><span>풀이 과정 <small>채점하지 않아요</small></span><textarea value={work} onChange={(e) => onWork(e.target.value)} rows={3} disabled={locked && !revealed} placeholder="식 → 대입 → 답 순서로 적어 보세요" /></label>}
    <div className="wsim-blanks">{item.blanks.map((blank, i) => <BlankField key={i} blank={blank} answer={answers[i]} locked={locked} revealed={revealed} result={result?.blanks[i]} onChange={(patch) => onBlank(i, patch)} id={`${item.id}-${i}`} />)}</div>
    {onCheck && !revealed && <button type="button" className="button button-primary wsim-check" onClick={onCheck}>채점하기</button>}
    {revealed && <div className="wsim-explain"><b>해설</b><p>{item.explanation}</p>{onRetry && <button type="button" className="wsim-link" onClick={onRetry}>이 문항 다시 풀기</button>}</div>}
  </li>;
}

function BlankField({ blank, answer, locked, revealed, result, onChange, id }: { blank: WrittenBlank; answer?: BlankAnswer; locked: boolean; revealed: boolean; result?: ItemResult["blanks"][number]; onChange: (patch: Partial<BlankAnswer>) => void; id: string }) {
  const value = answer?.value ?? "";
  const mark = revealed && result && !result.pending ? (result.correct ? "✓" : result.score > 0 ? "△" : "✗") : null;
  return <div className={`wsim-blank${mark ? ` is-${result!.correct ? "good" : result!.score > 0 ? "part" : "bad"}` : ""}`}>
    <label htmlFor={id}>{blank.label}{blank.kind === "list" ? ` (${blank.count}가지, 줄마다 하나씩)` : ""}</label>
    <div className="wsim-blank__row">
      {blank.kind === "number" && <input id={id} inputMode="decimal" autoComplete="off" value={value} disabled={locked} onChange={(e) => onChange({ value: e.target.value })} placeholder="숫자" />}
      {blank.kind === "text" && <input id={id} autoComplete="off" autoCapitalize="off" spellCheck={false} value={value} disabled={locked} onChange={(e) => onChange({ value: e.target.value })} placeholder="답" />}
      {(blank.kind === "list" || blank.kind === "self") && <textarea id={id} rows={blank.kind === "list" ? Math.max(2, blank.count) : 3} spellCheck={false} value={value} disabled={locked} onChange={(e) => onChange({ value: e.target.value })} placeholder={blank.kind === "list" ? "한 줄에 하나씩" : "답안을 서술하세요"} />}
      {blank.kind === "number" && blank.unit && <span className="wsim-unit">{blank.unit}</span>}
      {mark && <span className="wsim-mark" aria-label={mark === "✓" ? "정답" : mark === "△" ? "부분 정답" : "오답"}>{mark}</span>}
    </div>
    {revealed && <div className="wsim-answer">{blank.kind === "self" ? "모범 답안" : "정답"}: <b>{blankAnswerText(blank)}</b></div>}
    {revealed && blank.kind === "self" && <div className="wsim-self" role="group" aria-label="스스로 채점">
      {(["full", "half", "none"] as const).map((grade) => <button key={grade} type="button" className={answer?.self === grade ? "is-on" : ""} aria-pressed={answer?.self === grade} onClick={() => onChange({ self: grade })}>{grade === "full" ? "맞음" : grade === "half" ? "부분" : "틀림"}</button>)}
    </div>}
  </div>;
}
