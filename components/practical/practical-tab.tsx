"use client";

import { findPracticalGuide, practicalGuideCheckedAt, practicalSimulatorHref, type PracticalGuide } from "@/lib/practical-guides";
import { NOT_SIMULATED, PHASE_STEPS, SEGMENTS } from "@/lib/practical/forklift-sim";
import { PracticalPcOnly } from "./pc-only";
import { ElectricPracticalTab } from "./electric-practical-tab";
import { WrittenPracticalTab } from "./written-practical-tab";
import { MeasurePracticalTab } from "./measure-practical-tab";
import { StagePracticalTab } from "./stage-practical-tab";
import { BakePracticalTab } from "./bake-practical-tab";
import { DrawingPracticalTab } from "./drawing-practical-tab";
import { ToolPracticalTab } from "./tool-practical-tab";
import { HandworkPracticalTab } from "./handwork-practical-tab";
import { ExamFacts, InfoCard, PlainList, PracticeChooser, RecentRuns, SourceLine, useStoredRuns, type PracticeOption } from "./practical-ui";

type Run = { at: string; mode: string; finished: boolean; clock: number; faults: string[] };
const fmt = (sec: number) => `${Math.floor(sec / 60)}:${String(Math.floor(sec % 60)).padStart(2, "0")}`;
const STEP_TITLES = Array.from(new Map(PHASE_STEPS.filter((p) => p.phase !== "done").map((p) => [p.step, p.title])).values());

/** CBT 종목 페이지의 '실기' 탭: 공식 실기 안내 + 연습 도구 (전기기능사는 결선 연습, 필답형·복합형은 답안 연습, 정밀측정은 측정 연습, 무대예술전문인은 무대 실기 연습 탭) */
/** CBT 종목 페이지가 실기 탭을 열 때 불러오는 입구: 종목 이름으로 안내를 찾는다 (안내 자료가 첫 화면 번들에 들어가지 않게) */
export function PracticalTabBySlug({ slug }: { slug: string }) {
  const guide = findPracticalGuide(slug);
  return guide ? <PracticalPcOnly backHref={`/cbt/${encodeURIComponent(guide.slug)}/`} backLabel="필기 문제 풀기"><PracticalTab guide={guide} /></PracticalPcOnly> : null;
}

export function PracticalTab({ guide }: { guide: PracticalGuide }) {
  if (guide.simulator === "electric-wiring") return <ElectricPracticalTab guide={guide} />;
  if (guide.simulator === "written-answer") return <WrittenPracticalTab guide={guide} />;
  if (guide.simulator === "precision-measure") return <MeasurePracticalTab guide={guide} />;
  if (guide.simulator === "stage-practice") return <StagePracticalTab guide={guide} />;
  if (guide.simulator === "bake-process") return <BakePracticalTab guide={guide} />;
  if (guide.simulator === "drawing-read") return <DrawingPracticalTab guide={guide} />;
  if (guide.simulator === "tool-practice") return <ToolPracticalTab guide={guide} />;
  if (guide.simulator === "handwork-checklist") return <HandworkPracticalTab guide={guide} />;
  return <ForkliftPracticalTab guide={guide} />;
}

function ForkliftPracticalTab({ guide }: { guide: PracticalGuide }) {
  const runs = useStoredRuns<Run>("passmate:practical:forklift:runs", 3);
  const manual = new Set<string>(NOT_SIMULATED);
  const rules = guide.disqualifications.flatMap((group) => group.rules);
  const openSource = guide.sources.find((source) => source.id === "qnet-open");
  const infoSource = guide.sources.find((source) => source.id === "qnet-info");
  const course = guide.simulator === "forklift-course";
  const options: PracticeOption[] = [
    { id: "practice", group: "모드", label: "연습", title: "코스 운전 연습", desc: `공개문제 도면 치수로 만든 코스에서 ${STEP_TITLES.length}단계를 연습합니다. 실격 기준 ${rules.length}가지 중 ${rules.length - manual.size}가지를 자동 판정합니다.`, start: { href: practicalSimulatorHref(guide.slug, { mode: "practice" }), label: "연습 시작" } },
    { id: "exam", group: "모드", label: "실전", title: "실전 모드 (4분)", desc: "시험과 같은 4분 제한으로 처음부터 끝까지 운전합니다.", start: { href: practicalSimulatorHref(guide.slug, { mode: "exam" }), label: "실전 시작" } },
    ...SEGMENTS.filter((s) => s.id !== "full").map((s) => ({ id: `seg-${s.id}`, group: "구간 연습", label: s.title, title: `${s.title} 구간`, desc: "이 구간만 반복해서 연습합니다.", start: { href: practicalSimulatorHref(guide.slug, { mode: "practice", segment: s.id }), label: "연습 시작" } })),
  ];

  return <div className="ptab">
    {course && <PracticeChooser options={options} desc="PC는 3D 시험장, 휴대폰은 2D 평면도로 열립니다."
      aside={<RecentRuns items={runs.map((run) => ({ key: run.at, label: <>{run.mode === "exam" ? "실전" : "연습"} <b className={run.faults.length ? "is-bad" : "is-good"}>{run.faults.length ? `실격 ${run.faults.length}` : run.finished ? `완주 ${fmt(run.clock)}` : "중단"}</b></> }))} />} />}

    <InfoCard no={course ? "02" : "01"} title="실기 시험 안내" desc={`${guide.examType} · ${guide.taskName}`}>
      <ExamFacts facts={guide.facts} />
    </InfoCard>

    <InfoCard no={course ? "03" : "02"} title={`작업 순서 ${STEP_TITLES.length}단계`} desc="출발해서 제자리로 돌아올 때까지 4분 안에 끝내야 합니다.">
      <PlainList ordered items={STEP_TITLES} />
    </InfoCard>

    <InfoCard no={course ? "04" : "03"} title={`실격 기준 ${rules.length}가지`} desc="하나라도 해당하면 채점하지 않습니다. 회색 항목은 시뮬레이션이 판정하지 않습니다.">
      <ul className="ptab-list">{rules.map((rule) => <li key={rule.id} className={manual.has(rule.id) ? "is-muted" : ""}>{rule.text}</li>)}</ul>
    </InfoCard>

    <SourceLine sources={[openSource, infoSource]} checkedAt={practicalGuideCheckedAt} note="공개문제 원문과 도면의 저작권은 한국산업인력공단에 있습니다" />
  </div>;
}
