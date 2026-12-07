"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { PracticalGuide } from "@/lib/practical-guides";
import { writtenPracticeHref, writtenRunsKey, type WrittenRun } from "@/lib/practical/written-sets";
import { WRITTEN_SUMMARY } from "@/lib/practical/written-summary";
import { PROJECTION_KINDS, projectionHref } from "@/lib/practical/drawing-meta";

/** CBT 종목 페이지 '실기' 탭 — CAD 제도 종목: 공식 안내 + 도면 읽기 문제 + 투상도 훈련 */
export function DrawingPracticalTab({ guide }: { guide: PracticalGuide }) {
  const set = WRITTEN_SUMMARY[guide.slug];
  const drawing = guide.drawing;
  const [runs, setRuns] = useState<WrittenRun[]>([]);
  useEffect(() => {
    try { const raw = window.localStorage.getItem(writtenRunsKey(guide.slug)); const parsed: unknown = raw ? JSON.parse(raw) : []; if (Array.isArray(parsed)) setRuns((parsed as WrittenRun[]).slice(0, 4)); } catch { /* 기록 없이 표시 */ }
  }, [guide.slug]);
  if (!drawing) return null;
  const lastWrong = runs[0]?.wrong.length ?? 0;
  const info = guide.sources.find((source) => source.id === "qnet-info");

  return <div className="ptab">
    <section className="ptab-card" aria-labelledby="ptab-info-title">
      <h2 id="ptab-info-title">실기 시험 안내</h2>
      <p>{guide.introduction}</p>
      <dl className="ptab-facts wtab-facts">{guide.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd>{fact.note && <dd className="etab-note">{fact.note}</dd>}</div>)}</dl>
      <p className="dtab-task"><b>실기 작업</b> {drawing.task}</p>
    </section>

    {set && <section className="ptab-card ptab-sim" aria-labelledby="ptab-sim-title">
      <div>
        <span className="eyebrow">연습하기</span>
        <h2 id="ptab-sim-title">도면 읽기 문제</h2>
        <ul>
          <li>{drawing.field === "기계" ? "선의 종류, 투상·단면, 치수 기호, 끼워맞춤·공차, 기하공차, 표면 거칠기, 재료·요소 기호" : "축척, 선의 종류, 철근 표시와 상세, 단면 표현, 구조물 도면 읽기"}를 묻는 {set.count}문항이에요</li>
          <li>PASSMATE가 새로 만든 복습 문제예요. 실제 시험은 CAD로 직접 그리는 작업형이에요</li>
        </ul>
        {set.areas.length > 1 && <div className="ptab-segments" aria-label="영역별 연습">{set.areas.map((area) => <Link key={area} href={writtenPracticeHref(guide.slug, { mode: "practice", area })} prefetch={false}>{area}</Link>)}</div>}
        {runs.length > 0 && <ul className="ptab-history" aria-label="최근 기록">{runs.map((run) => <li key={run.at}>{run.mode === "exam" ? "제한 시간" : "연습"} {run.percent !== null && <b className={run.pass ? "is-good" : "is-bad"}>{run.percent}점</b>}</li>)}</ul>}
      </div>
      <div className="ptab-sim__actions">
        <Link className="button button-primary" href={writtenPracticeHref(guide.slug, { mode: "practice" })} prefetch={false}>연습 모드로 시작</Link>
        <Link className="button button-secondary" href={writtenPracticeHref(guide.slug, { mode: "exam" })} prefetch={false}>제한 시간 모드 ({Math.round(set.timeLimitSeconds / 60)}분)</Link>
        {lastWrong > 0 && <Link className="button button-secondary" href={writtenPracticeHref(guide.slug, { mode: "practice", retry: "wrong" })} prefetch={false}>지난번 틀린 {lastWrong}문항 다시</Link>}
      </div>
    </section>}

    <section className="ptab-card ptab-sim" aria-labelledby="ptab-proj-title">
      <div>
        <span className="eyebrow">눈 훈련</span>
        <h2 id="ptab-proj-title">투상도 훈련</h2>
        <ul>
          <li>블록을 쌓은 입체의 등각도를 보고 3각법 정면도·평면도·우측면도를 골라요. 입체는 매번 새로 나와요</li>
          <li>틀리면 세 투상도를 3각법 배치로 보여 줘요</li>
        </ul>
        <div className="ptab-segments" aria-label="투상도 종류">{PROJECTION_KINDS.map((k) => <Link key={k.kind} href={projectionHref(guide.slug, k.kind)} prefetch={false}>{k.label}</Link>)}</div>
      </div>
      <div className="ptab-sim__actions">
        <Link className="button button-primary" href={projectionHref(guide.slug)} prefetch={false}>투상도 훈련 시작</Link>
      </div>
    </section>

    {guide.notes && guide.notes.length > 0 && <section className="ptab-card" aria-labelledby="dtab-notes-title">
      <h2 id="dtab-notes-title">알아 둘 점</h2>
      <ul className="wtab-notes">{guide.notes.map((line) => <li key={line}>{line}</li>)}</ul>
    </section>}

    <p className="ptab-source">
      근거: {info && <a href={info.href} target="_blank" rel="noopener noreferrer">{info.label}</a>} · 확인일 {guide.checkedAt}.
      과제 도면과 요구사항은 Q-Net 공개문제에서 확인하세요. 시험 전 Q-Net 공지를 꼭 확인하세요.
    </p>
  </div>;
}
