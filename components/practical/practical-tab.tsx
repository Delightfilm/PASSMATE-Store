"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { practicalGuideCheckedAt, practicalSimulatorHref, type PracticalGuide } from "@/lib/practical-guides";
import { NOT_SIMULATED, PHASE_STEPS, SEGMENTS } from "@/lib/practical/forklift-sim";
import { ElectricPracticalTab } from "./electric-practical-tab";
import { WrittenPracticalTab } from "./written-practical-tab";
import { MeasurePracticalTab } from "./measure-practical-tab";
import { StagePracticalTab } from "./stage-practical-tab";
import { BakePracticalTab } from "./bake-practical-tab";
import { DrawingPracticalTab } from "./drawing-practical-tab";
import { ToolPracticalTab } from "./tool-practical-tab";

type Run = { at: string; mode: string; finished: boolean; clock: number; faults: string[] };
const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
const STEP_TITLES = Array.from(new Map(PHASE_STEPS.filter((p) => p.phase !== "done").map((p) => [p.step, p.title])).values());

/** CBT 종목 페이지의 '실기' 탭: 공식 실기 안내 + 연습 도구 (전기기능사는 결선 연습, 필답형·복합형은 답안 연습, 정밀측정은 측정 연습, 무대예술전문인은 무대 실기 연습 탭) */
export function PracticalTab({ guide }: { guide: PracticalGuide }) {
  if (guide.simulator === "electric-wiring") return <ElectricPracticalTab guide={guide} />;
  if (guide.simulator === "written-answer") return <WrittenPracticalTab guide={guide} />;
  if (guide.simulator === "precision-measure") return <MeasurePracticalTab guide={guide} />;
  if (guide.simulator === "stage-practice") return <StagePracticalTab guide={guide} />;
  if (guide.simulator === "bake-process") return <BakePracticalTab guide={guide} />;
  if (guide.simulator === "drawing-read") return <DrawingPracticalTab guide={guide} />;
  if (guide.simulator === "tool-practice") return <ToolPracticalTab guide={guide} />;
  return <ForkliftPracticalTab guide={guide} />;
}

function ForkliftPracticalTab({ guide }: { guide: PracticalGuide }) {
  const [runs, setRuns] = useState<Run[]>([]);
  useEffect(() => {
    try { const raw = window.localStorage.getItem("passmate:practical:forklift:runs"); const parsed: unknown = raw ? JSON.parse(raw) : []; if (Array.isArray(parsed)) setRuns((parsed as Run[]).slice(0, 3)); } catch { /* 기록 없이 표시 */ }
  }, []);
  const manual = new Set<string>(NOT_SIMULATED);
  const rules = guide.disqualifications.flatMap((group) => group.rules);
  const openSource = guide.sources.find((source) => source.id === "qnet-open");

  return <div className="ptab">
    <section className="ptab-card" aria-labelledby="ptab-info-title">
      <h2 id="ptab-info-title">실기 시험 안내</h2>
      <p>{guide.examType} · {guide.taskName}. 공식 공개문제와 종목정보에서 확인한 내용이에요.</p>
      <dl className="ptab-facts">{guide.facts.map((fact) => <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>)}</dl>
    </section>

    {guide.simulator === "forklift-course" && <section className="ptab-card ptab-sim" aria-labelledby="ptab-sim-title">
      <div>
        <span className="eyebrow">연습하기</span>
        <h2 id="ptab-sim-title">코스 운전 시뮬레이션</h2>
        <ul>
          <li>공개문제 도면 치수 그대로 만든 코스에서 9단계 작업을 연습해요</li>
          <li>실격 기준 {rules.length}가지 중 {rules.length - manual.size}가지를 자동으로 판정하고, 실격한 위치를 보여 줘요</li>
          <li>PC에서는 3D 시험장(운전석·추적·측면 시점, 핸들·페달 조작), 휴대폰에서는 2D 평면도로 열려요</li>
        </ul>
        <div className="ptab-segments" aria-label="구간 연습">{SEGMENTS.filter((s) => s.id !== "full").map((s) => <Link key={s.id} href={practicalSimulatorHref(guide.slug, { mode: "practice", segment: s.id })} prefetch={false}>{s.title}</Link>)}</div>
        {runs.length > 0 && <ul className="ptab-history" aria-label="최근 기록">{runs.map((run) => <li key={run.at}>{run.mode === "exam" ? "실전" : "연습"} <b className={run.faults.length ? "is-bad" : "is-good"}>{run.faults.length ? `실격 ${run.faults.length}` : run.finished ? `완주 ${fmt(run.clock)}` : "중단"}</b></li>)}</ul>}
      </div>
      <div className="ptab-sim__actions">
        <Link className="button button-primary" href={practicalSimulatorHref(guide.slug, { mode: "practice" })} prefetch={false}>연습 모드로 시작</Link>
        <Link className="button button-secondary" href={practicalSimulatorHref(guide.slug, { mode: "exam" })} prefetch={false}>실전 모드 (4분)</Link>
      </div>
    </section>}

    <section className="ptab-card" aria-labelledby="ptab-steps-title">
      <h2 id="ptab-steps-title">작업 순서 {STEP_TITLES.length}단계</h2>
      <p>출발해서 원래 자리로 돌아올 때까지 이 순서를 4분 안에 끝내야 해요.</p>
      <ol className="ptab-steps">{STEP_TITLES.map((title) => <li key={title}>{title}</li>)}</ol>
    </section>

    <section className="ptab-card" aria-labelledby="ptab-rules-title">
      <h2 id="ptab-rules-title">실격 기준 {rules.length}가지</h2>
      <p>하나라도 해당하면 점수와 상관없이 채점에서 빠져요. 회색 항목은 시뮬레이션이 판정하지 않아요.</p>
      <ul className="ptab-rules">{rules.map((rule) => <li key={rule.id} className={manual.has(rule.id) ? "is-manual" : ""}>{rule.text}</li>)}</ul>
    </section>

    <p className="ptab-source">
      근거: {openSource && <a href={openSource.href} target="_blank" rel="noopener noreferrer">Q-Net 공개문제 (등록 {openSource.publishedAt})</a>} · Q-Net 종목정보 · 확인일 {practicalGuideCheckedAt}.
      공개문제 원문과 도면의 저작권은 한국산업인력공단에 있어요. 시험 전 최신 공개문제를 꼭 확인하세요.
    </p>
  </div>;
}
