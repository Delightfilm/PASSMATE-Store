"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { practicalGuideCheckedAt, type PracticalGuide } from "@/lib/practical-guides";
import { MEASURE_KINDS, MEASURE_RUNS_KEY, type MeasureRun } from "@/lib/practical/measure-meta";

const href = (slug: string, q: string) => `/cbt/${encodeURIComponent(slug)}/practical/measure/?${q}`;

/** CBT 종목 페이지 '실기' 탭 — 정밀측정기능사: 공식 실기 안내 + 측정 연습 */
export function MeasurePracticalTab({ guide }: { guide: PracticalGuide }) {
  const [runs, setRuns] = useState<MeasureRun[]>([]);
  useEffect(() => {
    try { const raw = window.localStorage.getItem(MEASURE_RUNS_KEY); const parsed: unknown = raw ? JSON.parse(raw) : []; if (Array.isArray(parsed)) setRuns((parsed as MeasureRun[]).slice(0, 4)); } catch { /* 기록 없이 표시 */ }
  }, []);
  const open = guide.sources.find((s) => s.id === "qnet-open");

  return <div className="ptab">
    <section className="ptab-card" aria-labelledby="ptab-info-title">
      <h2 id="ptab-info-title">실기 시험 안내</h2>
      <p>{guide.introduction}</p>
      <dl className="ptab-facts wtab-facts">{guide.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd>{fact.note && <dd className="etab-note">{fact.note}</dd>}</div>)}</dl>
    </section>

    <section className="ptab-card ptab-sim" aria-labelledby="ptab-sim-title">
      <div>
        <span className="eyebrow">연습하기</span>
        <h2 id="ptab-sim-title">측정기 눈금 읽기 · 측정값 계산</h2>
        <ul>
          <li>버니어캘리퍼스(0.05·0.02 mm), 외측 마이크로미터(0.01·0.001 mm), 다이얼 게이지 눈금을 무작위 값으로 끝없이 읽어 봐요</li>
          <li>구멍 중심거리, 기하편차, 실린더게이지 비교측정, 더브테일 롤러 측정값을 계산해요</li>
          <li>공개문제 기록 규칙(소수 셋째 자리, 계산 과정 필수)으로 채점해요. 실전 모드는 30분 안에 9문항을 풀고, 규칙을 어기면 0점이에요</li>
        </ul>
        <div className="ptab-segments" aria-label="연습 종류">{MEASURE_KINDS.map((k) => <Link key={k.kind} href={href(guide.slug, `mode=practice&kind=${k.kind}`)} prefetch={false}>{k.label}</Link>)}</div>
        {runs.length > 0 && <ul className="ptab-history" aria-label="최근 기록">{runs.map((run) => <li key={run.at}>{run.mode === "exam" ? "실전" : "연습"} <b className={run.total && run.correct / run.total >= 0.6 ? "is-good" : "is-bad"}>{run.correct}/{run.total}</b></li>)}</ul>}
      </div>
      <div className="ptab-sim__actions">
        <Link className="button button-primary" href={href(guide.slug, "mode=practice")} prefetch={false}>연습 모드로 시작</Link>
        <Link className="button button-secondary" href={href(guide.slug, "mode=exam")} prefetch={false}>실전 모드 (30분)</Link>
      </div>
    </section>

    <section className="ptab-card" aria-labelledby="ptab-steps-title">
      <h2 id="ptab-steps-title">8개 측정 과제</h2>
      <p>공개 도면 1번 기준의 측정 항목과 요구 정밀도예요. 도면마다 값이 다를 수 있어요.</p>
      <ol className="etab-flow">{guide.steps.map((step) => <li key={step.title}><b>{step.title}</b><ul>{step.actions.map((a) => <li key={a}>{a}</li>)}</ul></li>)}</ol>
    </section>

    <section className="ptab-card" aria-labelledby="ptab-num-title">
      <h2 id="ptab-num-title">기록 규칙</h2>
      <dl className="etab-numbers">{guide.numbers.map((n) => <div key={n.value + n.meaning}><dt>{n.value}</dt><dd>{n.meaning}</dd></div>)}</dl>
    </section>

    <section className="ptab-card" aria-labelledby="ptab-day-title">
      <h2 id="ptab-day-title">답안 작성과 실격</h2>
      <ul className="etab-day">{guide.examDay.map((line) => <li key={line}>{line}</li>)}</ul>
      <ul className="ptab-rules">{guide.disqualifications.flatMap((g) => g.rules).map((r) => <li key={r.id}>실격: {r.text}</li>)}</ul>
    </section>

    <p className="ptab-source">
      근거: {open && <a href={open.href} target="_blank" rel="noopener noreferrer">Q-Net 공개문제 (등록 {open.publishedAt}) — 과제별 도면 내려받기</a>} · Q-Net 종목정보 · 확인일 {guide.checkedAt ?? practicalGuideCheckedAt}.
      화면 눈금은 PASSMATE가 기기 원리대로 그린 연습용이에요. 공개문제 원문과 도면의 저작권은 한국산업인력공단에 있어요.
    </p>
  </div>;
}
