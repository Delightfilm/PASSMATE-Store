"use client";

import { notePracticalWrite } from "@/lib/practical/record-events";
import { PracticeBack, usePracticalSynced } from "./practical-ui";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  JOURNAL_ACCOUNTS, JOURNAL_CATEGORIES, JOURNAL_STATS_KEY, canonicalAccount, formatWon, gradeJournal, makeJournalQuestion, parseAmount, sumSide,
  type JournalCategory, type JournalFeedback, type JournalGrade, type JournalLine, type JournalQuestion, type JournalResult, type JournalSide, type JournalStats,
} from "@/lib/practical/journal-tasks";

type Draft = { id: number; side: JournalSide; account: string; amount: string };
type Filter = JournalCategory | "all";

function readStats(): JournalStats {
  try { const raw = window.localStorage.getItem(JOURNAL_STATS_KEY); const parsed: unknown = raw ? JSON.parse(raw) : {}; return parsed && typeof parsed === "object" ? (parsed as JournalStats) : {}; } catch { return {}; }
}
function writeStats(stats: JournalStats) {
  try { window.localStorage.setItem(JOURNAL_STATS_KEY, JSON.stringify(stats)); notePracticalWrite(); } catch { /* 저장이 막혀도 화면 기록은 남는다 */ }
}
/** 입력칸: 숫자만 남기고 세 자리마다 쉼표 */
function formatInput(text: string) {
  const digits = text.replace(/[^\d]/g, "").replace(/^0+(?=\d)/, "").slice(0, 13);
  return digits ? formatWon(Number(digits)) : "";
}
const toLines = (drafts: Draft[]): JournalLine[] => drafts
  .filter((d) => d.account.trim() || d.amount)
  .map((d) => ({ side: d.side, account: d.account, amount: parseAmount(d.amount) ?? 0 }));

function feedbackText(f: JournalFeedback): string {
  switch (f.status) {
    case "ok": return `${f.side} ${f.account} ${formatWon(f.expected)}원 맞아요`;
    case "amount": return `${f.side} ${f.account}: 금액이 달라요 (입력 ${formatWon(f.given)}원 → 정답 ${formatWon(f.expected)}원)`;
    case "side": return `${f.account}: ${f.side}에 적어야 해요 (반대쪽에 ${formatWon(f.given)}원으로 입력했어요)`;
    case "missing": return `빠진 줄이에요: ${f.side} ${f.account} ${formatWon(f.expected)}원`;
    case "extra": return f.known ? `필요 없는 줄이에요: ${f.side} ${f.account} ${formatWon(f.given)}원` : `목록에 없는 계정이에요: ${f.account}`;
  }
}

/** 전산회계 1·2급 실무 일반전표 분개 연습: 거래를 읽고 차변·대변 줄을 만들어 채점한다. 끝없이 새 거래가 나온다 */
export function JournalPractice({ slug, backHref, grade }: { slug: string; backHref: string; grade: JournalGrade }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [question, setQuestion] = useState<JournalQuestion | null>(null);
  const [round, setRound] = useState(0);
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [result, setResult] = useState<JournalResult | null>(null);
  const [streak, setStreak] = useState(0);
  const [session, setSession] = useState({ tried: 0, correct: 0 });
  const [stats, setStats] = useState<JournalStats>({});
  usePracticalSynced(() => setStats(readStats()));
  const nextId = useRef(1);
  const lastTask = useRef<string | undefined>(undefined);
  const blank = (side: JournalSide): Draft => ({ id: nextId.current++, side, account: "", amount: "" });

  // 무작위 거래는 화면이 붙은 뒤에 만든다 (서버 화면과 어긋나지 않도록)
  useEffect(() => {
    const q = makeJournalQuestion(grade, filter, Math.random, lastTask.current);
    lastTask.current = q.taskId;
    setQuestion(q); setResult(null); setDrafts([blank("차변"), blank("대변")]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [grade, filter, round]);
  useEffect(() => { setStats(readStats()); }, []);

  const lines = toLines(drafts);
  const debit = sumSide(lines, "차변"), credit = sumSide(lines, "대변");
  const balanced = debit === credit;
  const ready = lines.some((l) => l.account.trim() && l.amount > 0);
  const graded = result !== null;

  const update = (id: number, patch: Partial<Draft>) => setDrafts((list) => list.map((d) => (d.id === id ? { ...d, ...patch } : d)));
  const remove = (id: number) => setDrafts((list) => (list.length > 1 ? list.filter((d) => d.id !== id) : list));
  const add = (side: JournalSide) => setDrafts((list) => [...list, blank(side)]);

  const check = () => {
    if (!question || graded || !ready) return;
    const r = gradeJournal(question, lines);
    setResult(r);
    const nextStreak = r.correct ? streak + 1 : 0;
    setStreak(nextStreak);
    setSession((s) => ({ tried: s.tried + 1, correct: s.correct + (r.correct ? 1 : 0) }));
    const prev = stats[grade] ?? { tried: 0, correct: 0, best: 0 };
    const next = { ...stats, [grade]: { tried: prev.tried + 1, correct: prev.correct + (r.correct ? 1 : 0), best: Math.max(prev.best, nextStreak) } };
    setStats(next); writeStats(next);
  };

  const categories = JOURNAL_CATEGORIES.filter((c) => c.grades.includes(grade));
  const total = stats[grade];
  const modelDebit = question?.lines.filter((l) => l.side === "차변") ?? [];
  const modelCredit = question?.lines.filter((l) => l.side === "대변") ?? [];
  const modelRows = Math.max(modelDebit.length, modelCredit.length);

  return <div className="wsim lsim jsim">
    <header className="esim-bar wsim-bar">
      <PracticeBack href={backHref} />
      <div className="esim-bar__title">
        <span className="esim-bar__eyebrow">{slug} 실기 · 일반전표 분개</span>
        <strong>분개 연습</strong>
      </div>
      <div className="wsim-status" aria-live="polite"><span>이번 {session.correct}/{session.tried} · 연속 {streak}</span></div>
    </header>

    <nav className="ptab-segments lsim-kinds jsim-cats" aria-label="거래 분야">
      {[{ id: "all" as Filter, label: "전체" }, ...categories.map((c) => ({ id: c.id as Filter, label: c.label }))].map((c) => (
        <button key={c.id} type="button" className={c.id === filter ? "is-on" : ""} aria-pressed={c.id === filter} onClick={() => { if (c.id !== filter) setFilter(c.id); }}>{c.label}</button>
      ))}
    </nav>
    <p className="wsim-disclaimer">
      거래를 읽고 차변·대변 계정과목과 금액을 입력한 뒤 채점하세요. 거래와 금액은 매번 새로 나와요. 실제 시험은 KcLep 일반전표입력 화면에 입력하고, 거래처·적요도 함께 확인해요.
      {grade === "1급" ? " 부가가치세 분야는 매입매출전표의 하단 분개만 연습해요." : " 부가가치세는 고려하지 않는 거래예요."}
      {total ? ` 누적 ${total.correct}/${total.tried} · 최고 연속 ${total.best}` : ""}
    </p>

    {question && <section className={`wsim-item lsim-card jsim-card${graded ? (result.correct ? " is-good" : " is-bad") : ""}`} aria-labelledby="jsim-deal">
      <div className="wsim-item__head"><span className="wsim-item__area">{JOURNAL_CATEGORIES.find((c) => c.id === question.category)?.label}</span>{graded && <span className="jsim-title">{question.title}</span>}</div>
      <p id="jsim-deal" className="wsim-prompt">{question.text}</p>

      <div className="jsim-lines" role="group" aria-label="분개 입력">
        {drafts.map((d, i) => {
          const unknown = d.account.trim() !== "" && canonicalAccount(d.account) === null;
          return <div key={d.id} className={`jsim-line ${d.side === "차변" ? "is-dr" : "is-cr"}`}>
            <div className="jsim-side" role="radiogroup" aria-label={`${i + 1}번째 줄 차변·대변`}>
              {(["차변", "대변"] as const).map((side) => <button key={side} type="button" role="radio" aria-checked={d.side === side} className={d.side === side ? "is-on" : ""} disabled={graded} onClick={() => update(d.id, { side })}>{side}</button>)}
            </div>
            <input className="jsim-account" list="jsim-accounts" value={d.account} disabled={graded} autoComplete="off" placeholder="계정과목" aria-label={`${i + 1}번째 줄 계정과목`} aria-invalid={unknown || undefined}
              onChange={(e) => update(d.id, { account: e.target.value })} />
            <input className="jsim-amount" inputMode="numeric" value={d.amount} disabled={graded} autoComplete="off" placeholder="금액" aria-label={`${i + 1}번째 줄 금액(원)`}
              onChange={(e) => update(d.id, { amount: formatInput(e.target.value) })} />
            <button type="button" className="jsim-remove" aria-label={`${i + 1}번째 줄 지우기`} disabled={graded || drafts.length <= 1} onClick={() => remove(d.id)}>×</button>
            {unknown && !graded && <small className="jsim-warn">목록에 없는 계정이에요. 표준 계정과목 이름으로 골라 주세요.</small>}
          </div>;
        })}
      </div>
      <datalist id="jsim-accounts">{JOURNAL_ACCOUNTS.map((a) => <option key={a.name} value={a.name}>{a.group}</option>)}</datalist>

      {!graded && <div className="jsim-add">
        <button type="button" className="button button-secondary" onClick={() => add("차변")}>+ 차변 줄</button>
        <button type="button" className="button button-secondary" onClick={() => add("대변")}>+ 대변 줄</button>
      </div>}

      <div className={`jsim-totals${debit || credit ? (balanced ? " is-ok" : " is-off") : ""}`} aria-live="polite">
        <span>차변 합계 <b>{formatWon(debit)}</b></span>
        <span>대변 합계 <b>{formatWon(credit)}</b></span>
        <span className="jsim-balance">{!debit && !credit ? "입력 전" : balanced ? "대차 일치" : `차액 ${formatWon(Math.abs(debit - credit))}원`}</span>
      </div>

      {graded && <div className="wsim-explain">
        <b className={result.correct ? "lsim-ok" : "lsim-no"}>{result.correct ? "정답이에요" : "다시 확인해 보세요"}</b>
        <ul className="jsim-feedback">{result.feedback.map((f, i) => <li key={i} className={f.status === "ok" ? "is-ok" : "is-bad"}>{feedbackText(f)}</li>)}</ul>
        <p className="jsim-subhead">모범 분개</p>
        <table className="jsim-model">
          <thead><tr><th scope="col">차변</th><th scope="col">대변</th></tr></thead>
          <tbody>{Array.from({ length: modelRows }, (_, i) => <tr key={i}>
            {[modelDebit[i], modelCredit[i]].map((l, k) => <td key={k}>{l ? <><span>{l.account}</span><b>{formatWon(l.amount)}</b></> : null}</td>)}
          </tr>)}</tbody>
        </table>
        <p className="jsim-subhead">왜 이렇게 적나요</p>
        <ul className="jsim-why">{question.lines.map((l) => <li key={`${l.side}-${l.account}`}><b>{l.side} {l.account}</b> {l.why}</li>)}</ul>
        {question.tip && <p className="lsim-hint">{question.tip}</p>}
      </div>}

      <div className="lsim-actions jsim-actions">
        {!graded && <button type="button" className="button button-secondary" onClick={() => setRound((r) => r + 1)}>건너뛰기</button>}
        {graded
          ? <button type="button" className="button button-primary" onClick={() => setRound((r) => r + 1)}>다음 거래</button>
          : <button type="button" className="button button-primary" disabled={!ready} onClick={check}>채점</button>}
      </div>
    </section>}

    <footer className="wsim-foot"><Link className="button button-secondary" href={backHref} prefetch={false}>실기 탭으로</Link></footer>
  </div>;
}
