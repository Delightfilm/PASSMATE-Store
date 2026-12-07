"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { PracticalGuide } from "@/lib/practical-guides";
import { writtenPracticeHref, writtenRunsKey, type WrittenRun } from "@/lib/practical/written-sets";
import { WRITTEN_SUMMARY } from "@/lib/practical/written-summary";
import { BAKE_KINDS, bakeDrillHref } from "@/lib/practical/bake-meta";
import { BAKE_TASKS } from "@/lib/practical/bake-tasks";

const CIRCLED = "①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳";
const fmtMin = (min: number) => `${min >= 60 ? `${Math.floor(min / 60)}시간` : ""}${min % 60 ? `${min >= 60 ? " " : ""}${min % 60}분` : ""}`;

/** CBT 종목 페이지 '실기' 탭 — 제과·제빵기능사: 공개과제 표 + 공정 확인 문제 + 배합·온도 계산 연습 + 실격 기준 */
export function BakePracticalTab({ guide }: { guide: PracticalGuide }) {
  const set = WRITTEN_SUMMARY[guide.slug];
  const field = guide.bake?.field;
  const [runs, setRuns] = useState<WrittenRun[]>([]);
  useEffect(() => {
    try { const raw = window.localStorage.getItem(writtenRunsKey(guide.slug)); const parsed: unknown = raw ? JSON.parse(raw) : []; if (Array.isArray(parsed)) setRuns((parsed as WrittenRun[]).slice(0, 4)); } catch { /* 기록 없이 표시 */ }
  }, [guide.slug]);
  if (!field) return null;
  const tasks = BAKE_TASKS.filter((task) => task.field === field).sort((a, b) => a.no - b.no);
  const lastWrong = runs[0]?.wrong.length ?? 0;
  const open = guide.sources.find((source) => source.id === "qnet-open");
  const info = guide.sources.find((source) => source.id === "qnet-info");
  const kinds = field === "제빵" ? BAKE_KINDS : BAKE_KINDS.filter((k) => k.kind !== "friction" && k.kind !== "water" && k.kind !== "ice");

  return <div className="ptab">
    <section className="ptab-card" aria-labelledby="ptab-info-title">
      <h2 id="ptab-info-title">실기 시험 안내</h2>
      <p>{guide.introduction}</p>
      <dl className="ptab-facts wtab-facts">{guide.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd>{fact.note && <dd className="etab-note">{fact.note}</dd>}</div>)}</dl>
    </section>

    {set && <section className="ptab-card ptab-sim" aria-labelledby="ptab-sim-title">
      <div>
        <span className="eyebrow">연습하기</span>
        <h2 id="ptab-sim-title">공정 확인 문제</h2>
        <ul>
          <li>과제별 반죽법·반죽온도·계량 시간, 분할·성형 수량, 실격·감점 기준을 묻는 {set.count}문항이에요</li>
          <li>PASSMATE가 2026년 공개문제의 요구사항을 바탕으로 새로 만든 복습 문제예요. 실제 시험은 직접 만드는 작업형이에요</li>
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

    <section className="ptab-card ptab-sim" aria-labelledby="ptab-calc-title">
      <div>
        <span className="eyebrow">계산 연습</span>
        <h2 id="ptab-calc-title">배합·온도 계산</h2>
        <ul>
          <li>숫자를 매번 새로 만들어 끝없이 풀어요. 틀리면 공식과 풀이 과정을 보여 줘요</li>
          <li>{kinds.map((k) => k.label).join(" · ")}</li>
        </ul>
        <div className="ptab-segments" aria-label="계산 종류">{kinds.map((k) => <Link key={k.kind} href={bakeDrillHref(guide.slug, k.kind)} prefetch={false}>{k.label}</Link>)}</div>
      </div>
      <div className="ptab-sim__actions">
        <Link className="button button-primary" href={bakeDrillHref(guide.slug)} prefetch={false}>계산 연습 시작</Link>
      </div>
    </section>

    <section className="ptab-card" aria-labelledby="btab-tasks-title">
      <h2 id="btab-tasks-title">2026년 공개과제 {tasks.length}개</h2>
      <p>과제마다 시험시간 · 계량 시간 · 반죽법 · 표준 반죽온도예요. 누르면 꼭 기억할 요구사항이 나와요. 배합표와 문제지 원문은 Q-Net 공개문제에서 확인하세요.</p>
      <ol className="btab-tasks">{tasks.map((task) => <li key={task.no}>
        <details>
          <summary>
            <span className="btab-no" aria-hidden="true">{CIRCLED[task.no - 1] ?? task.no}</span>
            <b>{task.name}</b>
            <span className="btab-meta">{fmtMin(task.minutes)} · 계량 {task.weighMinutes}분 · {task.method}{task.doughTempC !== null ? ` · ${task.doughTempC}℃` : ""}</span>
          </summary>
          <ul>{task.points.map((point) => <li key={point}>{point}</li>)}</ul>
        </details>
      </li>)}</ol>
    </section>

    <section className="ptab-card" aria-labelledby="btab-rules-title">
      <h2 id="btab-rules-title">실격과 큰 감점</h2>
      <ul className="wtab-notes">{guide.disqualifications.flatMap((group) => group.rules).map((rule) => <li key={rule.id}>{rule.text}</li>)}</ul>
      <dl className="ptab-numbers">{guide.numbers.map((n) => <div key={n.value}><dt>{n.value}</dt><dd>{n.meaning}</dd></div>)}</dl>
    </section>

    <section className="ptab-card" aria-labelledby="btab-day-title">
      <h2 id="btab-day-title">위생복장과 시험 당일</h2>
      <ul className="wtab-notes">{[...guide.examDay, ...(guide.notes ?? [])].map((line) => <li key={line}>{line}</li>)}</ul>
    </section>

    <p className="ptab-source">
      근거: {info && <a href={info.href} target="_blank" rel="noopener noreferrer">{info.label}</a>}{open && <> · <a href={open.href} target="_blank" rel="noopener noreferrer">{open.label}</a></>} · 확인일 {guide.checkedAt}.
      공개문제는 한국산업인력공단 저작물이라 원문을 옮기지 않고 사실만 정리했어요. 시험 전 Q-Net 공지를 꼭 확인하세요.
    </p>
  </div>;
}
