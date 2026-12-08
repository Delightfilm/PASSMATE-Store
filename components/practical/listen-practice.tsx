"use client";

import { notePracticalWrite } from "@/lib/practical/record-events";
import { PracticeBack, usePracticalSynced } from "./practical-ui";

import Link from "next/link";
import { useEffect, useState } from "react";
import { makeListenQuestion, type ListenQuestion } from "@/lib/practical/listen-drill";
import { LISTEN_KINDS, LISTEN_STATS_KEY, listenPracticeHref, type ListenKind, type ListenStats } from "@/lib/practical/listen-meta";
import { AudioClips, setVolume, stopAudio } from "./audio-clips";

function readStats(): ListenStats {
  try { const raw = window.localStorage.getItem(LISTEN_STATS_KEY); const parsed: unknown = raw ? JSON.parse(raw) : {}; return parsed && typeof parsed === "object" ? (parsed as ListenStats) : {}; } catch { return {}; }
}
function writeStats(stats: ListenStats) {
  try { window.localStorage.setItem(LISTEN_STATS_KEY, JSON.stringify(stats)); notePracticalWrite(); } catch { /* 저장이 막혀도 화면 기록은 남는다 */ }
}

/** 무대음향 청음 훈련: 문제 종류를 고르고 끝없이 듣고 고른다 */
export function ListenPractice({ slug, backHref, initialKind }: { slug: string; backHref: string; initialKind: ListenKind }) {
  const kind = initialKind;
  const [question, setQuestion] = useState<ListenQuestion | null>(null);
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [streak, setStreak] = useState(0);
  const [session, setSession] = useState({ tried: 0, correct: 0 });
  const [stats, setStats] = useState<ListenStats>({});
  usePracticalSynced(() => setStats(readStats()));
  // 무작위 문제는 화면이 붙은 뒤에 만든다 (서버 화면과 어긋나지 않도록)
  useEffect(() => { setQuestion(makeListenQuestion(kind)); setPicked(null); }, [kind, round]);
  useEffect(() => { setStats(readStats()); return () => stopAudio(); }, []);

  const choose = (id: string) => {
    if (!question || picked) return;
    stopAudio();
    setPicked(id);
    const ok = id === question.answer;
    const nextStreak = ok ? streak + 1 : 0;
    setStreak(nextStreak);
    setSession((s) => ({ tried: s.tried + 1, correct: s.correct + (ok ? 1 : 0) }));
    const prev = stats[kind] ?? { tried: 0, correct: 0, best: 0 };
    const next = { ...stats, [kind]: { tried: prev.tried + 1, correct: prev.correct + (ok ? 1 : 0), best: Math.max(prev.best, nextStreak) } };
    setStats(next); writeStats(next);
  };
  const info = LISTEN_KINDS.find((k) => k.kind === kind)!;
  const total = stats[kind];
  const answerOption = question?.options.find((o) => o.id === question.answer);
  const pickedOption = question?.options.find((o) => o.id === picked);

  return <div className="wsim lsim">
    <header className="esim-bar wsim-bar">
      <PracticeBack href={backHref} />
      <div className="esim-bar__title">
        <span className="esim-bar__eyebrow">{slug} 실기 · 청음 훈련</span>
        <strong>{info.label}</strong>
      </div>
      <div className="wsim-status" aria-live="polite"><span>이번 {session.correct}/{session.tried} · 연속 {streak}</span></div>
    </header>

    <nav className="ptab-segments lsim-kinds" aria-label="문제 종류">{LISTEN_KINDS.map((k) => <Link key={k.kind} href={listenPracticeHref(slug, k.kind)} prefetch={false} className={k.kind === kind ? "is-on" : ""} aria-current={k.kind === kind ? "page" : undefined}>{k.label}</Link>)}</nav>
    <div className="wsim-audiohead">
      <p>브라우저가 만든 합성음이에요. 헤드폰을 쓰고 <b>음량을 낮게 시작</b>하세요. 실제 시험은 녹음 음원을 스피커로 틀어 줘요.</p>
      <label>음량 <input type="range" min={0.1} max={1} step={0.05} defaultValue={0.7} onChange={(e) => setVolume(Number(e.target.value))} /></label>
    </div>
    <p className="wsim-disclaimer">{info.detail}. 문제는 매번 새로 나와요.{total ? ` 누적 ${total.correct}/${total.tried} · 최고 연속 ${total.best}` : ""}</p>

    {question && <section className="wsim-item lsim-card" aria-live="polite">
      <p className="wsim-prompt">{question.prompt}</p>
      <AudioClips key={`${kind}-${round}`} id={`listen-${round}`} clips={question.clips} />
      <div className={`wsim-choices${kind === "sine" ? " lsim-grid" : ""}`} role="radiogroup" aria-label="보기">
        {question.options.map((option) => {
          const state = picked ? (option.id === question.answer ? " is-answer" : option.id === picked ? " is-wrong" : "") : "";
          return <button key={option.id} type="button" role="radio" aria-checked={picked === option.id} disabled={Boolean(picked)} className={`wsim-choice${picked === option.id ? " is-on" : ""}${state}`} onClick={() => choose(option.id)}>{option.label}</button>;
        })}
      </div>
      {picked && <div className="wsim-explain">
        <b className={picked === question.answer ? "lsim-ok" : "lsim-no"}>{picked === question.answer ? "정답이에요" : `정답은 ${answerOption?.label}`}</b>
        <p>{question.explain}</p>
        {picked !== question.answer && pickedOption?.note && <p>고른 {pickedOption.label}: {pickedOption.note}</p>}
        <p className="lsim-hint">소리를 다시 들으며 차이를 확인해 보세요.</p>
      </div>}
      <div className="lsim-actions">
        <button type="button" className="button button-primary" onClick={() => { stopAudio(); setRound((r) => r + 1); }}>{picked ? "다음 문제" : "건너뛰기"}</button>
      </div>
    </section>}

    <footer className="wsim-foot"><Link className="button button-secondary" href={backHref} prefetch={false}>실기 탭으로</Link></footer>
  </div>;
}
