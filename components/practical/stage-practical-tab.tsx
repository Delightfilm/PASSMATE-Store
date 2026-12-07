"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { PracticalGuide } from "@/lib/practical-guides";
import { writtenPracticeHref, writtenRunsKey, type WrittenRun } from "@/lib/practical/written-sets";
import { WRITTEN_SUMMARY } from "@/lib/practical/written-summary";
import { listenPracticeHref } from "@/lib/practical/listen-meta";

const fmtTime = (sec: number) => (sec >= 3600 ? `${Math.floor(sec / 3600)}시간${sec % 3600 ? ` ${Math.round((sec % 3600) / 60)}분` : ""}` : `${Math.round(sec / 60)}분`);

/** CBT 종목 페이지 '실기' 탭 — 무대예술전문인(국립극장) 종목: 공식 안내 + 출제기준 + 실기 연습(음향은 청음 훈련 포함) */
export function StagePracticalTab({ guide }: { guide: PracticalGuide }) {
  const set = WRITTEN_SUMMARY[guide.slug];
  const stage = guide.stage;
  const [runs, setRuns] = useState<WrittenRun[]>([]);
  useEffect(() => {
    try { const raw = window.localStorage.getItem(writtenRunsKey(guide.slug)); const parsed: unknown = raw ? JSON.parse(raw) : []; if (Array.isArray(parsed)) setRuns((parsed as WrittenRun[]).slice(0, 4)); } catch { /* 기록 없이 표시 */ }
  }, [guide.slug]);
  if (!stage) return null;
  const source = (id: string) => guide.sources.find((item) => item.id === id);
  const lastWrong = runs[0]?.wrong.length ?? 0;
  const audio = stage.field === "무대음향";

  return <div className="ptab">
    <section className="ptab-card" aria-labelledby="ptab-info-title">
      <h2 id="ptab-info-title">실기 시험 안내</h2>
      <p>{guide.introduction}</p>
      <dl className="ptab-facts wtab-facts">{guide.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd>{fact.note && <dd className="etab-note">{fact.note}</dd>}</div>)}</dl>
    </section>

    {set && <section className="ptab-card ptab-sim" aria-labelledby="ptab-sim-title">
      <div>
        <span className="eyebrow">연습하기</span>
        <h2 id="ptab-sim-title">{stage.field} {stage.grade}급 실기 연습</h2>
        <ul>
          <li>PASSMATE가 2026년 실기 출제기준과 공지 장비 범위에서 새로 만든 연습 문제 {set.count}문항이에요. 실제 시험 문제는 공개되지 않아요</li>
          {audio && <li>소리 문항은 브라우저가 만든 합성음을 헤드폰으로 듣고 골라요. 실제 시험은 녹음된 음원을 스피커로 틀어 줘요</li>}
          <li>연습 모드는 문항마다 바로 채점하고, 실전 모드는 공지된 시험 시간의 최대치({fmtTime(set.timeLimitSeconds)})로 재요</li>
        </ul>
        {set.areas.length > 1 && <div className="ptab-segments" aria-label="영역별 연습">{set.areas.map((area) => <Link key={area} href={writtenPracticeHref(guide.slug, { mode: "practice", area })} prefetch={false}>{area}</Link>)}</div>}
        {runs.length > 0 && <ul className="ptab-history" aria-label="최근 기록">{runs.map((run) => <li key={run.at}>{run.mode === "exam" ? "실전" : "연습"} {run.percent !== null && <b className={run.pass ? "is-good" : "is-bad"}>{run.percent}점</b>}</li>)}</ul>}
      </div>
      <div className="ptab-sim__actions">
        <Link className="button button-primary" href={writtenPracticeHref(guide.slug, { mode: "practice" })} prefetch={false}>연습 모드로 시작</Link>
        <Link className="button button-secondary" href={writtenPracticeHref(guide.slug, { mode: "exam" })} prefetch={false}>실전 모드 ({fmtTime(set.timeLimitSeconds)})</Link>
        {lastWrong > 0 && <Link className="button button-secondary" href={writtenPracticeHref(guide.slug, { mode: "practice", retry: "wrong" })} prefetch={false}>지난번 틀린 {lastWrong}문항 다시</Link>}
      </div>
    </section>}

    {audio && <section className="ptab-card ptab-sim" aria-labelledby="ptab-listen-title">
      <div>
        <span className="eyebrow">귀 훈련</span>
        <h2 id="ptab-listen-title">청음 훈련</h2>
        <ul>
          <li>출제기준 &lsquo;소리를 듣고 분석하기&rsquo;를 끝없이 연습해요. 문제는 매번 새로 나와요</li>
          <li>사인파 주파수 맞히기, 핑크노이즈·음악에서 올라간 대역 찾기, 효과 고르기, 잡음·고장 고르기</li>
        </ul>
      </div>
      <div className="ptab-sim__actions">
        <Link className="button button-primary" href={listenPracticeHref(guide.slug)} prefetch={false}>청음 훈련 시작</Link>
      </div>
    </section>}

    <section className="ptab-card" aria-labelledby="stab-criteria-title">
      <h2 id="stab-criteria-title">실기 출제기준 {stage.criteria.length}개 영역</h2>
      <p>2026년도 출제기준표(실기)의 {stage.field} 항목이에요. 1~3급이 같은 기준을 쓰고, 급수가 높을수록 깊이 있게 물어요.</p>
      <ol className="stab-criteria">{stage.criteria.map((step) => <li key={step.title}><b>{step.title}</b><span>{step.actions.join(" · ")}</span></li>)}</ol>
    </section>

    <section className="ptab-card" aria-labelledby="stab-equip-title">
      <h2 id="stab-equip-title">2026년 공지 장비</h2>
      <p>시험 장비는 해마다 공지돼요. 2026년 {stage.field} 공지에 실린 장비예요 (급수 구분 없음).</p>
      <ul className="stab-equip">{stage.equipment.map((item) => <li key={item}>{item}</li>)}</ul>
    </section>

    <section className="ptab-card" aria-labelledby="stab-reported-title">
      <h2 id="stab-reported-title">응시자 후기에서 알려진 형태</h2>
      {stage.reported.length > 0
        ? <><p>공식 자료가 아니라 응시자들이 남긴 후기를 모은 내용이에요. 해마다 형태가 바뀌니 참고만 하세요.</p><ul className="wtab-notes">{stage.reported.map((line) => <li key={line}>{line}</li>)}</ul></>
        : <p>{stage.field} {stage.grade}급 실기의 구체적인 과제를 알려 주는 후기를 찾지 못했어요. 그래서 연습 문제는 출제기준과 공지 장비만 바탕으로 만들었어요.</p>}
    </section>

    <p className="ptab-source">
      근거: 국립극장 무대예술전문인 자격검정위원회 — {[source("ntok-exam"), source("ntok-notice"), source("ntok-equipment"), source("ntok-criteria")].filter(Boolean).map((item, i) => <span key={item!.id}>{i > 0 ? " · " : ""}<a href={item!.href} target="_blank" rel="noopener noreferrer">{item!.label}</a></span>)} · 확인일 {guide.checkedAt}.
      실기 문제와 세부 배점은 공개되지 않아요. 시험 전 국립극장 공지를 꼭 확인하세요.
    </p>
  </div>;
}
