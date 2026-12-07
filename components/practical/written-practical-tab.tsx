"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { practicalGuideCheckedAt, type PracticalGuide } from "@/lib/practical-guides";
import { writtenPracticeHref, writtenRunsKey, type WrittenRun } from "@/lib/practical/written-sets";
import { WRITTEN_SUMMARY } from "@/lib/practical/written-summary";

const fmtTime = (sec: number) => (sec >= 3600 ? `${Math.floor(sec / 3600)}시간${sec % 3600 ? ` ${Math.round((sec % 3600) / 60)}분` : ""}` : `${Math.round(sec / 60)}분`);

function RunLabel({ run }: { run: WrittenRun }) {
  const head = run.mode === "exam" ? "실전" : "연습";
  if (run.percent !== null && run.percent !== undefined) return <>{head} <b className={run.pass ? "is-good" : "is-bad"}>{run.percent}점</b></>;
  return <>{head} {(run.parts ?? []).map((p) => <span key={p.id}> {p.name} <b className={p.percent >= 60 ? "is-good" : "is-bad"}>{p.percent}점</b></span>)}</>;
}

/** CBT 종목 페이지 '실기' 탭 — 필답형·복합형 종목: 공식 실기 안내 + 답안 연습(동영상·작업형 장면 포함) */
export function WrittenPracticalTab({ guide }: { guide: PracticalGuide }) {
  // 문항 데이터 대신 요약만 쓴다 (CBT 종목 페이지 번들을 가볍게 유지)
  const set = WRITTEN_SUMMARY[guide.slug];
  const [runs, setRuns] = useState<WrittenRun[]>([]);
  useEffect(() => {
    try { const raw = window.localStorage.getItem(writtenRunsKey(guide.slug)); const parsed: unknown = raw ? JSON.parse(raw) : []; if (Array.isArray(parsed)) setRuns((parsed as WrittenRun[]).slice(0, 4)); } catch { /* 기록 없이 표시 */ }
  }, [guide.slug]);
  const source = guide.sources.find((item) => item.id === "qnet-info");
  const areas = set?.areas ?? [];
  const lastWrong = runs[0]?.wrong.length ?? 0;
  const calcCount = set?.calc ?? 0;
  // 작업형 한 부분짜리 종목은 필답형처럼 보여 준다
  const parts = set?.parts && set.parts.length > 1 ? set.parts : undefined;
  const single = set?.parts?.length === 1 ? set.parts[0] : undefined;
  const scenePart = parts?.find((p) => p.scenes > 0);
  const oralPart = parts?.find((p) => p.id === "oral");
  const weighted = parts?.every((p) => p.points !== undefined);

  return <div className="ptab">
    <section className="ptab-card" aria-labelledby="ptab-info-title">
      <h2 id="ptab-info-title">실기 시험 안내</h2>
      <p>{guide.introduction}</p>
      <dl className="ptab-facts wtab-facts">{guide.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd>{fact.note && <dd className="etab-note">{fact.note}</dd>}</div>)}</dl>
      {guide.notes && guide.notes.length > 0 && <ul className="wtab-notes">{guide.notes.map((note) => <li key={note}>{note}</li>)}</ul>}
    </section>

    {guide.reported && guide.reported.length > 0 && <section className="ptab-card" aria-labelledby="wtab-reported-title">
      <h2 id="wtab-reported-title">응시자 후기에서 알려진 형태</h2>
      <p>공식 자료가 아니라 응시자들이 남긴 합격 후기를 모은 내용이에요. 감독관과 회차마다 다르니 참고만 하세요.</p>
      <ul className="wtab-notes">{guide.reported.map((line) => <li key={line}>{line}</li>)}</ul>
    </section>}

    {set && !parts && <section className="ptab-card ptab-sim" aria-labelledby="ptab-sim-title">
      <div>
        <span className="eyebrow">연습하기</span>
        <h2 id="ptab-sim-title">{single ? `${single.name} 판독 연습` : "필답형 답안 연습"}</h2>
        <ul>
          <li>PASSMATE가 출제기준 범위에서 새로 만든 연습 문제 {set.count}문항이에요{calcCount > 0 ? ` (계산 ${calcCount}문항)` : ""}. 기출문제{single ? "·시험 장비 화면" : ""}을 옮긴 것이 아니에요</li>
          {single && single.scenes > 0 && <li>PASSMATE가 그린 화면·시험편 그림 {single.scenes}개를 보고 값을 읽거나 지시를 찾아 눌러요</li>}
          <li>답을 쓰면 바로 채점하고 풀이를 보여 줘요. 계산 문제는 풀이 칸에 과정을 적어 보세요</li>
          <li>실전 모드는 실제 시험 시간({fmtTime(set.timeLimitSeconds)})으로 재고, 다 풀고 나서 100점 만점으로 채점해요</li>
        </ul>
        {areas.length > 1 && <div className="ptab-segments" aria-label="영역별 연습">{areas.map((area) => <Link key={area} href={writtenPracticeHref(guide.slug, { mode: "practice", area })} prefetch={false}>{area}</Link>)}</div>}
        {runs.length > 0 && <ul className="ptab-history" aria-label="최근 기록">{runs.map((run) => <li key={run.at}><RunLabel run={run} /></li>)}</ul>}
      </div>
      <div className="ptab-sim__actions">
        <Link className="button button-primary" href={writtenPracticeHref(guide.slug, { mode: "practice" })} prefetch={false}>연습 모드로 시작</Link>
        <Link className="button button-secondary" href={writtenPracticeHref(guide.slug, { mode: "exam" })} prefetch={false}>실전 모드 ({fmtTime(set.timeLimitSeconds)})</Link>
        {lastWrong > 0 && <Link className="button button-secondary" href={writtenPracticeHref(guide.slug, { mode: "practice", retry: "wrong" })} prefetch={false}>지난번 틀린 {lastWrong}문항 다시</Link>}
      </div>
    </section>}

    {set && parts && <section className="ptab-card ptab-sim" aria-labelledby="ptab-sim-title">
      <div>
        <span className="eyebrow">연습하기</span>
        <h2 id="ptab-sim-title">{parts.map((p) => p.name).join(" + ")} 연습</h2>
        <ul>
          <li>PASSMATE가 출제기준 범위에서 새로 만든 연습 문제 {parts.map((p) => `${p.name} ${p.count}문항`).join(", ")}이에요. {scenePart ? "기출문제·시험 영상을" : "기출문제를"} 옮긴 것이 아니에요</li>
          {scenePart && <li>{scenePart.name}은 PASSMATE가 직접 그린 작업 장면 {scenePart.scenes}개를 보고 풀어요. 장면을 눌러 위험 요인 위치를 표시하고, 묻는 내용을 글로 답해요</li>}
          {oralPart && <li>{oralPart.name}은 감독관 질문에 소리 내어 답해 본 뒤, 답을 적고 모범 답안과 비교해 채점해요. 기자재를 다루는 동작은 연습하지 않아요</li>}
          <li>실전 세트는 실제 순서와 시간({parts.map((p) => `${p.name} ${fmtTime(p.seconds)}`).join(" → ")})대로 치르고, {weighted ? `공식 배점(${parts.map((p) => `${p.name} ${p.points}점`).join(" + ")})으로 합산해요` : "부분별 점수를 보여 줘요. 공식 배점 비율이 공개되지 않아 합산하지 않아요"}</li>
        </ul>
        <div className="ptab-segments" aria-label="부분별 연습">{parts.map((p) => <Link key={p.id} href={writtenPracticeHref(guide.slug, { mode: "practice", part: p.id })} prefetch={false}>{p.name} 연습 ({p.count}문항)</Link>)}</div>
        {runs.length > 0 && <ul className="ptab-history" aria-label="최근 기록">{runs.map((run) => <li key={run.at}><RunLabel run={run} /></li>)}</ul>}
      </div>
      <div className="ptab-sim__actions">
        <Link className="button button-primary" href={writtenPracticeHref(guide.slug, { mode: "exam" })} prefetch={false}>실전 세트 ({fmtTime(set.timeLimitSeconds)})</Link>
        <Link className="button button-secondary" href={writtenPracticeHref(guide.slug, { mode: "practice" })} prefetch={false}>전체 연습</Link>
        {lastWrong > 0 && <Link className="button button-secondary" href={writtenPracticeHref(guide.slug, { mode: "practice", retry: "wrong" })} prefetch={false}>지난번 틀린 {lastWrong}문항 다시</Link>}
      </div>
    </section>}

    <section className="ptab-card" aria-labelledby="wtab-tips-title">
      <h2 id="wtab-tips-title">답안 연습에서 기억할 것</h2>
      <ul className="wtab-tips">
        <li>실제 시험은 채점위원이 답안을 직접 채점해요. 이 연습은 최종 답만 자동으로 맞춰 보니, 풀이 과정과 단위는 해설과 비교해 스스로 점검하세요</li>
        <li>서술형 문항은 모범 답안을 보고 맞음·부분·틀림을 직접 골라요</li>
        {scenePart && <li>{scenePart.name} 장면은 실제 시험 영상이 아니라 PASSMATE가 그린 연습용 그림이에요. 실제 시험은 현장 영상을 보고 답해요</li>}
        <li>문항 수와 배점은 실제 시험과 달라요. 실전 점수는 이 연습 문항으로 환산한 참고 점수예요</li>
        {guide.scopeNote && <li>{guide.scopeNote}</li>}
      </ul>
    </section>

    <p className="ptab-source">
      근거: {source && <a href={source.href} target="_blank" rel="noopener noreferrer">Q-Net 종목정보 — {guide.slug} 취득방법·출제경향</a>} · 확인일 {guide.checkedAt ?? practicalGuideCheckedAt}.
      연습 문제는 PASSMATE가 사실 검수를 마친 학습 원고·법령 원문과 표준 공식으로 새로 만든 연습용이에요. 시험 전 Q-Net 최신 출제기준을 꼭 확인하세요.
    </p>
  </div>;
}
