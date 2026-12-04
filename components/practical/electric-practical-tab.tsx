"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { practicalGuideCheckedAt, type PracticalGuide } from "@/lib/practical-guides";
import { ELECTRIC_TASKS, electricWiringHref } from "@/lib/practical/electric-tasks";
import { ELECTRIC_RULES } from "@/lib/practical/electric-sim";

type Run = { at: string; task: string; mode: string; pass: boolean; fails: string[] };

/** 수험 후기 대조(외곽 reports/practical-electric-sources-20261201/REVIEW_VALIDATION.md). 비공식 경험담이라 숫자는 범위로만 쓴다 */
const EXAM_RUN: { title: string; text: string; time?: string }[] = [
  { title: "입실·안내", text: "신분 확인과 휴대폰 제출 뒤 감독위원이 주의사항과 그날 요구사항을 읽어 줘요. 인출선 길이, 리밋스위치 위치 같은 지시도 이때 나와요", time: "시작 전 10~40분" },
  { title: "과제·재료 확인", text: "공개도면 18종 중 하나가 그날 과제로 나와요. 소켓·박스·램프·스위치 개수를 확인하고, 부족한 소모품은 추가로 받아요", time: "약 10분" },
  { title: "제도", text: "받은 시퀀스도에 제어판 단자대 번호와 기구 핀 번호를 직접 적어요. 이 번호가 틀리면 결선 전체가 어긋나요", time: "목표 10분 안팎" },
  { title: "제어판", text: "작업대에서 소켓·단자대·MCCB·퓨즈홀더를 치수와 방향대로 고정하고 주회로, 보조회로 순서로 배선해요", time: "목표 1시간 30분 안팎" },
  { title: "1차 점검", text: "제어판을 마치면 벨시험기·회로시험기로 결선을 확인해요. 전원은 넣을 수 없어요" },
  { title: "배관·입선", text: "자리로 옮겨 제어판·단자대·컨트롤박스·8각 박스를 붙이고 전선관·케이블을 배관한 뒤 전선을 넣어요. 컨트롤박스 안은 고리 결선으로 단단히 묶어요" },
  { title: "마무리·제출", text: "케이블 타이 정리, 커버 조립, 전체 점검을 마치고 제출해요. 커버 볼트를 못 조여 미완성이 된 사례도 있어요", time: "보통 3~4시간 30분 사용" },
  { title: "동작 검사", text: "기다리면 감독위원이 채점용 기구를 꽂고 전원을 넣어 확인해요. 정상이면 작업판에 OK 표시를 해 주지만, 정상 동작이 곧 합격은 아니에요" },
];
const REVIEW_FAILS = [
  "시간 안에 끝내지 못해 미완성 (배관 꺾임을 다시 잡다가, 커버를 못 조여서)",
  "결선이 틀려 동작 검사에서 작동 불량",
  "소켓·MCCB·케이블 커넥터를 반대 방향으로 붙임. 동작해도 탈락할 수 있어요",
  "전선 색을 틀림. 동작해도 실격이에요",
  "컨트롤박스 안 전선이 빠짐. 고리 결선으로 단단히 묶으세요",
];
const AUTO = new Set(ELECTRIC_RULES.filter((rule) => rule.auto).map((rule) => rule.id));

/** CBT 종목 페이지 '실기' 탭 — 전기기능사: 공식 실기 안내 + 결선 연습 */
export function ElectricPracticalTab({ guide }: { guide: PracticalGuide }) {
  const [runs, setRuns] = useState<Run[]>([]);
  useEffect(() => {
    try { const raw = window.localStorage.getItem("passmate:practical:electric:runs"); const parsed: unknown = raw ? JSON.parse(raw) : []; if (Array.isArray(parsed)) setRuns((parsed as Run[]).slice(0, 4)); } catch { /* 기록 없이 표시 */ }
  }, []);
  const openSource = guide.sources.find((source) => source.id === "qnet-open");
  const pieceRules = ELECTRIC_RULES.length;
  const titleOf = (id: string) => ELECTRIC_TASKS.find((task) => task.id === id)?.title ?? id;

  return <div className="ptab">
    <section className="ptab-card" aria-labelledby="ptab-info-title">
      <h2 id="ptab-info-title">실기 시험 안내</h2>
      <p>{guide.examType} · {guide.taskName}. 공식 공개문제와 종목정보에서 확인한 내용이에요.</p>
      <dl className="ptab-facts">{guide.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd>{fact.note && <dd className="etab-note">{fact.note}</dd>}</div>)}</dl>
    </section>

    <section className="ptab-card ptab-sim" aria-labelledby="ptab-sim-title">
      <div>
        <span className="eyebrow">연습하기</span>
        <h2 id="ptab-sim-title">제어판 결선 연습</h2>
        <ul>
          <li>실제 시험 순서대로 진행해요: 제도(단자대·핀 번호 적기) → 제어판 결선 → 회로시험기 점검 → 제출과 감독위원 동작 검사</li>
          <li>시퀀스도를 보고 제어판 단자를 직접 이어요. 주회로·보조회로·보호도체 전선 색과 굵기를 골라야 해요</li>
          <li>작품 실격 기준 {pieceRules}가지 중 {AUTO.size}가지(결선·동작, 전선 색, 전원 공급, 접지, 단자대 순서, 한 단자 3가닥)를 자동으로 판정해요</li>
          <li>실제 시험처럼 회로시험기로 점검하고, 연습 모드에서는 전원을 넣어 램프·전동기 동작도 확인해요</li>
        </ul>
        <div className="ptab-segments" aria-label="연습 과제">{ELECTRIC_TASKS.map((task) => <Link key={task.id} href={electricWiringHref(guide.slug, { task: task.id, mode: "practice" })} prefetch={false}>[{task.level}] {task.title}</Link>)}</div>
        {runs.length > 0 && <ul className="ptab-history" aria-label="최근 기록">{runs.map((run) => <li key={run.at}>{run.mode === "exam" ? "실전" : "연습"} {titleOf(run.task)} <b className={run.pass ? "is-good" : "is-bad"}>{run.pass ? "실격 없음" : `실격 ${run.fails.length}`}</b></li>)}</ul>}
      </div>
      <div className="ptab-sim__actions">
        <Link className="button button-primary" href={electricWiringHref(guide.slug, { mode: "practice" })} prefetch={false}>연습 모드로 시작</Link>
        <Link className="button button-secondary" href={electricWiringHref(guide.slug, { mode: "exam" })} prefetch={false}>실전 모드 (전원 없이 점검)</Link>
        <small className="etab-pc">큰 화면(PC)에서 쓰기 좋아요</small>
      </div>
    </section>

    <section className="ptab-card" aria-labelledby="etab-run-title">
      <h2 id="etab-run-title">시험은 이렇게 진행돼요</h2>
      <p>합격자·응시자 후기 10건에서 공통으로 나온 순서예요. 공식 안내가 아니라 경험담을 모은 것이라 시험장마다 다를 수 있어요.</p>
      <ol className="etab-timeline">{EXAM_RUN.map((item) => <li key={item.title}><b>{item.title}</b><span>{item.text}</span>{item.time && <small>{item.time}</small>}</li>)}</ol>
    </section>

    <section className="ptab-card" aria-labelledby="ptab-steps-title">
      <h2 id="ptab-steps-title">작업 규칙</h2>
      <p>공개문제 유의사항에서 정한 작업 방법이에요. 4시간 30분 안에 배관과 제어판 배선을 모두 끝내야 해요.</p>
      <ol className="etab-flow">{guide.steps.map((step) => <li key={step.title}><b>{step.title}</b><ul>{step.actions.map((action) => <li key={action}>{action}</li>)}</ul></li>)}</ol>
    </section>

    <section className="ptab-card" aria-labelledby="ptab-num-title">
      <h2 id="ptab-num-title">꼭 기억할 숫자</h2>
      <dl className="etab-numbers">{guide.numbers.map((item) => <div key={item.value + item.meaning}><dt>{item.value}</dt><dd>{item.meaning}</dd></div>)}</dl>
    </section>

    <section className="ptab-card" aria-labelledby="ptab-rules-title">
      <h2 id="ptab-rules-title">실격 기준</h2>
      <p>시간 안에 낸 작품이라도 아래 중 하나에 해당하면 채점에서 빠져요. 파란 표시는 결선 연습에서 자동으로 판정하는 항목이에요.</p>
      <div className="etab-rulegroups">{guide.disqualifications.map((group) => <div key={group.id}>
        <h3>{group.title}</h3>
        <ul className="etab-rules">{group.rules.map((rule) => <li key={rule.id} className={AUTO.has(rule.id) ? "is-auto" : group.id === "general" ? "is-manual" : ""}>{rule.text}</li>)}</ul>
      </div>)}</div>
    </section>

    <section className="ptab-card" aria-labelledby="etab-day-title">
      <h2 id="etab-day-title">시험 당일</h2>
      <ul className="etab-day">{guide.examDay.map((line) => <li key={line}>{line}</li>)}</ul>
    </section>

    <section className="ptab-card" aria-labelledby="etab-fail-title">
      <h2 id="etab-fail-title">후기에서 자주 나온 탈락 이유</h2>
      <p>응시자 경험담이에요. 실격 기준은 위의 공개문제를 따르세요.</p>
      <ul className="etab-day">{REVIEW_FAILS.map((line) => <li key={line}>{line}</li>)}</ul>
    </section>

    <p className="ptab-source">
      근거: {openSource && <a href={openSource.href} target="_blank" rel="noopener noreferrer">Q-Net 공개문제 (2025-08-04 수정본, 등록 {openSource.publishedAt}) — 공개도면 18종 내려받기</a>} · Q-Net 종목정보 · 확인일 {practicalGuideCheckedAt}.
      결선 연습 회로는 PASSMATE가 시험과 같은 기구·규칙으로 새로 만든 연습용이에요. 공개문제 원문과 도면의 저작권은 한국산업인력공단에 있어요. 시험 전 최신 공개문제를 꼭 확인하세요.
    </p>
  </div>;
}
