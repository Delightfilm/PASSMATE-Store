"use client";

import { notePracticalWrite } from "@/lib/practical/record-events";
import { PracticeBack, usePracticalSynced } from "./practical-ui";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { VIEW_LABEL, isoFaces, isoPoint, makeProjectionQuestion, projectView, type ProjectionQuestion, type View, type ViewKind } from "@/lib/practical/projection";
import { PROJECTION_KINDS, PROJECTION_STATS_KEY, projectionHref, type ProjectionStats } from "@/lib/practical/drawing-meta";

function readStats(): ProjectionStats {
  try { const raw = window.localStorage.getItem(PROJECTION_STATS_KEY); const parsed: unknown = raw ? JSON.parse(raw) : {}; return parsed && typeof parsed === "object" ? (parsed as ProjectionStats) : {}; } catch { return {}; }
}
function writeStats(stats: ProjectionStats) {
  try { window.localStorage.setItem(PROJECTION_STATS_KEY, JSON.stringify(stats)); notePracticalWrite(); } catch { /* 저장이 막혀도 화면 기록은 남는다 */ }
}

const CELL = 26;
/** 투상도 하나 (외형선만) */
function ViewSvg({ view, title }: { view: View; title: string }) {
  const pad = 6;
  return <svg viewBox={`${-pad} ${-pad} ${view.w * CELL + pad * 2} ${view.h * CELL + pad * 2}`} className="psim-view" role="img" aria-label={title}>
    {view.segs.map((s) => { const [x1, y1, x2, y2] = s.split(",").map(Number); return <line key={s} x1={x1 * CELL} y1={y1 * CELL} x2={x2 * CELL} y2={y2 * CELL} />; })}
  </svg>;
}

/** 등각도 + 정면 화살표 */
function IsoSvg({ q }: { q: ProjectionQuestion }) {
  const unit = 34;
  const { faces, box } = useMemo(() => isoFaces(q.solid, unit), [q]);
  // 정면(−y 면) 앞에서 +y 쪽을 가리키는 화살표: 앞면 가운데 바로 앞
  const [ax, ay] = isoPoint(1.5, -1.6, 0.4, unit);
  const [bx, by] = isoPoint(1.5, -0.35, 0.4, unit);
  const minX = Math.min(box[0], ax) - 26, minY = Math.min(box[1], ay) - 14, maxX = Math.max(box[2], ax) + 14, maxY = Math.max(box[3], ay) + 26;
  return <svg viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`} className="psim-iso" role="img" aria-label="블록을 쌓은 입체의 등각도. 화살표가 정면 방향이에요">
    {faces.map((f, i) => <polygon key={i} points={f.points} className={`psim-face psim-face--${f.shade}`} />)}
    <line x1={ax} y1={ay} x2={bx} y2={by} className="psim-arrow" markerEnd="url(#psim-head)" />
    <text x={ax - 4} y={ay + 18} className="psim-arrow-label" textAnchor="middle">정면</text>
    <defs><marker id="psim-head" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" className="psim-arrowhead" /></marker></defs>
  </svg>;
}

/** 3각법 배치: 평면도는 정면도 위, 우측면도는 정면도 오른쪽 */
function ThirdAngle({ q }: { q: ProjectionQuestion }) {
  const views = (["top", "front", "right"] as ViewKind[]).map((k) => projectView(q.solid, k));
  return <div className="psim-third" aria-label="3각법 투상도 배치">
    <figure className="psim-third__top"><ViewSvg view={views[0]} title="평면도" /><figcaption>평면도</figcaption></figure>
    <figure className="psim-third__front"><ViewSvg view={views[1]} title="정면도" /><figcaption>정면도</figcaption></figure>
    <figure className="psim-third__right"><ViewSvg view={views[2]} title="우측면도" /><figcaption>우측면도</figcaption></figure>
  </div>;
}

/** 투상도 훈련: 등각도를 보고 요구한 투상도를 고른다 (끝없이 새로 나온다) */
export function ProjectionPractice({ slug, backHref, initialKind }: { slug: string; backHref: string; initialKind: ViewKind }) {
  const kind = initialKind;
  const [question, setQuestion] = useState<ProjectionQuestion | null>(null);
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [streak, setStreak] = useState(0);
  const [session, setSession] = useState({ tried: 0, correct: 0 });
  const [stats, setStats] = useState<ProjectionStats>({});
  usePracticalSynced(() => setStats(readStats()));
  // 무작위 문제는 화면이 붙은 뒤에 만든다 (서버 화면과 어긋나지 않도록)
  useEffect(() => { setQuestion(makeProjectionQuestion(kind)); setPicked(null); }, [kind, round]);
  useEffect(() => { setStats(readStats()); }, []);

  const choose = (i: number) => {
    if (!question || picked !== null) return;
    setPicked(i);
    const ok = i === question.answer;
    const nextStreak = ok ? streak + 1 : 0;
    setStreak(nextStreak);
    setSession((s) => ({ tried: s.tried + 1, correct: s.correct + (ok ? 1 : 0) }));
    const prev = stats[kind] ?? { tried: 0, correct: 0, best: 0 };
    const next = { ...stats, [kind]: { tried: prev.tried + 1, correct: prev.correct + (ok ? 1 : 0), best: Math.max(prev.best, nextStreak) } };
    setStats(next); writeStats(next);
  };
  const info = PROJECTION_KINDS.find((k) => k.kind === kind)!;
  const total = stats[kind];

  return <div className="wsim lsim psim">
    <header className="esim-bar wsim-bar">
      <PracticeBack href={backHref} />
      <div className="esim-bar__title">
        <span className="esim-bar__eyebrow">{slug} 실기 · 투상도 훈련</span>
        <strong>{info.label}</strong>
      </div>
      <div className="wsim-status" aria-live="polite"><span>이번 {session.correct}/{session.tried} · 연속 {streak}</span></div>
    </header>

    <nav className="ptab-segments lsim-kinds" aria-label="문제 종류">{PROJECTION_KINDS.map((k) => <Link key={k.kind} href={projectionHref(slug, k.kind)} prefetch={false} className={k.kind === kind ? "is-on" : ""} aria-current={k.kind === kind ? "page" : undefined}>{k.label}</Link>)}</nav>
    <p className="wsim-disclaimer">{info.detail}. 3각법 기준이고 숨은선은 그리지 않았어요. 입체는 매번 새로 나와요.{total ? ` 누적 ${total.correct}/${total.tried} · 최고 연속 ${total.best}` : ""}</p>

    {question && <section className="wsim-item lsim-card" aria-live="polite">
      <p className="wsim-prompt">화살표 방향을 정면으로 할 때 이 입체의 <b>{VIEW_LABEL[kind]}</b>를 고르세요.</p>
      <IsoSvg q={question} />
      <div className="psim-options" role="radiogroup" aria-label="보기">
        {question.options.map((view, i) => {
          const state = picked !== null ? (i === question.answer ? " is-answer" : i === picked ? " is-wrong" : "") : "";
          return <button key={i} type="button" role="radio" aria-checked={picked === i} disabled={picked !== null} className={`wsim-choice psim-option${picked === i ? " is-on" : ""}${state}`} onClick={() => choose(i)}>
            <span className="psim-option__no">{"①②③④"[i]}</span>
            <ViewSvg view={view} title={`보기 ${i + 1}`} />
            {picked !== null && <small>{question.notes[i]}</small>}
          </button>;
        })}
      </div>
      {picked !== null && <div className="wsim-explain">
        <b className={picked === question.answer ? "lsim-ok" : "lsim-no"}>{picked === question.answer ? "정답이에요" : `정답은 ${"①②③④"[question.answer]}`}</b>
        <p>3각법은 보는 쪽에 투상면을 두어, 평면도를 정면도 위에, 우측면도를 정면도 오른쪽에 그려요. 세 투상도를 맞대어 높이와 폭이 이어지는지 확인해 보세요.</p>
        <ThirdAngle q={question} />
      </div>}
      <div className="lsim-actions">
        <button type="button" className={`button ${picked === null ? "button-secondary" : "button-primary"}`} onClick={() => setRound((r) => r + 1)}>{picked === null ? "건너뛰기" : "다음 문제"}</button>
      </div>
    </section>}

    <footer className="wsim-foot"><Link className="button button-secondary" href={backHref} prefetch={false}>실기 탭으로</Link></footer>
  </div>;
}
