"use client";

import { notePracticalWrite } from "@/lib/practical/record-events";
import { PracticeBack, usePracticalSynced } from "./practical-ui";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { gradeBake, makeBakeQuestion, type BakeQuestion } from "@/lib/practical/bake-drill";
import { BAKE_KINDS, BAKE_STATS_KEY, bakeDrillHref, type BakeKind, type BakeStats } from "@/lib/practical/bake-meta";

function readStats(): BakeStats {
  try { const raw = window.localStorage.getItem(BAKE_STATS_KEY); const parsed: unknown = raw ? JSON.parse(raw) : {}; return parsed && typeof parsed === "object" ? (parsed as BakeStats) : {}; } catch { return {}; }
}
function writeStats(stats: BakeStats) {
  try { window.localStorage.setItem(BAKE_STATS_KEY, JSON.stringify(stats)); notePracticalWrite(); } catch { /* 저장이 막혀도 화면 기록은 남는다 */ }
}
const show = (q: BakeQuestion) => `${q.answer.toLocaleString("ko-KR", { maximumFractionDigits: q.digits === 0 ? 0 : q.digits })}${q.unit ? ` ${q.unit}` : ""}`;

/** 제과·제빵 배합·온도 계산 연습: 종류를 고르고 끝없이 새 숫자로 푼다 */
export function BakePractice({ slug, backHref, initialKind }: { slug: string; backHref: string; initialKind: BakeKind }) {
  const kind = initialKind;
  const [question, setQuestion] = useState<BakeQuestion | null>(null);
  const [round, setRound] = useState(0);
  const [value, setValue] = useState("");
  const [result, setResult] = useState<boolean | null>(null);
  const [streak, setStreak] = useState(0);
  const [session, setSession] = useState({ tried: 0, correct: 0 });
  const [stats, setStats] = useState<BakeStats>({});
  usePracticalSynced(() => setStats(readStats()));
  const input = useRef<HTMLInputElement>(null);
  // 무작위 문제는 화면이 붙은 뒤에 만든다 (서버 화면과 어긋나지 않도록)
  useEffect(() => { setQuestion(makeBakeQuestion(kind)); setValue(""); setResult(null); }, [kind, round]);
  useEffect(() => { setStats(readStats()); }, []);

  const check = () => {
    if (!question || result !== null) return;
    const ok = gradeBake(question, value);
    if (ok === null) { input.current?.focus(); return; }
    setResult(ok);
    const nextStreak = ok ? streak + 1 : 0;
    setStreak(nextStreak);
    setSession((s) => ({ tried: s.tried + 1, correct: s.correct + (ok ? 1 : 0) }));
    const prev = stats[kind] ?? { tried: 0, correct: 0, best: 0 };
    const next = { ...stats, [kind]: { tried: prev.tried + 1, correct: prev.correct + (ok ? 1 : 0), best: Math.max(prev.best, nextStreak) } };
    setStats(next); writeStats(next);
  };
  const info = BAKE_KINDS.find((k) => k.kind === kind)!;
  const total = stats[kind];

  return <div className="wsim lsim">
    <header className="esim-bar wsim-bar">
      <PracticeBack href={backHref} />
      <div className="esim-bar__title">
        <span className="esim-bar__eyebrow">{slug} 실기 · 배합·온도 계산</span>
        <strong>{info.label}</strong>
      </div>
      <div className="wsim-status" aria-live="polite"><span>이번 {session.correct}/{session.tried} · 연속 {streak}</span></div>
    </header>

    <nav className="ptab-segments lsim-kinds" aria-label="문제 종류">{BAKE_KINDS.map((k) => <Link key={k.kind} href={bakeDrillHref(slug, k.kind)} prefetch={false} className={k.kind === kind ? "is-on" : ""} aria-current={k.kind === kind ? "page" : undefined}>{k.label}</Link>)}</nav>
    <p className="wsim-disclaimer">{info.detail}. 숫자는 매번 새로 나와요. 실기 시험장에서는 배합표에 무게가 적혀 있지만, 필기와 현장 작업에 꼭 필요한 계산이에요.{total ? ` 누적 ${total.correct}/${total.tried} · 최고 연속 ${total.best}` : ""}</p>

    {question && <section className="wsim-item lsim-card" aria-live="polite">
      <p className="wsim-prompt">{question.prompt}</p>
      <dl className="bsim-given">{question.given.map((g) => <div key={g.label}><dt>{g.label}</dt><dd>{g.value}</dd></div>)}</dl>
      <form className="bsim-answer" onSubmit={(e) => { e.preventDefault(); check(); }}>
        <label htmlFor="bsim-input">답</label>
        <input id="bsim-input" ref={input} inputMode="decimal" autoComplete="off" value={value} disabled={result !== null} onChange={(e) => setValue(e.target.value)} placeholder="숫자" />
        {question.unit && <span>{question.unit}</span>}
        <button type="submit" className="button button-primary" disabled={result !== null || !value.trim()}>채점</button>
      </form>
      {result !== null && <div className="wsim-explain">
        <b className={result ? "lsim-ok" : "lsim-no"}>{result ? "정답이에요" : `정답은 ${show(question)}`}</b>
        <p className="bsim-formula">{question.formula}</p>
        <ol className="bsim-steps">{question.steps.map((line) => <li key={line}>{line}</li>)}</ol>
        <p className="lsim-hint">{question.tip}</p>
      </div>}
      <div className="lsim-actions">
        <button type="button" className={`button ${result === null ? "button-secondary" : "button-primary"}`} onClick={() => setRound((r) => r + 1)}>{result === null ? "건너뛰기" : "다음 문제"}</button>
      </div>
    </section>}

    <footer className="wsim-foot"><Link className="button button-secondary" href={backHref} prefetch={false}>실기 탭으로</Link></footer>
  </div>;
}
